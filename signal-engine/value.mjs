
import { pathToFileURL } from 'node:url';

// Profetix Financial Intelligence Engine v0.1

function validateNumber(name, value, min, max) {
  if (
    typeof value !== 'number' ||
    !Number.isFinite(value) ||
    value < min ||
    value > max
  ) {
    throw new Error(`Invalid financial input: ${name}`);
  }
}

function round(value) {
  return Math.round(value * 100) / 100;
}

export function estimateValue({
  weeklyHours,
  hourlyCost,
  reductionPercent,
  implementationCost,
  monthlyOperatingCost,
  workingWeeks
} = {}) {

  validateNumber('weeklyHours', weeklyHours, 0, 10000);
  validateNumber('hourlyCost', hourlyCost, 0, 10000);
  validateNumber('reductionPercent', reductionPercent, 0, 100);
  validateNumber('implementationCost', implementationCost, 0, 100000000);
  validateNumber('monthlyOperatingCost', monthlyOperatingCost, 0, 10000000);
  validateNumber('workingWeeks', workingWeeks, 1, 52);

  const weeklyHoursReclaimed =
    weeklyHours * reductionPercent / 100;

  const annualHoursReclaimed =
    weeklyHoursReclaimed * workingWeeks;

  const annualProductivityValue =
    annualHoursReclaimed * hourlyCost;

  const monthlyProductivityValue =
    annualProductivityValue / 12;

  const annualOperatingCost =
    monthlyOperatingCost * 12;

  const firstYearTotalCost =
    implementationCost + annualOperatingCost;

  const firstYearNetValue =
    annualProductivityValue - firstYearTotalCost;

  const annualRecurringNetValue =
    annualProductivityValue - annualOperatingCost;

  const monthlyNetValue =
    monthlyProductivityValue - monthlyOperatingCost;

  const roiPercent =
    firstYearTotalCost > 0
      ? firstYearNetValue / firstYearTotalCost * 100
      : null;

  const paybackMonths =
    monthlyNetValue > 0
      ? implementationCost / monthlyNetValue
      : null;

  return {
    product: 'Profetix Financial Intelligence',
    version: '0.1.0',
    currency: 'CAD',

    assumptions: {
      weeklyHours,
      hourlyCost,
      reductionPercent,
      implementationCost,
      monthlyOperatingCost,
      workingWeeks
    },

    productivity: {
      weeklyHoursReclaimed:
        round(weeklyHoursReclaimed),

      annualHoursReclaimed:
        round(annualHoursReclaimed),

      monthlyProductivityValue:
        round(monthlyProductivityValue),

      annualProductivityValue:
        round(annualProductivityValue)
    },

    costs: {
      implementationCost:
        round(implementationCost),

      monthlyOperatingCost:
        round(monthlyOperatingCost),

      annualOperatingCost:
        round(annualOperatingCost),

      firstYearTotalCost:
        round(firstYearTotalCost)
    },

    financialAssessment: {
      firstYearNetValue:
        round(firstYearNetValue),

      annualRecurringNetValue:
        round(annualRecurringNetValue),

      roiPercent:
        roiPercent === null
          ? null
          : round(roiPercent),

      paybackMonths:
        paybackMonths === null
          ? null
          : round(paybackMonths),

      positiveFirstYearValue:
        firstYearNetValue > 0
    },

    safeguards: {
      assessmentType: 'illustrative-estimate',
      guaranteedSavings: false,
      cashSavingsVerified: false,
      customerValidationRequired: true,

      limitations: [
        'Results depend on supplied assumptions.',
        'Productivity value is not necessarily cash savings.',
        'Actual implementation results may vary.',
        'Taxes and financing costs are excluded.',
        'Benefits are assumed to accrue evenly throughout the year.',
        'All relevant costs must be supplied by the customer.'
      ]
    }
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const example = estimateValue({
    weeklyHours: 20,
    hourlyCost: 35,
    reductionPercent: 50,
    implementationCost: 199,
    monthlyOperatingCost: 0,
    workingWeeks: 52
  });

  console.log(JSON.stringify(example, null, 2));
}
