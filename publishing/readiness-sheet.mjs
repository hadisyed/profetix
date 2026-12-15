
import {
    applyTitle,
    applyTableHeader,
    applyBodyStyle,
    applyInputStyle,
    applyCalculatedStyle,
    applyColumnWidths
} from './spreadsheet-design.mjs';

export function buildReadinessSheet(sheet, data) {
    applyColumnWidths(sheet, {
        A: 9,
        B: 32,
        C: 65,
        D: 65,
        E: 45,
        F: 16,
        G: 20,
        H: 45,
        I: 18,
        J: 20,
        K: 45,
        L: 55
    });

    applyTitle(
        sheet,
        'Business AI Readiness Assessment',
        'Complete every question. Teal cells are editable.',
        'L'
    );

    const headers = [
        'Question',
        'Dimension',
        'Assessment question',
        'Scoring criteria',
        'Suggested evidence',
        'Selected score',
        'Evidence status',
        'Evidence recorded',
        'Effective score',
        'Response status',
        'Capability gaps',
        'Recommended improvement'
    ];

    sheet.range('A6:L6').value([headers]);

    applyTableHeader(sheet.range('A6:L6'));
    sheet.row(6).height(32);

    for (const q of data.questions) {
        const row = q.number + 6;

        sheet.cell(`A${row}`).value(q.number);
        sheet.cell(`B${row}`).value(q.dimensionName);

        sheet.cell(`C${row}`).value(
            `${q.title}\n\n${q.question}`
        );

        sheet.cell(`D${row}`).value(
            q.criteria.map(
                c => `${c.score} — ${c.description}`
            ).join('\n\n')
        );

        sheet.cell(`E${row}`).value(q.evidence);
        sheet.cell(`L${row}`).value(q.improvement);

        applyBodyStyle(
            sheet.range(`A${row}:L${row}`)
        );

        applyInputStyle(
            sheet.range(`F${row}:H${row}`)
        );

        applyInputStyle(sheet.cell(`K${row}`));

        applyCalculatedStyle(
            sheet.range(`I${row}:J${row}`)
        );

        sheet.cell(`F${row}`).dataValidation({
            type: 'list',
            allowBlank: true,
            showErrorMessage: true,
            errorStyle: 'stop',
            formula1: '"0,1,2,3,4"'
        });

        sheet.cell(`G${row}`).dataValidation({
            type: 'list',
            allowBlank: true,
            showErrorMessage: true,
            errorStyle: 'stop',
            formula1: '"Supported,Unverified"'
        });

        const f = `F${row}`;
        const g = `G${row}`;
        const h = `H${row}`;
        const j = `J${row}`;

        const validScore =
            `IFERROR(AND(ISNUMBER(${f}),` +
            `${f}>=0,${f}<=4,MOD(${f},1)=0),FALSE)`;

        const validStatus =
            `OR(${g}="Supported",${g}="Unverified")`;

        sheet.cell(j).formula(
            `IFERROR(` +
            `IF(AND(${f}<>"",NOT(${validScore})),"Invalid",` +
            `IF(AND(${g}<>"",NOT(${validStatus})),"Invalid",` +
            `IF(${g}="Unverified","Unverified",` +
            `IF(OR(${f}="",${g}="",` +
            `LEN(TRIM(${h}&""))=0),"Incomplete",` +
            `"Supported")))),"Invalid")`
        );

        sheet.cell(`I${row}`).formula(
            `IF(${j}="Supported",${f},` +
            `IF(${j}="Unverified",0,""))`
        );

        sheet.row(row).height(220);
    }

    return {
        firstRow: 7,
        lastRow: 31,
        questionCount: data.questions.length
    };
}
