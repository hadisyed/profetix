import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

import {
    prepareBusinessExample,
    buildBusinessExample
} from './build-business-example.mjs';

import {
    companyProfile
} from '../products/starter-kit-v2/industry-examples/northbridge-realty/company-profile.mjs';

function createTemplate() {

    return {
        id: '99-validation-test',
        title: 'Business Example Validation Test',
        filename: 'Profetix-Validation-Test.docx',
        version: '2.0',
        description: 'Synthetic document for automated testing.',

        sections: [
            {
                title: '1. Business identification',
                instruction: 'Identify the organization.',

                fields: [
                    {
                        label: 'Business name',
                        placeholder: '[Enter business name]'
                    },
                    {
                        label: 'Industry',
                        placeholder: '[Enter industry]'
                    }
                ]
            },
            {
                title: '2. Business objectives',
                instruction: 'Document business objectives.',

                table: {
                    headers: [
                        'Objective ID',
                        'Objective',
                        'Owner'
                    ],

                    percentages: [20, 50, 30],

                    editableColumns: [1, 2],

                    rows: [
                        ['OBJ-01', '[Objective]', '[Owner]'],
                        ['OBJ-02', '[Objective]', '[Owner]']
                    ]
                },

                guidance: 'Use measurable objectives.'
            },
            {
                title: '3. Reference information',
                instruction: 'Review the reference information.',

                table: {
                    headers: ['Rating', 'Description'],

                    percentages: [30, 70],

                    editableColumns: [],

                    rows: [
                        ['1', 'Low'],
                        ['2', 'Moderate'],
                        ['3', 'High']
                    ]
                }
            },
            {
                title: '4. Management review',
                instruction: 'Record the management decision.',

                fields: [
                    {
                        label: 'Decision',
                        placeholder: '[Enter decision]'
                    }
                ],

                table: {
                    headers: ['Action', 'Status'],

                    percentages: [70, 30],

                    editableColumns: [0, 1],

                    rows: [
                        ['[Action]', '[Status]']
                    ]
                }
            }
        ],

        closingNote:
            'This synthetic document is intended for automated testing.'
    };
}

function createExample() {

    return {
        templateId: '99-validation-test',

        company: companyProfile.business.name,

        fictional: true,

        sections: {
            '1': {
                fields: {
                    'Business name':
                        companyProfile.business.name,

                    'Industry':
                        'Real estate services'
                }
            },

            '2': {
                rows: [
                    [
                        null,
                        'Reduce administrative processing time',
                        'Operations Manager'
                    ],
                    [
                        null,
                        'Improve document consistency',
                        'Office Manager'
                    ]
                ]
            },

            '4': {
                fields: {
                    'Decision':
                        'Hold implementation pending verification'
                },

                rows: [
                    [
                        'Verify essential safeguards',
                        'Pending'
                    ]
                ]
            }
        }
    };
}

function prepare(
    template = createTemplate(),
    example = createExample()
) {
    return prepareBusinessExample(
        template,
        example
    );
}

// --------------------------------------------------
// Valid preparation
// --------------------------------------------------

test('accepts a complete fictional example', () => {

    const result = prepare();

    assert.equal(
        result.template.sections.length,
        4
    );

    assert.equal(
        result.template.sections[0].fields[0].placeholder,
        companyProfile.business.name
    );
});

test('generates a distinct example filename', () => {

    const result = prepare();

    assert.equal(
        result.template.filename,
        'Profetix-Validation-Test-Northbridge-Example.docx'
    );
});

test('preserves the original template identifier', () => {

    assert.equal(
        prepare().template.id,
        '99-validation-test'
    );
});

test('preserves the original template title and version', () => {

    const template = createTemplate();
    const result = prepare(template);

    assert.equal(
        result.template.title,
        template.title
    );

    assert.equal(
        result.template.version,
        template.version
    );
});

test('calculates accurate completion statistics', () => {

    const result = prepare();

    assert.deepEqual(
        result.statistics,
        {
            sections: 4,
            completedFields: 3,
            completedTables: 3,
            completedTableCells: 6
        }
    );
});

test('preserves section guidance', () => {

    const result = prepare();

    assert.equal(
        result.template.sections[1].guidance,
        'Use measurable objectives.'
    );
});

test('preserves the closing note', () => {

    const template = createTemplate();

    assert.equal(
        prepare(template).template.closingNote,
        template.closingNote
    );
});

// --------------------------------------------------
// Template and example identification
// --------------------------------------------------

test('rejects an incorrect template identifier', () => {

    const example = createExample();

    example.templateId = '98-incorrect-template';

    assert.throws(
        () => prepare(createTemplate(), example),
        /template ID does not match/i
    );
});

test('rejects an incorrect company name', () => {

    const example = createExample();

    example.company = 'Unrelated Company';

    assert.throws(
        () => prepare(createTemplate(), example),
        /company does not match/i
    );
});

test('rejects an example not marked as fictional', () => {

    const example = createExample();

    example.fictional = false;

    assert.throws(
        () => prepare(createTemplate(), example),
        /explicitly fictional/i
    );
});

test('rejects a missing fictional declaration', () => {

    const example = createExample();

    delete example.fictional;

    assert.throws(
        () => prepare(createTemplate(), example),
        /explicitly fictional/i
    );
});

test('rejects an invalid example object', () => {

    assert.throws(
        () => prepare(createTemplate(), null),
        /must be an object/i
    );
});

test('rejects an unexpected top-level property', () => {

    const example = createExample();

    example.unexpected = true;

    assert.throws(
        () => prepare(createTemplate(), example),
        /unexpected key/i
    );
});

// --------------------------------------------------
// Section validation
// --------------------------------------------------

test('rejects a missing required section', () => {

    const example = createExample();

    delete example.sections['1'];

    assert.throws(
        () => prepare(createTemplate(), example),
        /Section 1 is missing/i
    );
});

test('rejects an unexpected section', () => {

    const example = createExample();

    example.sections['5'] = {};

    assert.throws(
        () => prepare(createTemplate(), example),
        /unexpected key/i
    );
});

test('rejects an invalid section object', () => {

    const example = createExample();

    example.sections['1'] = null;

    assert.throws(
        () => prepare(createTemplate(), example),
        /must be an object/i
    );
});

test('rejects an unexpected section property', () => {

    const example = createExample();

    example.sections['1'].unexpected = true;

    assert.throws(
        () => prepare(createTemplate(), example),
        /unexpected key/i
    );
});

test('allows an omitted reference-only section', () => {

    const result = prepare();

    assert.equal(
        result.template.sections[2].table.rows.length,
        3
    );
});

// --------------------------------------------------
// Business field validation
// --------------------------------------------------

test('rejects missing business fields', () => {

    const example = createExample();

    delete example.sections['1'].fields;

    assert.throws(
        () => prepare(createTemplate(), example),
        /fields must be an object/i
    );
});

test('rejects an individual missing business field', () => {

    const example = createExample();

    delete example.sections['1'].fields.Industry;

    assert.throws(
        () => prepare(createTemplate(), example),
        /missing field: Industry/i
    );
});

test('rejects an unexpected business field', () => {

    const example = createExample();

    example.sections['1'].fields.Unexpected =
        'Unexpected response';

    assert.throws(
        () => prepare(createTemplate(), example),
        /unexpected key/i
    );
});

test('rejects an empty business response', () => {

    const example = createExample();

    example.sections['1'].fields.Industry = '';

    assert.throws(
        () => prepare(createTemplate(), example),
        /completed response/i
    );
});

test('rejects a whitespace-only response', () => {

    const example = createExample();

    example.sections['1'].fields.Industry = '   ';

    assert.throws(
        () => prepare(createTemplate(), example),
        /completed response/i
    );
});

test('rejects a non-string business response', () => {

    const example = createExample();

    example.sections['1'].fields.Industry = 123;

    assert.throws(
        () => prepare(createTemplate(), example),
        /completed response/i
    );
});

test('rejects unresolved bracketed placeholders', () => {

    const example = createExample();

    example.sections['1'].fields.Industry =
        '[Enter industry]';

    assert.throws(
        () => prepare(createTemplate(), example),
        /unresolved placeholder/i
    );
});

for (const placeholder of [
    'TODO',
    'TBD',
    'PLACEHOLDER'
]) {

    test(`rejects ${placeholder} responses`, () => {

        const example = createExample();

        example.sections['1'].fields.Industry =
            placeholder;

        assert.throws(
            () => prepare(createTemplate(), example),
            /unresolved placeholder/i
        );
    });
}

test('trims completed business responses', () => {

    const example = createExample();

    example.sections['1'].fields.Industry =
        '  Real estate services  ';

    const result = prepare(
        createTemplate(),
        example
    );

    assert.equal(
        result.template.sections[0].fields[1].placeholder,
        'Real estate services'
    );
});

// --------------------------------------------------
// Table validation
// --------------------------------------------------

test('rejects missing table responses', () => {

    const example = createExample();

    delete example.sections['2'].rows;

    assert.throws(
        () => prepare(createTemplate(), example),
        /requires exactly 2 example rows/i
    );
});

test('rejects insufficient table rows', () => {

    const example = createExample();

    example.sections['2'].rows.pop();

    assert.throws(
        () => prepare(createTemplate(), example),
        /requires exactly 2 example rows/i
    );
});

test('rejects excessive table rows', () => {

    const example = createExample();

    example.sections['2'].rows.push([
        null,
        'Additional objective',
        'Manager'
    ]);

    assert.throws(
        () => prepare(createTemplate(), example),
        /requires exactly 2 example rows/i
    );
});

test('rejects incorrect table column counts', () => {

    const example = createExample();

    example.sections['2'].rows[0].pop();

    assert.throws(
        () => prepare(createTemplate(), example),
        /incorrect column count/i
    );
});

test('rejects an empty editable table cell', () => {

    const example = createExample();

    example.sections['2'].rows[0][1] = '';

    assert.throws(
        () => prepare(createTemplate(), example),
        /completed response/i
    );
});

test('rejects unresolved table placeholders', () => {

    const example = createExample();

    example.sections['2'].rows[0][1] =
        '[Objective]';

    assert.throws(
        () => prepare(createTemplate(), example),
        /unresolved placeholder/i
    );
});

test('rejects unauthorized reference cell changes', () => {

    const example = createExample();

    example.sections['2'].rows[0][0] =
        'MODIFIED-ID';

    assert.throws(
        () => prepare(createTemplate(), example),
        /reference cell cannot be modified/i
    );
});

test('preserves reference cells represented by null', () => {

    const result = prepare();

    assert.equal(
        result.template.sections[1].table.rows[0][0],
        'OBJ-01'
    );
});

test('accepts unchanged reference cell values', () => {

    const example = createExample();

    example.sections['2'].rows[0][0] =
        'OBJ-01';

    const result = prepare(
        createTemplate(),
        example
    );

    assert.equal(
        result.template.sections[1].table.rows[0][0],
        'OBJ-01'
    );
});

test('preserves reference-only tables', () => {

    const template = createTemplate();

    const result = prepare(template);

    assert.deepEqual(
        result.template.sections[2].table,
        template.sections[2].table
    );
});

test('rejects responses modifying reference-only tables', () => {

    const example = createExample();

    example.sections['3'] = {
        rows: [
            ['1', 'Modified']
        ]
    };

    assert.throws(
        () => prepare(createTemplate(), example),
        /unexpected key/i
    );
});

test('supports sections containing fields and tables', () => {

    const result = prepare();

    const section =
        result.template.sections[3];

    assert.equal(
        section.fields[0].placeholder,
        'Hold implementation pending verification'
    );

    assert.deepEqual(
        section.table.rows[0],
        [
            'Verify essential safeguards',
            'Pending'
        ]
    );
});

// --------------------------------------------------
// Source preservation
// --------------------------------------------------

test('does not mutate the original blank template', () => {

    const template = createTemplate();

    const original = structuredClone(template);

    prepare(template);

    assert.deepEqual(
        template,
        original
    );
});

test('does not mutate the example source', () => {

    const example = createExample();

    const original = structuredClone(example);

    prepare(createTemplate(), example);

    assert.deepEqual(
        example,
        original
    );
});

test('produces independent prepared table rows', () => {

    const template = createTemplate();

    const result = prepare(template);

    result.template.sections[1].table.rows[0][0] =
        'CHANGED';

    assert.equal(
        template.sections[1].table.rows[0][0],
        'OBJ-01'
    );
});

test('produces consistent preparation results', () => {

    assert.deepEqual(
        prepare(),
        prepare()
    );
});

test('rejects an invalid source template', () => {

    const template = createTemplate();

    template.sections = [];

    assert.throws(
        () => prepare(template),
        /at least one document section/i
    );
});

// --------------------------------------------------
// Document generation integration test
// --------------------------------------------------

test('generates a DOCX example successfully', async () => {

    const template = createTemplate();

    // Unique filename prevents collisions with existing files.
    template.filename =
        `Profetix-Validation-Test-${process.pid}-${Date.now()}.docx`;

    const example = createExample();

    const original = structuredClone(template);

    const result = await buildBusinessExample(
        template,
        example
    );

    try {

        const buffer = await fs.readFile(
            result.filename
        );

        assert.ok(
            buffer.length > 1000
        );

        assert.equal(
            buffer.readUInt32LE(0),
            0x04034b50
        );

        assert.equal(
            result.size,
            buffer.length
        );

        assert.equal(
            result.sections,
            4
        );

        assert.equal(
            result.completedFields,
            3
        );

        assert.equal(
            result.completedTables,
            3
        );

        assert.equal(
            result.completedTableCells,
            6
        );

        assert.ok(
            result.filename.endsWith(
                '-Northbridge-Example.docx'
            )
        );

        assert.equal(
            path.basename(
                path.dirname(result.filename)
            ),
            'northbridge-realty'
        );

        assert.deepEqual(
            template,
            original
        );

    } finally {

        // Remove only the generated synthetic test document.
        await fs.rm(
            result.filename,
            { force: true }
        );
    }
});

// --------------------------------------------------
// Explicit unused-row suppression
// --------------------------------------------------

function createSuppressionFixture() {

    const template = createTemplate();
    const example = createExample();

    template.sections[3].table.rows.push(
        ['[Action]', '[Status]'],
        ['[Action]', '[Status]']
    );

    example.sections['4'].rows.push(
        ['No additional action assigned', 'Not applicable'],
        ['Review implementation progress', 'Scheduled']
    );

    return { template, example };
}

test('suppresses an explicitly designated unused row', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [2];

    const result = prepare(template, example);

    assert.deepEqual(
        result.template.sections[3].table.rows,
        [
            ['Verify essential safeguards', 'Pending'],
            ['Review implementation progress', 'Scheduled']
        ]
    );

});

test('suppresses multiple explicitly designated rows', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [2, 3];

    const result = prepare(template, example);

    assert.deepEqual(
        result.template.sections[3].table.rows,
        [
            ['Verify essential safeguards', 'Pending']
        ]
    );

});

test('calculates completion statistics after suppression', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [2];

    const result = prepare(template, example);

    assert.deepEqual(
        result.statistics,
        {
            sections: 4,
            completedFields: 3,
            completedTables: 3,
            completedTableCells: 8
        }
    );

});

test('accepts an empty unusedRows array', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [];

    const result = prepare(template, example);

    assert.equal(
        result.template.sections[3].table.rows.length,
        3
    );

    assert.equal(
        result.statistics.completedTableCells,
        10
    );

});

test('rejects a non-array unusedRows value', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = '2';

    assert.throws(
        () => prepare(template, example),
        /unusedRows must be an array/
    );

});

test('rejects zero as an unused row number', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [0];

    assert.throws(
        () => prepare(template, example),
        /invalid unused row number/
    );

});

test('rejects a negative unused row number', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [-1];

    assert.throws(
        () => prepare(template, example),
        /invalid unused row number/
    );

});

test('rejects an out-of-range unused row number', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [4];

    assert.throws(
        () => prepare(template, example),
        /invalid unused row number/
    );

});

test('rejects a fractional unused row number', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [1.5];

    assert.throws(
        () => prepare(template, example),
        /invalid unused row number/
    );

});

test('rejects a string unused row number', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = ['2'];

    assert.throws(
        () => prepare(template, example),
        /invalid unused row number/
    );

});

test('rejects duplicate unused row numbers', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [2, 2];

    assert.throws(
        () => prepare(template, example),
        /duplicate unused row numbers/
    );

});

test('prevents suppression of rows containing reference cells', () => {

    const template = createTemplate();
    const example = createExample();

    example.sections['2'].unusedRows = [2];

    assert.throws(
        () => prepare(template, example),
        /unused rows cannot suppress reference cells/
    );

});

test('prevents suppression of reference-only table rows', () => {

    const template = createTemplate();
    const example = createExample();

    example.sections['3'] = {
        unusedRows: [2]
    };

    assert.throws(
        () => prepare(template, example),
        /unexpected key: unusedRows/
    );

});

test('prevents suppression of every table row', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [1, 2, 3];

    assert.throws(
        () => prepare(template, example),
        /at least one table row must remain/
    );

});

test('validates responses even when their rows are suppressed', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [2];

    example.sections['4'].rows[1][0] = '[Unresolved action]';

    assert.throws(
        () => prepare(template, example),
        /unresolved placeholder/
    );

});

test('preserves both source objects during row suppression', () => {

    const { template, example } = createSuppressionFixture();

    example.sections['4'].unusedRows = [2];

    const originalTemplate = structuredClone(template);
    const originalExample = structuredClone(example);

    prepare(template, example);

    assert.deepEqual(template, originalTemplate);
    assert.deepEqual(example, originalExample);

});
