"""Run python3 course10.py [path-to-course] [draws-per-level] [--all].

The companion JS runs the course and verifies the shuffles and scoring.
Python classifies the *displayed* arguments with ten.py and checks the key.
--all prints every affected seeded ID, grouped by line/issue. The default
prints counts and a first reproducible ID for each group. The numbers in
the separately transcribed judgments below are source-line identifiers at
94351c8, with .2, .3 for a second or third record on one line.
"""
import re
import sys
import json
from pathlib import Path
from collections import defaultdict, Counter
from itertools import product
import subprocess
import ten

here = Path(__file__).resolve().parent
args = [s for s in sys.argv[1:] if s != "--all"]
root = Path(args[0]) if args else here.parents[2]
n = int(args[1]) if len(args) > 1 else 3000
hits, coverage, bank, examples = defaultdict(list), defaultdict(set), {}, {}
counts = Counter()
ordinals = ['','first','second','third','fourth']
ops = {'s1':'Convert the major premise simply', 's2':'Convert the minor premise simply',
       'p2':'Convert the minor premise by limitation', 'ms3':'Transpose the premises and convert the conclusion simply',
       's1ms3':'Convert the major simply, transpose, and convert the conclusion simply',
       's2ms3':'Convert the minor premise simply, transpose the premises, then convert the conclusion simply',
       'mp3':'Transpose the premises and convert the conclusion by limitation', 's1s2':'Convert both premises simply',
       's1p2':'Convert the major simply and the minor by limitation',
       'c1':'Reduce it to the impossible, replacing the major premise',
       'c2':'Reduce it to the impossible, replacing the minor premise'}
aliases = {'Camestrop':'Camestros', 'Camenop':'Camenos'}


def record(tag):
    hits[tag].append(qid)
    examples.setdefault(tag,(prompt,key,why))


def check(cond):
    if not cond:
        record('Unexpected ' + instr + ' ' + prompt)


def proposition(s, coding):
    s = s.rstrip('.').strip()
    m = re.fullmatch(r'(All|No|Some) (.+?) are (not )?(.+)',s)
    if m:
        quant,a,neg,b = m.groups()
        quality = 'O' if neg else {'All':'A','Some':'I','No':'E'}[quant]
    else:
        m = re.fullmatch(r'(?:(every|no) )?(.+?) is (not )?an? (.+)',s.lower())
        assert m,s
        quant,a,neg,b = m.groups()
        quality = 'E' if neg or quant=='no' else 'A'
    def term(v):
        return coding.setdefault(v,chr(65+len(coding)))
    return term(a)+quality+term(b)


def proof_alternatives(f,m):
    """Reductio via a first-figure syllogism giving a contradictory or contrary.
    Uses simple conversion for E and I. No weakening is needed to exhibit
    a competing mood. Reiser I, Summulae III.7 pp. 68b–70b.
    """
    def versions(t):
        return [t,t[::-1]] if t[1] in 'EI' else [t]
    a,b,c = ten.forms(f,m)
    for kept,dropped in [(a,b),(b,a)]:
        for x,y in product(versions(kept),versions(ten.contradictory(c))):
            for p,q in [(x,y),(y,x)]:
                if p[0]!=q[-1]:
                    continue
                u=ten.strongest(1,p[1]+q[1])
                if not u:
                    continue
                result=q[0]+u+p[-1]
                if any(t[::2]==dropped[::2] and
                       (ten.CONTRA[t[1]]==dropped[1] or {t[1],dropped[1]}==set('AE'))
                       for t in versions(result)):
                    yield p[1]+q[1]+u,p,q,result


def reduction():
    terms={}
    a,b,c=[proposition(x,terms) for x in prompt.replace('∴','').split('.') if x]
    f,m=ten.parse(a,b,c)
    r=ten.reduce_mood(f,m)
    code=str(f)+m
    coverage[instr].add(code)
    if instr.startswith('Name the figure'):
        check(key.startswith('The '+ordinals[f]+' figure'))
    elif instr.startswith('Name the mood'):
        k=ten.name(f,m)
        check(key==f'{m} in the {ordinals[f]} figure ({aliases.get(k,k)})')
    elif instr.startswith('To which mood'):
        check(key.startswith(r.target+' in the first figure'))
        choices=sorted({alt for alt,*_ in proof_alternatives(f,m) if alt!=r.target})
        if choices:
            record('T08 alternative if indirect methods count '+code+' '+'/'.join(choices))
    else:
        check(key==ops[r.steps])


def english_chain():
    terms={}
    parts=prompt.lower().rstrip('.').split('; so ')
    chain=[proposition(x,terms) for x in parts[0].split('; ')]
    gc=chain[0][-1]!=chain[1][0]
    steps,answers=ten.sorites(' '.join(chain),gc)
    assert answers
    if len(parts)>1:
        check(proposition(parts[1],terms) in answers)
    if instr.startswith('How many'):
        check('One Two Three Four Five Six Seven'.split()[len(steps)-1] == key.split()[0])
    elif instr.startswith('What is the first'):
        check(proposition(key,terms)==steps[0])
    elif instr.startswith('What does'):
        check(proposition(key,terms) in answers)
        if gc and 'first subject' in why:
            record('H01 Goclenian '+('negative' if chain[0][1]=='E' else 'affirmative'))
    else:
        check(('Goclenian' if gc else 'Aristotelian') in key)
    coverage['English chain orders'].add((tuple(chain),gc))


def letter_chain():
    terms={}
    *p,c=[proposition(x,terms) for x in prompt.replace('∴','').split('.') if x]
    gc='Goclenian' in instr
    steps,ends=ten.sorites(' '.join(p),gc)
    s=''.join(x[1] for x in p)
    coverage['letter chains'].add((gc,s,c[1]))
    if gc: s=s[::-1]
    if any(q in 'IO' for q in s[1:]): expected='is particular'
    elif any(q in 'EO' for q in s[:-1]): expected='is negative'
    elif c not in ends: expected='conclusion universal'
    else: expected='Valid'
    check(expected in key and (c in ends)==key.startswith('Valid'))


def symbolic():
    s=prompt.lower().replace('not ','-')
    cond=re.findall(r'if (.), then (.)',s)
    disj=re.search(r'either (-?.) or (-?.)\.',s.split(' so ')[0]).groups()
    result=s.split(' so ')[1].rstrip('.').replace('either ','').split(' or ')
    proof=ten.dilemma(cond,disj)
    if proof:
        form,direction,out=proof
        check(tuple(result)==out)
        check((form+' '+direction in key) if instr.startswith('Which') else
              ('posits the antecedents' if direction=='constructive' else 'removes the consequents') in key)
        label=form+direction
    else:
        label='removes the antecedents' if disj[0].startswith('-') else 'posits the consequents'
        check(label in key)
    coverage['dilemma variants'].add((instr,label,s.startswith('if ')))


def compound():
    if instr.startswith('Is this'): return letter_chain()
    if instr.startswith(('Which form','Does this dilemma conclude')): return symbolic()
    if 'sorites' in instr: return english_chain()
    if instr.startswith('What kind'):
        if prompt in bank:
            l=int(bank[prompt][0])
            coverage['argument bank'].add(l)
            tag=next(x for k,x in [(5035,'epicheirema'),(5037,'polysyllogism'),(5041,'Aristotelian'),
                       (5044,'Goclenian'),(5047,'dilemma'),(5050,'disjunctive'),(5053,'enthymeme'),
                       (5398,'dilemma')] if l<=k)
        elif prompt.startswith('Either '):
            tag='disjunctive'
            coverage['disjunctive texts'].add(prompt)
        elif prompt.count('; so ')>=2: tag='polysyllogism'
        elif ', since ' in prompt and '; so ' in prompt: tag='epicheirema'
        elif prompt.count(';')<=1: tag='enthymeme'
        else: return english_chain()
        check(tag in key)
        return
    l=int(bank[prompt][0])
    coverage[instr].add(l)
    # Manual assessments: a live second objection suffices for ambiguity.
    if l in (5063,5064,5068,5069,5367,5368,5369,5370,5384,5385,5386,5387,5388,5389,5390):
        record(('T12' if l in (5063,5385) else 'H02')+' competing reply '+str(l))
    if l in (5072,5383,5391,5392,5396,5398,5071):
        record({5072:'T13',5383:'H03',5391:'H04',5392:'H04',5396:'H04',5398:'H04',5071:'H05'}[l]+' dilemma '+str(l))
    tag=('incomplete' if l in (5063,5064,5065) or 5366<=l<=5374 else
         'nofollow' if l in (5066,5067) or 5375<=l<=5382 else
         'retort' if l in (5068,5069) or 5383<=l<=5390 else
         'supposition' if l==5071 else 'sound')
    patterns={'incomplete':'incomplete|Escape','nofollow':'does not follow|Take',
              'retort':'retort|Retort','supposition':'supposition','sound':'^It holds:|^Grant'}
    check(re.search(patterns[tag],key))


def demonstration_item(options):
    # For natural-language items, test the intended direction separately from
    # whether the thing described actually qualifies as a strict demonstration.
    if instr.startswith('Which of these'):
        choices=[int(bank[o][0]) for o in options]
        coverage['four-way combinations'].add(tuple(sorted(choices)))
        rhs={5522,5525,5527,5529,5531,5533}
        check(len(set(choices)&rhs)==1 and int(bank[key][0]) in rhs)
        l=int(bank[key][0])
        if l in (5525,5527,5529,5531): record('T15 four-way '+str(l))
        if 5523 in choices: record('H06 extra predicate in a distractor')
        return
    refs=bank[prompt]
    l=int(refs[0].split('.')[0])
    coverage[instr].add(refs[0])
    if instr.startswith('How is'):
        if 2836<=l<=2869 or l in (5448,5449,5505): want='first'
        elif l in (2874,2876,2877,2878,2879,2880,2881,5450,5451) or refs[0]=='5504.2':
            want='second'
            if l in (2874,2876,2877,2878,2879,2880,2881) or refs[0]=='5451':
                record('T11 second/fourth '+str(l))
        elif l in (5452,5500,5501,5502): want='fourth'
        else: want='accidens'
        check(want in key)
    elif instr.startswith('Why'):
        l=int(refs[-1])
        if l in (5460,5461,5548,5549): want='false'
        elif l in (5462,5463,5550,5551): want='only probable'
        elif l in (5464,5465,5552,5553): want='not the cause'
        else: want='another science'
        if l in (5462,5463,5550,5551): record('T14 overlapping faults '+str(l))
        if l==5466: record('Bryson interpretation '+str(l))
        if l==5467: record('H07 different middle terms')
        check(want in key)
    else:
        if l in (5430,5433,5436,5442,5522,5525,5527,5529,5531,5533): want='proper cause'
        elif l in (5431,5432,5434,5439,5523,5526,5528,5530,5532,5534): want='effect'
        elif l in (5435,5437,5438,5537,5538,5539,5540): want='remote'
        else: want='No demonstration'
        check(want in key)
        if l in (5432,5525,5526,5527,5528,5529,5530,5531,5532): record('T15 event '+str(l))
        if l==5523: record('H06 extra predicate')
        if l in (5435,5437,5537,5538,5540): record('H08 remote cause '+str(l))


def main():
    global qid,prompt,key,why,instr
    proc=subprocess.Popen(['node',str(here/'course10.js'),str(root),str(n)],
                          stdout=subprocess.PIPE,text=True,encoding='utf8')
    for line in proc.stdout:
        kind,*v=json.loads(line)
        if kind=='decks':
            print('Study/review shuffle and marking',v)
        elif kind=='valid':
            f,m,ok,label=v
            assert ten.valid(f,m)==ok
            if ok:
                nm=ten.name(f,m)
                assert aliases.get(nm,nm)==label
            counts['forms']+=1
        elif kind=='bank':
            refs,s=v
            bank[s]=refs
        else:
            qid,instr,prompt,key,options,why=v
            setno=qid[:2]
            counts[setno]+=1
            if 'no living thing is an animal' in prompt.lower(): record('H09 rose')
            if setno=='24': reduction()
            elif setno=='25': compound()
            else: demonstration_item(options)
    assert proc.wait()==0
    assert all(counts[str(k)]==5*n for k in (24,25,26))
    print('Checks',dict(counts))
    print('Distinct coverage:')
    for name,values in coverage.items():
        print(' ',name,len(values))
    for tag,ids in sorted(hits.items()):
        print(tag,len(ids),ids if '--all' in sys.argv else ids[0])
        if tag.startswith(('H01','Unexpected')): print(' ',examples[tag])
    assert not any(t.startswith('Unexpected') for t in hits)


if __name__=='__main__':
    main()
