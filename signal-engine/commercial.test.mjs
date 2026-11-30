
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  assessCommercialOpportunity,
  assessCommercialOpportunities
} from './commercial.mjs';

// Profetix Unified Commercial Intelligence Tests

function opportunity(overrides = {}) {
  return {
    company: 'Example Real Estate Agency',
    title: 'Administrative Coordinator',
    score: 55,
    ...overrides
  };
}

function assumptions(overrides = {}) {
  return {
    weeklyHours: 20,
    hourlyCost: 35,
    reductionPercent: 50,
    implementationCost: 199,
    monthlyOperatingCost: 0,
    workingWeeks: 52,
    ...overrides
  };
}

test('generates a unified commercial assessment', () => {
  const result = assessCommercialOpportunity(
    opportunity()
  );

  assert.equal(result.opportunityScore, 55);
  assert.equal(result.solutionFit, 25);

  assert.equal(
    result.opportunity,
    'Administrative automation'
  );
});

test('recommends the correct commercial offering', () => {
  const result = assessCommercialOpportunity(
    opportunity()
  );

  assert.deepEqual(result.recommendedOffering, {
    tier: 2,
    name: 'AI Automation Toolkit',
    priceCAD: 199
  });
});

test('includes custom solution expansion', () => {
  const result = assessCommercialOpportunity(
    opportunity()
  );

  assert.equal(result.expansionOffering.tier, 3);
  assert.equal(result.expansionOffering.priceCAD, null);
});

test('does not invent financial assumptions', () => {
  const result = assessCommercialOpportunity(
    opportunity()
  );

  assert.equal(
    result.financialStatus,
    'assumptions-required'
  );

  assert.equal(result.financialAssessment, null);
});

test('calculates value using explicit assumptions', () => {
  const result = assessCommercialOpportunity(
    opportunity(),
    assumptions()
  );

  assert.equal(
    result.financialStatus,
    'illustrative-estimate'
  );

  assert.equal(
    result.financialAssessment.productivity
      .annualProductivityValue,
    18200
  );

  assert.equal(
    result.financialAssessment.productivity
      .annualHoursReclaimed,
    520
  );
});

test('preserves financial safeguards', () => {
  const result = assessCommercialOpportunity(
    opportunity(),
    assumptions()
  );

  const safeguards =
    result.financialAssessment.safeguards;

  assert.equal(safeguards.guaranteedSavings, false);
  assert.equal(safeguards.cashSavingsVerified, false);
  assert.equal(safeguards.customerValidationRequired, true);
});

test('rejects invalid financial assumptions', () => {
  assert.throws(
    () => assessCommercialOpportunity(
      opportunity(),
      assumptions({ reductionPercent: 150 })
    ),
    /Invalid financial input/
  );
});

test('identifies negative economic value', () => {
  const result = assessCommercialOpportunity(
    opportunity(),
    assumptions({ implementationCost: 25000 })
  );

  assert.equal(
    result.financialAssessment.financialAssessment
      .firstYearNetValue,
    -6800
  );

  assert.equal(
    result.financialAssessment.financialAssessment
      .positiveFirstYearValue,
    false
  );
});

test('preserves unverified evidence status', () => {
  const result = assessCommercialOpportunity(
    opportunity()
  );

  assert.equal(result.evidenceStatus, 'unverified');
  assert.equal(result.purchasingIntent, 'unknown');
  assert.equal(result.recommendationStatus, 'hypothesis');
});

test('requires manual review regardless of input flags', () => {
  const result = assessCommercialOpportunity(
    opportunity({
      outreachAuthorized: true,
      manualReviewRequired: false,
      purchasingIntent: 'confirmed'
    })
  );

  assert.equal(result.manualReviewRequired, true);
  assert.equal(result.outreachAuthorized, false);
  assert.equal(result.purchasingIntent, 'unknown');
});

test('includes commercial validation questions', () => {
  const result = assessCommercialOpportunity(
    opportunity()
  );

  assert.ok(result.validationQuestions.length > 0);
  assert.ok(result.evidenceLimitations.length > 0);
  assert.ok(result.potentialPainPoints.length > 0);
  assert.ok(result.proposedSolutions.length > 0);
});

test('ignores unrelated opportunities', () => {
  const result = assessCommercialOpportunity(
    opportunity({ title: 'Mechanical Engineer' })
  );

  assert.equal(result, null);
});

test('rejects invalid qualified opportunities', () => {
  const invalid = [
    null,
    undefined,
    [],
    {},
    opportunity({ score: -1 }),
    opportunity({ score: 101 }),
    opportunity({ score: NaN }),
    opportunity({ score: Infinity }),
    opportunity({ score: '55' })
  ];

  for (const item of invalid) {
    assert.throws(
      () => assessCommercialOpportunity(item),
      /Invalid qualified opportunity/
    );
  }
});

test('rejects invalid company and title information', () => {
  assert.throws(
    () => assessCommercialOpportunity(
      opportunity({ company: '' })
    ),
    /Invalid business signal/
  );

  assert.throws(
    () => assessCommercialOpportunity(
      opportunity({ title: '' })
    ),
    /Invalid business signal/
  );
});

test('ranks commercial assessments by opportunity score', () => {
  const results = assessCommercialOpportunities([
    opportunity({
      title: 'Operations Manager',
      score: 40
    }),
    opportunity({
      title: 'Marketing Manager',
      score: 45
    }),
    opportunity({ score: 55 })
  ]);

  assert.deepEqual(
    results.map(item => item.opportunityScore),
    [55, 45, 40]
  );
});

test('filters unrelated opportunities from collections', () => {
  const results = assessCommercialOpportunities([
    opportunity(),
    opportunity({ title: 'Mechanical Engineer' })
  ]);

  assert.equal(results.length, 1);
});

test('does not generate financial estimates in batch mode', () => {
  const results = assessCommercialOpportunities([
    opportunity(),
    opportunity({ title: 'Marketing Manager' })
  ]);

  for (const result of results) {
    assert.equal(result.financialAssessment, null);
    assert.equal(
      result.financialStatus,
      'assumptions-required'
    );
  }
});

test('handles empty opportunity collections', () => {
  assert.deepEqual(
    assessCommercialOpportunities([]),
    []
  );
});

test('rejects invalid opportunity collections', () => {
  assert.throws(
    () => assessCommercialOpportunities(null),
    /Opportunities must be an array/
  );
});

test('does not mutate supplied inputs', () => {
  const input = Object.freeze(opportunity());
  const financial = Object.freeze(assumptions());

  assessCommercialOpportunity(input, financial);

  assert.deepEqual(input, opportunity());
  assert.deepEqual(financial, assumptions());
});
