"""The three cumulative workbook reviews. Use python3 reviews.py with eight and ten alongside.

Axy stands for All x are y. The 'if' rule restricts simultaneous assertions
when a sequence has been granted. It never establishes the sequence itself.
The fixtures give just the form, not the prose of the questions.
"""
from itertools import product
from eight import categorical, supposition, corner, exponents
from ten import parse, valid, name, modal

Q = "AEIO"

def shape(a, b, c):
    if c[2] not in a[1:]:
        a, b = b, a
    return parse(*(s[1]+s[0]+s[2] for s in (a,b,c)))

def holds(a,b,c):
    return valid(*shape(a,b,c))

def pair(a,b):
    return set(a[1:]) ^ set(b[1:])

def choices(x,y):
    return [q+s+p for q in Q for s,p in ((x,y),(y,x))]

def conclusions(a,b):
    return sorted(c for c in choices(*pair(a,b)) if holds(a,b,c))

def missing(a,c):
    return sorted(b for b in choices(*pair(a,c)) if holds(a,b,c))

def chain(text):
    p, *items = text.split()
    it = iter(items)
    answer=[]
    for b,c in zip(it,it):
        answer.append(holds(p,b,c))
        p=c
    return answer

def diagram(text, import_at=None):
    p=text.split()
    letters=sorted(set(''.join(q[1:] for q in p)))
    cells=[set(i for i,f in zip(letters,bits) if f) for bits in product((0,1),repeat=len(letters))]
    def region(q,s,o):
        return [r for r in cells if s in r and (o in r)==(q in 'EI')]
    shade=[r for prop in p if prop[0] in 'AE' for r in region(*prop)]
    marked=[r for prop in p if prop[0] in 'IO' for r in region(*prop) if r not in shade]
    supplied=[r for r in cells if import_at in r and r not in shade]
    cell=lambda rs:sorted(set(''.join(sorted(r)) for r in rs))
    return cell(shade),cell(marked),cell(supplied)

def consequence(link, given, wanted):
    # Indices 1,2 indicate component. Negative integers remove it.
    # Component signs are relative to their displayed assertions.
    def test(t,i):
        return t[abs(i)-1]==(i>0)
    pairs=[(x,y) for x,y in product((False,True),repeat=2) if
           {'if':not (x and not y),'either':x!=y,'or':x or y,'incompatible':not (x and y)}[link]
           and test((x,y),given)]
    assert pairs
    return all(test(t,wanted) for t in pairs)

def report():
    for label,premises,imp in [('1.6','ICW ECZ',None), ('1.9','AHF AHZ','H'),
        ('2.6','ETL',None),('2.9','IFB ABK',None),('3.6','IFD',None),('3.9','EHT ITD',None)]:
        print(label,'shade, mark, circled',diagram(premises,imp))
    assert diagram('AHF AHZ','H')[2]==['FHZ']
    for label,triples in enumerate([
        'AHF AHZ IZF,AHK IHG IGK,EBS ISW OWB,EBC ISB OSC,EGT ITD ODG,ORE IVR IVE',
        'IFB ABK IKF,IBC EBZ IZC,AGO IHO EHG,ETG ANG ANT,ETF EFM OMT',
        'EHT ITD ODH,EFZ OTF ATZ,ASF ECF OCS,ACS EOS EOC,EHD INH AND,EIR IVR OVI'],1):
        nums=[9,10,11,16,17,19] if label!=2 else [9,10,11,17,19]
        for num,row in zip(nums,triples.split(',')):
            f,m=shape(*row.split())
            v=valid(f,m)
            print(f'{label}.{num}',m,f,name(f,m) if v else 'invalid',
                  ('X' if label==1 and v else modal(f,m,'CC' if num==16 else 'NN'))
                  if (num==17 or num==16 and label==3) else '')
    for i,(a,b) in enumerate([('OGC','ECL'),('AKC','ACH'),('AWD','AGW')],1):
        print(f'{i}.12',conclusions(a,b))
    for i,text in enumerate(('AFL ADF IDL EHL ODH ATH ODT ACT ODC',
              'EDZ ATD ETZ AGZ ETG AWG ETW ABW OTB AKB OTK',
              'ADZ AGD IGZ AZH IGH OHK OGK ATK OGT AFT OGF'),1):
        print(f'{i}.18',chain(text))
    print('1.21 and 3.21',missing('APM','OSP'),missing('ICH','OCD'))
    for i,checks in enumerate([
        [('incompatible',1,-2),('if',2,1),('if',-2,-1)],
        [('either',1,2),('if',-1,-2),('or',-1,2),('if',-2,-1)],
        [('or',-2,1),('if',1,2),('if',1,2)]],1):
        for j,args in enumerate(checks,13):
            print(f'{i}.{j}',consequence(*args))
    # O false -> I true. O obverts to I of the complement on occupied terms.
    for S,P in product([set(),{0},{1},{0,1}],repeat=2):
        assert categorical('O',S,P) or categorical('I',S,P)
        if S:
            assert categorical('O',S,P)==categorical('I',S,{0,1}-P)
    assert corner('possible','U')=='necessary'
    assert corner('impossible','U')==corner('possible','E')=='possible not'
    # 3.7 asks for one of the three named operations on opposed pairs.
    print('R3.7',dict(before='contradictories',after='contraries',
          both='subalterns').get('subcontraries','none'))
    print('2.24, 3.23, 3.26',supposition('A',1),supposition('I',1),supposition('O',0))
    print('3.25, 3.27, 3.30',categorical('E',set(),{0}),
          all(exponents('exclusive',set('abgd'),set('bg'),'g')),
          all(exponents('exceptive',set('gdbh'),set('gdb'),'h')))

if __name__=='__main__':
    report()
