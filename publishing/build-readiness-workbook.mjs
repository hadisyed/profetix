
import XlsxPopulate from 'xlsx-populate';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { buildReadinessSheet } from './readiness-sheet.mjs';
import { buildSafeguardsSheet } from './safeguards-sheet.mjs';
import { buildReadinessDashboard } from './readiness-dashboard.mjs';
import { buildImprovementSheet } from './improvement-sheet.mjs';

import { loadAssessmentData } from './assessment-data.mjs';

import {
    applyTitle,
    applyTableHeader,
    applyInputStyle,
    applyBodyStyle,
    applyColumnWidths
} from './spreadsheet-design.mjs';

const data = await loadAssessmentData();
const workbook = await XlsxPopulate.fromBlankAsync();

// 1. Start Here

const start = workbook.sheet(0).name('Start Here');

applyColumnWidths(start, {
    A: 8, B: 28, C: 25,
    D: 25, E: 20, F: 20
});

applyTitle(
    start,
    'Business AI Readiness Assessment',
    'Interactive assessment workbook | Version 2.0 | 2027 Edition'
);

const instructions = [
    ['01', 'Business Profile',
        'Complete your organization information.'],
    ['02', 'Readiness Assessment',
        'Assess all 25 questions using the scoring criteria.'],
    ['03', 'Critical Safeguards',
        'Evaluate essential safeguards for the proposed activity.'],
    ['04', 'Readiness Dashboard',
        'Review your score, classification and implementation decision.'],
    ['05', 'Improvement Plan',
        'Assign improvement actions, owners and target dates.']
];

start.cell('A6').value('Step');
start.cell('B6').value('Worksheet');
start.range('C6:F6').merged(true);
start.cell('C6').value('Instructions');

applyTableHeader(start.range('A6:F6'));

instructions.forEach((item, index) => {
    const row = index + 7;

    start.cell(`A${row}`).value(item[0]);
    start.cell(`B${row}`).value(item[1]);

    start.range(`C${row}:F${row}`).merged(true);
    start.cell(`C${row}`).value(item[2]);

    applyBodyStyle(start.range(`A${row}:F${row}`));
    start.row(row).height(32);
});

const notes = [
    'Teal cells indicate editable inputs.',
    'Use sufficient evidence to support every score.',
    'Unverified responses receive a provisional score of zero.',
    'Incomplete or invalid responses prevent classification.',
    'Critical safeguards take precedence over numerical readiness.',
    'This assessment is advisory and does not constitute certification.'
];

notes.forEach((note, index) => {
    const row = index + 14;

    start.range(`A${row}:F${row}`).merged(true);
    start.cell(`A${row}`).value(note);

    applyBodyStyle(start.range(`A${row}:F${row}`));
    start.row(row).height(25);
});

// 2. Business Profile

const profile = workbook.addSheet('Business Profile');

applyColumnWidths(profile, {
    A: 38, B: 25, C: 25,
    D: 25, E: 15, F: 15
});

applyTitle(
    profile,
    'Business Profile',
    'Establish your organizational context and assessment objectives.'
);

profile.cell('A6').value('Business information');
profile.range('B6:F6').merged(true);
profile.cell('B6').value('Your response');

applyTableHeader(profile.range('A6:F6'));

const fields = [
    'Business name',
    'Industry',
    'Products and services',
    'Number of employees',
    'Primary customer segments',
    'Current business objectives',
    'Existing technology systems',
    'Current AI tools',
    'Available implementation budget',
    'Completed by',
    'Assessment date',
    'Proposed reassessment date',
    'Business challenge 1',
    'Business challenge 2',
    'Business challenge 3',
    'Desired outcome 1',
    'Desired outcome 2',
    'Desired outcome 3'
];

fields.forEach((field, index) => {
    const row = index + 7;

    profile.cell(`A${row}`).value(field);

    profile.range(`B${row}:F${row}`).merged(true);

    applyBodyStyle(profile.range(`A${row}:A${row}`));
    applyInputStyle(profile.range(`B${row}:F${row}`));

    profile.row(row).height(32);
});

// 3–6. Remaining worksheet foundations

const remainingSheets = [
    {
        name: 'Readiness Assessment',
        subtitle: 'Evaluate 25 questions across five readiness dimensions.'
    },
    {
        name: 'Critical Safeguards',
        subtitle: 'Evaluate governance, privacy, security and implementation risks.'
    },
    {
        name: 'Readiness Dashboard',
        subtitle: 'Review organizational readiness and implementation decisions.'
    },
    {
        name: 'Improvement Plan',
        subtitle: 'Translate assessment findings into actionable business improvements.'
    }
];

for (const item of remainingSheets) {
    const sheet = workbook.addSheet(item.name);

    applyColumnWidths(sheet, {
        A: 22, B: 28, C: 28,
        D: 22, E: 22, F: 22
    });

    applyTitle(sheet, item.name, item.subtitle);
}
const assessmentLayout = buildReadinessSheet(
    workbook.sheet('Readiness Assessment'),
    data
);

console.log(
    'Interactive questions:',
    assessmentLayout.questionCount
);
const safeguardLayout = buildSafeguardsSheet(
    workbook.sheet('Critical Safeguards')
);

console.log(
    'Critical safeguards:',
    safeguardLayout.safeguardCount
);
const dashboardLayout = buildReadinessDashboard(
    workbook.sheet('Readiness Dashboard'),
    data
);

console.log(
    'Dashboard dimensions:',
    dashboardLayout.dimensionCount
);
const improvementLayout = buildImprovementSheet(
    workbook.sheet('Improvement Plan'),
    data
);

console.log(
    'Linked improvement questions:',
    improvementLayout.linkedQuestions
);

console.log(
    'Improvement register entries:',
    improvementLayout.improvementRegisterEntries
);

console.log(
    'Implementation roadmap phases:',
    improvementLayout.roadmapPhases
);
// Export workbook

const outputDirectory = new URL(
    './output/',
    import.meta.url
);

await fs.mkdir(outputDirectory, {
    recursive: true
});

const outputFile = fileURLToPath(
    new URL(
        'Profetix-Business-AI-Readiness-Assessment.xlsx',
        outputDirectory
    )
);

await workbook.toFileAsync(outputFile);

console.log('Profetix workbook generated successfully.');
console.log('Worksheets:', workbook.sheets().length);
console.log('Dimensions loaded:', data.dimensions.length);
console.log('Questions loaded:', data.questions.length);
console.log('Output:', outputFile);
