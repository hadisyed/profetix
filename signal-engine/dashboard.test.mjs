
import test from 'node:test';
import assert from 'node:assert/strict';
import { withStorageLock } from './lock.mjs';
import {
  getSchedulerLockTarget
} from './scheduler-runtime.mjs';
import {
  mkdtemp,
  rm,
  writeFile
} from 'node:fs/promises';

import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { getDashboardData } from './dashboard.mjs';
import { saveOpportunities } from './storage.mjs';

import {
  createExecutionId,
  recordExecution
} from './monitor.mjs';

async function temporaryStorage(t) {
  const directory = await mkdtemp(
    join(tmpdir(), 'profetix-dashboard-')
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

test('reports an unverified dashboard with no history', async (t) => {
  const paths = await temporaryStorage(t);
  const dashboard = await getDashboardData(paths);

  assert.equal(dashboard.status, 'not-yet-verified');
  assert.equal(dashboard.actionRequired, false);
  assert.equal(dashboard.metrics.totalExecutions, 0);
  assert.equal(dashboard.metrics.totalOpportunities, 0);
  assert.equal(dashboard.metrics.lockStatus, 'unlocked');
  assert.deepEqual(dashboard.recentExecutions, []);
  assert.deepEqual(dashboard.topOpportunities, []);
});

test('reports successful execution metrics', async (t) => {
  const paths = await temporaryStorage(t);
  const executionId = createExecutionId();

  await recordExecution({
    executionId,
    status: 'started'
  }, paths.monitorPath);

  await recordExecution({
    executionId,
    status: 'succeeded',
    durationMs: 100,
    totalCollected: 20,
    totalCandidates: 5,
    totalStored: 5
  }, paths.monitorPath);

  const dashboard = await getDashboardData(paths);

  assert.equal(dashboard.status, 'healthy');
  assert.equal(dashboard.metrics.totalExecutions, 1);
  assert.equal(dashboard.metrics.successfulExecutions, 1);
  assert.equal(dashboard.recentExecutions.length, 2);
});

test('reports failed executions requiring attention', async (t) => {
  const paths = await temporaryStorage(t);
  const executionId = createExecutionId();

  await recordExecution({
    executionId,
    status: 'started'
  }, paths.monitorPath);

  await recordExecution({
    executionId,
    status: 'failed'
  }, paths.monitorPath);

  const dashboard = await getDashboardData(paths);

  assert.equal(dashboard.status, 'attention-required');
  assert.equal(dashboard.actionRequired, true);
  assert.equal(dashboard.metrics.failedExecutions, 1);
});

test('ranks opportunities by score', async (t) => {
  const paths = await temporaryStorage(t);

  await saveOpportunities([
    { company: 'Example A', jobId: 1, score: 40 },
    { company: 'Example B', jobId: 2, score: 90 },
    { company: 'Example C', jobId: 3, score: 60 }
  ], paths.filePath);

  const dashboard = await getDashboardData(paths);

  assert.deepEqual(
    dashboard.topOpportunities.map(item => item.score),
    [90, 60, 40]
  );

  assert.equal(dashboard.metrics.totalOpportunities, 3);
});

test('respects the dashboard result limit', async (t) => {
  const paths = await temporaryStorage(t);

  await saveOpportunities([
    { company: 'Example A', jobId: 1, score: 40 },
    { company: 'Example B', jobId: 2, score: 90 }
  ], paths.filePath);

  const dashboard = await getDashboardData({
    ...paths,
    limit: 1
  });

  assert.equal(dashboard.topOpportunities.length, 1);
  assert.equal(dashboard.topOpportunities[0].score, 90);
  assert.equal(dashboard.metrics.totalOpportunities, 2);
});

test('rejects invalid dashboard limits', async () => {
  for (const limit of [0, -1, 101, 1.5, '10']) {
    await assert.rejects(
      getDashboardData({ limit }),
      /Invalid dashboard limit/
    );
  }
});

test('preserves manual review safeguards', async (t) => {
  const paths = await temporaryStorage(t);

  await saveOpportunities([{
    company: 'Example',
    jobId: 123,
    score: 80,
    status: 'approved',
    outreachAuthorized: true
  }], paths.filePath);

  const dashboard = await getDashboardData(paths);
  const opportunity = dashboard.topOpportunities[0];

  assert.equal(opportunity.outreachAuthorized, false);
  assert.equal(opportunity.status, 'manual review required');
});

test('excludes unexpected private opportunity fields', async (t) => {
  const paths = await temporaryStorage(t);

  await saveOpportunities([{
    company: 'Example',
    jobId: 123,
    score: 80,
    internalSecret: 'private-test-value'
  }], paths.filePath);

  const dashboard = await getDashboardData(paths);

  assert.equal(
    JSON.stringify(dashboard).includes('private-test-value'),
    false
  );
});

test('handles corrupted execution history', async (t) => {
  const paths = await temporaryStorage(t);

  await writeFile(
    paths.monitorPath,
    'invalid JSON',
    'utf8'
  );

  const dashboard = await getDashboardData(paths);

  assert.equal(dashboard.status, 'attention-required');
  assert.equal(dashboard.availability.history, false);
  assert.equal(dashboard.metrics.totalExecutions, null);
  assert.deepEqual(dashboard.recentExecutions, []);
});

test('handles corrupted opportunity storage', async (t) => {
  const paths = await temporaryStorage(t);

  await writeFile(
    paths.filePath,
    'invalid JSON',
    'utf8'
  );

  const dashboard = await getDashboardData(paths);

  assert.equal(dashboard.status, 'attention-required');
  assert.equal(dashboard.availability.opportunities, false);
  assert.equal(dashboard.metrics.totalOpportunities, null);
  assert.deepEqual(dashboard.topOpportunities, []);
});
test('exposes unified recovery diagnostics', async t => {
  const paths = await temporaryStorage(t);

  const dashboard = await getDashboardData(paths);

  assert.equal(
    dashboard.metrics.schedulerLockStatus,
    'unlocked'
  );

  assert.deepEqual(dashboard.recovery, {
    status: 'no-recovery-required',
    candidate: false,
    performed: false
  });
});

test('reports normal scheduler activity safely', async t => {
  const paths = await temporaryStorage(t);

  await withStorageLock(async () => {
    const dashboard = await getDashboardData(paths);

    assert.equal(
      dashboard.metrics.schedulerLockStatus,
      'active'
    );

    assert.equal(dashboard.actionRequired, false);
    assert.equal(dashboard.recovery.candidate, false);
    assert.equal(dashboard.recovery.performed, false);

    assert.equal(
      dashboard.recovery.status,
      'active-execution'
    );

  }, getSchedulerLockTarget(paths.filePath));
});

test('exposes unknown scheduler locks as issues', async t => {
  const paths = await temporaryStorage(t);

  await writeFile(
    `${getSchedulerLockTarget(paths.filePath)}.lock`,
    '{}',
    'utf8'
  );

  const dashboard = await getDashboardData(paths);

  assert.equal(
    dashboard.metrics.schedulerLockStatus,
    'unknown'
  );

  assert.equal(dashboard.status, 'attention-required');
  assert.equal(dashboard.actionRequired, true);
  assert.equal(dashboard.recovery.candidate, false);
  assert.equal(dashboard.recovery.performed, false);

  assert.equal(
    dashboard.recovery.status,
    'manual-investigation-required'
  );
});

test('exposes storage corruption without performing recovery', async t => {
  const paths = await temporaryStorage(t);

  await writeFile(
    paths.filePath,
    '{invalid',
    'utf8'
  );

  const dashboard = await getDashboardData(paths);

  assert.equal(dashboard.actionRequired, true);

  assert.deepEqual(dashboard.recovery, {
    status: 'storage-review-required',
    candidate: false,
    performed: false
  });
});