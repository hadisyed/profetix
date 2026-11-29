
import test, { mock } from 'node:test';
import assert from 'node:assert/strict';

import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

mock.module('./sources.mjs', {
  exports: {
    getApprovedSources: () => [{
      provider: 'Greenhouse',
      company: 'Example Realty',
      board: 'example',
      endpoint:
        'https://boards-api.greenhouse.io/v1/boards/example/jobs'
    }]
  }
});

const { runPersistentPipeline } =
  await import('./pipeline.mjs');

const { getEngineHealth } =
  await import('./health.mjs');

const { getDashboardData } =
  await import('./dashboard.mjs');

const { loadOpportunities } =
  await import('./storage.mjs');

const { loadExecutionHistory } =
  await import('./monitor.mjs');

test('completes the entire intelligence pipeline', async (t) => {

  const directory = await mkdtemp(
    join(tmpdir(), 'profetix-e2e-')
  );

  t.after(async () => {
    await rm(directory, {
      recursive: true,
      force: true
    });
  });

  const filePath = join(
    directory, 'opportunities.json'
  );

  const monitorPath = join(
    directory, 'executions.jsonl'
  );

  const fetchMock = t.mock.method(
    globalThis,
    'fetch',
    async (url) => {

      assert.equal(
        url,
        'https://boards-api.greenhouse.io/v1/boards/example/jobs'
      );

      return {
        ok: true,
        json: async () => ({
          jobs: [101, 102, 103].map(id => ({
            id,
            title: 'Operations Manager',
            absolute_url:
              `https://example.com/jobs/${id}`,
            updated_at: new Date().toISOString()
          }))
        })
      };
    }
  );

  const result = await runPersistentPipeline(
    'example',
    'Example Realty',
    filePath,
    monitorPath
  );

  assert.equal(fetchMock.mock.callCount(), 1);
  assert.equal(result.totalCollected, 3);
  assert.equal(result.totalCandidates, 3);
  assert.equal(result.totalStored, 3);
  assert.equal(result.monitoringStatus, 'complete');

  const stored = await loadOpportunities(filePath);

  assert.equal(stored.length, 3);

  for (const item of stored) {
    assert.equal(item.outreachAuthorized, false);
    assert.equal(item.status, 'manual review required');
  }

  const history = await loadExecutionHistory(
    monitorPath
  );

  assert.equal(history.length, 2);
  assert.equal(history[0].status, 'started');
  assert.equal(history[1].status, 'succeeded');

  assert.equal(
    history[0].executionId,
    history[1].executionId
  );

  const health = await getEngineHealth({
    filePath,
    monitorPath
  });

  assert.equal(health.status, 'healthy');
  assert.equal(health.actionRequired, false);
  assert.equal(health.lock.status, 'unlocked');

  const dashboard = await getDashboardData({
    filePath,
    monitorPath
  });

  assert.equal(dashboard.status, 'healthy');
  assert.equal(dashboard.actionRequired, false);

  assert.equal(
    dashboard.metrics.totalExecutions, 1
  );

  assert.equal(
    dashboard.metrics.successfulExecutions, 1
  );

  assert.equal(
    dashboard.metrics.failedExecutions, 0
  );

  assert.equal(
    dashboard.metrics.unfinishedExecutions, 0
  );

  assert.equal(
    dashboard.metrics.totalOpportunities, 3
  );

  assert.equal(dashboard.topOpportunities.length, 3);

  assert.deepEqual(dashboard.issues, []);

  console.log(
    'Controlled end-to-end dashboard:',
    JSON.stringify(dashboard, null, 2)
  );
});
