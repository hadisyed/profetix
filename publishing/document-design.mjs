
import {
    Paragraph,
    TextRun,
    HeadingLevel,
    AlignmentType,
    BorderStyle,
    ShadingType,
    Header,
    Footer,
    PageNumber
} from 'docx';

export const PALETTE = Object.freeze({
    navy: '0C1728',
    teal: '55DFBF',
    ink: '172334',
    muted: '526579',
    white: 'FFFFFF',
    surface: 'F3F7FA',
    border: 'DCE4EB',
    input: 'E8F8F4',
    inputText: '087B70'
});

export const PAGE = Object.freeze({
    width: 11906,
    height: 16838,
    margin: 1080,
    contentWidth: 9746
});

export const FONT = 'Arial';

export function brandLogo() {
    return new Paragraph({
        spacing: { after: 40 },
        children: [
            new TextRun({
                text: 'profetix',
                font: FONT,
                size: 48,
                bold: true,
                color: PALETTE.navy
            }),
            new TextRun({
                text: '.',
                font: FONT,
                size: 48,
                bold: true,
                color: PALETTE.teal
            })
        ]
    });
}

export function brandTagline() {
    return new Paragraph({
        spacing: { after: 280 },
        children: [
            new TextRun({
                text: 'BUILT FOR TOMORROW',
                font: FONT,
                size: 18,
                bold: true,
                color: PALETTE.inputText
            })
        ]
    });
}

export function documentTitle(text) {
    return new Paragraph({
        heading: HeadingLevel.TITLE,
        keepNext: true,
        spacing: {
            before: 200,
            after: 180
        },
        children: [
            new TextRun({
                text,
                font: FONT,
                size: 40,
                bold: true,
                color: PALETTE.navy
            })
        ]
    });
}

export function documentSubtitle(text) {
    return new Paragraph({
        keepNext: true,
        spacing: { after: 280 },
        children: [
            new TextRun({
                text,
                font: FONT,
                size: 22,
                color: PALETTE.muted
            })
        ]
    });
}

export function sectionHeading(text) {
    return new Paragraph({
        heading: HeadingLevel.HEADING_1,
        keepNext: true,
        spacing: {
            before: 320,
            after: 160
        },
        border: {
            bottom: {
                style: BorderStyle.SINGLE,
                size: 12,
                color: PALETTE.teal,
                space: 6
            }
        },
        children: [
            new TextRun({
                text,
                font: FONT,
                size: 30,
                bold: true,
                color: PALETTE.navy
            })
        ]
    });
}

export function bodyText(text) {
    return new Paragraph({
        spacing: {
            after: 140,
            line: 276
        },
        children: [
            new TextRun({
                text,
                font: FONT,
                size: 22,
                color: PALETTE.ink
            })
        ]
    });
}

export function instructionText(
    text,
    {
        keepNext = false
    } = {}
) {
    return new Paragraph({
        keepNext,
        keepLines: true,

        spacing: {
            before: 80,
            after: 160
        },

        children: [
            new TextRun({
                text,
                font: FONT,
                size: 20,
                italics: true,
                color: PALETTE.muted
            })
        ]
    });
}

export function fieldLabel(text) {
    return new Paragraph({
        keepNext: true,
        spacing: {
            before: 180,
            after: 80
        },
        children: [
            new TextRun({
                text,
                font: FONT,
                size: 22,
                bold: true,
                color: PALETTE.navy
            })
        ]
    });
}

export function editableField(
    placeholder = '[Enter business information]'
) {
    return new Paragraph({
        spacing: {
            before: 80,
            after: 180
        },
        shading: {
            type: ShadingType.CLEAR,
            fill: PALETTE.input
        },
        children: [
            new TextRun({
                text: placeholder,
                font: FONT,
                size: 22,
                color: PALETTE.inputText
            })
        ]
    });
}

export function createHeader() {
    return new Header({
        children: [
            new Paragraph({
                alignment: AlignmentType.RIGHT,
                border: {
                    bottom: {
                        style: BorderStyle.SINGLE,
                        size: 4,
                        color: PALETTE.border,
                        space: 6
                    }
                },
                children: [
                    new TextRun({
                        text: 'PROFETIX | ESSENTIAL BUSINESS SERIES',
                        font: FONT,
                        size: 16,
                        color: PALETTE.muted
                    })
                ]
            })
        ]
    });
}

export function createFooter() {
    return new Footer({
        children: [
            new Paragraph({
                alignment: AlignmentType.RIGHT,
                border: {
                    top: {
                        style: BorderStyle.SINGLE,
                        size: 4,
                        color: PALETTE.border,
                        space: 6
                    }
                },
                children: [
                    new TextRun({
                        text: 'PROFETIX | BUSINESS SERIES  •  ',
                        font: FONT,
                        size: 16,
                        color: PALETTE.muted
                    }),
                    new TextRun({
                        children: [
                            'Page ',
                            PageNumber.CURRENT,
                            ' / ',
                            PageNumber.TOTAL_PAGES
                        ],
                        font: FONT,
                        size: 16,
                        color: PALETTE.muted
                    })
                ]
            })
        ]
    });
}

export function createSection(children) {
    return {
        properties: {
            page: {
                size: {
                    width: PAGE.width,
                    height: PAGE.height
                },
                margin: {
                    top: PAGE.margin,
                    bottom: PAGE.margin,
                    left: PAGE.margin,
                    right: PAGE.margin,
                    header: 540,
                    footer: 540
                }
            }
        },
        headers: {
            default: createHeader()
        },
        footers: {
            default: createFooter()
        },
        children
    };
}
