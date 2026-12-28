
const REQUIRED_HEADINGS = Object.freeze([
    'Objective',
    'Required inputs',
    'Implementation instructions',
    'Practical exercise',
    'Expected deliverable',
    'Completion criteria'
]);

export function validateRoadmap(tokens, config) {
    const phases = [];
    const days = [];

    let currentPhase = null;
    let currentDay = null;

    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];

        if (token.type !== 'heading_open') {
            continue;
        }

        const heading = (
            tokens[i + 1]?.content ?? ''
        ).trim();

        if (token.tag === 'h1') {
            currentDay = null;

            const match = heading.match(
                /^Phase\s+(\d+)\b/i
            );

            if (!match) {
                currentPhase = null;
                continue;
            }

            const number = Number(match[1]);

            if (number !== phases.length + 1) {
                throw new Error(
                    `Invalid roadmap phase numbering: ${heading}`
                );
            }

            currentPhase = {
                number,
                title: heading,
                days: []
            };

            phases.push(currentPhase);

            continue;
        }

        if (token.tag === 'h2') {
            currentDay = null;

            const match = heading.match(
                /^Day\s+(\d{2})\b/i
            );

            if (!match) {
                continue;
            }

            if (!currentPhase) {
                throw new Error(
                    `Daily activity outside phase: ${heading}`
                );
            }

            const number = Number(match[1]);

            if (number !== days.length + 1) {
                throw new Error(
                    `Invalid daily activity numbering: ${heading}`
                );
            }

            currentDay = {
                number,
                id: `day-${match[1]}`,
                title: heading,
                phase: currentPhase.number,
                headings: [],
                token
            };

            currentPhase.days.push(currentDay);
            days.push(currentDay);

            continue;
        }

        if (
            token.tag === 'h3' &&
            currentDay
        ) {
            currentDay.headings.push(heading);
        }
    }

    if (phases.length !== config.sectionCount) {
        throw new Error(
            `Expected ${config.sectionCount} phases, found ${phases.length}`
        );
    }

    if (days.length !== config.dayCount) {
        throw new Error(
            `Expected ${config.dayCount} daily activities, found ${days.length}`
        );
    }

    let validatedSubsections = 0;

    for (const phase of phases) {
        const expectedCount =
            config.phaseDayCounts[phase.number - 1];

        if (phase.days.length !== expectedCount) {
            throw new Error(
                `Phase ${phase.number}: expected ${expectedCount} activities, found ${phase.days.length}`
            );
        }
    }

    for (const day of days) {
        const actual = day.headings.join('|');
        const expected = REQUIRED_HEADINGS.join('|');

        if (actual !== expected) {
            throw new Error(
                `Invalid subsection structure on Day ${day.number}`
            );
        }

        validatedSubsections += day.headings.length;
    }

    const uniqueIds = new Set(
        days.map(day => day.id)
    );

    if (uniqueIds.size !== config.dayCount) {
        throw new Error(
            'Duplicate roadmap navigation anchors'
        );
    }

    for (const day of days) {
        day.token.attrSet('id', day.id);

        day.token.attrJoin(
            'class',
            'day-heading'
        );
    }

    return {
        phases: phases.map(phase => ({
            number: phase.number,
            title: phase.title,
            days: phase.days.map(day => ({
                number: day.number,
                id: day.id,
                title: day.title
            }))
        })),
        dayCount: days.length,
        subsectionCount: validatedSubsections
    };
}
