
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

import {
  mkdtemp,
  writeFile,
  readFile,
  rm
} from 'node:fs/promises';

import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { inspectRecovery } from './recovery.mjs';
import { withStorageLock } from './lock.mjs';
import {
  getSchedulerLockTarget
} from './scheduler-runtime.mjs';

async function temporaryStorage(t) {
  const directory = await mkdtemp(
    join(tmpdir(), 'profetix-recovery-')
  );

  t.after(async () => {
    await rm(directory, {
      recursive: true,
      force: true
    });
  });

  return join(directory, 'opportunities.json');
}

test('reports normal unlocked storage', async t => {
  const filePath = await temporaryStorage(t);

  const report = await inspectRecovery({ filePath });

  assert.equal(report.status, 'no-recovery-required');
  assert.equal(report.recoveryCandidate, false);
  assert.equal(report.recoveryPerformed, false);
});

test('reports empty storage safely', async t => {
  const filePath = await temporaryStorage(t);

  const report = await inspectRecovery({ filePath });

  assert.equal(report.storage.readable, true);
  assert.equal(report.storage.totalOpportunities, 0);
});

test('reports active storage execution', async t => {
  const filePath = await temporaryStorage(t);

  await withStorageLock(async () => {
    const report = await inspectRecovery({ filePath });

    assert.equal(report.status, 'active-execution');
    assert.equal(report.recoveryCandidate, false);
    assert.equal(report.locks.storage.status, 'active');
  }, filePath);
});

test('reports active scheduler execution', async t => {
  const filePath = await temporaryStorage(t);

  await withStorageLock(async () => {
    const report = await inspectRecovery({ filePath });

    assert.equal(report.status, 'active-execution');
    assert.equal(report.recoveryCandidate, false);
    assert.equal(report.locks.scheduler.status, 'active');
  }, getSchedulerLockTarget(filePath));
});

test('detects corrupted storage', async t => {
  const filePath = await temporaryStorage(t);

  await writeFile(filePath, '{invalid', 'utf8');

  const report = await inspectRecovery({ filePath });

  assert.equal(report.status, 'storage-review-required');
  assert.equal(report.storage.readable, false);
  assert.equal(report.recoveryCandidate, false);
});

test('detects unknown storage lock', async t => {
  const filePath = await temporaryStorage(t);

  await writeFile(`${filePath}.lock`, '{}', 'utf8');

  const report = await inspectRecovery({ filePath });

  assert.equal(
    report.status,
    'manual-investigation-required'
  );

  assert.equal(report.recoveryCandidate, false);
});

test('detects unknown scheduler lock', async t => {
  const filePath = await temporaryStorage(t);

  await writeFile(
    `${getSchedulerLockTarget(filePath)}.lock`,
    '{}',
    'utf8'
  );

  const report = await inspectRecovery({ filePath });

  assert.equal(
    report.status,
    'manual-investigation-required'
  );

  assert.equal(report.recoveryCandidate, false);
});

test('preserves existing lock metadata', async t => {
  const filePath = await temporaryStorage(t);
  const lockPath = `${filePath}.lock`;

  const original = JSON.stringify({
    pid: process.pid,
    createdAt: new Date().toISOString()
  });

  await writeFile(lockPath, original, 'utf8');

  const report = await inspectRecovery({ filePath });

  assert.equal(report.recoveryPerformed, false);
  assert.equal(
    await readFile(lockPath, 'utf8'),
    original
  );
});

test('preserves existing opportunity records', async t => {
  const filePath = await temporaryStorage(t);

  const original = JSON.stringify([
    {
      company: 'Example Realty',
      jobId: 1,
      score: 45
    }
  ]);

  await writeFile(filePath, original, 'utf8');

  const report = await inspectRecovery({ filePath });

  assert.equal(report.storage.totalOpportunities, 1);
  assert.equal(report.recoveryPerformed, false);

  assert.equal(
    await readFile(filePath, 'utf8'),
    original
  );
});

test('prioritizes corrupted storage over active locks', async t => {
  const filePath = await temporaryStorage(t);

  await writeFile(filePath, '{invalid', 'utf8');

  await withStorageLock(async () => {
    const report = await inspectRecovery({ filePath });

    assert.equal(
      report.status,
      'storage-review-required'
    );

    assert.equal(report.recoveryCandidate, false);
  }, filePath);
});
test('identifies abandoned locks as recovery candidates', {
  timeout: 10000
}, async t => {

  const filePath = await temporaryStorage(t);
  const lockPath = `${filePath}.lock`;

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

  const original = JSON.stringify({
    pid: child.pid,
    createdAt: new Date().toISOString()
  });

  await writeFile(lockPath, original, 'utf8');

  const active = await inspectRecovery({
    filePath
  });

  assert.equal(active.status, 'active-execution');
  assert.equal(active.recoveryCandidate, false);

  child.kill();
  await exited;

  const abandoned = await inspectRecovery({
    filePath
  });

  assert.equal(
    abandoned.status,
    'recovery-review-required'
  );

  assert.equal(abandoned.recoveryCandidate, true);
  assert.equal(abandoned.recoveryPerformed, false);

  assert.equal(
    abandoned.locks.storage.status,
    'potentially-abandoned'
  );

  assert.equal(
    await readFile(lockPath, 'utf8'),
    original
  );
});