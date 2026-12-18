
import test from 'node:test';
import assert from 'node:assert/strict';

import { estimateValue } from './value.mjs';

// Profetix Financial Intelligence Tests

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

test('calculates weekly hours reclaimed', () => {
  const result = estimateValue(assumptions());

  assert.equal(
    result.productivity.weeklyHoursReclaimed,
    10
  );
});

test('calculates annual hours reclaimed', () => {
  const result = estimateValue(assumptions());

  assert.equal(
    result.productivity.annualHoursReclaimed,
    520
  );
});

test('calculates annual productivity value', () => {
  const result = estimateValue(assumptions());

  assert.equal(
    result.productivity.annualProductivityValue,
    18200
  );
});

test('calculates monthly productivity value', () => {
  const result = estimateValue(assumptions());

  assert.equal(
    result.productivity.monthlyProductivityValue,
    1516.67
  );
});

test('calculates first-year total cost', () => {
  const result = estimateValue(assumptions({
    implementationCost: 1000,
    monthlyOperatingCost: 50
  }));

  assert.equal(
    result.costs.firstYearTotalCost,
    1600
  );
});

test('calculates annual operating costs', () => {
  const result = estimateValue(assumptions({
    monthlyOperatingCost: 50
  }));

  assert.equal(
    result.costs.annualOperatingCost,
    600
  );
});

test('calculates first-year net value', () => {
  const result = estimateValue(assumptions());

  assert.equal(
    result.financialAssessment.firstYearNetValue,
    18001
  );
});

test('calculates recurring annual net value', () => {
  const result = estimateValue(assumptions({
    monthlyOperatingCost: 100
  }));

  assert.equal(
    result.financialAssessment.annualRecurringNetValue,
    17000
  );
});

test('calculates illustrative ROI', () => {
  const result = estimateValue(assumptions());

  assert.equal(
    result.financialAssessment.roiPercent,
    9045.73
  );
});

test('calculates estimated payback period', () => {
  const result = estimateValue(assumptions());

  assert.equal(
    result.financialAssessment.paybackMonths,
    0.13
  );
});

test('handles zero workload reduction', () => {
  const result = estimateValue(assumptions({
    reductionPercent: 0
  }));

  assert.equal(
    result.productivity.annualProductivityValue,
    0
  );

  assert.equal(
    result.financialAssessment.roiPercent,
    -100
  );

  assert.equal(
    result.financialAssessment.paybackMonths,
    null
  );
});

test('handles full workload reduction', () => {
  const result = estimateValue(assumptions({
    reductionPercent: 100
  }));

  assert.equal(
    result.productivity.weeklyHoursReclaimed,
    20
  );

  assert.equal(
    result.productivity.annualProductivityValue,
    36400
  );
});

test('handles zero implementation and operating costs', () => {
  const result = estimateValue(assumptions({
    implementationCost: 0,
    monthlyOperatingCost: 0
  }));

  assert.equal(
    result.financialAssessment.roiPercent,
    null
  );

  assert.equal(
    result.financialAssessment.paybackMonths,
    0
  );
});

test('identifies negative first-year value', () => {
  const result = estimateValue(assumptions({
    implementationCost: 25000
  }));

  assert.equal(
    result.financialAssessment.firstYearNetValue,
    -6800
  );

  assert.equal(
    result.financialAssessment.positiveFirstYearValue,
    false
  );
});

test('refuses payback when recurring costs exceed value', () => {
  const result = estimateValue(assumptions({
    monthlyOperatingCost: 2000
  }));

  assert.equal(
    result.financialAssessment.paybackMonths,
    null
  );

  assert.equal(
    result.financialAssessment.annualRecurringNetValue,
    -5800
  );
});

test('supports fewer working weeks', () => {
  const result = estimateValue(assumptions({
    workingWeeks: 48
  }));

  assert.equal(
    result.productivity.annualHoursReclaimed,
    480
  );

  assert.equal(
    result.productivity.annualProductivityValue,
    16800
  );
});

test('rejects invalid financial assumptions', () => {
  const invalid = [
    { weeklyHours: -1 },
    { hourlyCost: -1 },
    { reductionPercent: -1 },
    { reductionPercent: 101 },
    { implementationCost: -1 },
    { monthlyOperatingCost: -1 },
    { workingWeeks: 0 },
    { workingWeeks: 53 },
    { hourlyCost: NaN },
    { weeklyHours: Infinity },
    { hourlyCost: '35' },
    { weeklyHours: undefined }
  ];

  for (const input of invalid) {
    assert.throws(
      () => estimateValue(assumptions(input)),
      /Invalid financial input/
    );
  }
});

test('requires explicitly supplied assumptions', () => {
  assert.throws(
    () => estimateValue(),
    /Invalid financial input/
  );
});

test('includes financial assessment safeguards', () => {
  const result = estimateValue(assumptions());

  assert.equal(result.currency, 'CAD');

  assert.equal(
    result.safeguards.assessmentType,
    'illustrative-estimate'
  );

  assert.equal(
    result.safeguards.guaranteedSavings,
    false
  );

  assert.equal(
    result.safeguards.cashSavingsVerified,
    false
  );

  assert.equal(
    result.safeguards.customerValidationRequired,
    true
  );

  assert.ok(result.safeguards.limitations.length > 0);
});

test('does not mutate supplied assumptions', () => {
  const input = Object.freeze(assumptions());

  estimateValue(input);

  assert.deepEqual(input, assumptions());
});
