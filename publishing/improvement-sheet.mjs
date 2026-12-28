
import {
    applyTitle,
    applyTableHeader,
    applyBodyStyle,
    applyInputStyle,
    applyCalculatedStyle,
    applyColumnWidths
} from './spreadsheet-design.mjs';

export function buildImprovementSheet(sheet, data) {
    applyColumnWidths(sheet, {
        A: 10,
        B: 38,
        C: 22,
        D: 25,
        E: 45,
        F: 65
    });

    applyTitle(
        sheet,
        'Business Improvement Plan',
        'Translate assessment findings into measurable business improvements.'
    );

    const assessment = "'Readiness Assessment'!";
    const safeguards = "'Critical Safeguards'!";

    function section(row, title) {
        const range = sheet.range(`A${row}:F${row}`);

        range.merged(true);
        sheet.cell(`A${row}`).value(title);
        applyTableHeader(range);
        sheet.row(row).height(28);
    }

    function note(row, text, height = 35) {
        const range = sheet.range(`A${row}:F${row}`);

        range.merged(true);
        sheet.cell(`A${row}`).value(text);
        applyBodyStyle(range);
        sheet.row(row).height(height);
    }

    function headers(row, values) {
        const range = sheet.range(`A${row}:F${row}`);

        range.value([values]);
        applyTableHeader(range);
        sheet.row(row).height(32);
    }

    // 1. Implementation decision

    section(6, 'Implementation safeguard decision');

    sheet.range('A7:F7').merged(true);

    sheet.cell('A7').formula(
        `IFERROR(IF(OR(` +
        `${safeguards}C33="Proceed with controlled implementation",` +
        `${safeguards}C33="Restricted implementation"),` +
        `${safeguards}C33,"Implementation on hold"),` +
        `"Implementation on hold")`
    );

    applyCalculatedStyle(sheet.range('A7:F7'));
    sheet.row(7).height(38);

    note(8,
        'Address critical risks before pursuing efficiency or financial improvements.'
    );

    // 2. Automated capability review

    section(10, 'Automated capability review');

    headers(11, [
        'No.',
        'Capability',
        'Effective score',
        'Review status',
        'Recorded capability gap',
        'Recommended action'
    ]);

    for (const q of data.questions) {
        const row = q.number + 11;
        const source = q.number + 6;

        const score = `${assessment}I${source}`;
        const status = `${assessment}J${source}`;
        const gap = `${assessment}K${source}`;
        const action = `${assessment}L${source}`;

        sheet.cell(`A${row}`).value(q.number);
        sheet.cell(`B${row}`).value(q.title);

        sheet.cell(`C${row}`).formula(
            `IFERROR(IF(OR(${status}="Supported",` +
            `${status}="Unverified"),${score},""),"")`
        );

        sheet.cell(`D${row}`).formula(
            `IFERROR(IF(${status}="Invalid","Correct response",` +
            `IF(${status}="Incomplete","Complete assessment",` +
            `IF(${status}="Unverified","Verify evidence",` +
            `IF(${status}="Supported",` +
            `IF(${score}<=2,"Review capability gap",` +
            `IF(${score}=3,"Consider improvement",` +
            `"Maintain capability")),"Review required")))),` +
            `"Review required")`
        );

        sheet.cell(`E${row}`).formula(
            `IFERROR(IF(${gap}="","",${gap}),"")`
        );

        sheet.cell(`F${row}`).formula(
            `IFERROR(IF(${status}="Unverified",` +
            `"Obtain sufficient supporting evidence.",` +
            `IF(${status}="Supported",` +
            `IF(${score}<4,${action},` +
            `"Maintain and monitor current capability."),` +
            `"Complete or correct the assessment response.")),` +
            `"Review assessment response.")`
        );

        applyBodyStyle(sheet.range(`A${row}:B${row}`));
        applyCalculatedStyle(sheet.range(`C${row}:F${row}`));

        sheet.row(row).height(95);
    }

    // 3. Customer-controlled improvement register

    section(38, 'Business improvement register');

    note(39,
        'Consider business impact, dependencies, urgency, privacy, security, resources, complexity and measurable benefits.',
        40
    );

    headers(41, [
        'Priority',
        'Capability gap',
        'Recommended action',
        'Owner',
        'Target date',
        'Status'
    ]);

    for (let i = 1; i <= 5; i++) {
        const row = 41 + i;

        sheet.cell(`A${row}`).value(i);

        applyBodyStyle(sheet.cell(`A${row}`));
        applyInputStyle(sheet.range(`B${row}:F${row}`));

        sheet.cell(`E${row}`).style(
            'numberFormat', 'yyyy-mm-dd'
        );

        sheet.cell(`F${row}`).dataValidation({
            type: 'list',
            allowBlank: true,
            showErrorMessage: true,
            errorStyle: 'stop',
            formula1:
                '"Not started,In progress,Blocked,Completed"'
        });

        sheet.row(row).height(70);
    }

    // 4. Personalized 90-day roadmap

    section(48, 'Personalized 90-day implementation roadmap');

    note(49,
        'The schedule is illustrative. Implementation must not advance solely because a scheduled date has arrived.',
        40
    );

    const phases = [
        {
            title: 'Phase 1 - Days 1-30: Establish the foundation',
            objectives: [
                'Address critical safeguard deficiencies.',
                'Confirm business improvement priorities.',
                'Document selected business processes.',
                'Establish baseline performance measurements.',
                'Identify suitable AI tools.',
                'Assign responsible owners.'
            ],
            fields: [
                'Primary objective',
                'Selected business process',
                'Required resources',
                'Responsible owner',
                'Expected deliverable',
                'Success criteria',
                'Review date'
            ],
            completion:
                'Identify a suitable implementation opportunity and establish the essential requirements for a controlled pilot.'
        },
        {
            title: 'Phase 2 - Days 31-60: Implement and validate',
            objectives: [
                'Conduct an approved AI pilot.',
                'Train relevant employees.',
                'Establish output validation procedures.',
                'Measure operational performance.',
                'Document implementation problems.',
                'Refine the proposed workflow.'
            ],
            fields: [
                'Selected pilot',
                'Implementation scope',
                'Approved tools',
                'Responsible owner',
                'Baseline performance',
                'Target performance',
                'Actual performance',
                'Identified risks',
                'Corrective actions'
            ],
            completion:
                'Demonstrate acceptable reliability, appropriate safeguards and measurable improvement against the baseline. Otherwise, revise or suspend the pilot.'
        },
        {
            title: 'Phase 3 - Days 61-90: Optimize and evaluate expansion',
            objectives: [
                'Review measured business outcomes.',
                'Evaluate implementation and operating costs.',
                'Improve workflow reliability.',
                'Strengthen documentation.',
                'Establish monitoring procedures.',
                'Evaluate suitable expansion opportunities.'
            ],
            fields: [
                'Validated workflow',
                'Measured business improvement',
                'Implementation costs',
                'Recurring operating costs',
                'Remaining limitations',
                'Expansion recommendation',
                'Responsible owner',
                'Next review date'
            ],
            completion:
                'Establish sufficient evidence to determine whether the workflow should be maintained, improved, expanded or discontinued.'
        }
    ];

    let row = 51;

    for (const phase of phases) {
        section(row++, phase.title);

        note(
            row++,
            phase.objectives.map(
                objective => `- ${objective}`
            ).join('\n'),
            110
        );

        for (const field of phase.fields) {
            sheet.range(`A${row}:B${row}`).merged(true);
            sheet.cell(`A${row}`).value(field);

            sheet.range(`C${row}:F${row}`).merged(true);

            applyBodyStyle(sheet.range(`A${row}:B${row}`));
            applyInputStyle(sheet.range(`C${row}:F${row}`));

            if (field.toLowerCase().endsWith('date')) {
                sheet.cell(`C${row}`).style(
                    'numberFormat', 'yyyy-mm-dd'
                );
            }

            sheet.row(row).height(38);
            row++;
        }

        note(row++,
            `Completion criteria: ${phase.completion}`,
            55
        );

        row++;
    }

    note(row,
        'All recommendations are advisory. Obtain appropriate authorization and verify safeguards before implementation.',
        40
    );

    return {
        linkedQuestions: data.questions.length,
        improvementRegisterEntries: 5,
        roadmapPhases: phases.length
    };
}
