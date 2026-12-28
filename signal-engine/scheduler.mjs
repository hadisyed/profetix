
import { runController } from './controller.mjs';
import { pathToFileURL } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

// Profetix Automatic Execution Scheduler v0.1

export async function runScheduler({
  intervalMs = 60 * 60 * 1000,
  maxRuns = Infinity,
  signal,
  filePath,
  monitorPath,
  execute = runController,
  onReport = () => {}
} = {}) {

  if (
    !Number.isSafeInteger(intervalMs) ||
    intervalMs < 1 ||
    intervalMs > 2147483647
  ) {
    throw new Error('Invalid scheduler interval');
  }

  if (
    maxRuns !== Infinity &&
    (!Number.isSafeInteger(maxRuns) || maxRuns < 1)
  ) {
    throw new Error('Invalid scheduler run limit');
  }

  if (
    typeof execute !== 'function' ||
    typeof onReport !== 'function'
  ) {
    throw new Error('Invalid scheduler callback');
  }

  let totalRuns = 0;
  let successfulRuns = 0;
  let failedRuns = 0;
  let degradedRuns = 0;
  let idleRuns = 0;

  while (!signal?.aborted && totalRuns < maxRuns) {

    totalRuns++;

    let report;

    try {

      const result = await execute({
        filePath,
        monitorPath
      });

      switch (result.status) {

        case 'succeeded':
          successfulRuns++;
          break;

        case 'no-approved-sources':
          idleRuns++;
          break;

        case 'degraded':
          degradedRuns++;
          break;

        default:
          failedRuns++;
      }

      report = {
        runNumber: totalRuns,
        timestamp: new Date().toISOString(),
        status: result.status,
        actionRequired: result.actionRequired
      };

    } catch {

      failedRuns++;

      report = {
        runNumber: totalRuns,
        timestamp: new Date().toISOString(),
        status: 'failed',
        actionRequired: true,
        error: 'Scheduled execution failed'
      };
    }

    await onReport(report);

    if (
      signal?.aborted ||
      totalRuns >= maxRuns
    ) {
      break;
    }

    try {
      await sleep(intervalMs, undefined, {
        signal
      });
    } catch (error) {
      if (
        error.name === 'AbortError' &&
        signal?.aborted
      ) {
        break;
      }

      throw error;
    }
  }

  return {
    product: 'Profetix Automatic Scheduler',
    version: '0.1.0',
    status: signal?.aborted
      ? 'stopped'
      : 'completed',

    metrics: {
      totalRuns,
      successfulRuns,
      failedRuns,
      degradedRuns,
      idleRuns
    }
  };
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

    console.log('Profetix Automatic Scheduler');
    console.log('Execution interval: 60 minutes');
    console.log('Press Ctrl+C to stop safely.');

    const summary = await runScheduler({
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

  } catch {

    console.error('Scheduler execution failed');
    process.exitCode = 1;

  } finally {

    process.removeListener('SIGINT', stop);
    process.removeListener('SIGTERM', stop);
  }
}
