
import { inspectStorageLock } from './lock.mjs';
import { loadOpportunities } from './storage.mjs';
import { getSchedulerLockTarget } from './scheduler-runtime.mjs';
import { pathToFileURL } from 'node:url';

// Profetix Controlled Recovery v0.1

export async function inspectRecovery({
  filePath
} = {}) {

  const storageLock =
    await inspectStorageLock(filePath);

  const schedulerLock =
    await inspectStorageLock(
      getSchedulerLockTarget(filePath)
    );

  let storageReadable = true;
  let totalOpportunities = null;

  try {
    const records =
      await loadOpportunities(filePath);

    totalOpportunities = records.length;

  } catch {
    storageReadable = false;
  }

  const locks = [
    storageLock,
    schedulerLock
  ];

  const active = locks.some(
    lock => lock.status === 'active'
  );

  const unknown = locks.some(
    lock => lock.status === 'unknown'
  );

  const abandoned = locks.some(
    lock =>
      lock.status === 'potentially-abandoned'
  );

  let status;

  if (!storageReadable) {
    status = 'storage-review-required';

  } else if (active) {
    status = 'active-execution';

  } else if (unknown) {
    status = 'manual-investigation-required';

  } else if (abandoned) {
    status = 'recovery-review-required';

  } else {
    status = 'no-recovery-required';
  }

  return {
    product: 'Profetix Recovery Diagnostics',
    version: '0.1.0',
    checkedAt: new Date().toISOString(),

    status,

    recoveryCandidate:
      storageReadable &&
      !active &&
      !unknown &&
      abandoned,

    recoveryPerformed: false,

    storage: {
      readable: storageReadable,
      totalOpportunities
    },

    locks: {
      storage: storageLock,
      scheduler: schedulerLock
    }
  };
}

if (
  process.argv[1] &&
  import.meta.url ===
    pathToFileURL(process.argv[1]).href
) {
  try {

    const report = await inspectRecovery();

    console.log(
      JSON.stringify(report, null, 2)
    );

    if (
      report.status !== 'no-recovery-required'
    ) {
      process.exitCode = 1;
    }

  } catch {

    console.error(
      'Unable to inspect recovery status'
    );

    process.exitCode = 1;
  }
}
