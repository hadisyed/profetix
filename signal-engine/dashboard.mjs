import { assessCommercialOpportunity } from './commercial.mjs';
import { getEngineHealth } from './health.mjs';
import { loadExecutionHistory } from './monitor.mjs';
import { loadOpportunities } from './storage.mjs';
import { pathToFileURL } from 'node:url';

// Profetix Operational Dashboard v0.1

const validStatuses = new Set([
  
  'started',
  'succeeded',
  'failed'
]);
function summarizeCommercial(item) {
  if (
    !item.commercial ||
    typeof item.commercial !== 'object' ||
    Array.isArray(item.commercial)
  ) {
    return null;
  }

  try {
    const assessment = assessCommercialOpportunity({
      company: item.company,
      title: item.title,
      score: item.score
    });

    if (!assessment) return null;

    return {
      opportunity: assessment.opportunity,
      solutionFit: assessment.solutionFit,

      potentialPainPoints:
        assessment.potentialPainPoints,

      proposedSolutions:
        assessment.proposedSolutions,

      potentialBenefits:
        assessment.potentialBenefits,

      recommendedOffering:
        assessment.recommendedOffering,

      expansionOffering:
        assessment.expansionOffering,

      validationQuestions:
        assessment.validationQuestions,

      financialStatus: 'assumptions-required',
      financialAssessment: null,

      evidenceStatus: 'unverified',
      purchasingIntent: 'unknown',
      recommendationStatus: 'hypothesis',

      evidenceLimitations:
        assessment.evidenceLimitations,

      manualReviewRequired: true,
      outreachAuthorized: false
    };

  } catch {
    return null;
  }
}

export async function getDashboardData({
  filePath,
  monitorPath,
  limit = 10
} = {}) {
  if (
    !Number.isSafeInteger(limit) ||
    limit < 1 ||
    limit > 100
  ) {
    throw new Error('Invalid dashboard limit');
  }

  const health = await getEngineHealth({
    filePath,
    monitorPath
  });

let recentExecutions = [];
let topOpportunities = [];

let commercialMetrics = {
  totalAssessments: 0,
  awaitingManualReview: 0,
  financialAssumptionsRequired: 0,
  verifiedPurchasingIntent: 0,
  starterKitRecommendations: 0,
  automationToolkitRecommendations: 0,
  customSolutionRecommendations: 0
};

  let historyAvailable = health.monitoring.readable;
  let opportunitiesAvailable = health.storage.readable;

  if (historyAvailable) {
    try {
      const history = await loadExecutionHistory(
        monitorPath
      );

      recentExecutions = history
        .filter(event =>
          event &&
          typeof event.executionId === 'string' &&
          event.executionId.trim() &&
          typeof event.timestamp === 'string' &&
          Number.isFinite(Date.parse(event.timestamp)) &&
          validStatuses.has(event.status)
        )
        .reverse()
        .sort((a, b) =>
          Date.parse(b.timestamp) -
          Date.parse(a.timestamp)
        )
        .slice(0, limit)
        .map(event => {
          const record = {
            executionId: event.executionId,
            timestamp: event.timestamp,
            status: event.status
          };

          for (const field of [
            'durationMs',
            'totalCollected',
            'totalCandidates',
            'totalStored'
          ]) {
            if (
              Number.isSafeInteger(event[field]) &&
              event[field] >= 0
            ) {
              record[field] = event[field];
            }
          }

          return record;
        });

    } catch {
      historyAvailable = false;
    }
  }

  if (opportunitiesAvailable) {
    try {
      const opportunities =
        await loadOpportunities(filePath);

     const assessedOpportunities = opportunities.map(item => ({
  company: item.company,
  jobId: item.jobId,

  title: typeof item.title === 'string'
    ? item.title
    : null,

  score: item.score,

  opportunity:
    typeof item.opportunity === 'string'
      ? item.opportunity
      : null,

  commercial: summarizeCommercial(item),

  status: 'manual review required',
  outreachAuthorized: false
}));

const commercialAssessments =
  assessedOpportunities
    .map(item => item.commercial)
    .filter(Boolean);

commercialMetrics.totalAssessments =
  commercialAssessments.length;

commercialMetrics.awaitingManualReview =
  commercialAssessments.length;

commercialMetrics.financialAssumptionsRequired =
  commercialAssessments.filter(
    item =>
      item.financialStatus === 'assumptions-required'
  ).length;

commercialMetrics.starterKitRecommendations =
  commercialAssessments.filter(
    item => item.recommendedOffering?.tier === 1
  ).length;

commercialMetrics.automationToolkitRecommendations =
  commercialAssessments.filter(
    item => item.recommendedOffering?.tier === 2
  ).length;

commercialMetrics.customSolutionRecommendations =
  commercialAssessments.filter(
    item => item.recommendedOffering?.tier === 3
  ).length;

topOpportunities = assessedOpportunities
  .sort((a, b) => b.score - a.score)
  .slice(0, limit);

    } catch {
      opportunitiesAvailable = false;
    }
  }

  const issues = [...health.issues];

  if (
    health.monitoring.readable &&
    !historyAvailable
  ) {
    issues.push('Dashboard history read failed');
  }

  if (
    health.storage.readable &&
    !opportunitiesAvailable
  ) {
    issues.push('Dashboard opportunity read failed');
  }

  const actionRequired = issues.length > 0;

  return {
    product: 'Profetix Intelligence Control Centre',
    version: '0.1.0',
    generatedAt: new Date().toISOString(),

    status: actionRequired
      ? 'attention-required'
      : health.status,

    actionRequired,
    issues,

    metrics: {
      totalExecutions: historyAvailable
        ? health.monitoring.totalExecutions
        : null,

      successfulExecutions: historyAvailable
        ? health.monitoring.successfulExecutions
        : null,

      failedExecutions: historyAvailable
        ? health.monitoring.failedExecutions
        : null,

      unfinishedExecutions: historyAvailable
        ? health.monitoring.unfinishedExecutions
        : null,

      totalOpportunities: opportunitiesAvailable
        ? health.storage.totalOpportunities
        : null,

      lastSuccessfulExecution: historyAvailable
        ? health.monitoring.lastSuccessfulExecution
        : null,

      lockStatus: health.lock.status,
schedulerLockStatus: health.schedulerLock.status
    },
recovery: {
  status: health.recoveryStatus,
  candidate: health.recoveryCandidate,
  performed: false
},
    availability: {
      history: historyAvailable,
      opportunities: opportunitiesAvailable
    },

    commercialMetrics: opportunitiesAvailable
  ? commercialMetrics
  : null,

recentExecutions,
topOpportunities
  };
}

if (
  process.argv[1] &&
  import.meta.url ===
    pathToFileURL(process.argv[1]).href
) {
  try {
    const dashboard = await getDashboardData();

    console.log(
      JSON.stringify(dashboard, null, 2)
    );

    if (dashboard.actionRequired) {
      process.exitCode = 1;
    }
  } catch {
    console.error(
      'Unable to generate dashboard data'
    );

    process.exitCode = 1;
  }
}
