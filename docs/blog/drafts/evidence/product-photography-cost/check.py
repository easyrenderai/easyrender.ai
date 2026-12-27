#!/usr/bin/env python3
"""python3 docs/blog/drafts/evidence/product-photography-cost/check.py [folder for the PDFs]

Fills the six worksheets with several orders, removes every stored result, lets Apple Numbers recalculate them
and compares each cell with plain arithmetic written here on its own. Needs macOS with Numbers, and openpyxl."""
import csv
import glob
import os
import subprocess
import sys
import tempfile

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from openpyxl import load_workbook  # noqa: E402

from words import WORDS  # noqa: E402

FILES = os.path.join(HERE, *['..'] * 5, 'apps/web/public/blog/files')
ROW = dict(products=7, views=8, images=9, price=11, minimum=12, days=13, rate=14, photos=15, fee=17, extras=18, out=19, back=20, hours=21,
           hourly=22, own=23, again=24, again_price=25, again_ship=26, repeats=27, total=29, approved=30, cost=31, cheaper=32, tax_rate=34, tax=35, with_tax=36)
EXAMPLE_ROW = {k: r - (r > 32) for k, r in ROW.items() if k != 'cheaper'}
TABLE_B = dict(products=12, views=3, price=14.9, out=15, back=17.8, hours=5, hourly=25, again=4, again_price=14.9, again_ship=14.4, approved=34, tax_rate=19)
ORDERS = {
    'empty': ({}, {}),
    'table B, and a day': (TABLE_B, dict(days=1.5, rate=495, out=15, back=20, hours=6, hourly=25, approved=36, tax_rate=.2)),
    'the minimum wins; a day rate replaces the price': (dict(products=2, views=3, price=12, minimum=150, approved=6), dict(products=12, views=3, price=25, minimum=9999, days=1, rate=495, approved=30)),
    'half-filled': (dict(products=4, price=10, approved=4), dict(products=4, views=2, price=10, hours=3, again_ship=9, approved=0, tax_rate=21)),
    'at home, equal': (dict(products=10, views=4, price=0, fee=60, hours=8, hourly=20, approved=40), dict(products=10, views=4, price=5.5, approved=40)),
}


def expected(q):
    """The method of the guide, step by step. None is an empty result."""
    has = lambda *keys: all(k in q for k in keys)  # noqa: E731
    r = dict.fromkeys(('images', 'photos', 'own', 'repeats', 'total', 'cost', 'tax', 'with_tax'))
    if has('products', 'views'):
        r['images'] = q['products'] * q['views']
    if has('days', 'rate'):
        r['photos'] = q['days'] * q['rate']
    elif r['images'] is not None and has('price'):
        r['photos'] = max(q.get('minimum', 0), r['images'] * q['price'])
    if has('hours', 'hourly'):
        r['own'] = q['hours'] * q['hourly']
    if has('again', 'again_price') or has('again_ship'):
        r['repeats'] = (q['again'] * q['again_price'] if has('again', 'again_price') else 0) + q.get('again_ship', 0)
    if r['photos'] is not None:
        r['total'] = r['photos'] + sum(q.get(k, 0) for k in ('fee', 'extras', 'out', 'back')) + (r['own'] or 0) + (r['repeats'] or 0)
        if q.get('approved'):
            r['cost'] = r['total'] / q['approved']
        if has('tax_rate'):
            share = q['tax_rate'] if q['tax_rate'] < 1 else q['tax_rate'] / 100
            r['tax'] = (r['total'] - (r['own'] or 0)) * share
            r['with_tax'] = r['total'] + r['tax']
    return r


def numbers(path, out):
    script = f'''tell application "Numbers"
set d to open POSIX file "{path}"
delay 1
export d to POSIX file "{out}.pdf" as PDF
export d to POSIX file "{out}" as CSV
close d saving no
end tell'''
    subprocess.run(['osascript', '-e', script], check=True, capture_output=True, timeout=110)
    return {os.path.basename(f).rsplit('-', 1)[0]: list(csv.reader(open(f, encoding='utf8'), delimiter=';')) for f in glob.glob(f'{out}/*.csv')}


def amount(text):
    text = text.strip().replace('\u00a0', '').replace('\u202f', '')
    return None if text == '' else round(float(text.replace('.', '').replace(',', '.')), 2)


folder = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else tempfile.mkdtemp(prefix='photo-cost-')
compared = 0
for lang, words in WORDS.items():
    source = f'{FILES}/product-photo-cost-worksheet-{lang}.xlsx'
    stored = load_workbook(source, data_only=True)[words['tabs'][1]]
    assert (round(stored['B29'].value, 2), round(stored['B31'].value, 2)) == (768.2, 22.59)
    for n, (name, quotes) in enumerate(ORDERS.items()):
        book = load_workbook(source)          # saving with openpyxl drops the stored results
        sheet = book[words['tabs'][0]]
        for column, quote in zip('BC', quotes):
            for key, value in quote.items():
                sheet[f'{column}{ROW[key]}'] = value
        path = f'{folder}/{lang}-{n}.xlsx'
        book.save(path)
        tabs = numbers(path, path[:-5])
        assert set(tabs) == set(words['tabs']), tabs.keys()
        everything = [x for rows in tabs.values() for row in rows for x in row]
        assert not any(x.startswith('#') or 'error' in x.lower() for x in everything)
        own, example = tabs[words['tabs'][0]], tabs[words['tabs'][1]]
        wants = [(example, EXAMPLE_ROW, 1, TABLE_B)] + [(own, ROW, c, q) for c, q in enumerate(quotes, 1)]
        costs = []
        for rows, where, column, quote in wants:
            want = expected(quote)
            for key, value in want.items():
                got = amount(rows[where[key] - 1][column])
                assert (got is None) == (value is None) and (value is None or abs(got - value) < .0051), (lang, name, key, got, value)
                compared += 1
            costs.append(want['cost'])
        _, a, b = costs
        lower = '' if None in (a, b) else words['equal'] if round(a, 2) == round(b, 2) else words['quotes'][a > b]
        assert own[ROW['cheaper'] - 1][1] == lower, (lang, name, own[ROW['cheaper'] - 1], lower)
        if lang == 'en':
            print(f'{name}: ' + ' | '.join('empty' if c is None else f'{c:.2f}' for c in costs[1:]) + (f' -> {lower}' if lower else ''))
print(len(WORDS), 'languages,', len(ORDERS), 'orders,', compared, 'results equal in Numbers and in plain arithmetic; the example gives 768.20 and 22.59')
