
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  mkdtemp,
  rm,
  access
} from 'node:fs/promises';

import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  runProtectedScheduler,
  getSchedulerLockTarget
} from './scheduler-runtime.mjs';

async function temporaryStorage(t) {
  const directory = await mkdtemp(
    join(tmpdir(), 'profetix-runtime-')
  );

  t.after(async () => {
    await rm(directory, {
      recursive: true,
      force: true
    });
  });

  return join(directory, 'opportunities.json');
}

const idle = async () => ({
  status: 'no-approved-sources',
  actionRequired: false
});

test('uses a separate scheduler lock', async t => {
  const filePath = await temporaryStorage(t);

  assert.equal(
    getSchedulerLockTarget(filePath),
    `${filePath}.scheduler`
  );
});

test('completes a protected execution', async t => {
  const filePath = await temporaryStorage(t);

  const result = await runProtectedScheduler({
    filePath,
    maxRuns: 1,
    execute: idle
  });

  assert.equal(result.status, 'completed');
  assert.equal(result.metrics.totalRuns, 1);
  assert.equal(result.metrics.idleRuns, 1);
});

test('releases lock after completion', async t => {
  const filePath = await temporaryStorage(t);

  await runProtectedScheduler({
    filePath,
    maxRuns: 1,
    execute: idle
  });

  await assert.rejects(
    access(`${filePath}.scheduler.lock`),
    { code: 'ENOENT' }
  );
});

test('rejects a competing scheduler', async t => {
  const filePath = await temporaryStorage(t);

  let release;
  let notifyStarted;

  const gate = new Promise(resolve => {
    release = resolve;
  });

  const started = new Promise(resolve => {
    notifyStarted = resolve;
  });

  const first = runProtectedScheduler({
    filePath,
    maxRuns: 1,

    execute: async () => {
      notifyStarted();
      await gate;
      return idle();
    }
  });

  try {
    await Promise.race([
      started,
      first.then(() => {
        throw new Error('Scheduler ended prematurely');
      })
    ]);

    await assert.rejects(
      runProtectedScheduler({
        filePath,
        maxRuns: 1,
        execute: idle
      }),
      /Storage is locked by another execution/
    );

  } finally {
    release();
    await first;
  }
});

test('permits restart after lock release', async t => {
  const filePath = await temporaryStorage(t);

  for (let i = 0; i < 2; i++) {
    const result = await runProtectedScheduler({
      filePath,
      maxRuns: 1,
      execute: idle
    });

    assert.equal(result.status, 'completed');
  }
});

test('releases lock after callback failure', async t => {
  const filePath = await temporaryStorage(t);

  await assert.rejects(
    runProtectedScheduler({
      filePath,
      maxRuns: 1,
      execute: idle,

      onReport: () => {
        throw new Error('Simulated callback failure');
      }
    }),
    /Simulated callback failure/
  );

  await assert.rejects(
    access(`${filePath}.scheduler.lock`),
    { code: 'ENOENT' }
  );
});

test('releases lock after graceful shutdown', async t => {
  const filePath = await temporaryStorage(t);
  const shutdown = new AbortController();

  const result = await runProtectedScheduler({
    filePath,
    signal: shutdown.signal,
    execute: idle,

    onReport: () => {
      shutdown.abort();
    }
  });

  assert.equal(result.status, 'stopped');

  await assert.rejects(
    access(`${filePath}.scheduler.lock`),
    { code: 'ENOENT' }
  );
});
