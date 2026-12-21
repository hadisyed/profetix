
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import puppeteer from 'puppeteer';
import { validateRoadmap } from './roadmap-validation.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT = path.join(ROOT, 'output');
const CSS = path.join(ROOT, 'profetix-print.css');


const PUBLICATIONS = {
    handbook: {
        source: '../products/starter-kit-v2/guides/ai-business-adoption-handbook.md',
        filename: 'Profetix-AI-Business-Adoption-Handbook',
        title: 'AI Business Adoption Handbook',
        coverTitle: 'AI Business<br>Adoption<br>Handbook',
        subtitle: 'A practical guide to implementing artificial intelligence in your business.',
        sectionPattern: /^Chapter\s+(\d+)\b/i,
        sectionCount: 12
    },
    library: {
        source: '../products/starter-kit-v2/prompts/business-ai-library.md',
        filename: 'Profetix-Business-AI-Library',
        title: 'Business AI Library',
        coverTitle: 'Business<br>AI Library',
        subtitle: '50 practical AI prompts for strategic, commercial and operational excellence.',
        sectionPattern: /^Category\s+(\d+)\b/i,
        sectionCount: 10,
        promptCount: 50
    },
    assessment: {
        source: '../products/starter-kit-v2/assessments/business-ai-readiness-assessment.md',
        filename: 'Profetix-Business-AI-Readiness-Assessment',
        title: 'Business AI Readiness Assessment',
        coverTitle: 'Business AI<br>Readiness<br>Assessment',
        subtitle: 'Evaluate organizational readiness, identify capability gaps and prioritize responsible AI implementation.',
        sectionPattern: /^Dimension\s+(\d+)\b/i,
        sectionCount: 5,
        questionCount: 25
    },
    roadmap: {
        source: '../products/starter-kit-v2/implementation/30-day-ai-implementation-roadmap.md',
        filename: 'Profetix-30-Day-AI-Implementation-Roadmap',
        title: '30-Day AI Implementation Roadmap',
        coverTitle: '30-Day AI<br>Implementation<br>Roadmap',
        subtitle: 'A practical, structured approach to implementing, validating and optimizing artificial intelligence in your business.',
        sectionPattern: /^Phase\s+(\d+)\b/i,
        sectionCount: 4,
        dayCount: 30,
        phaseDayCounts: [7, 7, 7, 9]
    }
};


const markdown = new MarkdownIt({
    html: false,
    linkify: true,
    typographer: true,
    breaks: false
});

const escape = markdown.utils.escapeHtml;

function prepareManuscript(source, config, type) {
    const tokens = markdown.parse(source, {});
    const roadmapValidation = type === 'roadmap'
    ? validateRoadmap(tokens, config)
    : null;
    const sections = [];
    const prompts = [];
    const questions = [];

    let currentSection = null;

    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];

        if (token.type !== 'heading_open') {
            continue;
        }

        const heading = tokens[i + 1]?.content ?? '';
        const sectionMatch = heading.match(config.sectionPattern);

        if (token.tag === 'h1' && sectionMatch) {
            const number = Number(sectionMatch[1]);

            if (number !== sections.length + 1) {
                throw new Error(
                    `Invalid section numbering: ${heading}`
                );
            }

            const id = `section-${number}`;

            token.attrSet('id', id);

            currentSection = {
                id,
                title: heading,
                prompts: []
            };

            sections.push(currentSection);
        }

        if (
            type === 'handbook' &&
            token.tag === 'h2' &&
            /^Practical exercise/i.test(heading)
        ) {
            token.attrJoin('class', 'exercise-heading');
        }
if (type === 'assessment' && token.tag === 'h2') {
    const match = heading.match(/^Question\s+(\d{2})\b/i);

    if (match) {
        const number = Number(match[1]);

        if (number !== questions.length + 1) {
            throw new Error(
                `Invalid question numbering: ${heading}`
            );
        }

        if (!currentSection) {
            throw new Error(
                `Question outside dimension: ${heading}`
            );
        }

        const id = `question-${match[1]}`;

        token.attrSet('id', id);
        token.attrJoin('class', 'question-heading');

        const question = {
            id,
            title: heading
        };

        questions.push(question);
        currentSection.prompts.push(question);
    }
}
        if (type === 'library' && token.tag === 'h2') {
            const match = heading.match(/^Prompt\s+(\d{2})\b/i);

            if (match) {
                const number = Number(match[1]);

                if (number !== prompts.length + 1) {
                    throw new Error(
                        `Invalid prompt numbering: ${heading}`
                    );
                }

                if (!currentSection) {
                    throw new Error(
                        `Prompt outside category: ${heading}`
                    );
                }

                const id = `prompt-${match[1]}`;

                token.attrSet('id', id);
                token.attrJoin('class', 'prompt-heading');

                const prompt = {
                    id,
                    title: heading
                };

                prompts.push(prompt);
                currentSection.prompts.push(prompt);
            }
        }
    }

    if (sections.length !== config.sectionCount) {
        throw new Error(
            `Expected ${config.sectionCount} sections, found ${sections.length}`
        );
    }

    if (type === 'library') {
        if (prompts.length !== config.promptCount) {
            throw new Error(
                `Expected ${config.promptCount} prompts, found ${prompts.length}`
            );
        }

        for (const section of sections) {
            if (section.prompts.length !== 5) {
                throw new Error(
                    `${section.title} must contain five prompts`
                );
            }
        }
    }
if (type === 'assessment') {
    if (questions.length !== config.questionCount) {
        throw new Error(
            `Expected ${config.questionCount} questions, found ${questions.length}`
        );
    }

    for (const section of sections) {
        if (section.prompts.length !== 5) {
            throw new Error(
                `${section.title} must contain five questions`
            );
        }
    }
}
if (type === 'roadmap') {
    for (let i = 0; i < sections.length; i++) {
        sections[i].prompts =
            roadmapValidation.phases[i].days.map(day => ({
                id: day.id,
                title: day.title
            }));
    }
}
    const rendered = [];

    let reusableBlocks = 0;

    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];

        const isReusablePrompt =
            type === 'library' &&
            token.type === 'heading_open' &&
            token.tag === 'h3' &&
            /^Reusable prompt$/i.test(
                tokens[i + 1]?.content ?? ''
            );

        if (!isReusablePrompt) {
            rendered.push(token);
            continue;
        }

        rendered.push(...tokens.slice(i, i + 3));

        let end = i + 3;

        while (
            end < tokens.length &&
            tokens[end].type !== 'heading_open'
        ) {
            end++;
        }

        const startLine = tokens[i + 2]?.map?.[1]
            ?? token.map[1];

        const endLine = tokens[end]?.map?.[0]
            ?? source.split(/\r?\n/).length;

        const promptText = source
            .split(/\r?\n/)
            .slice(startLine, endLine)
            .join('\n')
            .trim();

        if (!promptText) {
            throw new Error('Empty reusable prompt block');
        }

        const block = new token.constructor(
            'html_block',
            '',
            0
        );

        block.content =
            `<pre class="reusable-prompt">${escape(promptText)}</pre>\n`;

        rendered.push(block);

        reusableBlocks++;
        i = end - 1;
    }

    if (
        type === 'library' &&
        reusableBlocks !== config.promptCount
    ) {
        throw new Error(
            `Expected ${config.promptCount} reusable blocks, found ${reusableBlocks}`
        );
    }

return {
    sections,
    prompts,
    questions,
    reusableBlocks,
    roadmapValidation,
        manuscript: markdown.renderer.render(
            rendered,
            markdown.options,
            {}
        )
    };
}

function buildContents(sections) {
    return sections.map(section => `
        <li>
            <a href="#${section.id}">
                ${escape(section.title)}
            </a>
            ${section.prompts.length ? `
                <ol class="prompt-contents">
                    ${section.prompts.map(prompt => `
                        <li>
                            <a href="#${prompt.id}">
                                ${escape(prompt.title)}
                            </a>
                        </li>
                    `).join('')}
                </ol>
            ` : ''}
        </li>
    `).join('');
}

export async function buildPublication(type) {
    const config = PUBLICATIONS[type];

    if (!config) {
        throw new Error(`Unknown publication: ${type}`);
    }

    console.log('Profetix Publishing Engine');
    console.log(`Publication: ${config.title}`);
    console.log('Reading manuscript...');

    const source = await fs.readFile(
        path.resolve(ROOT, config.source),
        'utf8'
    );

    const stylesheet = await fs.readFile(CSS, 'utf8');

    const prepared = prepareManuscript(
        source,
        config,
        type
    );

    const contents = buildContents(prepared.sections);

    const document = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1">
    <meta name="author" content="Profetix">
    <title>Profetix ${escape(config.title)}</title>
    <style>${stylesheet}</style>
</head>
<body class="publication-${type}">

<section class="cover">
    <div>
        <div class="brand-logo">
            profetix<span>.</span>
        </div>
        <div class="brand-tagline">
            BUILT FOR TOMORROW
        </div>
    </div>

    <div>
        <div class="cover-series">
            Essential &mdash; Business Series
        </div>

        <div class="cover-rule"></div>

        <h1 class="cover-title">
            ${config.coverTitle}
        </h1>

        <p class="cover-subtitle">
            ${escape(config.subtitle)}
        </p>
    </div>

    <div class="cover-footer">
        AI BUSINESS STARTER KIT<br>
        VERSION 2.0 / 2027 EDITION
    </div>
</section>

<section class="toc">
    <h1>Table of Contents</h1>
    <ol>${contents}</ol>
</section>

<main class="manuscript">
    ${prepared.manuscript}
</main>

</body>
</html>`;

    await fs.mkdir(OUTPUT, { recursive: true });

    const pdfPath = path.join(
        OUTPUT,
        `${config.filename}.pdf`
    );

    const htmlPath = path.join(
        OUTPUT,
        `${config.filename}.html`
    );

    console.log(
        `Sections verified: ${prepared.sections.length}`
    );

    if (type === 'library') {
        console.log(
            `Prompts verified: ${prepared.prompts.length}`
        );

        console.log(
            `Reusable blocks verified: ${prepared.reusableBlocks}`
        );
    }

    if (type === 'roadmap') {
    console.log(
        `Daily activities verified: ${prepared.roadmapValidation.dayCount}`
    );

    console.log(
        `Required subsections verified: ${prepared.roadmapValidation.subsectionCount}`
    );

    for (const phase of prepared.roadmapValidation.phases) {
        console.log(
            `Phase ${phase.number}: ${phase.days.length} daily activities verified`
        );
    }
}

    console.log('Launching publishing browser...');

    const browser = await puppeteer.launch({
        headless: true,
        executablePath:
            process.env.PROFETIX_BROWSER_PATH || undefined
    });

    try {
        const page = await browser.newPage();

        await page.setRequestInterception(true);

        page.on('request', request => {
            const url = request.url();

            if (
                url.startsWith('data:') ||
                url === 'about:blank'
            ) {
                request.continue();
            } else {
                request.abort();
            }
        });

        await page.setContent(document, {
            waitUntil: 'load'
        });

        await page.emulateMediaType('print');

        const pdf = await page.pdf({
            format: 'A4',
            printBackground: true,
            preferCSSPageSize: true,
            displayHeaderFooter: true,
            headerTemplate: '<div></div>',
            footerTemplate: `
                <div style="
                    width:100%;
                    padding:0 19mm;
                    font-family:Arial;
                    font-size:8px;
                    color:#526579;
                    display:flex;
                    justify-content:space-between;
                ">
                    <span>PROFETIX | BUSINESS SERIES</span>
                    <span>
                        <span class="pageNumber"></span>
                        /
                        <span class="totalPages"></span>
                    </span>
                </div>
            `
        });

        await fs.writeFile(pdfPath, pdf);
        await fs.writeFile(htmlPath, document, 'utf8');

    } finally {
        await browser.close();
    }

    const result = await fs.stat(pdfPath);

    console.log('Publication generated successfully.');
    console.log(`PDF: ${pdfPath}`);
    console.log(`HTML: ${htmlPath}`);
    console.log(
        `PDF size: ${(result.size / 1024).toFixed(2)} KB`
    );
}
