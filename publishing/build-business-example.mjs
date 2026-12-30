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

import {
    validateTemplate
} from './build-business-template.mjs';

import {
    companyProfile
} from '../products/starter-kit-v2/industry-examples/northbridge-realty/company-profile.mjs';

const ROOT = path.dirname(
    fileURLToPath(import.meta.url)
);

const TEMPLATE_DIRECTORY = path.join(
    ROOT,
    '..',
    'products',
    'starter-kit-v2',
    'templates'
);

const EXAMPLE_DIRECTORY = path.join(
    ROOT,
    '..',
    'products',
    'starter-kit-v2',
    'industry-examples',
    'northbridge-realty'
);

const OUTPUT = path.join(
    ROOT,
    'output',
    'examples',
    'northbridge-realty'
);

const DISCLAIMER =
    'Fictional educational example. Northbridge Realty Group is a fictional organization. Business information, decisions, evidence references and financial projections are illustrative and do not represent verified customer results.';

function requireText(value, label) {

    if (
        typeof value !== 'string' ||
        value.trim().length === 0
    ) {
        throw new Error(
            `${label} must contain a completed response.`
        );
    }

    if (
        /\[[^\]]+\]/.test(value) ||
        /^(TODO|TBD|PLACEHOLDER)$/i.test(value.trim())
    ) {
        throw new Error(
            `${label} contains an unresolved placeholder.`
        );
    }

    return value.trim();
}

function requireObject(value, label) {

    if (
        !value ||
        typeof value !== 'object' ||
        Array.isArray(value)
    ) {
        throw new Error(`${label} must be an object.`);
    }
}

function validateTemplateId(templateId) {

    if (
        typeof templateId !== 'string' ||
        !/^\d{2}-[a-z0-9-]+$/.test(templateId)
    ) {
        throw new Error('Invalid template ID.');
    }
}

function validateKeys(object, allowed, label) {

    for (const key of Object.keys(object)) {

        if (!allowed.includes(key)) {

            throw new Error(
                `${label} contains an unexpected key: ${key}`
            );
        }
    }
}

function hasOwn(object, key) {

    return Object.prototype.hasOwnProperty.call(
        object,
        key
    );
}

export function prepareBusinessExample(
    template,
    example
) {

    validateTemplate(template);

    requireObject(example, 'Example');

    validateKeys(
        example,
        ['templateId', 'company', 'fictional', 'sections'],
        'Example'
    );

    if (example.templateId !== template.id) {

        throw new Error(
            'Example template ID does not match the source template.'
        );
    }

    if (
        example.fictional !== true ||
        companyProfile.fictional !== true
    ) {
        throw new Error(
            'Only explicitly fictional examples are permitted.'
        );
    }

    if (
        example.company !== companyProfile.business.name
    ) {
        throw new Error(
            'Example company does not match the shared company profile.'
        );
    }

    requireObject(
        example.sections,
        'Example sections'
    );

    const expectedSectionKeys =
        template.sections.map(
            (_, index) => String(index + 1)
        );

    validateKeys(
        example.sections,
        expectedSectionKeys,
        'Example sections'
    );

    let completedFields = 0;
    let completedTableCells = 0;
    let completedTables = 0;

    const sections = template.sections.map(
        (section, index) => {

            const sectionNumber = String(index + 1);

            const label =
                `Section ${sectionNumber}`;

            const requiresResponses =
                Boolean(section.fields) ||
                Boolean(
                    section.table?.editableColumns.length
                );

            const supplied = hasOwn(
                example.sections,
                sectionNumber
            );

            if (requiresResponses && !supplied) {

                throw new Error(
                    `${label} is missing from the example.`
                );
            }

            const response = supplied
                ? example.sections[sectionNumber]
                : {};

            requireObject(response, label);

            const allowedKeys = [];

            if (section.fields) {
                allowedKeys.push('fields');
            }

            if (
                section.table?.editableColumns.length
            ) {
                allowedKeys.push('rows', 'unusedRows');
            }

            validateKeys(
                response,
                allowedKeys,
                label
            );

            const completed = {
                title: section.title,
                instruction: section.instruction
            };

            if (section.fields) {

                requireObject(
                    response.fields,
                    `${label} fields`
                );

                const expectedFields =
                    section.fields.map(
                        field => field.label
                    );

                validateKeys(
                    response.fields,
                    expectedFields,
                    `${label} fields`
                );

                completed.fields =
                    section.fields.map(field => {

                        if (
                            !hasOwn(
                                response.fields,
                                field.label
                            )
                        ) {
                            throw new Error(
                                `${label} is missing field: ${field.label}`
                            );
                        }

                        const value = requireText(
                            response.fields[field.label],
                            `${label}: ${field.label}`
                        );

                        completedFields++;

                        return {
                            label: field.label,
                            placeholder: value
                        };
                    });
            }

            if (section.table) {

                const original = section.table;

                const editable = new Set(
                    original.editableColumns
                );

                let rows;
const unusedRows = hasOwn(response, 'unusedRows')
    ? response.unusedRows
    : [];

if (!Array.isArray(unusedRows)) {
    throw new Error(
        `${label}: unusedRows must be an array.`
    );
}

if (
    unusedRows.some(
        rowNumber =>
            !Number.isInteger(rowNumber) ||
            rowNumber < 1 ||
            rowNumber > original.rows.length
    )
) {
    throw new Error(
        `${label}: invalid unused row number.`
    );
}

const unused = new Set(unusedRows);

if (unused.size !== unusedRows.length) {
    throw new Error(
        `${label}: duplicate unused row numbers.`
    );
}

if (
    unused.size > 0 &&
    editable.size !== original.headers.length
) {
    throw new Error(
        `${label}: unused rows cannot suppress reference cells.`
    );
}

if (unused.size === original.rows.length) {
    throw new Error(
        `${label}: at least one table row must remain.`
    );
}
                if (editable.size === 0) {

                    rows = original.rows.map(
                        row => [...row]
                    );

                } else {

                    if (
                        !Array.isArray(response.rows) ||
                        response.rows.length !==
                            original.rows.length
                    ) {
                        throw new Error(
                            `${label} requires exactly ${original.rows.length} example rows.`
                        );
                    }

                    rows = original.rows.map(
                        (originalRow, rowIndex) => {

                            const suppliedRow =
                                response.rows[rowIndex];

                            if (
                                !Array.isArray(suppliedRow) ||
                                suppliedRow.length !==
                                    original.headers.length
                            ) {
                                throw new Error(
                                    `${label}, row ${rowIndex + 1}: incorrect column count.`
                                );
                            }

                            return originalRow.map(
                                (originalCell, columnIndex) => {

                                    const suppliedCell =
                                        suppliedRow[columnIndex];

                                    if (
                                        !editable.has(columnIndex)
                                    ) {

                                        if (
                                            suppliedCell !== null &&
                                            suppliedCell !== originalCell
                                        ) {
                                            throw new Error(
                                                `${label}, row ${rowIndex + 1}: reference cell cannot be modified.`
                                            );
                                        }

                                        return originalCell;
                                    }

                                    const value = requireText(
                                        suppliedCell,
                                        `${label}, row ${rowIndex + 1}, column ${columnIndex + 1}`
                                    );

                                    completedTableCells++;

                                    return value;
                                }
                            );
                        }
                    );
                }
if (unused.size > 0) {

    rows = rows.filter(
        (_, rowIndex) =>
            !unused.has(rowIndex + 1)
    );

    completedTableCells -=
        unused.size * editable.size;
}
                completed.table = {
                    headers: [...original.headers],
                    percentages: [...original.percentages],
                    editableColumns: [
                        ...original.editableColumns
                    ],
                    rows
                };

                completedTables++;
            }

            if (section.guidance) {

                completed.guidance =
                    section.guidance;
            }

            return completed;
        }
    );

    const prepared = {

        ...template,

        filename: template.filename.replace(
            /\.docx$/,
            '-Northbridge-Example.docx'
        ),

        sections
    };

    validateTemplate(prepared);

    return {

        template: prepared,

        statistics: {

            sections: sections.length,

            completedFields,

            completedTables,

            completedTableCells
        }
    };
}

export async function buildBusinessExample(
    template,
    example
) {

    const prepared = prepareBusinessExample(
        template,
        example
    );

    const completed = prepared.template;

    console.log(
        'Profetix Business Example Builder'
    );

    console.log(
        `Template: ${completed.title}`
    );

    console.log(
        `Company: ${example.company}`
    );

    console.log(
        'Example structure and responses verified.'
    );

    const children = [

        brandLogo(),

        brandTagline(),

        documentTitle(completed.title),

        documentSubtitle(
            `Profetix AI Business Starter Kit | Version ${completed.version}`
        ),

        bodyText(
            'COMPLETED FICTIONAL EXAMPLE — NORTHBRIDGE REALTY GROUP'
        ),

        instructionText(DISCLAIMER),

        bodyText(completed.description),

        instructionText(
            'Review the completed responses to understand how the corresponding blank template can be customized. Do not copy fictional evidence, approvals or financial projections into actual business records.'
        )
    ];

    for (const section of completed.sections) {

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
                createBusinessTable({
    ...section.table,
    completedExample: true
})
            );
        }

        if (section.fields) {

    if (section.table) {
        children.push(
            createTableSeparator()
        );
    }

    children.push(
        createInputRegister(
            section.fields,
            { completedExample: true }
        )
    );
}

        if (section.guidance) {

            children.push(
                instructionText(section.guidance)
            );
        }
    }

    children.push(
        instructionText(completed.closingNote)
    );

    children.push(
        instructionText(DISCLAIMER)
    );

    const document = new Document({

        creator: 'Profetix',

        title:
            `${completed.title} — Fictional Example`,

        description: DISCLAIMER,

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
        completed.filename
    );

    const buffer = await Packer.toBuffer(
        document
    );

    if (
        buffer.length < 4 ||
        buffer.readUInt32LE(0) !== 0x04034b50
    ) {
        throw new Error(
            'Generated document has an invalid ZIP signature.'
        );
    }

    await fs.writeFile(
        filename,
        buffer
    );

    const result = await fs.stat(filename);

    if (result.size !== buffer.length) {

        throw new Error(
            'Generated document size verification failed.'
        );
    }

    console.log(
        'Completed example generated successfully.'
    );

    console.log(`File: ${filename}`);

    console.log(`Size: ${result.size} bytes`);

    console.log(
        `Document sections: ${prepared.statistics.sections}`
    );

    console.log(
        `Completed business fields: ${prepared.statistics.completedFields}`
    );

    console.log(
        `Business tables: ${prepared.statistics.completedTables}`
    );

    console.log(
        `Completed table cells: ${prepared.statistics.completedTableCells}`
    );

    console.log(
        'Fictional example disclosures included.'
    );

    console.log(
        'Original blank template preserved.'
    );

    return {

        filename,

        size: result.size,

        ...prepared.statistics
    };
}

async function main() {

    const args = process.argv.slice(2);

    if (args.length !== 1) {

        throw new Error(
            'Usage: node publishing/build-business-example.mjs <template-id>'
        );
    }

    const templateId = args[0];

    validateTemplateId(templateId);

    const templateSource = path.join(
        TEMPLATE_DIRECTORY,
        `${templateId}.mjs`
    );

    const exampleSource = path.join(
        EXAMPLE_DIRECTORY,
        `${templateId}.example.mjs`
    );

    const { template } = await import(
        pathToFileURL(templateSource).href
    );

    const { example } = await import(
        pathToFileURL(exampleSource).href
    );

    if (template?.id !== templateId) {

        throw new Error(
            'Template ID does not match its source filename.'
        );
    }

    await buildBusinessExample(
        template,
        example
    );
}

if (
    process.argv[1] &&
    import.meta.url ===
        pathToFileURL(
            path.resolve(process.argv[1])
        ).href
) {

    main().catch(error => {

        console.error(
            `Example generation failed: ${error.message}`
        );

        process.exitCode = 1;
    });
}