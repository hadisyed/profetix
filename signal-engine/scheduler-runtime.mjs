
import { runScheduler } from './scheduler.mjs';
import { withStorageLock } from './lock.mjs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

// Profetix Protected Scheduler Runtime v0.1

const defaultPath = fileURLToPath(
  new URL('./data/opportunities.json', import.meta.url)
);

export function getSchedulerLockTarget(
  filePath = defaultPath
) {
  return `${resolve(filePath)}.scheduler`;
}

export async function runProtectedScheduler(
  options = {}
) {
  const lockTarget = getSchedulerLockTarget(
    options.filePath
  );

  return withStorageLock(
    () => runScheduler(options),
    lockTarget
  );
}

if (
  process.argv[1] &&
  import.meta.url ===
    pathToFileURL(process.argv[1]).href
) {
  const shutdown = new AbortController();

  const stop = () => {
    shutdown.abort();
  };

  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);

  try {
    const once = process.argv.includes('--once');

    console.log('Profetix Protected Scheduler');
    console.log('Execution interval: 60 minutes');
    console.log('Press Ctrl+C to stop safely.');

    const summary = await runProtectedScheduler({
      signal: shutdown.signal,
      maxRuns: once ? 1 : Infinity,

      onReport: report => {
        console.log(
          JSON.stringify(report, null, 2)
        );
      }
    });

    console.log(
      JSON.stringify(summary, null, 2)
    );

    if (
      summary.metrics.failedRuns > 0 ||
      summary.metrics.degradedRuns > 0
    ) {
      process.exitCode = 1;
    }

  } catch (error) {

    if (
      error.message ===
      'Storage is locked by another execution'
    ) {
      console.error(
        'Scheduler lock exists. ' +
        'Another instance may be running ' +
        'or controlled recovery may be required.'
      );
    } else {
      console.error(
        'Protected scheduler execution failed'
      );
    }

    process.exitCode = 1;

  } finally {

    process.removeListener('SIGINT', stop);
    process.removeListener('SIGTERM', stop);
  }
}
