import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import puppeteer from 'puppeteer';

const ROOT = path.dirname(fileURLToPath(import.meta.url));

const SOURCE = path.resolve(
    ROOT,
    '../products/starter-kit-v2/guides/ai-business-adoption-handbook.md'
);

const OUTPUT = path.join(ROOT, 'output');
const CSS = path.join(ROOT, 'profetix-print.css');

const PDF = path.join(
    OUTPUT,
    'Profetix-AI-Business-Adoption-Handbook.pdf'
);

const HTML = path.join(
    OUTPUT,
    'Profetix-AI-Business-Adoption-Handbook.html'
);

const markdown = new MarkdownIt({
    html: false,
    linkify: true,
    typographer: true,
    breaks: false
});

async function buildHandbook() {
    console.log('Profetix Publishing Engine');
    console.log('Reading manuscript...');

    const source = await fs.readFile(SOURCE, 'utf8');
    const stylesheet = await fs.readFile(CSS, 'utf8');

    const tokens = markdown.parse(source, {});
    const chapters = [];

    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];

        if (token.type === 'heading_open') {
            const heading = tokens[i + 1]?.content ?? '';

            if (
                token.tag === 'h1' &&
                /^Chapter\s+\d+/i.test(heading)
            ) {
                const id = `chapter-${chapters.length + 1}`;

                token.attrSet('id', id);

                chapters.push({
                    id,
                    title: heading
                });
            }

            if (
                token.tag === 'h2' &&
                /^Practical exercise/i.test(heading)
            ) {
                token.attrJoin('class', 'exercise-heading');
            }
        }
    }

    if (chapters.length !== 12) {
        throw new Error(
            `Expected 12 chapters, found ${chapters.length}`
        );
    }

    const escape = markdown.utils.escapeHtml;

    const contents = chapters.map(chapter => `
        <li>
            <a href="#${chapter.id}">
                ${escape(chapter.title)}
            </a>
        </li>
    `).join('');

    const manuscript = markdown.renderer.render(
        tokens,
        markdown.options,
        {}
    );

    const document = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1">
    <meta name="author" content="Profetix">
    <title>Profetix AI Business Adoption Handbook</title>
    <style>${stylesheet}</style>
</head>
<body>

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
            Essential — Business Series
        </div>

        <div class="cover-rule"></div>

        <h1 class="cover-title">
            AI Business<br>
            Adoption<br>
            Handbook
        </h1>

        <p class="cover-subtitle">
            A practical guide to implementing
            artificial intelligence in your business.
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
    ${manuscript}
</main>

</body>
</html>`;

    await fs.mkdir(OUTPUT, { recursive: true });

    await fs.writeFile(HTML, document, 'utf8');

    console.log(`Chapters verified: ${chapters.length}`);
    console.log('Launching publishing browser...');

    const browser = await puppeteer.launch({
    headless: true,
    executablePath: process.env.PROFETIX_BROWSER_PATH || undefined
});

    try {
        const page = await browser.newPage();

        // Prevent external resources from loading.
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

        await page.pdf({
            path: PDF,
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

    } finally {
        await browser.close();
    }

    const result = await fs.stat(PDF);

    console.log('Publication generated successfully.');
    console.log(`PDF: ${PDF}`);
    console.log(`HTML: ${HTML}`);
    console.log(
        `PDF size: ${(result.size / 1024).toFixed(2)} KB`
    );
}

buildHandbook().catch(error => {
    console.error('Publishing failed:', error.message);
    process.exitCode = 1;
});