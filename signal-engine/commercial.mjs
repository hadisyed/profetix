
import { enrichOpportunity } from './enrichment.mjs';
import { estimateValue } from './value.mjs';

// Profetix Unified Commercial Intelligence v0.1

export function assessCommercialOpportunity(
  opportunity,
  financialAssumptions = null
) {
  if (
    !opportunity ||
    typeof opportunity !== 'object' ||
    Array.isArray(opportunity) ||
    !Number.isFinite(opportunity.score) ||
    opportunity.score < 0 ||
    opportunity.score > 100
  ) {
    throw new Error('Invalid qualified opportunity');
  }

  const enrichment = enrichOpportunity({
    company: opportunity.company,
    title: opportunity.title
  });

  if (!enrichment) return null;

  let financialAssessment = null;

  if (financialAssumptions !== null) {
    financialAssessment = estimateValue(
      financialAssumptions
    );
  }

  return {
    version: '0.1.0',

    company: enrichment.company,
    signalTitle: enrichment.signalTitle,

    opportunityScore: opportunity.score,
    solutionFit: enrichment.fit,
    opportunity: enrichment.opportunity,

    potentialPainPoints:
      enrichment.potentialPainPoints,

    proposedSolutions:
      enrichment.proposedSolutions,

    potentialBenefits:
      enrichment.potentialBenefits,

    recommendedOffering:
      enrichment.recommendedOffering,

    expansionOffering:
      enrichment.expansionOffering,

    validationQuestions:
      enrichment.validationQuestions,

    financialStatus:
      financialAssessment === null
        ? 'assumptions-required'
        : 'illustrative-estimate',

    financialAssessment,

    evidenceStatus: 'unverified',
    purchasingIntent: 'unknown',
    recommendationStatus: 'hypothesis',

    evidenceLimitations:
      enrichment.evidenceLimitations,

    manualReviewRequired: true,
    outreachAuthorized: false
  };
}

export function assessCommercialOpportunities(
  opportunities
) {
  if (!Array.isArray(opportunities)) {
    throw new Error('Opportunities must be an array');
  }

  return opportunities
    .map(item => assessCommercialOpportunity(item))
    .filter(item => item !== null)
    .sort(
      (a, b) =>
        b.opportunityScore - a.opportunityScore
    );
}
