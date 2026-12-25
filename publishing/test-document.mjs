
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
    Document,
    Packer,
    Paragraph
} from 'docx';

import {
    brandLogo,
    brandTagline,
    documentTitle,
    documentSubtitle,
    sectionHeading,
    bodyText,
    instructionText,
    fieldLabel,
    editableField,
    createSection
} from './document-design.mjs';

import {
    createBusinessTable,
    createInputRegister
} from './document-tables.mjs';

const ROOT = path.dirname(
    fileURLToPath(import.meta.url)
);

const OUTPUT = path.join(ROOT, 'output');

const children = [
    brandLogo(),
    brandTagline(),

    documentTitle(
        'Business Template Design Test'
    ),

    documentSubtitle(
        'Profetix AI Business Starter Kit | Version 2.0'
    ),

    bodyText(
        'This document verifies the reusable Profetix document publishing components.'
    ),

    sectionHeading(
        '1. Business information'
    ),

    instructionText(
        'Replace the shaded placeholders with your business information.'
    ),

    createInputRegister([
        {
            label: 'Business name',
            placeholder: '[Enter business name]'
        },
        {
            label: 'Industry',
            placeholder: '[Enter industry]'
        },
        {
            label: 'Responsible owner',
            placeholder: '[Enter name or role]'
        },
        {
            label: 'Assessment date',
            placeholder: '[YYYY-MM-DD]'
        }
    ]),

    sectionHeading(
        '2. Implementation objective'
    ),

    fieldLabel(
        'Primary business objective'
    ),

    editableField(
        '[Describe the desired business outcome]'
    ),

    fieldLabel(
        'Expected measurable improvement'
    ),

    editableField(
        '[Describe the target and measurement method]'
    ),

    new Paragraph({
        pageBreakBefore: true,
        children: []
    }),

    sectionHeading(
        '3. Implementation action register'
    ),

    instructionText(
        'Record the actions, responsibilities and target completion dates.'
    ),

    createBusinessTable({
        headers: [
            'Action',
            'Owner',
            'Due date',
            'Status'
        ],

        percentages: [40, 25, 20, 15],

        editableColumns: [0, 1, 2, 3],

        rows: Array.from(
            { length: 5 },
            () => [
                '[Action]',
                '[Owner]',
                '[Date]',
                '[Status]'
            ]
        )
    }),

    sectionHeading(
        '4. Management review'
    ),

    createBusinessTable({
        headers: [
            'Review criterion',
            'Assessment'
        ],

        percentages: [55, 45],

        editableColumns: [1],

        rows: [
            [
                'Business objective established',
                '[Record assessment]'
            ],
            [
                'Required safeguards reviewed',
                '[Record assessment]'
            ],
            [
                'Implementation scope authorized',
                '[Record assessment]'
            ],
            [
                'Performance indicators defined',
                '[Record assessment]'
            ]
        ]
    }),

    fieldLabel(
        'Additional management comments'
    ),

    editableField(
        '[Enter comments and required follow-up actions]'
    ),

    instructionText(
        'This is an internal design verification document, not a customer deliverable.'
    )
];

const document = new Document({
    creator: 'Profetix',

    title: 'Profetix Business Template Design Test',

    description:
        'Integrated document design and table verification',

    sections: [
        createSection(children)
    ]
});

await fs.mkdir(
    OUTPUT,
    { recursive: true }
);

const filename = path.join(
    OUTPUT,
    'Profetix-Document-Test.docx'
);

const buffer = await Packer.toBuffer(
    document
);

await fs.writeFile(
    filename,
    buffer
);

const result = await fs.stat(filename);

console.log(
    'Integrated document generated successfully.'
);

console.log(`File: ${filename}`);
console.log(`Size: ${result.size} bytes`);
console.log('Business input registers: 1');
console.log('Additional business tables: 2');
console.log('Document sections: 4');
console.log('Headers and footers configured.');
