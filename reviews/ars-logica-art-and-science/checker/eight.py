"""Independent checks for Lessons 48–76, Exercises XXIII and XXIV.

Run with Python 3. No source files or program code needed. Test data below
are semantic annotations by the reader, not a parser. Empty subjects follow
the specified square. A domain may be actual, possible, etc. but is fixed
during a calculation. No truth-functional reading of "if" is assumed.
"""
from itertools import combinations, product

# For occupied terms the choices of individuals are read by descent.
DIST, DET, MIX, COLL = "distributive", "determinate", "merely confused", "collective"
WORD, KIND, ONE, FIG = "material", "simple", "singular", "improper"
MODES = {
    "A": (DIST, MIX),  # "or" inside the predicate, under "every"
    "I": (DET, DET),   # one true identification suffices
    "E": (DIST, DIST),
    "O": (DET, DIST)
}


def supposition(form, position=0):
    """0 = subject, 1 = predicate. Context overrides the ordinary form."""
    if form in MODES:
        return MODES[form][position]
    return {"spelling": WORD, "grammar": WORD, "sound": WORD, "genus": KIND,
            "species": KIND, "predicability": KIND, "proper name": ONE,
            "demonstrative": ONE, "figure": FIG, "joint": COLL,
            "need unspecified": MIX, "essential generic": DIST}[form]


def descent(form, s, p):
    """Resolve to singulars if occupied. Absence is handled before descent."""
    if not s:
        return form in "EO"
    if form == "A":
        return all(any(i == j for j in p) for i in s)
    if form == "I":
        return any(i == j for i in s for j in p)
    if form == "E":
        return all(i != j for i in s for j in p)
    if form == "O":
        return any(all(i != j for j in p) for i in s)
    raise ValueError(form)


def categorical(form, s, p):
    """Direct truth test independent of the descent code."""
    return {"A": bool(s) and s <= p, "E": not bool(s & p),
            "I": bool(s & p), "O": not s or bool(s - p)}[form]


def subsets(u):
    return [set(t) for n in range(len(u) + 1) for t in combinations(u, n)]


def square():
    # Four individuals permit all four S/P regions to be occupied.
    u = set(range(4))
    pairs = list(product(subsets(u), repeat=2))
    for s, p in pairs:
        a, e, i, o = [categorical(f, s, p) for f in "AEIO"]
        assert [a, e, i, o] == [descent(f, s, p) for f in "AEIO"]
        assert a != o and e != i and not (a and e) and (i or o)
        assert (not a or i) and (not e or o)
        assert e == categorical("E", p, s) and i == categorical("I", p, s)
        assert not a or categorical("I", p, s)
        if a:
            assert categorical("E", s, u-p)
            # L67.1. The *complement* of the old predicate must be occupied.
            assert categorical("A", u-p, u-s) == bool(u-p)
        if i:
            assert categorical("O", s, u-p)
        if s and e:
            assert categorical("A", s, u-p)
        if s and o:
            assert categorical("I", s, u-p) and categorical("O", u-p, u-s)
        if p:  # L68.3 inverse and reciprocal
            assert categorical("E", u-s, p) == categorical("A", p, s)
    for f in "AO":
        assert any(categorical(f, s, p) and not categorical(f, p, s)
                   for s, p in pairs if s and p)
    # L61 and L62. Both subjects are animals, yet no one animal is both.
    assert descent("A", {1, 2}, {1, 2})
    assert not any(descent("A", {1, 2}, {j}) for j in (1, 2))
    # L63, L67. E and O with an empty subject do not obvert to affirmatives.
    for form, obverse in [("E", "A"), ("O", "I")]:
        assert categorical(form, set(), {1})
        assert not categorical(obverse, set(), u-{1})
    return len(pairs)


# Modal states = ways a dictum can hold or fail. Ordered as never, either, always.
STATES = [(False,), (False, True), (True,)]
VOWEL = {"A": (False, False), "E": (False, True),
         "I": (True, False), "U": (True, True)}  # mode denied, dictum denied


def modal(mode, values, vowel="A", *, strict=False):
    neg_mode, neg_dictum = VOWEL[vowel]
    values = [v != neg_dictum for v in values]
    if not values:
        raise ValueError("No cases")
    yes = {"possible": any(values), "necessary": all(values),
           "impossible": not any(values),
           "contingent": any(values) and (not strict or not all(values))}[mode]
    return neg_mode != yes


def corner(mode, vowel="A", *, strict=False):
    signature = tuple(modal(mode, s, vowel, strict=strict) for s in STATES)
    return {(False, False, True): "necessary", (True, False, False): "impossible",
            (False, True, True): "possible", (True, True, False): "possible not",
            (False, True, False): "strictly contingent",
            (True, False, True): "not strictly contingent"}[signature]


def modal_checks():
    names = ["Purpurea", "Iliace", "Amabimus", "Edentuli"]
    modes = ["possible", "contingent", "impossible", "necessary"]
    for name, target in zip(names, ["necessary", "impossible", "possible", "possible not"]):
        vowels = [v for v in name.upper() if v in VOWEL]
        assert len(vowels) == 4
        assert {corner(m, v) for m, v in zip(modes, vowels)} == {target}
    assert corner("contingent", "U", strict=True) != "necessary"
    for state in STATES:
        assert modal("possible", state, "E") != modal("possible", state, "U")
        assert modal("impossible", state) == modal("possible", state, "I")
        assert modal("necessary", state) == modal("possible", state, "U")
        assert modal("contingent", state, strict=True) == (
            modal("possible", state) and modal("possible", state, "E"))
    # L70. Members are fixed and the range has two alternative occasions.
    tables = list(product(list(product([False, True], repeat=2)), repeat=2))
    for occasions in tables:
        every = [all(row) for row in occasions]
        some = [any(row) for row in occasions]
        each_can = [any(col) for col in zip(*occasions)]
        assert not all(every) or all(some)
        assert not any(every) or any(some)
        assert (not all(each_can)) == any(not can for can in each_can)
    # Each can succeed separately, neither can do so simultaneously with the other.
    witness = [(True, False), (False, True)]
    assert not any(map(all, witness)) and all(map(any, zip(*witness)))
    return len(tables)


def compound(form, p, q, *, cause=None, follows=None):
    """For a strict conditional evaluate the supplied sequence, never p, q alone."""
    if form == "conditional":
        if follows is None:
            raise ValueError("The sequence must be judged independently")
        return follows
    if form == "causal":
        if cause is None:
            raise ValueError("The causal link is needed")
        return p and q and cause
    return {"copulative": p and q, "strict": p != q,
            "broad": p or q, "conjunctive": not (p and q)}[form]


def exponents(form, subjects, attribute, marked):
    if form == "exclusive":
        return (marked in subjects & attribute, not ((subjects - {marked}) & attribute))
    if form == "exceptive":
        return (categorical("A", subjects - {marked}, attribute),
                marked in subjects, marked not in attribute)
    raise ValueError(form)


def classify(mark, *, repeated=False, shared=False):
    """Which connective or qualification actually binds two assertions?"""
    if mark == "and":
        return "simple" if shared else "copulative"
    if mark == "as":
        return "specificative" if repeated else "reduplicative"
    return {"except":"exceptive", "only":"exclusive", "if":"conditional",
            "because":"causal", "but not both":"strict", "not both":"conjunctive",
            "or":"broad", "therefore":"rational"}[mark]


def contradictory(form):
    return {"conditional":"deny sequence", "copulative":"broad",
            "broad":"copulative", "strict":"both or neither",
            "conjunctive":"copulative without negating the parts"}[form]


def truth_rows(form):
    """All valuations of two parts, with an independently judged sequence/cause."""
    return {(p, q, link) for p, q, link in product([False, True], repeat=3)
            if compound(form, p, q, cause=link, follows=link)}


def conditions(target, option):
    """Can an incomplete answer also state a true condition?"""
    t, o = truth_rows(target), truth_rows(option)
    return {"sufficient": o <= t, "necessary": t <= o, "equivalent": t == o}


def compounds():
    for p, q in product([False, True], repeat=2):
        assert compound("copulative", p, q) != compound("broad", not p, not q)
        assert compound("broad", p, q) != compound("copulative", not p, not q)
        assert compound("strict", p, q) == (compound("broad", p, q)
                                             and compound("conjunctive", p, q))
        for link in [False, True]:
            assert compound("conditional", p, q, follows=link) == link
            assert compound("causal", p, q, cause=link) == all([p, q, link])
    # XXIV.1, 3, 7. Requiring an extra causal link makes a condition
    # sufficient for "and". Merely requiring both parts with no such link
    # is a necessary condition for "because".
    assert conditions("copulative", "causal") == {
        "sufficient": True, "necessary": False, "equivalent": False}
    assert conditions("causal", "copulative") == {
        "sufficient": False, "necessary": True, "equivalent": False}
    # L73.4 and L74.4–5
    assert not compound("copulative", True, False)
    assert compound("conditional", False, False, follows=True)
    assert not compound("conditional", True, True, follows=False)
    # L76.1–3
    assert exponents("exclusive", {1, 2}, {1}, 1) == (True, True)
    assert exponents("exceptive", {"fish"}, {"fish"}, "whale") == (True, False, True)


def workbook():
    """Interpretation of marked words/parts first. Answer letters are compared last."""
    d, t, m, c, w, k, s, f = DIST, DET, MIX, COLL, WORD, KIND, ONE, FIG
    xxiii = [
        ("spelling", 0, [d,s,k,w]), ("predicability", 0, [w,k,d,s]),
        ("proper name", 0, [s,d,t,m]), ("A", 0, [t,d,k,m]),
        ("species", 0, [d,k,w,s]), ("A", 0, [k,t,s,d]),
        ("genus", 0, [t,k,d,w]), ("demonstrative", 0, [w,s,d,t]),
        ("O", 0, [m,d,s,t]), ("E", 0, [s,d,t,k]), ("A", 1, [t,f,m,d]),
        ("grammar", 0, [t,w,f,k]), ("essential generic", 0, [m,t,d,c]),
        ("predicability", 0, [w,t,d,k]),
        ("E", None, [True, "requires subject", "essential", "empty false"]),
        ("need unspecified", 0, [t,m,d,w]), ("O", 0, [d,t,s,m]),
        ("sound", 0, [s,w,f,k]),
        ("A", None, ["negative", False, "negative false", "imaginary"]),
        ("figure", 1, [w,t,c,f])]
    actual = ""
    for form, position, options in xxiii:
        result = categorical(form, set(), {1}) if position is None else supposition(form, position)
        actual += "abcd"[options.index(result)]
    assert actual == "dbabbdbbdbcbcdabbbbd"  # printed XXIII
    # XXIV. Answers by semantic content. For the "when" prompts this assumes
    # a request for a complete condition. The prose review tests that assumption.
    cp = classify("and")
    items = {
        1: (cp, ["broad","causal",cp,"conditional"]),
        3: (cp, ["causal","broad",cp,"exclusive"]),
        4: (cp, ["simple",cp,"causal","disjunctive"]),
        5: (classify("and", shared=True), [cp,"simple","conjunctive","disjunctive"]),
        7: (classify("because"), ["causal",cp,"conjunctive","conditional"]),
        12: (classify("only"), ["reduplicative","exceptive","conditional","exclusive"]),
        13: (len(exponents("exceptive", {1,2}, {1}, 2)), [2,2,3,1]),
        14: (classify("except"), ["exceptive","conjunctive","exclusive",cp]),
        19: (classify("as"), ["simple","causal","reduplicative","exclusive"]),
        20: (contradictory(classify("if")), ["deny sequence","deny consequent","converse",cp])}
    for n, (kind, a, b, options) in {
        2: ("strict",0,1,"onxb"), 6: ("broad",1,0,"noba"),
        8: ("broad",1,0,"abno"), 9: ("conjunctive",0,1,"oubn"),
        10: ("broad",1,0,"naob"), 17: ("broad",1,0,"onba")}.items():
        # x exactly one, a at least one, u not both, b both, o one false, n neither
        assert compound(kind, bool(a), bool(b))
        items[n] = ({"strict":"x","broad":"a","conjunctive":"u"}[kind], options)
    for n, (yard, marked, attribute, options) in {
        11: ("gdht","t","ht","loyp"), 15: ("dchg","d","","opyl"),
        16: ("cgtd","c","c","oply"), 18: ("tdgu","t","td","pylo")}.items():
        has, alone = exponents("exclusive", set(yard), set(attribute), marked)
        # y yes, l marked one lacks, o another has, p positive part alone
        items[n] = ("l" if not has else "o" if not alone else "y", options)
    actual = "".join("abcd"[items[n][1].index(items[n][0])] for n in range(1,21))
    assert actual == "cccbbdaabbbdcaddddca"  # printed XXIV
    return len(items) + len(xxiii)


if __name__ == "__main__":
    print("S/P pairs:", square(), "quantified modal tables:", modal_checks())
    compounds()
    print("XXIII and XXIV answer letters matching the intended reading:", workbook())
