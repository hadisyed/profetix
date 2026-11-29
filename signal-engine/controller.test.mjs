
import test, { mock } from 'node:test';
import assert from 'node:assert/strict';

let approvedSources = [];
let calls = [];

let execute = async () => ({
  executionId: 'example-execution',
  totalCollected: 5,
  totalCandidates: 3,
  totalStored: 3,
  monitoringStatus: 'complete'
});

mock.module('./sources.mjs', {
  exports: {
    getApprovedSources: () => approvedSources
  }
});

mock.module('./pipeline.mjs', {
  exports: {
    runPersistentPipeline: async (...args) => {
      calls.push(args);
      return execute(...args);
    }
  }
});

const { runController } =
  await import('./controller.mjs');

const sourceA = {
  id: 'example-a',
  company: 'Example Realty',
  board: 'example-a'
};

const sourceB = {
  id: 'example-b',
  company: 'Example Logistics',
  board: 'example-b'
};

function reset(sources = []) {
  approvedSources = sources;
  calls = [];

  execute = async () => ({
    executionId: 'example-execution',
    totalCollected: 5,
    totalCandidates: 3,
    totalStored: 3,
    monitoringStatus: 'complete'
  });
}

test('completes safely without approved sources', async () => {
  reset();

  const report = await runController();

  assert.equal(report.status, 'no-approved-sources');
  assert.equal(report.actionRequired, false);
  assert.equal(report.metrics.approvedSources, 0);
  assert.equal(calls.length, 0);
  assert.deepEqual(report.results, []);
});

test('executes an approved source successfully', async () => {
  reset([sourceA]);

  const report = await runController();

  assert.equal(report.status, 'succeeded');
  assert.equal(report.actionRequired, false);
  assert.equal(report.metrics.successfulSources, 1);
  assert.equal(report.metrics.totalCollected, 5);
  assert.equal(report.metrics.totalCandidates, 3);
  assert.equal(calls.length, 1);
});

test('coordinates multiple approved sources', async () => {
  reset([sourceA, sourceB]);

  const report = await runController();

  assert.equal(report.status, 'succeeded');
  assert.equal(report.metrics.approvedSources, 2);
  assert.equal(report.metrics.successfulSources, 2);
  assert.equal(report.metrics.totalCollected, 10);
  assert.equal(report.metrics.totalCandidates, 6);
  assert.equal(report.results.length, 2);
});

test('processes sources sequentially', async () => {
  reset([sourceA, sourceB]);

  let active = 0;
  let maximumActive = 0;

  execute = async () => {
    active++;

    maximumActive = Math.max(
      maximumActive, active
    );

    await new Promise(resolve =>
      setTimeout(resolve, 10)
    );

    active--;

    return {
      executionId: 'example-execution',
      totalCollected: 5,
      totalCandidates: 3,
      totalStored: 3,
      monitoringStatus: 'complete'
    };
  };

  await runController();

  assert.equal(maximumActive, 1);

  assert.deepEqual(
    calls.map(call => call[0]),
    ['example-a', 'example-b']
  );
});

test('isolates individual source failures', async () => {
  reset([sourceA, sourceB]);

  execute = async (board) => {
    if (board === 'example-a') {
      throw new Error('Simulated network failure');
    }

    return {
      executionId: 'example-success',
      totalCollected: 5,
      totalCandidates: 3,
      totalStored: 3,
      monitoringStatus: 'complete'
    };
  };

  const report = await runController();

  assert.equal(report.status, 'degraded');
  assert.equal(report.actionRequired, true);
  assert.equal(report.metrics.failedSources, 1);
  assert.equal(report.metrics.successfulSources, 1);
  assert.equal(calls.length, 2);
});

test('reports complete source failure', async () => {
  reset([sourceA, sourceB]);

  execute = async () => {
    throw new Error('Simulated failure');
  };

  const report = await runController();

  assert.equal(report.status, 'failed');
  assert.equal(report.actionRequired, true);
  assert.equal(report.metrics.failedSources, 2);
  assert.equal(report.metrics.successfulSources, 0);
});

test('identifies degraded execution monitoring', async () => {
  reset([sourceA]);

  execute = async () => ({
    executionId: 'example-degraded',
    totalCollected: 5,
    totalCandidates: 3,
    totalStored: 3,
    monitoringStatus: 'degraded'
  });

  const report = await runController();

  assert.equal(report.status, 'degraded');
  assert.equal(report.actionRequired, true);
  assert.equal(report.metrics.degradedSources, 1);
  assert.equal(report.metrics.successfulSources, 0);
});

test('forwards custom storage paths', async () => {
  reset([sourceA]);

  await runController({
    filePath: 'custom-opportunities.json',
    monitorPath: 'custom-executions.jsonl'
  });

  assert.deepEqual(calls[0], [
    'example-a',
    'Example Realty',
    'custom-opportunities.json',
    'custom-executions.jsonl'
  ]);
});

test('conceals sensitive internal error details', async () => {
  reset([sourceA]);

  execute = async () => {
    throw new Error('private-credential-example');
  };

  const report = await runController();

  assert.equal(
    report.results[0].error,
    'Source execution failed'
  );

  assert.equal(
    JSON.stringify(report)
      .includes('private-credential-example'),
    false
  );
});

test('generates unique controller execution IDs', async () => {
  reset();

  const first = await runController();
  const second = await runController();

  assert.notEqual(first.runId, second.runId);
  assert.ok(first.durationMs >= 0);
  assert.ok(second.durationMs >= 0);
});
