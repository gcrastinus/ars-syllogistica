"""Independent checks for Judgment. Run with Python 3 (standard library only).

Input conventions: one proposition is form, subject, predicate. A lower-case
letter in a term slot means its complement. Signs in modal input are separate:
a leading minus denies the mode, a trailing minus denies the dictum.
The formalizations of English and the sense of an equivocal word are judgments
by a reader. The code checks their consequences, not their translations.
"""
from itertools import product

FORMS = 'AEIO'
LETTERS = 'abcd'


def distributed(form):
    return ('S' if form in 'AE' else '') + ('P' if form in 'EO' else '')


def truth(form, subject, predicate):
    a = bool(subject) and subject <= predicate
    i = bool(subject & predicate)
    return {'A': a, 'E': not i, 'I': i, 'O': not a}[form]


def powerset(items):
    return [frozenset(x for x, pick in zip(items, mask) if pick)
            for mask in product((False, True), repeat=len(items))]


# Which of the four regions are inhabited? This suffices for all two-term
# categorical formulas here, including those with complements.
def interpretations(s, p):
    for domain in powerset(list(product((0, 1), repeat=2)))[1:]:
        sets = {}
        for i, name in enumerate((s, p)):
            sets[name] = {u for u in domain if u[i]}
            sets[name.lower()] = domain - sets[name]
        yield sets


def values(prop, nonempty='', empty=''):
    f, x, y = prop
    for terms in interpretations(x, y):
        if all(terms[t] for t in nonempty) and not any(terms[t] for t in empty):
            yield terms, truth(f, terms[x], terms[y])


def square(given, assumed, target):
    possibilities = {truth(target, t['S'], t['P'])
                     for t, v in values(given + 'SP') if v == assumed}
    return {frozenset([True]): 'T', frozenset([False]): 'F',
            frozenset([False, True]): '?'}[frozenset(possibilities)]


def transform(operation, prop, nonempty='', empty=''):
    f, x, y = prop
    if operation == 'contradict':
        return dict(zip('AEIO', 'OIEA'))[f] + x + y
    if operation == 'converse':
        if f == 'O':
            return '-'
        target = ('I' if f == 'A' else f) + y + x
    elif operation == 'obvert':
        target = dict(zip('AEIO', 'EAOI'))[f] + x + y.lower()
    elif operation == 'contrapose':
        if f == 'I':
            return '-'
        target = ('O' if f == 'E' else f) + y.lower() + x.lower()
    else:
        raise ValueError(operation)
    a, b, c = target
    applicable = [t for t, v in values(prop, nonempty, empty) if v]
    if not applicable:
        return 'inconsistent'
    return target if all(truth(a, t[b], t[c]) for t in applicable) else '-'


def equipollent(form, pre=False, post=False):
    # The placement test on an O with an additional post-negative asks
    # specifically about subcontraries in Wade II.18.
    if post:
        if form not in 'AE':
            return '-'
        form = {'A': 'E', 'E': 'A'}[form]
    return dict(zip('AEIO', 'OIEA'))[form] if pre else form


def diagram(premises, circles):
    cells = {''.join(sorted(c)) for c in powerset(circles) if c}
    shaded, marks, imports = set(), [], []
    for form, x, y in premises:
        area = {c for c in cells if x in c and ((y in c) == (form in 'EI'))}
        if form in 'AE':
            shaded |= area
        else:
            marks.append((form, area))
        if form == 'A':
            imports.append(x)
    # Preserve all candidate cells. An O marker is not a witness.
    return (sorted(shaded),
            [(f, sorted(area - shaded)) for f, area in marks],
            {x: sorted(c for c in cells - shaded if x in c) for x in imports})


def modal_signature(mode):
    # Three cases of the dictum: necessary, impossible, genuinely contingent.
    possible_values = [(True,), (False,), (False, True)]
    quantifier = mode.strip('-')
    result = []
    for case in possible_values:
        facts = tuple(v != mode.endswith('-') for v in case)
        status = {'N': all(facts), 'X': not any(facts), 'P': any(facts)}
        result.append(status[quantifier] != mode.startswith('-'))
    return tuple(result)


def corner(mode):
    return next(f for f, m in zip('AEIO', ('N', 'X', 'P', 'P-'))
                if modal_signature(m) == modal_signature(mode))


def compare_modes(first, second):
    return 'a' if corner(first) == corner(second) else 'b'


def senses(simultaneous, subject):
    return {(1, 0): 'a', (0, 1): 'b', (1, 1): 'c', (0, 0): 'd'}[simultaneous, subject]


def exercise_v():
    # Candidate forms and the required extension, or one form and four
    # proposed distributions in order. '-' stands for neither. The majority
    # quantifier in #13 need only be distinguished from universal negative.
    questions = [
        ('EOAI', '-'), ('OAIE', '-'), ('OIAE', '-'), ('A', 'S - SP P'),
        ('I', '- SP P S'), ('I', 'SP S - P'), ('A', 'S P SP -'), ('O', 'S SP - P'),
        ('AEOI', 'S'), ('IAOE', '-'), ('EOIA', 'A'), ('EIOA', 'E'), ('IOAE', 'E'),
        ('IOEA', 'E'), ('IOEA', 'I'), ('OEAI', 'A'), ('EAIO', 'I'), ('OAIE', 'A'),
        ('OEIA', 'S'), ('E', '- SP P S')]
    for candidates, goal in questions:
        if len(candidates) == 1:
            mapped, wanted = goal.split(), distributed(candidates) or '-'
        else:
            mapped = [f if goal in FORMS else distributed(f) or '-' for f in candidates]
            wanted = goal
        assert mapped.count(wanted) == 1
        yield LETTERS[mapped.index(wanted)]


def exercise_vi():
    data = ['CGH EGH ECH', 'WD EWD', 'GW AGW', 'FC EFC', 'WHB IBH EWB', 'WN OWN',
            'ZDH ADH EZH', 'DGF IFG EDF', 'HTW AWT AHW', 'DCZ OZC EZD', 'TZ ITZ',
            'WN ENW', 'CT ICT', 'WB IWB', 'LW IWL', 'ZHK OHK AZK', 'BFD IFD EDB',
            'BTF EFT EFB', 'HDN END INH', 'CG IGC']
    for case in data:
        circles, *premises = case.split()
        yield diagram(premises, circles)


def exercise_vii(assume_required=True):
    t = transform
    return [t('converse', 'IKH'), square('A', True, 'E'),
            t('contrapose', 'AGC', 'c' if assume_required else ''),
            equipollent('A', pre=True) + 'ZG', equipollent('A', post=True) + 'FG',
            t('converse', 'AZH'), equipollent('A', True, True) + 'KH',
            t('contradict', 'INK'), square('A', False, 'I'), square('E', False, 'O'),
            square('A', False, 'E'), equipollent('O', post=True), square('I', True, 'O'),
            t('obvert', 'OBD', empty='B'), square('I', True, 'A'), t('contradict', 'ONG'),
            t('obvert', 'ETB', 'T' if assume_required else ''), square('O', False, 'E'),
            t('contrapose', 'EBL', empty='B'), equipollent('I', pre=True) + 'FC']


def exercise_viii():
    eq = compare_modes
    def infer(a, v, b):
        return {'T': 'a', 'F': 'b', '?': 'c'}[square(corner(a), v, corner(b))]
    return [eq('-N', 'P'), eq('-N-', 'X'), eq('-P-', 'N'), eq('N-', 'X'),
            senses(1, 1), senses(0, 1), infer('N', True, 'P'), senses(0, 0),
            eq('-X', 'X'), eq('-P', 'X'), senses(1, 0), eq('-N', 'P-'),
            eq('X-', 'X'), eq('-N', 'P-'), eq('P-', 'P-'), eq('X-', 'X'),
            eq('-P-', 'N'), eq('-X', 'P'), infer('P', False, 'P-'), infer('P', False, 'X')]


def study():
    # Consequences and diagram calculations used for Study Checks 18–27.
    assert distributed('O') == 'P' and distributed('E') == 'SP'
    assert [truth(f, set(), {1}) for f in FORMS] == [False, True, False, True]
    assert square('A', True, 'I') == 'T' and square('A', True, 'O') == 'F'
    assert square('A', False, 'E') == '?' and square('I', True, 'A') == '?'
    assert square('I', False, 'O') == 'T' and square('I', True, 'O') == '?'
    assert transform('converse', 'ESP') == 'EPS' and transform('converse', 'ASP') == 'IPS'
    assert transform('obvert', 'ESP', 'S') == 'ASp'
    assert transform('obvert', 'EGL', empty='G') == transform('contrapose', 'ISP') == '-'
    assert corner('-P') == 'E' and corner('-N') == 'O'
    assert corner('-P-') == 'A'
    assert [diagram([f+'SP'], 'SP') for f in FORMS] == [
        (['S'], [], {'S': ['PS']}), (['PS'], [], {}),
        ([], [('I', ['PS'])], {}), ([], [('O', ['S'])], {})]
    assert diagram(['ISM', 'EMP'], 'SPM') == (['MP', 'MPS'], [('I', ['MS'])], {})
    assert diagram(['ISM', 'APM'], 'SPM')[1] == [('I', ['MPS', 'MS'])]
    for f in FORMS:
        print(f, distributed(f) or 'neither', 'if T, AEIO:', ''.join(square(f, True, g) for g in FORMS),
              'if F, AEIO:', ''.join(square(f, False, g) for g in FORMS))


def compare_with_print():
    """Compare the calculations with separately transcribed printed results."""
    # These are downstream observations only. They do not supply any inference.
    assert ''.join(exercise_v()) == 'dcbaacadaadadcaccbdb'
    # Inside each cell, the code lists every circle the cell belongs to.
    # A prefixed '+' means witness, '~' means conventional mark, else shading.
    answers = ['CGH CH GH', 'DW', 'G', 'CF', 'BHW BW +BH', '~W', 'D DHZ DZ HZ',
               'DF DFG +FG', 'H HT HW W', 'CDZ DZ ~Z', '+TZ', 'NW', '+CT', '+BW',
               '+LW', 'HZ Z ~H', 'BD BDF +DF', 'BF BFT FT', 'DHN DN +HN', '+CG']
    diagrams = list(exercise_vi())
    assert len(diagrams) == len(answers)
    for n, ((shade, marks, _), expected) in enumerate(zip(diagrams, answers), 1):
        assert all(len(cells) == 1 for _, cells in marks)
        actual = shade + [('+' if f == 'I' else '~') + cells[0] for f, cells in marks]
        assert ' '.join(actual) == expected, (n, actual, expected)
    assert ' '.join(exercise_vii()) == 'IHK F Acg OZG EFG IHZ IKH ENK ? ? ? - ? - ? ANG ATb F - EFC'
    assert ''.join(exercise_viii()) == 'bbaacbadbaaabaabaaaa'
    assert [n for n, (a, b) in enumerate(zip(exercise_vii(), exercise_vii(False)), 1)
            if a != b] == [3, 17]


if __name__ == '__main__':
    study()
    print('V', ''.join(exercise_v()))
    print('VI', 'cells by positive membership, shading / marks / A import candidates')
    for n, (shade, marks, imports) in enumerate(exercise_vi(), 1):
        print(n, shade, marks, imports)
    print('VII', ' '.join(exercise_vii()))
    print('VII without tacit existence:', [(i, a, b) for i, (a, b) in
          enumerate(zip(exercise_vii(), exercise_vii(False)), 1) if a != b])
    print('VIII', ''.join(exercise_viii()))
    compare_with_print()
    print('V–VIII agree for 80/80 with existence presupposed in VII 3 and 17.')
