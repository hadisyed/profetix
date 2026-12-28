
import {
    applyTitle,
    applyTableHeader,
    applyBodyStyle,
    applyInputStyle,
    applyCalculatedStyle,
    applyColumnWidths
} from './spreadsheet-design.mjs';

export function buildSafeguardsSheet(sheet) {
    applyColumnWidths(sheet, {
        A: 9,
        B: 46,
        C: 22,
        D: 55,
        E: 24,
        F: 30
    });

    applyTitle(
        sheet,
        'Critical Safeguard Evaluation',
        'Evaluate safeguards before authorizing AI implementation.'
    );

    const safeguards = [
        'Authorized AI tools',
        'Appropriate information handling',
        'Required privacy safeguards',
        'Appropriate security controls',
        'Authorized system access',
        'Human oversight and approval',
        'Incident response arrangements',
        'Manual fallback capability',
        'Applicable legal and contractual requirements'
    ];

    sheet.range('A6:F6').value([[
        'No.',
        'Critical safeguard',
        'Status',
        'Supporting evidence',
        'Review result',
        'Responsible owner'
    ]]);

    applyTableHeader(sheet.range('A6:F6'));
    sheet.row(6).height(32);

    safeguards.forEach((name, index) => {
        const row = index + 7;

        sheet.cell(`A${row}`).value(index + 1);
        sheet.cell(`B${row}`).value(name);

        applyBodyStyle(sheet.range(`A${row}:F${row}`));
        applyInputStyle(sheet.range(`C${row}:D${row}`));
        applyInputStyle(sheet.cell(`F${row}`));
        applyCalculatedStyle(sheet.cell(`E${row}`));

        sheet.cell(`C${row}`).dataValidation({
            type: 'list',
            allowBlank: true,
            showErrorMessage: true,
            errorStyle: 'stop',
            formula1: '"Satisfied,Not satisfied,Unverified"'
        });

        sheet.cell(`E${row}`).formula(
            `IFERROR(IF(C${row}="","Incomplete",` +
            `IF(C${row}="Satisfied",` +
            `IF(LEN(TRIM(D${row}&""))>0,"Verified","Unverified"),` +
            `IF(C${row}="Not satisfied","Not satisfied",` +
            `IF(C${row}="Unverified","Unverified","Invalid")))),` +
            `"Invalid")`
        );

        sheet.row(row).height(65);
    });

    // Implementation scope and authorization

    sheet.range('A18:F18').merged(true);
    sheet.cell('A18').value('Implementation authorization');
    applyTableHeader(sheet.range('A18:F18'));

    const fields = [
        [20, 'Proposed implementation scope'],
        [21, 'Unresolved critical risk?'],
        [22, 'Restricted implementation required?'],
        [23, 'Authorized by'],
        [24, 'Approved operating limits']
    ];

    for (const [row, label] of fields) {
        sheet.range(`A${row}:B${row}`).merged(true);
        sheet.cell(`A${row}`).value(label);

        sheet.range(`C${row}:F${row}`).merged(true);

        applyBodyStyle(sheet.range(`A${row}:B${row}`));
        applyInputStyle(sheet.range(`C${row}:F${row}`));

        sheet.row(row).height(40);
    }

    for (const row of [21, 22]) {
        sheet.cell(`C${row}`).dataValidation({
            type: 'list',
            allowBlank: true,
            showErrorMessage: true,
            errorStyle: 'stop',
            formula1: '"Yes,No"'
        });
    }

    // Safeguard summary

    sheet.range('A27:F27').merged(true);
    sheet.cell('A27').value('Safeguard decision summary');
    applyTableHeader(sheet.range('A27:F27'));

    const summary = [
        [29, 'Verified safeguards',
            'COUNTIF(E7:E15,"Verified")'],
        [30, 'Outstanding safeguards',
            '9-C29'],
        [31, 'Invalid responses',
            'COUNTIF(E7:E15,"Invalid")']
    ];

    for (const [row, label, formula] of summary) {
        sheet.range(`A${row}:B${row}`).merged(true);
        sheet.cell(`A${row}`).value(label);
        sheet.cell(`C${row}`).formula(formula);

        applyBodyStyle(sheet.range(`A${row}:B${row}`));
        applyCalculatedStyle(sheet.cell(`C${row}`));
    }

    sheet.range('A33:B33').merged(true);
    sheet.cell('A33').value('Implementation decision');

    sheet.range('C33:F33').merged(true);

    sheet.cell('C33').formula(
        'IFERROR(IF(OR(C29<>9,C21<>"No",' +
        'AND(C22<>"Yes",C22<>"No"),' +
        'LEN(TRIM(C20&""))=0,' +
        'LEN(TRIM(C23&""))=0,' +
        'LEN(TRIM(C24&""))=0),' +
        '"Implementation on hold",' +
        'IF(C22="Yes","Restricted implementation",' +
        '"Proceed with controlled implementation")),' +
        '"Implementation on hold")'
    );

    applyTableHeader(sheet.range('A33:B33'));
    applyCalculatedStyle(sheet.range('C33:F33'));

    sheet.row(33).height(45);

    sheet.range('A35:F35').merged(true);
    sheet.cell('A35').value(
        'Restricted implementation applies only to specifically ' +
        'approved low-risk activities within the recorded scope.'
    );

    applyBodyStyle(sheet.range('A35:F35'));
    sheet.row(35).height(32);

    sheet.range('A36:F36').merged(true);
    sheet.cell('A36').value(
        'This decision is advisory and does not replace ' +
        'management authorization or professional risk assessment.'
    );

    applyBodyStyle(sheet.range('A36:F36'));
    sheet.row(36).height(32);

    return {
        safeguardCount: safeguards.length,
        decisionCell: 'C33',
        verifiedCountCell: 'C29'
    };
}
