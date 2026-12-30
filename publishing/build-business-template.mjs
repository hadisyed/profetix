
import fs from 'node:fs/promises';
import path from 'node:path';
import {
    fileURLToPath,
    pathToFileURL
} from 'node:url';

import {
    Document,
    Packer
} from 'docx';

import {
    brandLogo,
    brandTagline,
    documentTitle,
    documentSubtitle,
    sectionHeading,
    bodyText,
    instructionText,
    createSection
} from './document-design.mjs';

import {
    createBusinessTable,
    createInputRegister,
    createTableSeparator
} from './document-tables.mjs';

const ROOT = path.dirname(
    fileURLToPath(import.meta.url)
);

const OUTPUT = path.join(ROOT, 'output');

const TEMPLATE_DIRECTORY = path.join(
    ROOT,
    '..',
    'products',
    'starter-kit-v2',
    'templates'
);

function requireText(value, label) {
    if (
        typeof value !== 'string' ||
        value.trim().length === 0
    ) {
        throw new Error(
            `${label} must be a non-empty string.`
        );
    }
}

export function validateTemplate(template) {
    if (!template || typeof template !== 'object') {
        throw new Error('Invalid template object.');
    }

    requireText(template.id, 'Template ID');
    requireText(template.title, 'Template title');
    requireText(template.filename, 'Output filename');
    requireText(template.version, 'Template version');
    requireText(template.description, 'Template description');

    if (!/^\d{2}-[a-z0-9-]+$/.test(template.id)) {
        throw new Error('Invalid template ID format.');
    }

    if (
        !/^Profetix-[A-Za-z0-9-]+\.docx$/.test(
            template.filename
        )
    ) {
        throw new Error('Invalid output filename.');
    }

    if (
        !Array.isArray(template.sections) ||
        template.sections.length === 0
    ) {
        throw new Error(
            'At least one document section is required.'
        );
    }

    const titles = new Set();

    for (const [index, section] of template.sections.entries()) {
        const label = `Section ${index + 1}`;

        if (!section || typeof section !== 'object') {
            throw new Error(`${label} is invalid.`);
        }

        requireText(section.title, `${label} title`);

        if (!section.title.startsWith(`${index + 1}. `)) {
            throw new Error(
                `${label} has incorrect numbering.`
            );
        }

        if (titles.has(section.title)) {
            throw new Error(
                `Duplicate section: ${section.title}`
            );
        }

        titles.add(section.title);

        requireText(
            section.instruction,
            `${label} instruction`
        );

        if (!section.fields && !section.table) {
            throw new Error(
                `${label} requires fields or a table.`
            );
        }

        if (section.fields !== undefined) {
            if (
                !Array.isArray(section.fields) ||
                section.fields.length === 0
            ) {
                throw new Error(
                    `${label} has invalid fields.`
                );
            }

            const fieldLabels = new Set();

            for (const field of section.fields) {
                if (!field || typeof field !== 'object') {
                    throw new Error(
                        `${label} contains an invalid field.`
                    );
                }

                requireText(
                    field.label,
                    `${label} field label`
                );

                requireText(
                    field.placeholder,
                    `${label} field placeholder`
                );

                if (fieldLabels.has(field.label)) {
                    throw new Error(
                        `${label} contains duplicate fields.`
                    );
                }

                fieldLabels.add(field.label);
            }
        }

        if (section.table !== undefined) {
            validateTable(section.table, label);
        }

        if (section.guidance !== undefined) {
            requireText(
                section.guidance,
                `${label} guidance`
            );
        }
    }

    requireText(template.closingNote, 'Closing note');

    return true;
}

function validateTable(table, label) {
    if (!table || typeof table !== 'object') {
        throw new Error(`${label} has an invalid table.`);
    }

    const {
        headers,
        percentages,
        editableColumns,
        rows
    } = table;

    if (!Array.isArray(headers) || headers.length < 2) {
        throw new Error(
            `${label} requires at least two table columns.`
        );
    }

    for (const header of headers) {
        requireText(header, `${label} table header`);
    }

    if (new Set(headers).size !== headers.length) {
        throw new Error(
            `${label} contains duplicate table headers.`
        );
    }

    if (
        !Array.isArray(percentages) ||
        percentages.length !== headers.length ||
        percentages.some(
            value => !Number.isFinite(value) || value <= 0
        ) ||
        Math.abs(
            percentages.reduce((sum, value) => sum + value, 0)
            - 100
        ) > 0.000001
    ) {
        throw new Error(
            `${label} column widths must total 100%.`
        );
    }

    if (
        !Array.isArray(editableColumns) ||
        editableColumns.some(
            value =>
                !Number.isInteger(value) ||
                value < 0 ||
                value >= headers.length
        ) ||
        new Set(editableColumns).size !== editableColumns.length
    ) {
        throw new Error(
            `${label} has invalid editable columns.`
        );
    }

    if (!Array.isArray(rows) || rows.length === 0) {
        throw new Error(
            `${label} requires at least one table row.`
        );
    }

    for (const row of rows) {
        if (
            !Array.isArray(row) ||
            row.length !== headers.length
        ) {
            throw new Error(
                `${label} contains an invalid table row.`
            );
        }

        for (const cell of row) {
            requireText(cell, `${label} table cell`);
        }
    }
}

export async function buildBusinessTemplate(template) {
    validateTemplate(template);

    console.log('Profetix Business Template Builder');
    console.log(`Template: ${template.title}`);
    console.log(`Version: ${template.version}`);
    console.log('Template structure verified.');

    const children = [
        brandLogo(),
        brandTagline(),

        documentTitle(template.title),

        documentSubtitle(
            `Profetix AI Business Starter Kit | Version ${template.version}`
        ),

        bodyText(template.description),

        instructionText(
            'Replace the shaded placeholders with your business information. Add table rows where necessary and retain supporting evidence separately.'
        )
    ];

    let inputRegisters = 0;
    let businessTables = 0;
    let inputFields = 0;

    for (const section of template.sections) {
        children.push(
            sectionHeading(section.title)
        );

        children.push(
            instructionText(
    section.instruction,
    { keepNext: true }
)
        );

        if (section.table) {
            children.push(
                createBusinessTable(section.table)
            );

            businessTables++;
        }

        if (section.fields) {

    if (section.table) {
        children.push(
            createTableSeparator()
        );
    }

    children.push(
        createInputRegister(section.fields)
    );

    inputRegisters++;
    inputFields += section.fields.length;
}

        if (section.guidance) {
            children.push(
                instructionText(section.guidance)
            );
        }
    }

    children.push(
        instructionText(template.closingNote)
    );

    const document = new Document({
        creator: 'Profetix',

        title: template.title,

        description: template.description,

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
        template.filename
    );

    const buffer = await Packer.toBuffer(document);

    if (
        buffer.length < 4 ||
        buffer.readUInt32LE(0) !== 0x04034b50
    ) {
        throw new Error(
            'Generated document has an invalid ZIP signature.'
        );
    }

    await fs.writeFile(filename, buffer);

    const result = await fs.stat(filename);

    if (result.size !== buffer.length) {
        throw new Error(
            'Generated document size verification failed.'
        );
    }

    console.log('Document generated successfully.');
    console.log(`File: ${filename}`);
    console.log(`Size: ${result.size} bytes`);
    console.log(`Document sections: ${template.sections.length}`);
    console.log(`Business input registers: ${inputRegisters}`);
    console.log(`Business input fields: ${inputFields}`);
    console.log(`Additional business tables: ${businessTables}`);
    console.log('Headers and footers configured.');

    return {
        filename,
        size: result.size,
        sections: template.sections.length,
        inputRegisters,
        inputFields,
        businessTables
    };
}

async function main() {
    const args = process.argv.slice(2);

    if (
        args.length !== 1 ||
        !/^\d{2}-[a-z0-9-]+$/.test(args[0])
    ) {
        throw new Error(
            'Usage: node publishing/build-business-template.mjs <template-id>'
        );
    }

    const templateId = args[0];

    const source = path.join(
        TEMPLATE_DIRECTORY,
        `${templateId}.mjs`
    );

    const { template } = await import(
        pathToFileURL(source).href
    );

    if (template?.id !== templateId) {
        throw new Error(
            'Template ID does not match the source filename.'
        );
    }

    await buildBusinessTemplate(template);
}

if (
    process.argv[1] &&
    import.meta.url ===
        pathToFileURL(path.resolve(process.argv[1])).href
) {
    main().catch(error => {
        console.error(
            `Template generation failed: ${error.message}`
        );

        process.exitCode = 1;
    });
}
