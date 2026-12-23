"""Run with two.py and three.py beside this file. T/F indicates material
truth of both premises together, judged by hand only for valid cases."""
import two as j
import three as s


def supply(given, conclusion):
    u, v = sorted(set(given[1:]) ^ set(conclusion[1:]))
    return [f+t for t in (u+v, v+u) for f in s.FORMS
            if not s.violations(given, f+t, conclusion)]


def matter(code):
    if s.violations(*s.parse(code[:-1])):
        return 'c'
    assert code[-1] in 'TF'
    return 'a' if code[-1] == 'T' else 'b'


def modality(code):
    # APr I.20, both contingent, universal major in figure III.
    if code in ('EAO3TT','AII3TT'):
        assert not s.violations(*s.parse(code[:4]))
        return 'T'
    return s.mode(code)


def main():
    s.verify_forms()
    assert matter('AAA1F') == 'b' and matter('AAA2T') == 'c'  # 42.1–2
    assert supply('ABC', 'AAC') == ['AAB'] and not supply('IBC', 'AAC')  # 45.2–3
    # Distributions and forms in the review parts of Exercise V.
    assert j.distributed('I') == '' and j.distributed('O') == 'P'
    assert j.distributed('E') == 'SP' and j.distributed('A') == 'S'
    for ref, forms, wants in (
        ('2.13–15','I AIOE AEOA','- I O'),
        ('3.9–10','EIOA OEAI','A -'), ('4.9–10','AOEI IAEO','O A'),
        ('5.9–10','E AOEI','SP P'), ('6.9–10','O E','O E')):
        for row, test in zip(forms.split(),wants.split()):
            mapped = [x if test in 'AEIO' else j.distributed(x) or '-' for x in row]
            assert mapped.count(test) == 1
            print(ref, row, test, 'abcd'[mapped.index(test)] if len(row)>1 else 'direct')

    for row in ('R2 OWTEGW OFBEFT ANZINW', 'R3 IBWABN EKNEKD',
                'R4 AKCACW EBNETB', 'R5 OGWEGZ ABC', 'R6 OWD OKL'):
        name, *cases = row.split()
        for case in cases:
            pp = [case[i:i+3] for i in range(0, len(case), 3)]
            print(name, pp, j.diagram(pp, sorted(set(''.join(p[1:] for p in pp)))))
    q, t, e, sig = j.square, j.transform, j.equipollent, j.corner
    print('R2 19–24', t('contrapose','OZG',empty='Z'),e('A',pre=True)+'KH',
          q('I',False,'A'), q(sig('N'),True,sig('P-')), q(sig('P-'),True,sig('P')),
          j.compare_modes('-X-', 'P'))
    print('R3 13–16', t('obvert','IBZ'), q('E',False,'O'), j.senses(0,1), j.compare_modes('P-', 'P'))
    print('R4 13–16', t('contrapose','IFG'),e('E',True,True)+'TN', j.senses(1,1), j.compare_modes('N-', 'X'))
    print('R5 13–16', q('A',False,'I'),q('A',False,'E'),q(sig('X'),True,sig('P-')),j.compare_modes('-P-', 'N'))
    print('R6 13–16', [t('contrapose','ETK',u) for u in ('','T')],e('O',post=True),
          q(sig('P'),False,sig('N')),j.compare_modes('-N','P-'))
    for n, row in enumerate([
        'EAO3 EIO4 AAE2 OAA1 EIO2 EIO4 ANB/ATN OKZ/AZB N/ADK/EZD/ADK/IZD N/IKZ/AFK/AFK/EKZ C/+D/+H/-H/-D C/ICB/ECK/ICB/ECK C/EKD/ADF/ODF X/+L/+B/-B EAO2RRN IIO3 IAI4NN IOO1RR AAI1/AII1/AII1/EIO1 IAE1/AEO2/AOO2/AOO2',
        'AEE4 EIO3 AIO2 OAO4 EOO4 AEO4 ECG/ALC IBH/OBN X/+H/+L/+H/+L X/+N/+D/+N/+D C/EGD/ITG/EGD/ITG C/AGB/IGH/OGB/EGH N/ACB/OCZ/ACZ B/EGZ/EDG/EDG IIA1 AEO2 AAI3RR AOO2TT AAI1/EIO2/AOO2/AOO2 AEE2/AEE2/AEO2/AOO2/AOO2 EIO3T AEI3-',
        'AAI1 AEE4 AAE3 EIO3 AII4 EIO4 ADL/AHD OGK/ATG X/+D/+Z/-D/+Z B/+K/+D/-D/+K C/OBZ/OLZ/ABZ/ALZ C/+G/+F/-F/-G N/+C/+D/-D B/+H/+D/+H IIO2 EIO3NNN OAO3NN IOE4NN EAE2/AEO2/AOO2/AOO2 AII1/EIO1/OOO2/AOO2 EOO2- EIO1F',
        'AEE2 EIO3 EIA3 IIA4 OAO3 EOE2 ICG/OGZ OTB/OBK N/ENB/ENW/INW/ENB X/EGZ/AHG/IGZ/OHG C/OHT/EWT/AHT/IWT C/EBG/IGD/EBG/IGD C/IDL/ALT/IDL X/IFN/IHN/EHN AII3TTT IAI3 EAO3TT IEI4RR EAE2/EEO2/AOO2/AOO2 EAE1/AEO2/AOO2/AOO2 EAE3- EEO4-'
    ],3):
        for pos, arg in enumerate(row.split(),17):
            if pos < 19: answer = s.diagram(arg)
            elif pos < 23: answer = s.violations(*s.parse(arg)) or 'valid'
            elif pos < 25: answer = s.possible(*arg.split('/'))
            elif pos < 31: answer = s.compound(arg)
            elif pos < 33: answer = (modality(arg[:6]) == arg[6]) if len(arg)==7 else s.calc16(arg)
            elif pos < 35: answer = modality(arg)
            elif pos < 37: answer = s.chain(arg) or 'valid'
            else: answer = matter(arg)
            print(f'R{n}.{pos}',arg,answer)
    cases = 'OOI2- IAO2- EIO1T AOI1- AAI1F AIE1- EIO1T AAI1F EAO1F AIE3- AIO2- IAI4T OAE4- AEO4T OEI2- AEE4T IAI4F EAE1F EAE2F AEO2T'
    print('XIX', ''.join(map(matter,cases.split())))
    for pair in '2:OTW/IGT 3:AGC/OGL 4:ECM/OVM 10:ENK/ODK 11:ACF/ITF 13:EIV/ETI 15:ALK/ELH 17:EFC/OZC 19:AWK/EWD 20:EIS/OVS R6.41:AVP/IMV R6.42:ETL/OFT'.split():
        number, code = pair.split(':')
        print('XXI', number, supply(*code.split('/')) or 'none')


if __name__ == '__main__':
    main()
