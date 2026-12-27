#!/usr/bin/env python3
"""python3 docs/blog/drafts/evidence/product-photography-cost/worksheet.py [en es de fr it pt]

Writes apps/web/public/blog/files/product-photo-cost-worksheet-<lang>.xlsx. The words are in words.py; the
styles and the stored results come from the line sheet's build.py. Needs openpyxl and Pillow. Then run check.py."""
import os
import sys

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE, os.path.join(HERE, '..', 'line-sheet')]
from openpyxl import Workbook  # noqa: E402
from openpyxl.formatting.rule import FormulaRule  # noqa: E402
from openpyxl.styles import Border, Font, PatternFill, Protection, Side  # noqa: E402
from openpyxl.worksheet.datavalidation import DataValidation  # noqa: E402
from openpyxl.worksheet.properties import PageSetupProperties  # noqa: E402

from build import BOX, GREY, INK, MUTED, PUBLIC, cache, page_setup, put  # noqa: E402
from words import WORDS, load  # noqa: E402

YELLOW, MONEY = 'FFF3C4', '#,##0.00'
LIST = 'https://pro-ducto.com/preise-und-leistungen/gesamtpreisliste-fotografie-und-bildbearbeitung'
# key, kind: n = you type a number, m = you type money, c = calculated count, = = calculated money
SECTIONS = [
    [('products', 'n'), ('views', 'n'), ('images', 'c')],
    [('price', 'm'), ('minimum', 'm'), ('days', 'n'), ('rate', 'm'), ('photos', '=')],
    [('fee', 'm'), ('extras', 'm'), ('out', 'm'), ('back', 'm'), ('hours', 'n'), ('hourly', 'm'), ('own', '='),
     ('again', 'n'), ('again_price', 'm'), ('again_ship', 'm'), ('repeats', '=')],
    [('total', '='), ('approved', 'n'), ('cost', '='), ('cheaper', 'c')],
    [('tax_rate', 'n'), ('tax', '='), ('with_tax', '=')],
]
# An empty cell never gives an error: a result stays empty until its own numbers are there.
FORMULAS = {
    'images': 'IF(COUNT({products},{views})=2,{products}*{views},"")',
    'photos': 'IF(COUNT({days},{rate})=2,{days}*{rate},IF(COUNT({images},{price})=2,MAX({minimum},{images}*{price}),""))',
    'own': 'IF(COUNT({hours},{hourly})=2,{hours}*{hourly},"")',
    'repeats': 'IF(COUNT({again},{again_price})=2,{again}*{again_price}+SUM({again_ship}),IF(COUNT({again_ship})=1,{again_ship},""))',
    'total': 'IF(COUNT({photos})=1,SUM({photos},{fee},{extras},{out},{back},{own},{repeats}),"")',
    'cost': 'IF(COUNT({total},{approved})=2,IF({approved}>0,{total}/{approved},""),"")',
    # 19 and 19 % are both read as 19 %
    'tax': 'IF(COUNT({total},{tax_rate})=2,({total}-SUM({own}))*IF({tax_rate}<1,{tax_rate},{tax_rate}/100),"")',
    'with_tax': 'IF(COUNT({total},{tax})=2,{total}+{tax},"")',
}
# What each pair needs: if one is written and the other is not, the empty one turns red.
PAIRS = [('products', 'views'), ('days', 'rate'), ('hours', 'hourly'), ('again', 'again_price')]
EXAMPLE = {'products': (12, 'ours'), 'views': (3, 'ours'), 'price': (14.9, 'published'), 'out': (15, 'ours'), 'back': (17.8, 'published'),
           'hours': (5, 'ours'), 'hourly': (25, 'ours'), 'again': (4, 'ours'), 'again_price': (14.9, 'published'), 'again_ship': (14.4, 'both'),
           'approved': (34, 'ours'), 'tax_rate': (19, 'published')}
CURRENCY, HEAD = 'B3', 5


def tab(ws, t, is_example):
    for column, width in zip('ABCD', (38, 16, 16, 72)):
        ws.column_dimensions[column].width = width
    put(ws, 'A1', t['title'] + (f' · {t["tabs"][1]}' if is_example else ''), b=True, size=15)
    ws.row_dimensions[1].height = 28
    if is_example:
        put(ws, 'A2', t['example_note'], size=10, b=True)
        put(ws, 'D2', t['example_list'], size=10, color='1155CC').hyperlink = LIST
        ws['D2'].font = Font(name='Arial', size=10, color='1155CC', underline='single')
    else:
        put(ws, 'A2', t['yellow'], size=9, bg=YELLOW, box=True, h='left')
        put(ws, 'B2', t['grey'], size=9, bg=GREY, box=True, h='left')
        ws.merge_cells('B2:C2')
        ws['C2'].border = BOX
    ws.row_dimensions[2].height = 20
    label, note = t['currency']
    put(ws, 'A3', label, box=True, h='left')
    put(ws, CURRENCY, '€' if is_example else None, box=True, h='right', bg=YELLOW, fmt='@').protection = Protection(locked=False)
    put(ws, 'D3', None if is_example else note, size=9, color=MUTED)
    ws.row_dimensions[3].height = 20
    ws.row_dimensions[4].height = 8
    heads = ['', t['tabs'][1], t['source'], ''] if is_example else ['', *t['quotes'], t['head']]
    for column, head in zip('ABCD', heads):
        put(ws, f'{column}{HEAD}', head or None, b=True, color='FFFFFF', bg=INK, h='left' if column in 'AD' or (is_example and column == 'C') else 'right', box=True)
    ws.row_dimensions[HEAD].height = 22

    at, r = {}, HEAD + 1
    layout = []
    for title, rows in zip(t['sections'], SECTIONS):
        layout.append((r, title, None))
        r += 1
        for key, kind in rows:
            if key == 'cheaper' and is_example:
                continue
            at[key] = r
            layout.append((r, key, kind))
            r += 1
    last = r - 1
    quotes = 'B' if is_example else 'BC'
    numbers = DataValidation(type='decimal', operator='greaterThanOrEqual', formula1='0', allow_blank=True, showErrorMessage=True)
    numbers.error = t['number_error']
    ws.add_data_validation(numbers)
    red = PatternFill('solid', bgColor='F7C9C4')
    for r, key, kind in layout:
        ws.row_dimensions[r].height = 20
        if kind is None:
            for column in 'ABCD':
                put(ws, f'{column}{r}', b=True, size=10).border = Border(bottom=Side(style='medium', color=INK))
            ws[f'A{r}'] = key
            ws.row_dimensions[r].height = 25
            continue
        label, note = t['rows'][key]
        is_typed, is_money, is_main = kind in 'nm', kind in 'm=', key == 'cost'
        is_sum = key in ('total', 'cost', 'with_tax')
        name = f'="{label}"&IF({CURRENCY}="",""," ("&{CURRENCY}&")")' if is_money else label
        put(ws, f'A{r}', name, box=True, h='left', b=is_sum or not is_typed, size=11 if is_main else 10)
        if is_example and key in t['example']:
            note = t['example'][key]
        elif is_example and is_typed:
            note = None
        put(ws, f'D{r}', note, size=9, color=MUTED, h='left', box=True)
        for column in quotes:
            cell = f'{column}{r}'
            if is_typed:
                value = EXAMPLE.get(key, (None,))[0] if is_example else None
                put(ws, cell, value, box=True, h='right', bg=YELLOW, fmt=MONEY if is_money else 'General').protection = Protection(locked=False)
                numbers.add(cell)
            elif key == 'cheaper':
                b, c = f'B{at["cost"]}', f'C{at["cost"]}'
                if column == 'B':
                    put(ws, cell, f'=IF(COUNT({b},{c})=2,IF(ROUND({b},2)=ROUND({c},2),"{t["equal"]}",IF({b}<{c},B{HEAD},C{HEAD})),"")', box=True, h='right', b=True, bg=GREY)
                    ws.merge_cells(f'B{r}:C{r}')
                else:
                    ws[cell].border = BOX
            else:
                formula = '=' + FORMULAS[key].format(**{k: f'{column}{n}' for k, n in at.items()})
                put(ws, cell, formula, box=True, h='right', b=True, size=12 if is_main else 10, bg=INK if is_main else GREY,
                    color='FFFFFF' if is_main else INK, fmt=MONEY if is_money else 'General')
        if is_example:
            source = t[EXAMPLE[key][1]] if key in EXAMPLE else None
            put(ws, f'C{r}', source, box=True, h='left', size=9, color=INK if source == t['published'] else MUTED, b=source == t['published'])
        if is_main:
            ws.row_dimensions[r].height = 28
    for column in quotes:
        for pair in PAIRS:
            for a, b in (pair, pair[::-1]):
                a, b = f'{column}{at[a]}', f'{column}{at[b]}'
                ws.conditional_formatting.add(b, FormulaRule(formula=[f'AND({a}<>"",{b}="")'], fill=red))
        cell = f'{column}{at["approved"]}'
        ws.conditional_formatting.add(cell, FormulaRule(formula=[f'AND({column}{at["total"]}<>"",{cell}="")'], fill=red))
        # paid per day: the price per image and the minimum are not used, so they fade
        for unused in ('price', 'minimum'):
            ws.conditional_formatting.add(f'{column}{at[unused]}', FormulaRule(formula=[f'COUNT({column}${at["days"]},{column}${at["rate"]})=2'], font=Font(color='A8A8A5', strike=True)))
    # only the yellow cells can be changed. There is no password: Review > Unprotect Sheet
    ws.protection.sheet = True
    ws.protection.formatColumns = ws.protection.formatRows = ws.protection.formatCells = False
    ws.freeze_panes = f'B{HEAD + 1}'
    ws.sheet_properties.pageSetUpPr = PageSetupProperties(fitToPage=True)
    page_setup(ws, 'landscape', 1, t['title'])
    ws.page_setup.fitToHeight = 1
    ws.print_area = f'A1:D{last}'
    return at


def build(lang):
    t = load(lang)
    wb = Workbook()
    first = wb.active
    first.title = t['tabs'][0]
    tab(first, t, False)
    tab(wb.create_sheet(t['tabs'][1]), t, True)
    wb.properties.title, wb.properties.creator, wb.properties.language = t['title'], 'Easy Render', lang
    wb.calculation.fullCalcOnLoad = True
    path = f'{PUBLIC}/files/product-photo-cost-worksheet-{lang}.xlsx'
    wb.save(path)
    cache(path)
    return path


if __name__ == '__main__':
    for lang in sys.argv[1:] or WORDS:
        path = build(lang)
        print(os.path.relpath(path, PUBLIC), os.path.getsize(path))
