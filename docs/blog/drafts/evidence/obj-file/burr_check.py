# Checks that the six bars of the hero are a real interlocking puzzle: no two bars share space, each bar is in one
# piece, only the uncut key can move when it is assembled, and it comes apart bar by bar with straight slides.
#   python3 burr_check.py
import itertools
import json
import os

CUTS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'burr_pieces.json')))
BARS = ['X0', 'X1', 'Y0', 'Y1', 'Z0', 'Z1']   # the axis the bar runs along, and which of the pair it is
STEPS = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]


def through(cell):
    """The bars whose uncut 2 x 2 x 8 outline covers this cell."""
    x, y, z = cell
    found = []
    if z in (-1, 0) and -2 <= y < 2:
        found.append('X0' if y < 0 else 'X1')
    if x in (-1, 0) and -2 <= z < 2:
        found.append('Y0' if z < 0 else 'Y1')
    if y in (-1, 0) and -2 <= x < 2:
        found.append('Z0' if x < 0 else 'Z1')
    return found


cells = [c for c in itertools.product(range(-4, 4), repeat=3) if through(c)]
bars = {b: {tuple(c) for c in CUTS[b]} for b in BARS}
for c in cells:
    if len(through(c)) == 1:
        bars[through(c)[0]].add(c)
assert sum(len(b) for b in bars.values()) == len(cells) == len(set().union(*bars.values()))
print('no overlaps and no gaps:', len(cells), 'cells')


def shift(cell, step, n):
    return tuple(cell[i] + step[i] * n for i in range(3))


for name, bar in bars.items():
    todo, seen = [next(iter(bar))], set()
    while todo:
        c = todo.pop()
        if c in bar and c not in seen:
            seen.add(c)
            todo += [shift(c, s, 1) for s in STEPS]
    assert seen == bar, name
print('every bar is one piece')


def free(group, rest):
    a, b = set().union(*(bars[x] for x in group)), set().union(*(bars[x] for x in rest))
    return [s for s in STEPS if all(shift(c, s, n) not in b for c in a for n in range(1, 9))]


first = [g for r in (1, 2, 3) for g in itertools.combinations(BARS, r) if free(g, [b for b in BARS if b not in g])]
assert first == [('Z0',)], first
print('assembled, only the key Z0 can move')
left, order = list(BARS), []
while len(left) > 1:
    out = next(b for b in left if free([b], [x for x in left if x != b]))
    order.append(out)
    left.remove(out)
print('it comes apart in this order:', ', '.join(order + left))
