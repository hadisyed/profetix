
import {
    applyTitle,
    applyTableHeader,
    applyBodyStyle,
    applyCalculatedStyle,
    applyColumnWidths
} from './spreadsheet-design.mjs';

export function buildReadinessDashboard(sheet, data) {
    applyColumnWidths(sheet, {
        A: 44,
        B: 18,
        C: 18,
        D: 22,
        E: 24,
        F: 30
    });

    applyTitle(
        sheet,
        'AI Readiness Dashboard',
        'Automated management summary and implementation guidance.'
    );

    const assessment = "'Readiness Assessment'!";
    const safeguards = "'Critical Safeguards'!";
    const status = `${assessment}J7:J31`;
    const scores = `${assessment}I7:I31`;

    function section(row, title) {
        sheet.range(`A${row}:F${row}`).merged(true);
        sheet.cell(`A${row}`).value(title);
        applyTableHeader(sheet.range(`A${row}:F${row}`));
        sheet.row(row).height(28);
    }

    function metric(row, label, formula) {
        sheet.cell(`A${row}`).value(label);
        sheet.range(`B${row}:F${row}`).merged(true);
        sheet.cell(`B${row}`).formula(formula);

        applyBodyStyle(sheet.cell(`A${row}`));
        applyCalculatedStyle(
            sheet.range(`B${row}:F${row}`)
        );

        sheet.row(row).height(30);
    }

    // Business information

    section(6, 'Business information');

    metric(7, 'Business name',
        `IF('Business Profile'!B7="","Not entered",'Business Profile'!B7)`);

    metric(8, 'Industry',
        `IF('Business Profile'!B8="","Not entered",'Business Profile'!B8)`);

    // Assessment completion

    section(10, 'Assessment completion');

    metric(11, 'Total questions', '25');

    metric(12, 'Supported responses',
        `COUNTIF(${status},"Supported")`);

    metric(13, 'Unverified responses',
        `COUNTIF(${status},"Unverified")`);

    metric(14, 'Incomplete responses',
        `COUNTIF(${status},"Incomplete")`);

    metric(15, 'Invalid responses',
        `COUNTIF(${status},"Invalid")`);

    metric(16, 'Assessment completion',
        '(B12+B13)/B11');

    sheet.cell('B16').style('numberFormat', '0%');

    // Overall readiness

    section(18, 'Overall readiness');

    metric(19, 'Overall score out of 100',
        `IF(AND(B12+B13=25,B14=0,B15=0,` +
        `COUNT(${scores})=25),SUM(${scores}),"")`);

    metric(20, 'Classification status',
        'IF(B15>0,"Invalid responses require correction",' +
        'IF(B12+B13<>25,"Incomplete",' +
        'IF(B19="","Review required",' +
        'IF(B13>0,"Provisional","Final"))))');

    metric(21, 'Readiness classification',
        'IF(B19="","Not yet classified",' +
        'IF(B19<=20,"Foundational",' +
        'IF(B19<=40,"Emerging",' +
        'IF(B19<=60,"Developing",' +
        'IF(B19<=80,"Established","Advanced")))))');

    // Dimension performance

    section(23, 'Dimension performance');

    sheet.range('A24:F24').value([[
        'Readiness dimension',
        'Score',
        'Maximum',
        'Readiness %',
        'Completion',
        'Interpretation'
    ]]);

    applyTableHeader(sheet.range('A24:F24'));
    sheet.row(24).height(32);

    data.dimensions.forEach((dimension, index) => {
        const row = 25 + index;
        const first = 7 + index * 5;
        const last = first + 4;

        const dimensionScores =
            `${assessment}I${first}:I${last}`;

        const dimensionStatus =
            `${assessment}J${first}:J${last}`;

        sheet.cell(`A${row}`).value(dimension.name);

        sheet.cell(`B${row}`).formula(
            `IF(AND(E${row}=5,` +
            `COUNT(${dimensionScores})=5),` +
            `SUM(${dimensionScores}),"")`
        );

        sheet.cell(`C${row}`).value(20);

        sheet.cell(`D${row}`).formula(
            `IF(B${row}="","",B${row}/C${row})`
        );

        sheet.cell(`D${row}`).style(
            'numberFormat', '0%'
        );

        sheet.cell(`E${row}`).formula(
            `COUNTIF(${dimensionStatus},"Supported")+` +
            `COUNTIF(${dimensionStatus},"Unverified")`
        );

        sheet.cell(`E${row}`).style(
            'numberFormat', '0" / 5"'
        );

        sheet.cell(`F${row}`).formula(
            `IF(B${row}="","Incomplete",` +
            `IF(B${row}<=4,"Significant gaps",` +
            `IF(B${row}<=8,"Limited",` +
            `IF(B${row}<=12,"Developing",` +
            `IF(B${row}<=16,"Established","Mature"))))` +
            `&IF(COUNTIF(${dimensionStatus},` +
            `"Unverified")>0," (provisional)",""))`
        );

        applyBodyStyle(sheet.cell(`A${row}`));

        applyCalculatedStyle(
            sheet.range(`B${row}:F${row}`)
        );

        sheet.row(row).height(42);
    });

    // Critical safeguard evaluation

    section(31, 'Critical safeguard evaluation');

    metric(32, 'Verified safeguards',
        `${safeguards}C29`);

    metric(33, 'Outstanding safeguards',
        `${safeguards}C30`);

    metric(34, 'Invalid safeguard responses',
        `${safeguards}C31`);

    metric(36, 'Implementation decision',
        `IFERROR(IF(OR(` +
        `${safeguards}C33="Proceed with controlled implementation",` +
        `${safeguards}C33="Restricted implementation"),` +
        `${safeguards}C33,"Implementation on hold"),` +
        `"Implementation on hold")`);

    sheet.row(36).height(45);

    // Management guidance

    section(38, 'Recommended next action');

    metric(39, 'Management recommendation',
        'IF(B36="Implementation on hold",' +
        '"Resolve outstanding safeguards and authorization before implementation.",' +
        'IF(B20<>"Final",' +
        '"Complete and verify the assessment before relying on its classification.",' +
        'IF(B36="Restricted implementation",' +
        '"Limit activity to the approved low-risk scope.",' +
        '"Review improvement priorities and proceed within approved operating limits.")))');

    sheet.row(39).height(65);

    const notes = [
        'Unverified responses contribute a provisional score of zero.',
        'Incomplete or invalid responses prevent overall classification.',
        'Critical safeguards take precedence over numerical readiness.',
        'A final classification reflects recorded evidence, not independent certification.'
    ];

    notes.forEach((note, index) => {
        const row = 42 + index;

        sheet.range(`A${row}:F${row}`).merged(true);
        sheet.cell(`A${row}`).value(note);

        applyBodyStyle(
            sheet.range(`A${row}:F${row}`)
        );

        sheet.row(row).height(28);
    });

    return {
        dimensionCount: data.dimensions.length,
        overallScoreCell: 'B19',
        classificationStatusCell: 'B20',
        classificationCell: 'B21',
        implementationDecisionCell: 'B36'
    };
}
