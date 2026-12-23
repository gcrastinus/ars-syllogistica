"""Checks for the Introduction and First Act. Run with Python 3, no inputs.

The supplied examples of missing members and overlaps are witnesses. A
successful check on a finite sample is not a proof over an open-ended genus.
For W III.2 and L15.6 the domain is Euclidean number (a multitude of units).
"""
from itertools import product


def check_forms():
    # The rain example is about the same occasion. Enumerate only cases
    # compatible with the conditional granted in the argument.
    cases = {(ante, cons) for ante, cons in product((False, True), repeat=2)
             if not ante or cons}
    assert {(a, b) for a, b in cases if b and not a} == {(False, True)}  # L4.3
    assert not any(a and not b for a, b in cases)  # L5, modus ponens

    # L3.2 and L4, Barbara. Every possible empty/nonempty pattern of
    # three terms. Each A requires a nonempty subject.
    def affirmative(s, p):
        return bool(s) and s <= p
    for mask in range(256):
        c, b, a = [{i for i in range(8) if mask & (1 << i) and i & bit}
                   for bit in (1, 2, 4)]
        if affirmative(c, b) and affirmative(b, a):
            assert affirmative(c, a)


def partition(whole, *parts):
    union = set().union(*parts)
    return (whole - union, {x for x in whole if sum(x in part for part in parts) > 1},
            union - whole)


def check_divisions():
    # L15.5, mixed bases and uncovered cases. W III.9 is a positive
    # control in which both uncovered cases and overlaps are accepted.
    shoes = set(product(('L', 'R'), ('leather', 'canvas', 'rubber')))
    parts = [{s for s in shoes if s[1] == m} for m in ('leather', 'canvas')]
    missing, overlaps, foreign = partition(shoes, *parts, {s for s in shoes if s[0] == 'L'})
    assert (missing, overlaps, foreign) == ({('R', 'rubber')},
                                             {('L', 'leather'), ('L', 'canvas')}, set())
    print("L15.5 b and d. Missing", missing, "overlap", sorted(overlaps))
    figures = {'triangle', 'square', 'oblong', 'circle'}
    assert partition(figures, {'square', 'oblong'}, {'circle'}, {'square'}) == (
        {'triangle'}, {'square'}, set())
    print('W III.9 b and c. Missing triangle, overlap square.')
    # W III.2, L15.6. Parity depends only on remainder modulo two.
    assert partition({0, 1}, {0}, {1}) == (set(), set(), set())
    assert partition({0, 1}, {0}, {1}, {'circle'}) == (set(), set(), {'circle'})
    # W III.11 and 17, a right isosceles triangle has both descriptions.
    # Its perpendicular legs have lengths 1 and 1. An equilateral is neither.
    assert partition({'right isosceles', 'equilateral'}, {'right isosceles'},
                     {'right isosceles'})[:2] == ({'equilateral'}, {'right isosceles'})
    # W III.17 and 18, two independent failures. W III.19, test a
    # representative of each interval and each boundary.
    assert partition({'galley', 'steamship'}, {'galley'}, {'galley'})[:2] == (
        {'steamship'}, {'galley'})
    ages = {20, 40, 50, 60, 80}
    assert partition(ages, {x for x in ages if x < 60}, {x for x in ages if x > 40}) == (
        set(), {50}, set())


def check_definitions():
    # W IV.3. An extraneous instance suffices to refute convertibility.
    # Facts (is square, is quadrilateral, is knife, is tool with cutting blade)
    facts = {'oblong': (0, 1, 0, 0), 'wood saw': (0, 0, 0, 1),
             'square': (1, 1, 0, 0), 'paring knife': (0, 0, 1, 1)}
    broad = {opt: [item for item, row in facts.items() if row[i+1] and not row[i]]
             for opt, i in [('a', 0), ('c', 2)]}
    assert broad == {'a': ['oblong'], 'c': ['wood saw']}
    print('W IV.3 too broad', broad)
    # W IV.10, Euclid VII.16,18. Check witnesses for two strict inclusions.
    numbers = set(range(2, 10))
    plane = {a*b for a in numbers for b in numbers} & numbers
    square = {a*a for a in numbers} & numbers
    assert 6 in plane - square and 5 in numbers - plane and square < plane < numbers


if __name__ == '__main__':
    check_forms()
    check_divisions()
    check_definitions()
