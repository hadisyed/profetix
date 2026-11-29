
import { loadExecutionHistory } from './monitor.mjs';
import { loadOpportunities } from './storage.mjs';
import { inspectRecovery } from './recovery.mjs';
import { pathToFileURL } from 'node:url';

// Profetix Engine Health Reporting v0.1

export async function getEngineHealth({
  filePath,
  monitorPath
} = {}) {
  const issues = [];
  const executions = new Map();

  let history = [];
  let opportunities = [];
  let lock = { status: 'unknown' };
let schedulerLock = { status: 'unknown' };
let recoveryStatus = 'unknown';
let recoveryCandidate = false;
  let historyReadable = true;
  let storageReadable = true;

  try {
    history = await loadExecutionHistory(monitorPath);
  } catch {
    historyReadable = false;
    issues.push('Execution history is unavailable or corrupted');
  }

  try {
    opportunities = await loadOpportunities(filePath);
  } catch {
    storageReadable = false;
    issues.push('Opportunity storage is unavailable or corrupted');
  }

  try {
  const recovery = await inspectRecovery({
    filePath
  });

  lock = recovery.locks.storage;
  schedulerLock = recovery.locks.scheduler;
  recoveryStatus = recovery.status;
  recoveryCandidate = recovery.recoveryCandidate;

} catch {
  issues.push('Recovery diagnostics unavailable');
}

  let invalidEvents = 0;

  for (const event of history) {
    if (
      !event ||
      typeof event.executionId !== 'string' ||
      !event.executionId.trim() ||
      typeof event.timestamp !== 'string' ||
      !Number.isFinite(Date.parse(event.timestamp)) ||
      !['started', 'succeeded', 'failed']
        .includes(event.status)
    ) {
      invalidEvents++;
      continue;
    }

    const previous = executions.get(event.executionId);

    if (event.status === 'started') {
      if (previous) {
        invalidEvents++;
        continue;
      }

      executions.set(event.executionId, {
        started: event,
        terminal: null
      });

      continue;
    }

    if (
      !previous ||
      previous.terminal ||
      Date.parse(event.timestamp) <
        Date.parse(previous.started.timestamp)
    ) {
      invalidEvents++;
      continue;
    }

    previous.terminal = event;
  }

  const records = [...executions.values()];

  const successful = records
    .filter(item => item.terminal?.status === 'succeeded')
    .map(item => item.terminal)
    .sort((a, b) =>
      Date.parse(b.timestamp) - Date.parse(a.timestamp)
    );

  const failed = records
    .filter(item => item.terminal?.status === 'failed')
    .map(item => item.terminal)
    .sort((a, b) =>
      Date.parse(b.timestamp) - Date.parse(a.timestamp)
    );

  const unfinished = records.filter(
    item => !item.terminal
  );

  const completed = [...successful, ...failed]
    .sort((a, b) =>
      Date.parse(b.timestamp) - Date.parse(a.timestamp)
    );

  const latestExecution = completed[0] ?? null;

  if (invalidEvents > 0) {
    issues.push('Invalid execution history events detected');
  }

  if (lock.status === 'potentially-abandoned') {
    issues.push('Potentially abandoned execution lock');
  }

  if (lock.status === 'unknown') {
    issues.push('Execution lock status is unknown');
  }
if (
  schedulerLock.status === 'potentially-abandoned'
) {
  issues.push('Potentially abandoned scheduler lock');
}

if (schedulerLock.status === 'unknown') {
  issues.push('Scheduler lock status is unknown');
}
  if (unfinished.length > 0) {
    issues.push('Unfinished execution records detected');
  }

  if (latestExecution?.status === 'failed') {
    issues.push('Most recent completed execution failed');
  }

  let status;

  if (issues.length > 0) {
    status = 'attention-required';
  } else if (lock.status === 'active') {
    status = 'busy';
  } else if (successful.length === 0) {
    status = 'not-yet-verified';
  } else {
    status = 'healthy';
  }

  return {
    checkedAt: new Date().toISOString(),
    status,
    actionRequired: issues.length > 0,
    issues,

    monitoring: {
      readable: historyReadable,
      totalExecutions: records.length,
      successfulExecutions: successful.length,
      failedExecutions: failed.length,
      unfinishedExecutions: unfinished.length,
      invalidEvents,
      lastSuccessfulExecution:
        successful[0]?.timestamp ?? null,
      lastFailedExecution:
        failed[0]?.timestamp ?? null,
      latestCompletedStatus:
        latestExecution?.status ?? null
    },

    storage: {
      readable: storageReadable,
      totalOpportunities: storageReadable
        ? opportunities.length
        : null
    },

    lock,
schedulerLock,
recoveryStatus,
recoveryCandidate
  };
}

if (
  process.argv[1] &&
  import.meta.url ===
    pathToFileURL(process.argv[1]).href
) {
  try {
    const report = await getEngineHealth();

    console.log(
      JSON.stringify(report, null, 2)
    );

    if (report.actionRequired) {
      process.exitCode = 1;
    }
  } catch {
    console.error('Unable to generate engine health report');
    process.exitCode = 1;
  }
}
