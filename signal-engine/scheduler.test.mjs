
import test from 'node:test';
import assert from 'node:assert/strict';
import { runScheduler } from './scheduler.mjs';

const success = async () => ({
  status: 'succeeded',
  actionRequired: false
});

test('completes a single scheduled execution', async () => {
  const result = await runScheduler({
    maxRuns: 1,
    execute: success
  });

  assert.equal(result.status, 'completed');
  assert.equal(result.metrics.totalRuns, 1);
  assert.equal(result.metrics.successfulRuns, 1);
});

test('executes multiple scheduled cycles', async () => {
  const result = await runScheduler({
    intervalMs: 1,
    maxRuns: 3,
    execute: success
  });

  assert.equal(result.metrics.totalRuns, 3);
  assert.equal(result.metrics.successfulRuns, 3);
});

test('prevents overlapping executions', async () => {
  let active = 0;
  let maximum = 0;

  await runScheduler({
    intervalMs: 1,
    maxRuns: 3,

    execute: async () => {
      active++;
      maximum = Math.max(maximum, active);

      await new Promise(resolve =>
        setTimeout(resolve, 5)
      );

      active--;

      return {
        status: 'succeeded',
        actionRequired: false
      };
    }
  });

  assert.equal(maximum, 1);
});

test('handles idle executions safely', async () => {
  const result = await runScheduler({
    maxRuns: 1,

    execute: async () => ({
      status: 'no-approved-sources',
      actionRequired: false
    })
  });

  assert.equal(result.metrics.idleRuns, 1);
  assert.equal(result.metrics.failedRuns, 0);
});

test('records degraded executions', async () => {
  const result = await runScheduler({
    maxRuns: 1,

    execute: async () => ({
      status: 'degraded',
      actionRequired: true
    })
  });

  assert.equal(result.metrics.degradedRuns, 1);
});

test('records reported execution failures', async () => {
  const result = await runScheduler({
    maxRuns: 1,

    execute: async () => ({
      status: 'failed',
      actionRequired: true
    })
  });

  assert.equal(result.metrics.failedRuns, 1);
});

test('continues after an execution exception', async () => {
  let attempts = 0;

  const result = await runScheduler({
    intervalMs: 1,
    maxRuns: 2,

    execute: async () => {
      attempts++;

      if (attempts === 1) {
        throw new Error('Simulated failure');
      }

      return success();
    }
  });

  assert.equal(result.metrics.failedRuns, 1);
  assert.equal(result.metrics.successfulRuns, 1);
});

test('supports graceful shutdown', async () => {
  const shutdown = new AbortController();

  const result = await runScheduler({
    signal: shutdown.signal,
    execute: success,

    onReport: () => {
      shutdown.abort();
    }
  });

  assert.equal(result.status, 'stopped');
  assert.equal(result.metrics.totalRuns, 1);
});

test('does not execute when already aborted', async () => {
  const shutdown = new AbortController();

  shutdown.abort();

  const result = await runScheduler({
    signal: shutdown.signal,
    execute: success
  });

  assert.equal(result.status, 'stopped');
  assert.equal(result.metrics.totalRuns, 0);
});

test('interrupts the waiting interval on shutdown', async () => {
  const shutdown = new AbortController();

  const result = await runScheduler({
    intervalMs: 60000,
    signal: shutdown.signal,
    execute: success,

    onReport: () => {
      setTimeout(() => shutdown.abort(), 10);
    }
  });

  assert.equal(result.status, 'stopped');
  assert.equal(result.metrics.totalRuns, 1);
});

test('rejects invalid scheduler intervals', async () => {
  for (const intervalMs of [0, -1, 1.5, Infinity]) {
    await assert.rejects(
      runScheduler({ intervalMs }),
      /Invalid scheduler interval/
    );
  }
});

test('rejects invalid scheduler run limits', async () => {
  for (const maxRuns of [0, -1, 1.5]) {
    await assert.rejects(
      runScheduler({ maxRuns }),
      /Invalid scheduler run limit/
    );
  }
});

test('forwards custom storage paths', async () => {
  await runScheduler({
    maxRuns: 1,
    filePath: 'custom-opportunities.json',
    monitorPath: 'custom-executions.jsonl',

    execute: async options => {
      assert.equal(
        options.filePath,
        'custom-opportunities.json'
      );

      assert.equal(
        options.monitorPath,
        'custom-executions.jsonl'
      );

      return success();
    }
  });
});

test('conceals sensitive execution errors', async () => {
  const reports = [];

  await runScheduler({
    maxRuns: 1,

    execute: async () => {
      throw new Error('Sensitive internal information');
    },

    onReport: report => {
      reports.push(report);
    }
  });

  assert.equal(reports[0].status, 'failed');
  assert.equal(reports[0].actionRequired, true);

  assert.equal(
    reports[0].error,
    'Scheduled execution failed'
  );

  assert.ok(
    !JSON.stringify(reports).includes(
      'Sensitive internal information'
    )
  );
});
