
import fs from 'node:fs/promises';

const manuscriptUrl = new URL(
    '../products/starter-kit-v2/assessments/business-ai-readiness-assessment.md',
    import.meta.url
);

function extractSection(text, heading) {
    const lines = text.split(/\r?\n/);
    const start = lines.findIndex(
        line => line.trim() === `### ${heading}`
    );

    if (start === -1) {
        throw new Error(`Missing section: ${heading}`);
    }

    let end = start + 1;

    while (
        end < lines.length &&
        !/^#{1,3}\s/.test(lines[end]) &&
        lines[end].trim() !== '---'
    ) {
        end++;
    }

    return lines.slice(start + 1, end).join('\n').trim();
}

export async function loadAssessmentData() {
    const manuscript = await fs.readFile(
        manuscriptUrl,
        'utf8'
    );

    const dimensions = [
        ...manuscript.matchAll(
            /^# Dimension (\d+) — (.+)$/gm
        )
    ];

    const questionMatches = [
        ...manuscript.matchAll(
            /^## Question (\d{2}) — (.+)$/gm
        )
    ];

    if (dimensions.length !== 5) {
        throw new Error('Expected exactly five dimensions.');
    }

    if (questionMatches.length !== 25) {
        throw new Error('Expected exactly 25 questions.');
    }

    const questions = questionMatches.map((match, index) => {
        const number = Number(match[1]);

        if (number !== index + 1) {
            throw new Error(
                `Unexpected question number: ${number}`
            );
        }

        const dimension = dimensions
            .filter(item => item.index < match.index)
            .at(-1);

        if (
            !dimension ||
            Number(dimension[1]) !== Math.ceil(number / 5)
        ) {
            throw new Error(
                `Incorrect dimension for question ${number}`
            );
        }

        const remaining = manuscript.slice(
            match.index + match[0].length
        );

        const boundary = remaining.search(
            /^#{1,2}\s/m
        );

        const block = boundary === -1
            ? remaining
            : remaining.slice(0, boundary);

        const question = block
            .split(/^### Scoring criteria\s*$/m)[0]
            .trim()
            .replace(/\s+/g, ' ');

        const scoringSection = extractSection(
            block,
            'Scoring criteria'
        );

        const criteria = [
            ...scoringSection.matchAll(
                /^\|\s*([0-4])\s*\|\s*(.*?)\s*\|\s*$/gm
            )
        ].map(row => ({
            score: Number(row[1]),
            description: row[2].trim()
        }));

        if (
            criteria.length !== 5 ||
            criteria.some(
                (item, i) =>
                    item.score !== i || !item.description
            )
        ) {
            throw new Error(
                `Invalid scoring criteria for question ${number}`
            );
        }

        const evidence = extractSection(
            block,
            'Supporting evidence'
        );

        const improvement = extractSection(
            block,
            'Recommended improvement'
        );

        if (!question || !evidence || !improvement) {
            throw new Error(
                `Incomplete question content: ${number}`
            );
        }

        return {
            number,
            title: match[2].trim(),
            dimension: Number(dimension[1]),
            dimensionName: dimension[2].trim(),
            question,
            criteria,
            evidence,
            improvement
        };
    });

    return {
        dimensions: dimensions.map(item => ({
            number: Number(item[1]),
            name: item[2].trim()
        })),
        questions
    };
}
