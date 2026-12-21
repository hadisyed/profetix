
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import MarkdownIt from 'markdown-it';
import { validateRoadmap } from './roadmap-validation.mjs';

const source = await fs.readFile(
    new URL(
        '../products/starter-kit-v2/implementation/30-day-ai-implementation-roadmap.md',
        import.meta.url
    ),
    'utf8'
);

const markdown = new MarkdownIt({
    html: false,
    linkify: true,
    typographer: true,
    breaks: false
});

const config = {
    sectionCount: 4,
    dayCount: 30,
    phaseDayCounts: [7, 7, 7, 9]
};

function validate(manuscript = source) {
    const tokens = markdown.parse(manuscript, {});

    return {
        result: validateRoadmap(tokens, config),
        tokens
    };
}

function mutate(pattern, replacement) {
    const modified = source.replace(pattern, replacement);

    assert.notEqual(
        modified,
        source,
        'Test mutation did not modify the manuscript'
    );

    return modified;
}

test('Accepts the complete roadmap manuscript', () => {
    const { result } = validate();

    assert.equal(result.phases.length, 4);
    assert.equal(result.dayCount, 30);
    assert.equal(result.subsectionCount, 180);
});

test('Verifies correct phase allocation', () => {
    const { result } = validate();

    assert.deepEqual(
        result.phases.map(phase => phase.days.length),
        [7, 7, 7, 9]
    );
});

test('Generates 30 sequential navigation anchors', () => {
    const { tokens } = validate();

    const anchors = tokens
        .filter(token => token.type === 'heading_open')
        .map(token => token.attrGet('id'))
        .filter(id => id && /^day-\d{2}$/.test(id));

    const expected = Array.from(
        { length: 30 },
        (_, index) =>
            `day-${String(index + 1).padStart(2, '0')}`
    );

    assert.deepEqual(anchors, expected);
    assert.equal(new Set(anchors).size, 30);
});

test('Rejects incorrect phase numbering', () => {
    const modified = mutate(
        /^# Phase 2\b/m,
        '# Phase 5'
    );

    assert.throws(
        () => validate(modified),
        /Invalid roadmap phase numbering/
    );
});

test('Rejects duplicate daily activity numbers', () => {
    const modified = mutate(
        /^## Day 02\b/m,
        '## Day 01'
    );

    assert.throws(
        () => validate(modified),
        /Invalid daily activity numbering/
    );
});

test('Rejects skipped daily activity numbers', () => {
    const modified = mutate(
        /^## Day 02\b/m,
        '## Day 03'
    );

    assert.throws(
        () => validate(modified),
        /Invalid daily activity numbering/
    );
});

test('Rejects missing required subsections', () => {
    const modified = mutate(
        /^### Objective\r?$/m,
        '#### Objective'
    );

    assert.throws(
        () => validate(modified),
        /Invalid subsection structure/
    );
});

test('Rejects unexpected subsections', () => {
    const modified = mutate(
        /^### Objective\r?$/m,
        '### Unexpected heading\n\n### Objective'
    );

    assert.throws(
        () => validate(modified),
        /Invalid subsection structure/
    );
});

test('Rejects incorrect subsection order', () => {
    const modified = mutate(
        /(^### Objective\r?$)([\s\S]*?)(^### Required inputs\r?$)/m,
        '$3$2$1'
    );

    assert.throws(
        () => validate(modified),
        /Invalid subsection structure/
    );
});

test('Rejects incorrect phase allocation', () => {
    const modified = mutate(
        /(^# Phase 2[^\r\n]*\r?\n)([\s\S]*?)(^## Day 08\b[\s\S]*?)(?=^## Day 09\b)/m,
        '$3\n\n$1$2'
    );

    assert.throws(
        () => validate(modified),
        /Phase 1: expected 7 activities, found 8/
    );
});

test('Rejects an empty manuscript', () => {
    assert.throws(
        () => validate(''),
        /Expected 4 phases, found 0/
    );
});

test('Rejects daily activities outside a phase', () => {
    const modified = '## Day 01 - Invalid activity\n\n' + source;

    assert.throws(
        () => validate(modified),
        /Daily activity outside phase/
    );
});
