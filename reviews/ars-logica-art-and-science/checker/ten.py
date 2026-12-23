"""Independent checks for Part Two, Lessons 77–105 and Exercises XXV–XXVII.

Python 3.9+. Run directly, no dependencies or network. A proposition is sQp.
Q denotes A/E/I/O. Signs in dilemmas attach to the propositional letters.
Ordinary categorical figures only. Reduced premises are put into the first
figure and *tested* before the original conclusion is recovered. A mnemonic
or the existence of a traditional name is never a test of validity.
"""

from itertools import product
from collections import Counter
from typing import NamedTuple

FORM = ("", "MPSM", "PMSM", "MPMS", "PMMS")
NAMES = ("", "Barbara Celarent Darii Ferio Barbari Celaront",
         "Cesare Camestres Festino Baroco Cesaro Camestros",
         "Darapti Felapton Disamis Datisi Bocardo Ferison",
         "Bramantip Camenes Dimaris Fesapo Fresison Camenos")
CAT = "AEIO"
CONTRA = dict(zip(CAT, "OIEA"))
WEAK = {"A": "I", "E": "O"}
DIRECT = {"B": "AAA", "C": "EAE", "D": "AII", "F": "EIO"}


def forms(figure, mood):
    m, p, s, n = FORM[figure]
    x, y, z = mood
    return m+x+p, s+y+n, "S"+z+"P"


def parse(a, b, c):
    """Read the figure and mood from three propositions in major-first order."""
    endpoints = a[::2] + b[::2]
    subject, predicate = c[::2]
    assert len(set(endpoints)) == 3 and subject != predicate
    middle, = set(endpoints) - set(c[::2])
    role = {middle: "M", predicate: "P", subject: "S"}
    f = FORM.index("".join(map(role.get, endpoints)))
    return f, a[1]+b[1]+c[1]


def distributed(p):
    s, q, t = p
    return ({s} if q in "AE" else set()) | ({t} if q in "EO" else set())


def valid(f, mood):
    """Distribution, quality and quantity, including traditional subalterns."""
    a, b, c = forms(f, mood)
    prem = distributed(a) | distributed(b)
    negatives = sum(q in "EO" for q in mood[:2])
    return ("M" in prem and distributed(c) <= prem
            and negatives == int(mood[2] in "EO")
            and any(q in "AE" for q in mood[:2]))


def strongest(f, premises):
    return next((q for q in CAT if valid(f, premises+q)), None)


def name(f, mood):
    result, = [n for n in NAMES[f].split()
               if "".join(x for x in n.upper() if x in CAT) == mood]
    return result


def convert(p, operation):
    if operation == "s" and p[1] in "EI":
        return p[::-1]
    if operation == "p" and p[1] == "A":
        return p[2]+"I"+p[0]
    raise ValueError((p, operation))


def contradictory(p):
    return p[0]+CONTRA[p[1]]+p[2]


class Reduction(NamedTuple):
    target: str
    steps: str
    proof: tuple


def reduce_mood(f, mood):
    assert valid(f, mood)
    a, b, c = forms(f, mood)
    strong = strongest(f, mood[:2])
    if strong != mood[2]:
        assert WEAK[strong] == mood[2]
        target, ops, proof = reduce_mood(f, mood[:2]+strong)
        return Reduction(target, ops+"w", proof)
    # Read the vowels, and s/p/c *after* one of the three relevant vowels.
    word = name(f, mood)
    target = DIRECT[word[0]]
    i = -1
    changes = []
    for letter in word[1:]:
        if letter.upper() in CAT:
            i += 1
        elif letter in "spc":
            changes.append((letter, i))
    if "c" in word:
        (_, index), = changes
        kept, dropped = (b, a) if index == 0 else (a, b)
        new, goal = contradictory(c), contradictory(dropped)
        proof = (new, kept, goal) if index == 0 else (kept, new, goal)
        assert parse(*proof) == (1, target)
        return Reduction(target, "c"+str(index+1), proof)
    ab = [a, b]
    ops = ""
    for op, pos in changes:
        if pos < 2:
            ab[pos] = convert(ab[pos], op)
            ops += op+str(pos+1)
    if "m" in word:
        ab.reverse()
        ops += "m"
    x, y = ab
    result = y[0]+target[-1]+x[2]
    proof = (x, y, result)
    assert parse(*proof) == (1, target)
    for op, pos in changes:
        if pos == 2:
            # For Bramantip the A just obtained, not the original I, is converted.
            result = convert(result, op)
            ops += op+"3"
    assert result == c
    return Reduction(target, ops, proof)


def modal(f, mood, modes):
    """Strongest conclusion in covered mixtures of Prior Analytics I.8–21.

    X plain, N necessary, C two-sided contingent, P one-sided possibility.
    '-' means no conclusion of the proposed form within these exercises.
    '?' flags untested mixtures. In particular this is not a rejection of
    arguments requiring a prior change of quality of a contingent premise.
    The exercise uses the modes on the terms, and an admissible plain minor
    is presumed. Material truth or Albert's 'simpliciter' condition is not
    decided here. Conclusions are for the displayed order of S and P.
    """
    if f not in (1, 2, 3):
        return "?"
    if not valid(f, mood):
        return "?" if "C" in modes and mood[1] in "EO" and f != 2 else "-"
    if modes in ("NN", "XX"):
        return modes[0]
    if set(modes) == {"X", "N"}:
        if f == 1:
            return modes[0]
        n = modes.index("N")
        if f == 2 or mood[-1] in "EO":
            return "N" if mood[n] == "E" else "X"
        return "N" if mood[n] == "A" else "X"
    if modes == "CC":
        return "-" if f == 2 else "C"
    if set(modes) == {"X", "C"}:
        if f == 2:  # I.18
            return "P" if mood[modes.index("X")] == "E" else "-"
        if modes == "XC" and mood[-1] in "EO":
            # III EAO or EIO converts to I with a plain negative major.
            # III OAO has its own reductio. Do not infer the stronger mode.
            return "?" if f == 3 and mood == "OAO" else "P"
        return "C"
    return "?"


def sorites(chain, goclenian=False):
    """Return all conclusions, strongest first, of a chain as actually ordered."""
    current, *rest = chain.split()
    intermediate = []
    for nxt in rest:
        a, b = (current, nxt) if goclenian else (nxt, current)
        assert a[0] == b[2]
        q = strongest(1, a[1]+b[1])
        if q is None:
            return intermediate, []
        current = b[0]+q+a[2]
        intermediate.append(current)
    out = [current]
    if current[1] in WEAK:
        out.append(current[0]+WEAK[current[1]]+current[2])
    return intermediate, out


def dilemma(conditionals, disjuncts):
    """Two conditional major premises, disjunctive minor, by ponens or tollens."""
    def negate(s):
        return s[1:] if s.startswith("-") else "-"+s
    antecedents, consequents = zip(*conditionals)
    if Counter(antecedents) == Counter(disjuncts):
        endings, direction = consequents, "constructive"
    elif Counter(map(negate, consequents)) == Counter(disjuncts):
        endings, direction = tuple(map(negate, antecedents)), "destructive"
    else:
        return None
    return ("simple" if len(set(endings)) == 1 else "complex",
            direction, tuple(dict.fromkeys(endings)))


# Independently transcribed logical data. Where the answer is a name or
# figure, compare the actual description before looking at the choice letter.
# In XXV, R = target, F = figure, M = mood with figure, O = operations.
XXV = [
    ("NEL HIL HON","R","EIO EAE AAA AII"),
    ("HEK KIF FOH","F","4 1 2 3"),
    ("TID TAB BID","F","3 1 4 2"),
    ("KEL CIL COK","M","Camestres Ferison Cesare Festino"),
    ("WAZ WAH HIZ","F","1 4 2 3"),
    ("VEG MAV MEG","M","Barbara Celarent Ferio Darii"),
    ("BOC BAS SOC","M","Bocardo Darapti Ferison Datisi"),
    ("SAB SIC CIB","M","Felapton Datisi Disamis Ferison"),
    ("HAD HAL LID","M","Darapti Felapton Bocardo Disamis"),
    ("NEF NIL LOF","M","Disamis Datisi Festino Ferison"),
    ("HEB KIB KOH","O","s1 ms3 s2 s1s2"),
    ("WAD WIL LID","O","s2 mp3 s1ms3 ms3"),
    ("BAK FOK FOB","R","AII EIO EAE AAA"),
    ("TAD CAT CID","M","Darii Ferio Barbari Celarent"),
    ("CAG NAC NAG","M","Barbari Celarent Barbara Darii"),
    ("BED DIC COB","R","EIO AAA EAE AII"),
    ("TEF TAZ ZOF","R","EIO AAA EAE AII"),
    ("LEB BIG GOL","M","Camenes Fesapo Bramantip Fresison"),
    ("DIG DAT TIG","O","s1ms3 ms3 s1p2 s2"),
    ("HAW KEW KEH","O","ms3 mp3 s2ms3 p2")
]

# Question, order, premises, claimed conclusion (or '?' if to be supplied).
XXVI = [
    (2,False,"WIF FED DEH","WOH"),
    (4,False,"MAA AAS SAL","?"),
    (5,False,"GOD DAT TAZ ZAL","GIL"),
    (7,False,"FAD DAM MAA AAL","FAL"),
    (8,False,"WIL LEH HAD DET","WOT"),
    (9,False,"NID DAF FAB BAT","NAT"),
    (11,True,"BAW ZAB DIZ","DAW"),
    (15,True,"MAI SAM VAS","VAI"),
    (20,True,"DAZ KAD FAK TIF","TIZ")
]


def book_tests(good):
    """Additional hand-encoded Study Check questions and short demonstrations."""
    core = [(f, m) for f, m in good if m[2] == strongest(f, m[:2])]
    assert Counter(f for f, _ in core) == {1:4, 2:4, 3:6, 4:5}
    assert all(m[0] in "AE" and m[1] in "AI" for f,m in good if f == 1)
    assert all(m[0] in "AE" and m[-1] in "EO" for f,m in good if f == 2)
    assert all(m[1] in "AI" and m[-1] in "IO" for f,m in good if f == 3)
    assert {f for f,m in good if m[-1] == "A"} == {1}
    # 79.4 uses the whole of one subject, treated as universal in its premise.
    for item, triple in [
        ("77.5", "PAM SIP SIM"), ("78.5", "DOW DAE EOW"),
        ("79.4", "BAF RAB RAF"), ("80.2", "EAA TAE TAA"),
        ("82.1", "FEM WAM WEF"), ("82.2/3","JAB SEB SEJ"),
        ("82.4/5","SAE SAH HIE"), ("82.6","MEL MAI IOL"),
        ("83.1","FAU TOU TOF"), ("83.2/3","MOP MAS SOP"),
        ("83.6","PAM MAS SIP"), ("95.4","BAI BAM MII"),
        ("99.2", "BAA WEA WEB"), ("100.3", "RAL MAR MAL"),
        ("XXVII.11", "BAA WEA WEB")]:
        f, m = parse(*triple.split())
        r = reduce_mood(f, m)
        print(item, f, m, name(f,m), r.target, r.steps or "direct")
    # 79.5, a particular in a universal major's place
    assert not valid(1, "IAA") and not valid(1, "IAI")
    # 83.5, Celantes and Dabitis recover equivalent indirect conclusions.
    assert convert("SEP", "s") == "PES" and convert("SIP", "s") == "PIS"
    # 86.1 and 87.6, compare what follows in the cases admitted by a premise.
    cases = [False, True]  # either state of the door or the weather
    assert all((not t or t) for t in cases) and not all(cases)
    assert any(cases) and any(not t for t in cases) and not all(cases)
    # 87.3, simple conversion by quality, quantity, mode, Prior I.3 and I.17.
    assert [qmode for qmode in ("IN","EC","EN","EX")
            if qmode[0]=="I" or (qmode[0]=="E" and qmode[1]!="C")] == ["IN","EN","EX"]
    # 89.4 and the printed L89 sorites
    for chain in ["AAB BAC CAD DAE EAF", "PAM MAA AAI IAR"]:
        steps, results = sorites(chain)
        assert len(steps) == len(chain.split())-1
        assert results[0] == chain[0]+"A"+chain[-1]
    # 90.2–3, read in reverse order
    assert sorites("REW SAR CAS", True)[0] == ["SEW","CEW"]
    assert sorites("MAB DAM TAD", True)[0] == ["DAB","TAB"]
    # 92.1, XXVI.3, broad disjunction with one disjunct removed.
    for removed in (0,1):
        remaining = [pair for pair in product((False,True),repeat=2)
                     if any(pair) and not pair[removed]]
        assert remaining and all(pair[1-removed] for pair in remaining)
    # 104.1, converse fails even when the conditional holds.
    assert any((not s or p) and p and not s for s,p in product((False,True),repeat=2))


def run():
    moods = [(f, "".join(m)) for f in range(1, 5) for m in product(CAT, repeat=3)]
    good = [(f, m) for f, m in moods if valid(f, m)]
    assert len(good) == 24 and sum(m[-1] == strongest(f, m[:2]) for f, m in good) == 19
    print("Ordinary figures checked", len(moods), "legitimate", len(good))
    for f, m in good:
        r = reduce_mood(f, m)
        print(f, m, name(f, m), r.target, r.steps or "direct", *r.proof)
    book_tests(good)
    xxv = ""
    for triple, query, options in XXV:
        f, m = parse(*triple.split())
        result = reduce_mood(f, m)
        expected = dict(R=result.target, F=str(f), M=name(f, m), O=result.steps)[query]
        assert options.split().count(expected) == 1
        xxv += "abcd"[options.split().index(expected)]
    print("XXV", xxv)
    for n, g, chain, claim in XXVI:
        intermediates, results = sorites(chain, g)
        print("XXVI", n, intermediates, results, claim in results if claim != "?" else "")
    print("XXVI.10", dilemma([("s","p"), ("s","q")], ["-p","-q"]))
    print("XXVI.16", dilemma([("q","p"), ("t","p")], ["q","t"]))
    for item, f, m, modes in [
        ("39.5",1,"AAA","NX"), ("39.6",2,"EAE","CC"),
        ("40.1",1,"AAA","NX"), ("40.2",1,"AAA","XN"),
        ("40.3",2,"AAA","NN"), ("40.4",2,"EAE","CC"), ("40.5",1,"AAA","CX"),
        ("85.1",1,"AAA","NX"), ("85.4",1,"AAA","XN"),
        ("87.5",1,"EAE","XC"), ("87.5",1,"EIO","XC"), ("T02",3,"EIO","XC")]:
        print(item, f, m, modes, modal(f, m, modes))
    # Same data as Celantes: no M is P, every S is M, hence no P is S.
    # Assume some P is S. Darii yields some P is M, contrary to no M is P.
    assert parse("SAM","PIS","PIM") == (1,"AII")
    assert contradictory("PIM") == convert("MEP","s")
    print("83.4 indirect proof by Darii with simple conversion verified")
    assert convert("HEA","s") == "AEH" and convert("HAA","p") == "AIH"
    # Each test was failed by someone. No student failed both (95.2).
    tests = [{"A"}, {"B"}]
    assert all(tests) and not set.intersection(*tests)


if __name__ == "__main__":
    run()
