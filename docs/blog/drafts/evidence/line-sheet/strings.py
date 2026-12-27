"""Loads strings_<lang>.py and checks it against the English file, so a missing word stops the build."""
import importlib, re

PLACEHOLDER = re.compile(r'\{\w*\}')


def compare(en, other, path, problems):
    if isinstance(en, dict) and isinstance(other, dict):
        for k in sorted(set(en) ^ set(other)):
            problems.append(f'{path}.{k}: ' + ('missing' if k in en else 'not in the English file'))
        for k in set(en) & set(other):
            compare(en[k], other[k], f'{path}.{k}', problems)
    elif isinstance(en, list) and isinstance(other, list):
        if len(en) != len(other):
            problems.append(f'{path}: {len(other)} items, English has {len(en)}')
        for i, (a, b) in enumerate(zip(en, other)):
            compare(a, b, f'{path}[{i}]', problems)
    elif type(en) is not type(other):
        problems.append(f'{path}: should be {type(en).__name__}')
    elif isinstance(en, str) and set(PLACEHOLDER.findall(en)) != set(PLACEHOLDER.findall(other)):
        problems.append(f'{path}: placeholders differ from {en!r}')


def load(lang):
    en = importlib.import_module('strings_en').STR
    words = importlib.import_module(f'strings_{lang}').STR
    problems = []
    compare(en, words, lang, problems)
    if problems:
        raise SystemExit('\n'.join(problems))
    # These end up inside formulas and dropdown lists of the workbook, where Excel has its own limits.
    lists = {'status': words['status'] + [words['example']], 'assembly': words['assembly'], 'order_types': words['order_types']}
    for name, items in lists.items():
        if len(','.join(items)) > 255 or any(',' in x or '"' in x for x in items):
            problems.append(f'{name}: no commas or double quotes, 255 characters in all')
    if any('"' in x for x in words['checks'] + words['results'] + [words['not_found']]):
        problems.append('checks, results, not_found: no double quotes')
    if any(len(x) > 31 or re.search(r'[\[\]:*?/\\]', x) for x in words['tabs']):
        problems.append('tabs: 31 characters at most, none of [ ] : * ? / \\')
    if problems:
        raise SystemExit('\n'.join(problems))
    return words
