
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

import {
  mkdtemp,
  rm,
  readFile,
  writeFile
} from 'node:fs/promises';

import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  runProtectedScheduler,
  getSchedulerLockTarget
} from './scheduler-runtime.mjs';

import {
  inspectStorageLock
} from './lock.mjs';

test('isolates independent processes and detects abandoned locks',
  { timeout: 15000 },
  async t => {

    const directory = await mkdtemp(
      join(tmpdir(), 'profetix-process-')
    );

    const filePath = join(
      directory,
      'opportunities.json'
    );

    const originalData = '[]';

    await writeFile(filePath, originalData);

    const runtimeUrl = new URL(
      './scheduler-runtime.mjs',
      import.meta.url
    ).href;

    const childCode = `
      import {
        runProtectedScheduler
      } from ${JSON.stringify(runtimeUrl)};

      await runProtectedScheduler({
        filePath: process.argv[1],
        maxRuns: 1,

        execute: async () => {
          console.log('LOCK_ACQUIRED');

          await new Promise(resolve => {
            setInterval(() => {}, 1000);
          });
        }
      });
    `;

    const child = spawn(
      process.execPath,
      [
        '--input-type=module',
        '-e',
        childCode,
        filePath
      ],
      {
        stdio: ['ignore', 'pipe', 'pipe']
      }
    );

    const exited = once(child, 'exit');

    t.after(async () => {
      if (
        child.exitCode === null &&
        child.signalCode === null
      ) {
        child.kill('SIGKILL');
        await exited;
      }

      await rm(directory, {
        recursive: true,
        force: true
      });
    });

    await new Promise((resolve, reject) => {
      let output = '';

      const timer = setTimeout(() => {
        reject(new Error('Child startup timed out'));
      }, 5000);

      child.stdout.on('data', chunk => {
        output += chunk.toString();

        if (output.includes('LOCK_ACQUIRED')) {
          clearTimeout(timer);
          resolve();
        }
      });

      child.once('error', error => {
        clearTimeout(timer);
        reject(error);
      });

      child.once('exit', () => {
        clearTimeout(timer);
        reject(new Error('Child exited unexpectedly'));
      });
    });

    const lockTarget =
      getSchedulerLockTarget(filePath);

    const active =
      await inspectStorageLock(lockTarget);

    assert.equal(active.status, 'active');
    assert.equal(active.pid, child.pid);

    await assert.rejects(
      runProtectedScheduler({
        filePath,
        maxRuns: 1
      }),
      /Storage is locked by another execution/
    );

    child.kill('SIGKILL');

    await exited;

    const abandoned =
      await inspectStorageLock(lockTarget);

    assert.equal(
      abandoned.status,
      'potentially-abandoned'
    );

    assert.equal(
      await readFile(filePath, 'utf8'),
      originalData
    );

    await assert.rejects(
      runProtectedScheduler({
        filePath,
        maxRuns: 1
      }),
      /Storage is locked by another execution/
    );
  }
);
