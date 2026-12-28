import path from 'node:path';
import { fileURLToPath } from 'node:url';
import XlsxPopulate from 'xlsx-populate';
import fs from 'node:fs/promises';

const workbook = await XlsxPopulate.fromBlankAsync();

const sheet = workbook.sheet(0).name('Readiness Test');

sheet.range('A1:D1').merged(true);

sheet.cell('A1')
    .value('Profetix Readiness Test')
    .style({
        bold: true,
        fontSize: 20,
        fontColor: 'FFFFFF',
        fill: '0C1728'
    });

sheet.cell('A3').value('Question');
sheet.cell('B3').value('Score');

sheet.cell('A4').value('Business objectives');
sheet.cell('A5').value('AI adoption objectives');

sheet.cell('B4').value(3);
sheet.cell('B5').value(4);

sheet.range('B4:B5').dataValidation({
    type: 'list',
    allowBlank: true,
    showErrorMessage: true,
    errorStyle: 'stop',
    formula1: '"0,1,2,3,4"'
});

sheet.range('B4:B5').style({
    fill: 'E8F8F4',
    fontColor: '087B70'
});

sheet.cell('A7').value('Total score');
sheet.cell('B7').formula('SUM(B4:B5)');

sheet.cell('A8').value('Maximum score');
sheet.cell('B8').value(8);

sheet.cell('A9').value('Readiness percentage');
sheet.cell('B9')
    .formula('B7/B8')
    .style('numberFormat', '0.0%');

sheet.column('A').width(35);
sheet.column('B').width(20);
sheet.column('C').width(15);
sheet.column('D').width(15);

const moduleDirectory = path.dirname(
    fileURLToPath(import.meta.url)
);

const outputDirectory = path.join(
    moduleDirectory,
    'output'
);

await fs.mkdir(outputDirectory, { recursive: true });

await workbook.toFileAsync(
    path.join(
        outputDirectory,
        'Profetix-Spreadsheet-Test.xlsx'
    )
);

console.log('Spreadsheet generated successfully.');
console.log('Formula, styling and validation configured.');