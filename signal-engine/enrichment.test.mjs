
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  enrichOpportunity,
  enrichOpportunities
} from './enrichment.mjs';

// Profetix Commercial Intelligence Tests

function signal(title, company = 'Example Business') {
  return { company, title };
}

test('identifies administrative automation opportunities', () => {
  const result = enrichOpportunity(
    signal('Administrative Coordinator')
  );

  assert.equal(
    result.opportunity,
    'Administrative automation'
  );

  assert.equal(result.fit, 25);
});

test('identifies customer support opportunities', () => {
  const result = enrichOpportunity(
    signal('Customer Support Specialist')
  );

  assert.equal(
    result.opportunity,
    'Customer support automation'
  );

  assert.equal(result.fit, 20);
});

test('identifies marketing opportunities', () => {
  const result = enrichOpportunity(
    signal('Marketing Manager')
  );

  assert.equal(
    result.opportunity,
    'Marketing automation'
  );

  assert.equal(result.fit, 15);
});

test('identifies workflow automation opportunities', () => {
  const result = enrichOpportunity(
    signal('Operations Manager')
  );

  assert.equal(
    result.opportunity,
    'Workflow automation'
  );

  assert.equal(result.fit, 10);
});

test('ignores unrelated business signals', () => {
  const result = enrichOpportunity(
    signal('Mechanical Engineer')
  );

  assert.equal(result, null);
});

test('recommends the automation toolkit', () => {
  const result = enrichOpportunity(
    signal('Data Entry Specialist')
  );

  assert.deepEqual(result.recommendedOffering, {
    tier: 2,
    name: 'AI Automation Toolkit',
    priceCAD: 199
  });
});

test('recommends the starter kit for marketing', () => {
  const result = enrichOpportunity(
    signal('Content Specialist')
  );

  assert.deepEqual(result.recommendedOffering, {
    tier: 1,
    name: 'AI Business Starter Kit',
    priceCAD: 49
  });
});

test('includes custom solution expansion opportunity', () => {
  const result = enrichOpportunity(
    signal('Office Assistant')
  );

  assert.deepEqual(result.expansionOffering, {
    tier: 3,
    name: 'Custom Intelligent Solutions',
    priceCAD: null
  });
});

test('generates commercial validation information', () => {
  const result = enrichOpportunity(
    signal('Administrative Assistant')
  );

  assert.ok(result.potentialPainPoints.length > 0);
  assert.ok(result.proposedSolutions.length > 0);
  assert.ok(result.potentialBenefits.length > 0);
  assert.ok(result.validationQuestions.length > 0);
  assert.ok(result.evidenceLimitations.length > 0);
});

test('does not claim verified purchasing intent', () => {
  const result = enrichOpportunity(
    signal('Operations Manager')
  );

  assert.equal(result.evidenceStatus, 'unverified');
  assert.equal(result.purchasingIntent, 'unknown');
  assert.equal(result.recommendationStatus, 'hypothesis');
});

test('requires manual review and prohibits outreach', () => {
  const result = enrichOpportunity({
    ...signal('Marketing Manager'),
    outreachAuthorized: true,
    manualReviewRequired: false
  });

  assert.equal(result.manualReviewRequired, true);
  assert.equal(result.outreachAuthorized, false);
});

test('rejects invalid business signals', () => {
  const invalidSignals = [
    null,
    undefined,
    [],
    {},
    'invalid',
    { company: '', title: 'Marketing Manager' },
    { company: 'Example Business', title: '' },
    { company: 123, title: 'Marketing Manager' },
    { company: 'Example Business', title: 123 }
  ];

  for (const invalid of invalidSignals) {
    assert.throws(
      () => enrichOpportunity(invalid),
      /Invalid business signal/
    );
  }
});

test('normalizes company names and titles', () => {
  const result = enrichOpportunity({
    company: '  Example Business  ',
    title: '  Administrative Assistant  '
  });

  assert.equal(result.company, 'Example Business');
  assert.equal(
    result.signalTitle,
    'Administrative Assistant'
  );
});

test('ranks multiple opportunities by solution fit', () => {
  const results = enrichOpportunities([
    signal('Operations Manager'),
    signal('Marketing Manager'),
    signal('Administrative Assistant'),
    signal('Customer Support Specialist'),
    signal('Mechanical Engineer')
  ]);

  assert.equal(results.length, 4);

  assert.deepEqual(
    results.map(result => result.fit),
    [25, 20, 15, 10]
  );
});

test('rejects invalid signal collections', () => {
  assert.throws(
    () => enrichOpportunities(null),
    /Signals must be an array/
  );

  assert.throws(
    () => enrichOpportunities({}),
    /Signals must be an array/
  );
});

test('handles empty signal collections', () => {
  assert.deepEqual(enrichOpportunities([]), []);
});

test('does not mutate original business signals', () => {
  const original = Object.freeze(
    signal('Administrative Assistant')
  );

  enrichOpportunity(original);

  assert.deepEqual(
    original,
    signal('Administrative Assistant')
  );
});

test('isolates recommendations between assessments', () => {
  const first = enrichOpportunity(
    signal('Administrative Assistant')
  );

  first.potentialPainPoints.push('Modified');
  first.recommendedOffering.priceCAD = 999;

  const second = enrichOpportunity(
    signal('Administrative Assistant')
  );

  assert.equal(
    second.potentialPainPoints.includes('Modified'),
    false
  );

  assert.equal(
    second.recommendedOffering.priceCAD,
    199
  );
});
