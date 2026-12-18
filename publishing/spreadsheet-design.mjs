
export const palette = Object.freeze({
    navy: '0C1728',
    teal: '55DFBF',
    ink: '172334',
    muted: '526579',
    white: 'FFFFFF',
    surface: 'F3F7FA',
    border: 'DCE4EB',
    input: 'E8F8F4',
    inputText: '087B70',
    success: '166534',
    warning: '92400E',
    danger: '991B1B'
});

export function applyTitle(
    sheet,
    title,
    subtitle,
    lastColumn = 'F'
) {
    sheet.range(`A1:${lastColumn}1`)
        .merged(true)
        .style('fill', palette.navy);

    sheet.cell('A1')
        .value('profetix.')
        .style({
            fontFamily: 'Arial',
            fontSize: 24,
            bold: true,
            fontColor: palette.white
        });

    sheet.row(1).height(36);

    sheet.range(`A2:${lastColumn}2`)
        .merged(true)
        .style('fill', palette.navy);

    sheet.cell('A2')
        .value('BUILT FOR TOMORROW')
        .style({
            fontSize: 10,
            bold: true,
            fontColor: palette.teal
        });

    sheet.row(2).height(22);

    sheet.range(`A3:${lastColumn}3`)
        .merged(true)
        .style('fill', palette.navy);

    sheet.cell('A3')
        .value(title)
        .style({
            fontSize: 18,
            bold: true,
            fontColor: palette.white
        });

    sheet.row(3).height(32);

    sheet.range(`A4:${lastColumn}4`)
        .merged(true)
        .style('fill', palette.surface);

    sheet.cell('A4')
        .value(subtitle)
        .style({
            fontSize: 11,
            fontColor: palette.muted,
            wrapText: true
        });

    sheet.row(4).height(32);
}

export function applyTableHeader(range) {
    range.style({
        fontFamily: 'Arial',
        bold: true,
        fontSize: 11,
        fontColor: palette.white,
        fill: palette.navy,
        wrapText: true,
        verticalAlignment: 'center'
    });
}

export function applyInputStyle(range) {
    range.style({
        fontFamily: 'Arial',
        fontSize: 11,
        fontColor: palette.inputText,
        fill: palette.input,
        wrapText: true,
        verticalAlignment: 'top'
    });
}

export function applyBodyStyle(range) {
    range.style({
        fontFamily: 'Arial',
        fontSize: 11,
        fontColor: palette.ink,
        wrapText: true,
        verticalAlignment: 'top'
    });
}

export function applyCalculatedStyle(range) {
    range.style({
        fontFamily: 'Arial',
        fontSize: 11,
        bold: true,
        fontColor: palette.ink,
        fill: palette.surface,
        wrapText: true
    });
}

export function applyColumnWidths(sheet, widths) {
    for (const [column, width] of Object.entries(widths)) {
        sheet.column(column).width(width);
    }
}
