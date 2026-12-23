"""Rebuild the formal answers for the third act without an answer file.

Run with python3 three.py. The first two premise positions in a four-character
form code are major, minor. The third letter gives the proposed conclusion.
Digits are figures. S, P and M have bits 4, 2 and 1 in a diagram. A mark
tagged 'assumed' is the drawing convention for a negative with an empty
subject still possible. The model cross-check is categorical only.
"""
from itertools import product

FORMS = "AEIO"
PAIR = {1: ("MP", "SM"), 2: ("PM", "SM"), 3: ("MP", "MS"), 4: ("PM", "MS")}
BITS = {"S": 4, "P": 2, "M": 1}
CELLS = set(range(1, 8))
OPPOSITE = dict(zip("AEIO+-", "OIEA-+"))


def parse(code):
    a, b, c, f = code
    x, y = PAIR[int(f)]
    return a + x, b + y, c + "SP"


def distributed(prop):
    q, s, p = prop
    return set({"A": s, "E": s+p, "I": "", "O": p}[q])


def violations(x, y, z):
    shared = set(x[1:]) & set(y[1:])
    assert len(shared) == 1 and set(z[1:]) == set(x[1:]) ^ set(y[1:])
    d = distributed(x) | distributed(y)
    n = sum(t[0] in "EO" for t in (x, y))
    reasons = []
    if not shared <= d:
        reasons.append("undistributed middle")
    for term, name in zip(z[1:], ("minor", "major")):
        if term in distributed(z) - d:
            reasons.append("illicit " + name)
    if n == 2:
        reasons.append("two negatives")
    if bool(n) != (z[0] in "EO"):
        reasons.append("quality")
    if all(t[0] in "IO" for t in (x, y)):
        reasons.append("two particulars")
    return reasons


def possible(x, y):
    s, p = sorted(set(x[1:]) ^ set(y[1:]))
    return [q+t for t in (s+p, p+s) for q in FORMS if not violations(x, y, q+t)]


def circle(letter):
    return {i for i in CELLS if i & BITS[letter]}


def region(prop):
    q, s, p = prop
    return (circle(s) - circle(p)) if q in "AO" else (circle(s) & circle(p))


def true(prop, occupied):
    q, s, _ = prop
    hit = bool(region(prop) & occupied)
    # For empty S, A and I are false, E and O true.
    if q in "AO":
        return (bool(circle(s) & occupied) and not hit) == (q == "A")
    return hit == (q == "I")


def diagram(code):
    x, y, z = parse(code)
    assert not violations(x, y, z)
    shaded = set().union(*(region(t) for t in (x, y) if t[0] in "AE"))
    mark = ""
    forced = {t[1] for t in (x, y) if t[0] == "A"}
    if z[0] in "IO":
        parts = [region(t) - shaded for t in (x, y) if t[0] in "IO"]
        if parts:
            here, = parts
            mark = "×"
        else:
            options = [circle(t) - shaded for t in sorted(forced)
                       if len(circle(t) - shaded) == 1 and circle(t)-shaded <= region(z)]
            if options:
                here = options[0]
                mark = "⊗"
            else:
                assert z[0] == "O" and "S" not in forced
                here = circle("S") - shaded
                mark = "⊗assumed"
        assert len(here) == 1 and here <= region(z)
        mark += str(min(here))
    else:
        assert region(z) <= shaded
    return "".join(map(str, sorted(shaded))) + mark


def verify_forms():
    models = [{c for c in CELLS if m & (1 << (c-1))} for m in range(128)]
    valid = []
    for f, a, b, c in product(PAIR, FORMS, FORMS, FORMS):
        code = a+b+c+str(f)
        x, y, z = parse(code)
        sem = all(true(z, m) for m in models if true(x, m) and true(y, m))
        assert sem == (not violations(x, y, z)), code
        if sem:
            valid.append(code)
    assert len(valid) == 24
    assert sum("⊗" in diagram(code) for code in valid) == 9
    return valid


def negate(t):
    return OPPOSITE[t[0]] + t[1:]


def compound(code):
    """N = not both, X = exclusive, B = broad, C = conditional.
    Members are signed predicates or categorical forms. Columns after the
    connective are left member, right member, given and optional proposal.
    This tests detachment rules, not a material definition of conditionals.
    """
    op, l, r, given, *claim = code.split("/")
    other = None
    if op == "C":
        if given == l:
            other = r
        if given == negate(r):
            other = negate(l)
    else:
        assert op in "XNB"
        for a, b in [(l, r), (r, l)]:
            if given == a and op in "NX":
                other = negate(b)
            if given == negate(a) and op in "XB":
                other = b
    if claim:
        return other == claim[0]
    return other or "none"


def mode(code):
    """Strongest answer for the printed patterns, not all Aristotle mixtures.
    N necessary, T two-sided contingent, R plain, - no such conclusion.
    Two contingent premises in figure 2 fail. Figure 1 also covers the
    complementary conversion of a contingent minor in Prior Analytics I.14.
    Each answer concerns the stated conclusion, not every weaker claim.
    """
    form, modes = code[:4], code[4:]
    f = form[-1]
    if modes == "TT" and f == "2":
        return "-"
    if "T" in modes:
        if modes == "TT" and f == "1" and form[1] in "EO":
            # Same terms, opposite quality, quantity kept. This is specific
            # to two-sided contingency, not ordinary conversion of an E or O.
            form = form[0] + {"E": "A", "O": "I"}[form[1]] + form[2:]
        if (f == "1" and modes in ("TR", "TT") and form[1] in "AI"
                and not violations(*parse(form))):
            return "T"
        raise ValueError("Consult Prior Analytics on this mixture: " + code)
    if violations(*parse(form)):
        return "-"
    if modes == "NN" or (modes == "NR" and f == "1"):
        return "N"
    if modes == "RR" or (modes == "RN" and f == "1"):
        return "R"
    raise ValueError(code)


def abc(ok):
    return "a" if ok else "b"


IX = """EAE2 AEO2 AAI3 EIO2 AII3 IAI3 AEE2 EAO1 AII3 OAO3
        EIO1 AEO2 AII1 OAO3 AAI3 AAI1 AEE4 AAA1 EIO3 IAI3"""
X = """IAI3 OAO2 EIA3 AAA2 EIO3 OAO2 EAO2 EEE1 IAI1 AAI1
       AOI4 IAE3 AAI1 AEO2 AAA4 AAI3 AAO2 AEO2 EIO4 AIO1"""
XI = """AEE1 AEA1 AIE2 AEO3 AAO3 AEO2 EAO2 EAE1 AII3 AAI3
        AOO1 IAI3 EIO2 AEO4 AII2 OIO4 AAO3 IAI3 AII3 EAO1"""
XII = """EWT/AWL IKL/AKG ETD/AZT AKD/ELD IHZ/AHG ECF/AKC ITH/ODH ODK/ADZ
         ADN/AHD AHK/ATH EGZ/AZW ELW/IWF AGZ/AZK ECF/ALF OWD/OWK EKD/ICD
         AFT/AFB AHB/EWB OZW/EWF AGD/ODK"""
XIII = """X/+K/+G/+G/-K X/+Z/+T/+Z/+T N/OGL/OFG/OFG/AGL X/EGW/AGZ/EGW/AGZ
N/+K/+H/+H/-K N/+G/+T/-T/+G N/+W/+Z/-W/+Z X/+C/+D/-C/-D B/+L/+Z/+Z/-L B/+N/+B/-B/+N
X/+H/+C/-H/+C X/+Z/+T/+Z/+T N/OZT/AFT/OZT/OFT N/+F/+N/-F/+N X/+L/+N/+L/+N
X/+Z/+F/+F/-Z B/IFB/OFC/IFB/AFC B/ILH/AKL/OKL/ILH N/+F/+G/+G/-F B/OGD/IGK/IGK/AGD"""
XIV = """C/+F/+N/-N/-F C/OHC/IZC/AHC/EZC C/+H/+Z/+H/+Z C/ICH/OGH/ICH/OGH
C/EBD/ACB/ACB/EBD C/+Z/+N/+N/+Z C/+T/+D/+T/+D C/OKN/ANG/ANG/OKN C/EHF/IFK/EFK/IHF
C/+T/+K/+T/+K C/ONC/ACG/ANC/OCG C/OCL/ITL/ITL/OCL C/ECH/ACG/OCG/ICH C/OCB/OCT/ACB/ACT
C/IBZ/ALB/EBZ/OLB C/+G/+K/-K/-G C/OWD/EWF/AWD/IWF C/AFT/OFL/AFL/OFT C/IHD/OHK/EHD/AHK C/+F/+C/-F/-C"""
XV = """B/OWZ/OWB/OWB X/EFB/ICF/EFB N/+wG/+wL/+wG X/INK/AKT/INK X/+cW/+cF/-cW
C/EWK/EGW/IGW C/+zT/+zL/+zL X/+zF/+zK/-zK C/+fN/+fW/-fW C/IZK/ADK/EZK N/+nK/+nT/+nK
C/-zG/+zN/-zG C/IHZ/EGH/IGH N/ICH/INH/ECH B/ONZ/EZK/ANZ C/+hZ/+hC/-hC X/+kL/+kD/-kL
C/AZW/EWT/AZW X/OCZ/OGC/OGC N/+lD/+lW/+lW"""
XVI = """EIO3 III3RRT EAO1 B/OHC/ABC/ABC/AHC EAE2 X/OIS/ISM/ESM/OIS
AIA3 N/+B/+S/-B/+S EIO2 EIO2 N/ERS/ESS/IRS/ESS X/+S/+T/-S/-T AEE4RRN
AIE1 AIO4 X/IOM/OMV/IOM/OMV EAO2 AEE2 EIO4 AOA2"""
XVII = """AAI2RR AEI1RR OAO2RR OIE1RR IAE1NR OAO3RR EIO2TT EAO1NR AEO1NR EOI1RR
AOE2RR AEO1RR AAO1NR AII2NN EEA1RR EIO3NN AII1NN AII2NN EIE1RN AAI2RR"""
XVIII = """AII1/IIO2 AAO1/AOO2 EAO2/AOO2 EAO2/AOO2 AAI1/EIO1/OOO2 AAI1/AII1
AEE2/IEO2/AOO2 AEO2/AOO2 EIO2/AOO2 OAI1/EIO1/AOO2
AEE2/AEE2/AEO2/AOO2/AOO2 AII1/EIO1/AOO2/AOO2 AAA1/AAA1/EAO2/AOO2/AOO2
AII1/AII1/EIO2/AOO2/AOO2 AEE2/AEE2/AEO2/AOO2/AOO2 AEE2/OEE2/AEO2/AOO2/AOO2
AAE2/AEE2/AEO2/AOO2/AOO2 AEE2/AEE2/AEO2/AOO2 AAI1/EIO2/AOO2/AOO2 AEE2/AEO2/AOO2/IOO2"""


def calc16(case):
    if "/" in case:
        return compound(case)
    if len(case) == 7:
        return mode(case[:-1]) == case[-1]
    return not violations(*parse(case))


def chain(codes):
    links = codes.split("/")
    assert all(old[2] == new[1] for old, new in zip(links, links[1:]))
    return [j for j, code in enumerate(links, 1) if violations(*parse(code))]


def show(name, data, solve):
    cases = data.split()
    assert len(cases) == 20
    print(name, " ".join(f"{i}={solve(code)}" for i, code in enumerate(cases, 1)))


def study():
    print("28.3", possible("ECA", "IBA"))
    print("32", {c: diagram(c) for c in verify_forms() if "⊗" in diagram(c)})
    print("33.3–6", distributed("ESP"), distributed("OSP"), violations(*parse("AAA2")), violations(*parse("EEE1")))
    print("34.1,3,4", violations(*parse("AAA1")), violations(*parse("IAA1")), distributed("ASP"))
    print("35.1,3,4", possible("AMP", "ISM"), possible("EMP", "ESM"), possible("IMP", "ISM"))
    print("36.1–6", [compound(c) for c in """N/+B/+C/+B/-C N/+B/+C/-B/+C B/+O/+E/-O/+E
        B/+B/+C/+B/-C X/+B/+C/+B/-C""".split()], negate("ABC"))
    print("37.1,2,4–6", [compound(c) for c in """C/+B/+C/+B/+C C/+B/+C/-C/-B C/+R/+W/+W/+R
        C/+R/+W/-R/-W C/-B/+C/-C""".split()])
    print("38.1–4", [compound(c) for c in "B/+B/+C/+B C/+B/+C/-C B/ABC/IDF/EDF".split()], negate("IBC"))
    print("39.4–6", compound("C/+P/+W/+W/+P"), mode("AAA1NR"), mode("EAE2TT"))
    print("40.1–5", [mode(c) for c in "AAA1NR AAA1RN AAA2NN EAE2TT AAA1TR".split()])
    print("41.1–2", chain("AAA1/AAA1"), chain("AAA1/IAI1"))


if __name__ == "__main__":
    study()
    show("IX", IX, diagram)
    for name, src in [("X", X), ("XI", XI)]:
        show(name, src, lambda t: abc(not violations(*parse(t))))
    show("XII", XII, lambda t: "/".join(possible(*t.split("/"))) or "none")
    for name, src in [("XIII", XIII), ("XIV", XIV)]:
        show(name, src, lambda t: abc(compound(t)))
    show("XV", XV, compound)
    show("XVI", XVI, lambda t: abc(calc16(t)))
    show("XVII", XVII, lambda t: "abcd"["NRT-".index(mode(t))])
    show("XVIII", XVIII, lambda t: "b"+str(chain(t)) if chain(t) else "a")
    print("Links", sum(len(c.split("/")) for c in XVIII.split()))
    print("XII conclusions", sum(len(possible(*c.split("/"))) for c in XII.split()))
    assert violations(*parse("AEA1"))
    assert mode("AEA1TT") == "T"  # Aristotle I.14, 33a6–13.
    print("I.14 example, contingent minor converted", mode("AEA1TT"))
    # Distinguish unsupported subject existence in Camestros and Camenos.
    for code in ("AEO2", "AEO4"):
        x, y, z = parse(code)
        occupied = {3}  # One P which is M. No S.
        assert all(true(t, occupied) for t in (x, y, z))
        assert not (circle("S") & occupied)
    # Two-term conversion in Study Check 35.1 follows from the minor alone.
    assert all(not true("ISM", m) or true("IMS", m)
               for k in range(128) for m in [{c for c in CELLS if k & (1 << (c-1))}])
