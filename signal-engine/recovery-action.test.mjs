
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  mkdtemp,
  writeFile,
  readFile,
  rm,
  access
} from 'node:fs/promises';

import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { performRecovery } from './recovery-action.mjs';
import { inspectRecovery } from './recovery.mjs';
import { getSchedulerLockTarget } from './scheduler-runtime.mjs';

// Profetix Controlled Recovery Safety Tests

async function fixture(t) {
  const directory = await mkdtemp(
    join(tmpdir(), 'profetix-recovery-')
  );

  t.after(async () => {
    await rm(directory, {
      recursive: true,
      force: true
    });
  });

  const filePath = join(
    directory,
    'opportunities.json'
  );

  await writeFile(filePath, '[]', 'utf8');

  return {
    filePath,
    storageLock: `${filePath}.lock`,
    schedulerLock:
      `${getSchedulerLockTarget(filePath)}.lock`
  };
}

async function writeLock(path, pid) {
  await writeFile(
    path,
    JSON.stringify({
      pid,
      createdAt: new Date().toISOString()
    }),
    'utf8'
  );
}

function abandonedPid() {
  for (let pid = 2147483647; pid > 2147483547; pid--) {
    try {
      process.kill(pid, 0);
    } catch (error) {
      if (error.code === 'ESRCH') {
        return pid;
      }
    }
  }

  throw new Error('Unable to identify an unused PID');
}

const permissions = {
  authorized: true,
  offlineConfirmed: true
};

test('refuses unauthorized recovery', async (t) => {
  const { filePath } = await fixture(t);

  await assert.rejects(
    performRecovery({ filePath }),
    /Explicit recovery authorization required/
  );
});

test('requires offline confirmation', async (t) => {
  const { filePath } = await fixture(t);

  await assert.rejects(
    performRecovery({
      filePath,
      authorized: true
    }),
    /Offline maintenance confirmation required/
  );
});

test('does nothing when recovery is unnecessary', async (t) => {
  const { filePath } = await fixture(t);

  const result = await performRecovery({
    filePath,
    ...permissions
  });

  assert.equal(result.status, 'no-recovery-required');
  assert.equal(result.recoveryPerformed, false);
  assert.deepEqual(result.quarantinedLocks, []);
});

test('preserves an active storage lock', async (t) => {
  const { filePath, storageLock } = await fixture(t);

  await writeLock(storageLock, process.pid);

  const before = await readFile(storageLock, 'utf8');

  const result = await performRecovery({
    filePath,
    ...permissions
  });

  assert.equal(result.status, 'active-execution');
  assert.equal(result.recoveryPerformed, false);
  assert.equal(
    await readFile(storageLock, 'utf8'),
    before
  );
});

test('preserves corrupted lock metadata', async (t) => {
  const { filePath, storageLock } = await fixture(t);

  await writeFile(storageLock, 'invalid-json', 'utf8');

  const result = await performRecovery({
    filePath,
    ...permissions
  });

  assert.equal(
    result.status,
    'manual-investigation-required'
  );

  assert.equal(result.recoveryPerformed, false);

  assert.equal(
    await readFile(storageLock, 'utf8'),
    'invalid-json'
  );
});

test('refuses recovery when storage is corrupted', async (t) => {
  const { filePath, storageLock } = await fixture(t);

  await writeFile(filePath, 'invalid-json', 'utf8');
  await writeLock(storageLock, abandonedPid());

  const result = await performRecovery({
    filePath,
    ...permissions
  });

  assert.equal(result.status, 'storage-review-required');
  assert.equal(result.recoveryPerformed, false);

  await access(storageLock);
});

test('quarantines an abandoned storage lock', async (t) => {
  const { filePath, storageLock } = await fixture(t);

  await writeLock(storageLock, abandonedPid());

  const metadata = await readFile(storageLock, 'utf8');

  const result = await performRecovery({
    filePath,
    ...permissions
  });

  assert.equal(result.status, 'recovered');
  assert.equal(result.recoveryPerformed, true);
  assert.equal(result.storageVerified, true);
  assert.equal(result.quarantinedLocks.length, 1);

  await assert.rejects(
    access(storageLock),
    { code: 'ENOENT' }
  );

  assert.equal(
    await readFile(
      result.quarantinedLocks[0].quarantinePath,
      'utf8'
    ),
    metadata
  );
});

test('quarantines an abandoned scheduler lock', async (t) => {
  const { filePath, schedulerLock } = await fixture(t);

  await writeLock(schedulerLock, abandonedPid());

  const result = await performRecovery({
    filePath,
    ...permissions
  });

  assert.equal(result.status, 'recovered');
  assert.equal(result.recoveryPerformed, true);
  assert.equal(result.quarantinedLocks.length, 1);

  assert.equal(
    result.quarantinedLocks[0].type,
    'scheduler'
  );

  await assert.rejects(
    access(schedulerLock),
    { code: 'ENOENT' }
  );
});

test('recovers both abandoned locks', async (t) => {
  const {
    filePath,
    storageLock,
    schedulerLock
  } = await fixture(t);

  await writeLock(storageLock, abandonedPid());
  await writeLock(schedulerLock, abandonedPid());

  const result = await performRecovery({
    filePath,
    ...permissions
  });

  assert.equal(result.status, 'recovered');
  assert.equal(result.quarantinedLocks.length, 2);

  const after = await inspectRecovery({ filePath });

  assert.equal(after.status, 'no-recovery-required');
});

test('active scheduler prevents storage recovery', async (t) => {
  const {
    filePath,
    storageLock,
    schedulerLock
  } = await fixture(t);

  await writeLock(storageLock, abandonedPid());
  await writeLock(schedulerLock, process.pid);

  const result = await performRecovery({
    filePath,
    ...permissions
  });

  assert.equal(result.status, 'active-execution');
  assert.equal(result.recoveryPerformed, false);

  await access(storageLock);
  await access(schedulerLock);
});

test('preserves opportunity data byte for byte', async (t) => {
  const { filePath, storageLock } = await fixture(t);

  const records = [
    {
      company: 'Example Business',
      jobId: 101,
      score: 85
    },
    {
      company: 'Example Agency',
      jobId: 102,
      score: 70
    }
  ];

  await writeFile(
    filePath,
    JSON.stringify(records, null, 2),
    'utf8'
  );

  const before = await readFile(filePath);

  await writeLock(storageLock, abandonedPid());

  const result = await performRecovery({
    filePath,
    ...permissions
  });

  const after = await readFile(filePath);

  assert.equal(result.status, 'recovered');
  assert.equal(result.storageVerified, true);
  assert.deepEqual(after, before);
});

test('repeated recovery is harmless', async (t) => {
  const { filePath, storageLock } = await fixture(t);

  await writeLock(storageLock, abandonedPid());

  const first = await performRecovery({
    filePath,
    ...permissions
  });

  const second = await performRecovery({
    filePath,
    ...permissions
  });

  assert.equal(first.status, 'recovered');
  assert.equal(second.status, 'no-recovery-required');
  assert.equal(second.recoveryPerformed, false);
});
