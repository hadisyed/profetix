
import { getApprovedSources } from './sources.mjs';
import { runPersistentPipeline } from './pipeline.mjs';
import { pathToFileURL } from 'node:url';
import { randomUUID } from 'node:crypto';

// Profetix Autonomous Execution Controller v0.1

export async function runController({
  filePath,
  monitorPath
} = {}) {

  const runId = randomUUID();
  const startedAt = new Date().toISOString();
  const timer = performance.now();

  const sources = getApprovedSources();

  const results = [];

  let successfulSources = 0;
  let failedSources = 0;
  let degradedSources = 0;

  let totalCollected = 0;
  let totalCandidates = 0;

  for (const source of sources) {

    try {

      const result = await runPersistentPipeline(
        source.board,
        source.company,
        filePath,
        monitorPath
      );

      const degraded =
        result.monitoringStatus !== 'complete';

      if (degraded) {
        degradedSources++;
      } else {
        successfulSources++;
      }

      totalCollected += result.totalCollected;
      totalCandidates += result.totalCandidates;

      results.push({
        sourceId: source.id,
        company: source.company,
        status: degraded
          ? 'degraded'
          : 'succeeded',
        executionId: result.executionId,
        totalCollected: result.totalCollected,
        totalCandidates: result.totalCandidates,
        totalStored: result.totalStored,
        monitoringStatus: result.monitoringStatus
      });

    } catch {

      failedSources++;

      results.push({
        sourceId: source.id,
        company: source.company,
        status: 'failed',
        error: 'Source execution failed'
      });

    }
  }

  let status;

  if (sources.length === 0) {
    status = 'no-approved-sources';
  } else if (failedSources === sources.length) {
    status = 'failed';
  } else if (
    failedSources > 0 ||
    degradedSources > 0
  ) {
    status = 'degraded';
  } else {
    status = 'succeeded';
  }

  return {
    product: 'Profetix Execution Controller',
    version: '0.1.0',
    runId,
    startedAt,
    completedAt: new Date().toISOString(),

    durationMs: Math.round(
      performance.now() - timer
    ),

    status,

    actionRequired:
      failedSources > 0 ||
      degradedSources > 0,

    metrics: {
      approvedSources: sources.length,
      successfulSources,
      failedSources,
      degradedSources,
      totalCollected,
      totalCandidates
    },

    results
  };
}

if (
  process.argv[1] &&
  import.meta.url ===
    pathToFileURL(process.argv[1]).href
) {
  try {

    const report = await runController();

    console.log(
      JSON.stringify(report, null, 2)
    );

    if (report.actionRequired) {
      process.exitCode = 1;
    }

  } catch {

    console.error(
      'Unable to complete controller execution'
    );

    process.exitCode = 1;
  }
}
