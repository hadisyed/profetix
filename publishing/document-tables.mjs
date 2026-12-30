
import {
    Table,
    TableRow,
    TableCell,
    Paragraph,
    TextRun,
    WidthType,
    TableLayoutType,
    BorderStyle,
    ShadingType,
    VerticalAlign
} from 'docx';

import {
    PALETTE,
    PAGE,
    FONT
} from './document-design.mjs';

function createBorders() {
    const border = {
        style: BorderStyle.SINGLE,
        size: 4,
        color: PALETTE.border
    };

    return {
        top: border,
        bottom: border,
        left: border,
        right: border,
        insideHorizontal: border,
        insideVertical: border
    };
}

function createCell(
    text,
    width,
    {
        header = false,
        editable = false,
        alternate = false
    } = {}
) {
    const background = header
        ? PALETTE.navy
        : editable
            ? PALETTE.input
            : alternate
                ? PALETTE.surface
                : PALETTE.white;

    const color = header
        ? PALETTE.white
        : editable
            ? PALETTE.inputText
            : PALETTE.ink;

    return new TableCell({
        width: {
            size: width,
            type: WidthType.DXA
        },
        verticalAlign: VerticalAlign.TOP,
        shading: {
            type: ShadingType.CLEAR,
            fill: background
        },
        margins: {
            top: 120,
            bottom: 120,
            left: 140,
            right: 140
        },
        children: [
            new Paragraph({
    keepNext: false,
keepLines: false,

    spacing: {
        before: 40,
        after: 40
    },
                children: [
                    new TextRun({
                        text,
                        font: FONT,
                        size: 20,
                        bold: header,
                        color
                    })
                ]
            })
        ]
    });
}

function calculateWidths(percentages) {
    if (
        !Array.isArray(percentages) ||
        percentages.length === 0 ||
        percentages.some(
            value =>
                !Number.isFinite(value) ||
                value <= 0
        )
    ) {
        throw new Error(
            'Column widths must be positive numbers.'
        );
    }

    const total = percentages.reduce(
        (sum, value) => sum + value,
        0
    );

    if (Math.abs(total - 100) > 0.000001) {
        throw new Error(
            'Column widths must total 100 percent.'
        );
    }

    const widths = percentages.map(
        percentage => Math.floor(
            PAGE.contentWidth * percentage / 100
        )
    );

    const allocated = widths.reduce(
        (sum, width) => sum + width,
        0
    );

    widths[widths.length - 1] +=
        PAGE.contentWidth - allocated;

    if (widths.some(width => width <= 0)) {
        throw new Error(
            'Calculated column width is too small.'
        );
    }

    return widths;
}

export function createBusinessTable({
    headers,
    rows,
    percentages,
    editableColumns = [],
    completedExample = false
}) {
    if (
        !Array.isArray(headers) ||
        headers.length === 0 ||
        headers.some(
            value =>
                typeof value !== 'string' ||
                !value.trim()
        )
    ) {
        throw new Error(
            'Valid table headers are required.'
        );
    }

    if (
        !Array.isArray(percentages) ||
        percentages.length !== headers.length
    ) {
        throw new Error(
            'Column widths must match headers.'
        );
    }

    if (
        !Array.isArray(rows) ||
        rows.length === 0 ||
        rows.some(
            row =>
                !Array.isArray(row) ||
                row.length !== headers.length ||
                row.some(
                    value => typeof value !== 'string'
                )
        )
    ) {
        throw new Error(
            'Table rows must match the header structure.'
        );
    }

    if (
        !Array.isArray(editableColumns) ||
        editableColumns.some(
            index =>
                !Number.isInteger(index) ||
                index < 0 ||
                index >= headers.length
        )
    ) {
        throw new Error(
            'Invalid editable column index.'
        );
    }

    const widths = calculateWidths(percentages);

    const headerRow = new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: headers.map(
            (header, index) =>
                createCell(
                    header,
                    widths[index],
                    { header: true }
                )
        )
    });

    const bodyRows = rows.map(
    (row, rowIndex) =>
        new TableRow({
            cantSplit: !completedExample,
                children: row.map(
                    (value, columnIndex) =>
                        createCell(
                            value,
                            widths[columnIndex],
                            {
                                editable:
    !completedExample &&
    editableColumns.includes(
        columnIndex
    ),
                                alternate:
                                    rowIndex % 2 === 1
                            }
                        )
                )
            })
    );

    return new Table({
        width: {
            size: PAGE.contentWidth,
            type: WidthType.DXA
        },
        layout: TableLayoutType.FIXED,
        columnWidths: widths,
        borders: createBorders(),
        rows: [
            headerRow,
            ...bodyRows
        ]
    });
}

export function createInputRegister(
    fields,
    { completedExample = false } = {}
) {
    if (
        !Array.isArray(fields) ||
        fields.length === 0
    ) {
        throw new Error(
            'Register fields are required.'
        );
    }

    return createBusinessTable({
    completedExample,
    headers: [
        'Business information',
        completedExample
            ? 'Example response'
            : 'Your response'
    ],
        percentages: [35, 65],
        editableColumns: [1],
        rows: fields.map(field => {
            if (
                !field ||
                typeof field.label !== 'string' ||
                !field.label.trim()
            ) {
                throw new Error(
                    'Invalid register field.'
                );
            }

            return [
                field.label,
                field.placeholder ??
                    '[Enter information]'
            ];
        })
    });
}
/**
 * Separate adjacent tables to prevent Microsoft Word
 * from treating them as a continuous table.
 */
export function createTableSeparator() {

    return new Paragraph({

        keepNext: true,

        keepLines: true,

        spacing: {
            before: 0,
            after: 0,
            line: 120,
            lineRule: 'exact'
        },

        children: [
            new TextRun({
                text: '',
                size: 2
            })
        ]
    });
}