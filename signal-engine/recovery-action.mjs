
import {
  rename,
  realpath,
  readFile,
  mkdir
} from 'node:fs/promises';

import {
  dirname,
  basename,
  resolve,
  join
} from 'node:path';

import {
  fileURLToPath,
  pathToFileURL
} from 'node:url';

import { randomUUID } from 'node:crypto';
import { inspectRecovery } from './recovery.mjs';
import { inspectStorageLock } from './lock.mjs';
import { getSchedulerLockTarget } from './scheduler-runtime.mjs';

// Profetix Controlled Recovery Action v0.1

const defaultPath = fileURLToPath(
  new URL('./data/opportunities.json', import.meta.url)
);

export async function performRecovery({
  filePath = defaultPath,
  authorized = false,
  offlineConfirmed = false
} = {}) {

  if (authorized !== true) {
    throw new Error('Explicit recovery authorization required');
  }

  if (offlineConfirmed !== true) {
    throw new Error('Offline maintenance confirmation required');
  }

  const before = await inspectRecovery({ filePath });

  if (!before.recoveryCandidate) {
    return {
      status: before.status,
      recoveryPerformed: false,
      quarantinedLocks: []
    };
  }

  const targets = [
    {
      name: 'storage',
      target: filePath
    },
    {
      name: 'scheduler',
      target: getSchedulerLockTarget(filePath)
    }
  ];

  const quarantinedLocks = [];

  for (const { name, target } of targets) {

    const expected = before.locks[name];

    if (expected.status !== 'potentially-abandoned') {
      continue;
    }

    const absoluteTarget = resolve(target);

    const directory = await realpath(
      dirname(absoluteTarget)
    );

    const lockPath = join(
      directory,
      `${basename(absoluteTarget)}.lock`
    );

    const originalMetadata = await readFile(
      lockPath,
      'utf8'
    );

    const quarantineDirectory = join(
      directory,
      'recovery-quarantine'
    );

    await mkdir(quarantineDirectory, {
      recursive: true
    });

    const quarantinePath = join(
      quarantineDirectory,
      `${basename(lockPath)}.${randomUUID()}.quarantine`
    );

    const current = await inspectRecovery({ filePath });

    if (!current.recoveryCandidate) {
      throw new Error('Recovery eligibility changed');
    }

    const lock = await inspectStorageLock(target);

    if (
      lock.status !== 'potentially-abandoned' ||
      lock.pid !== expected.pid
    ) {
      throw new Error('Lock status changed during recovery');
    }

    const latestMetadata = await readFile(
      lockPath,
      'utf8'
    );

    if (latestMetadata !== originalMetadata) {
      throw new Error('Lock metadata changed during recovery');
    }

    await rename(lockPath, quarantinePath);

    quarantinedLocks.push({
      type: name,
      pid: lock.pid,
      quarantinePath
    });
  }

  const after = await inspectRecovery({ filePath });

  return {
    product: 'Profetix Controlled Recovery',
    version: '0.1.0',
    status: after.status === 'no-recovery-required'
      ? 'recovered'
      : 'review-required',

    recoveryPerformed: quarantinedLocks.length > 0,
    quarantinedLocks,

    storageVerified:
      after.storage.readable &&
      before.storage.totalOpportunities ===
        after.storage.totalOpportunities,

    before,
    after
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {

    const report = await performRecovery({
      authorized: process.argv.includes('--authorize'),
      offlineConfirmed: process.argv.includes('--offline')
    });

    console.log(JSON.stringify(report, null, 2));

    if (
      report.status !== 'recovered' &&
      report.status !== 'no-recovery-required'
    ) {
      process.exitCode = 1;
    }

  } catch (error) {

    console.error(error.message);
    process.exitCode = 1;
  }
}
