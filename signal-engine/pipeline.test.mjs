
import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreLiveJobs } from './pipeline.mjs';

const sample = {
  company: 'Example Company',
  jobId: 123,
  title: 'Operations Manager',
  source: 'https://example.com/jobs/123',
  updatedAt: '2026-11-24T10:00:00Z'
};

test('assigns conservative preliminary score', () => {
  const result = scoreLiveJobs([sample]);

  assert.equal(result.length, 1);
  assert.equal(result[0].score, 40);
});

test('does not confuse update and publication dates', () => {
  const result = scoreLiveJobs([sample]);

  assert.equal(result[0].publicationDate, null);
  assert.equal(result[0].breakdown.recency, 0);
});

test('removes duplicate job listings', () => {
  const result = scoreLiveJobs([sample, sample]);

  assert.equal(result.length, 1);
});

test('rejects unsafe sources and missing identifiers', () => {
  const result = scoreLiveJobs([
    { ...sample, source: 'http://example.com' },
    { ...sample, source: 'invalid-url' },
    { ...sample, jobId: null }
  ]);

  assert.equal(result.length, 0);
});

test('excludes irrelevant job listings', () => {
  const result = scoreLiveJobs([
    { ...sample, title: 'Software Engineer' }
  ]);

  assert.equal(result.length, 0);
});

test('preserves manual verification safeguards', () => {
  const result = scoreLiveJobs([sample]);

  assert.equal(result[0].outreachAuthorized, false);
  assert.equal(result[0].status, 'manual review required');
  assert.equal(result[0].priority, 'verify or refresh');
  assert.equal(result[0].breakdown.evidence, 0);
});

test('rejects malformed company names', () => {
  const result = scoreLiveJobs([
    { ...sample, company: 123 },
    { ...sample, company: '   ' },
    { ...sample, company: null }
  ]);

  assert.equal(result.length, 0);
});

test('rejects invalid job identifiers', () => {
  const result = scoreLiveJobs([
    { ...sample, jobId: -1 },
    { ...sample, jobId: 0 },
    { ...sample, jobId: 1.5 },
    { ...sample, jobId: '123' }
  ]);

  assert.equal(result.length, 0);
});

test('normalizes company names for duplicate detection', () => {
  const result = scoreLiveJobs([
    sample,
    { ...sample, company: ' example company ' }
  ]);

  assert.equal(result.length, 1);
});

test('ranks candidates by differentiated relevance', () => {
  const result = scoreLiveJobs([
    { ...sample, jobId: 1, title: 'Operations Manager' },
    { ...sample, jobId: 2, title: 'Marketing Manager' },
    { ...sample, jobId: 3, title: 'Customer Support Specialist' },
    { ...sample, jobId: 4, title: 'Administrative Coordinator' }
  ]);

  assert.deepEqual(
    result.map(item => item.score),
    [55, 50, 45, 40]
  );

  assert.equal(
    result[0].opportunity,
    'Administrative automation'
  );
});

test('rejects URLs containing credentials', () => {
  const result = scoreLiveJobs([
    {
      ...sample,
      source: 'https://user:password@example.com/jobs'
    }
  ]);

  assert.equal(result.length, 0);
});

test('automatically enriches qualified business signals', () => {
  const results = scoreLiveJobs([{
    company: 'Example Real Estate Agency',
    jobId: 1001,
    title: 'Administrative Coordinator',
    source: 'https://example.com/jobs/1001'
  }]);

  assert.equal(results.length, 1);

  const commercial = results[0].commercial;

  assert.ok(commercial);
  assert.equal(commercial.opportunityScore, 55);
  assert.equal(commercial.solutionFit, 25);

  assert.equal(
    commercial.recommendedOffering.name,
    'AI Automation Toolkit'
  );

  assert.equal(
    commercial.recommendedOffering.priceCAD,
    199
  );
});

test('pipeline does not invent financial estimates', () => {
  const [result] = scoreLiveJobs([{
    company: 'Example Business',
    jobId: 1002,
    title: 'Marketing Manager',
    source: 'https://example.com/jobs/1002'
  }]);

  assert.equal(
    result.commercial.financialStatus,
    'assumptions-required'
  );

  assert.equal(
    result.commercial.financialAssessment,
    null
  );
});

test('pipeline preserves commercial safety safeguards', () => {
  const [result] = scoreLiveJobs([{
    company: 'Example Business',
    jobId: 1003,
    title: 'Customer Support Specialist',
    source: 'https://example.com/jobs/1003',
    outreachAuthorized: true,
    purchasingIntent: 'confirmed'
  }]);

  assert.equal(result.outreachAuthorized, false);

  assert.equal(
    result.commercial.outreachAuthorized,
    false
  );

  assert.equal(
    result.commercial.manualReviewRequired,
    true
  );

  assert.equal(
    result.commercial.purchasingIntent,
    'unknown'
  );

  assert.equal(
    result.commercial.evidenceStatus,
    'unverified'
  );
});

test('pipeline matches different commercial offerings', () => {
  const results = scoreLiveJobs([
    {
      company: 'Example Agency',
      jobId: 1004,
      title: 'Administrative Assistant',
      source: 'https://example.com/jobs/1004'
    },
    {
      company: 'Example Studio',
      jobId: 1005,
      title: 'Marketing Manager',
      source: 'https://example.com/jobs/1005'
    }
  ]);

  assert.equal(results.length, 2);

  assert.equal(
    results[0].commercial.recommendedOffering.tier,
    2
  );

  assert.equal(
    results[1].commercial.recommendedOffering.tier,
    1
  );
});
