
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getSchedulerLockTarget
} from './scheduler-runtime.mjs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import {
  mkdtemp,
  rm,
  writeFile
} from 'node:fs/promises';

import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { getEngineHealth } from './health.mjs';

import {
  createExecutionId,
  recordExecution
} from './monitor.mjs';

import { saveOpportunities } from './storage.mjs';
import { withStorageLock } from './lock.mjs';

async function temporaryPaths(t) {
  const directory = await mkdtemp(
    join(tmpdir(), 'profetix-health-')
  );

  t.after(async () => {
    await rm(directory, {
      recursive: true,
      force: true
    });
  });

  return {
    filePath: join(directory, 'opportunities.json'),
    monitorPath: join(directory, 'executions.jsonl')
  };
}

async function completedExecution(paths, status) {
  const executionId = createExecutionId();

  await recordExecution({
    executionId,
    status: 'started'
  }, paths.monitorPath);

  await recordExecution({
    executionId,
    status
  }, paths.monitorPath);
}

test('reports an unverified engine with no history', async (t) => {
  const paths = await temporaryPaths(t);
  const report = await getEngineHealth(paths);

  assert.equal(report.status, 'not-yet-verified');
  assert.equal(report.actionRequired, false);
  assert.equal(report.monitoring.totalExecutions, 0);
  assert.equal(report.storage.totalOpportunities, 0);
  assert.equal(report.lock.status, 'unlocked');
});

test('reports a healthy engine after successful execution', async (t) => {
  const paths = await temporaryPaths(t);

  await completedExecution(paths, 'succeeded');

  const report = await getEngineHealth(paths);

  assert.equal(report.status, 'healthy');
  assert.equal(report.actionRequired, false);
  assert.equal(report.monitoring.successfulExecutions, 1);
});

test('identifies failed executions', async (t) => {
  const paths = await temporaryPaths(t);

  await completedExecution(paths, 'failed');

  const report = await getEngineHealth(paths);

  assert.equal(report.status, 'attention-required');
  assert.equal(report.actionRequired, true);
  assert.equal(report.monitoring.failedExecutions, 1);
});

test('identifies unfinished executions', async (t) => {
  const paths = await temporaryPaths(t);

  await recordExecution({
    executionId: createExecutionId(),
    status: 'started'
  }, paths.monitorPath);

  const report = await getEngineHealth(paths);

  assert.equal(report.status, 'attention-required');
  assert.equal(report.monitoring.unfinishedExecutions, 1);
});

test('reports an active storage lock', async (t) => {
  const paths = await temporaryPaths(t);

  await withStorageLock(async () => {
    const report = await getEngineHealth(paths);

    assert.equal(report.status, 'busy');
    assert.equal(report.lock.status, 'active');
  }, paths.filePath);
});

test('identifies corrupted execution history', async (t) => {
  const paths = await temporaryPaths(t);

  await writeFile(
    paths.monitorPath,
    '{invalid',
    'utf8'
  );

  const report = await getEngineHealth(paths);

  assert.equal(report.status, 'attention-required');
  assert.equal(report.monitoring.readable, false);
});

test('identifies corrupted opportunity storage', async (t) => {
  const paths = await temporaryPaths(t);

  await writeFile(
    paths.filePath,
    '{invalid',
    'utf8'
  );

  const report = await getEngineHealth(paths);

  assert.equal(report.status, 'attention-required');
  assert.equal(report.storage.readable, false);
  assert.equal(report.storage.totalOpportunities, null);
});

test('reports stored opportunity totals', async (t) => {
  const paths = await temporaryPaths(t);

  await saveOpportunities([{
    company: 'Example',
    jobId: 123,
    score: 40
  }], paths.filePath);

  const report = await getEngineHealth(paths);

  assert.equal(report.storage.totalOpportunities, 1);
});

test('identifies invalid execution event sequences', async (t) => {
  const paths = await temporaryPaths(t);

  await recordExecution({
    executionId: createExecutionId(),
    status: 'succeeded'
  }, paths.monitorPath);

  const report = await getEngineHealth(paths);

  assert.equal(report.status, 'attention-required');
  assert.equal(report.monitoring.invalidEvents, 1);
});

test('identifies unknown lock metadata', async (t) => {
  const paths = await temporaryPaths(t);

  await writeFile(
    `${paths.filePath}.lock`,
    '{}',
    'utf8'
  );

  const report = await getEngineHealth(paths);

  assert.equal(report.status, 'attention-required');
  assert.equal(report.lock.status, 'unknown');
});
test('reports unified recovery diagnostics', async t => {
  const paths = await temporaryPaths(t);

  const report = await getEngineHealth(paths);

  assert.equal(report.lock.status, 'unlocked');
  assert.equal(report.schedulerLock.status, 'unlocked');

  assert.equal(
    report.recoveryStatus,
    'no-recovery-required'
  );

  assert.equal(report.recoveryCandidate, false);
});

test('recognizes a normally running scheduler', async t => {
  const paths = await temporaryPaths(t);

  await completedExecution(paths, 'succeeded');

  await withStorageLock(async () => {
    const report = await getEngineHealth(paths);

    assert.equal(report.schedulerLock.status, 'active');
    assert.equal(report.status, 'healthy');
    assert.equal(report.actionRequired, false);
    assert.equal(report.recoveryCandidate, false);

    assert.equal(
      report.recoveryStatus,
      'active-execution'
    );

  }, getSchedulerLockTarget(paths.filePath));
});

test('identifies unknown scheduler lock metadata', async t => {
  const paths = await temporaryPaths(t);

  await writeFile(
    `${getSchedulerLockTarget(paths.filePath)}.lock`,
    '{}',
    'utf8'
  );

  const report = await getEngineHealth(paths);

  assert.equal(report.schedulerLock.status, 'unknown');
  assert.equal(report.status, 'attention-required');
  assert.equal(report.actionRequired, true);
  assert.equal(report.recoveryCandidate, false);

  assert.equal(
    report.recoveryStatus,
    'manual-investigation-required'
  );
});

test('reports storage corruption in recovery diagnostics', async t => {
  const paths = await temporaryPaths(t);

  await writeFile(
    paths.filePath,
    '{invalid',
    'utf8'
  );

  const report = await getEngineHealth(paths);

  assert.equal(report.status, 'attention-required');
  assert.equal(report.recoveryCandidate, false);

  assert.equal(
    report.recoveryStatus,
    'storage-review-required'
  );
});
test('identifies an abandoned scheduler lock', {
  timeout: 10000
}, async t => {
  const paths = await temporaryPaths(t);

  const child = spawn(
    process.execPath,
    ['-e', 'setInterval(() => {}, 1000)'],
    { stdio: 'ignore' }
  );

  const exited = once(child, 'exit');

  t.after(async () => {
    if (
      child.exitCode === null &&
      child.signalCode === null
    ) {
      child.kill();
      await exited;
    }
  });

  await once(child, 'spawn');

  const lockPath =
    `${getSchedulerLockTarget(paths.filePath)}.lock`;

  await writeFile(
    lockPath,
    JSON.stringify({
      pid: child.pid,
      createdAt: new Date().toISOString()
    }),
    'utf8'
  );

  child.kill();
  await exited;

  const report = await getEngineHealth(paths);

  assert.equal(
    report.schedulerLock.status,
    'potentially-abandoned'
  );

  assert.equal(
    report.status,
    'attention-required'
  );

  assert.equal(report.actionRequired, true);
  assert.equal(report.recoveryCandidate, true);

  assert.equal(
    report.recoveryStatus,
    'recovery-review-required'
  );

  assert.ok(
    report.issues.includes(
      'Potentially abandoned scheduler lock'
    )
  );
});