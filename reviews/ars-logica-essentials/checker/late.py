"""From the repository root run python3 reviews/ars-logica-essentials/checker/late.py.
Use --all to print every adverse case. IDs are internal set.level.draw, starting
at 1. Inputs come from late.cjs. No browser, credentials or writes required.
The closed model and the test with additional witnesses are kept separate.
"""
from collections import Counter
from itertools import product
from pathlib import Path
import json, re, subprocess, sys
from two import truth
from three import parse, violations, verify_forms, possible
from reviews import supply

cases=Counter()
examples={}
base={}
extra={}
def flag(kind, key, *detail):
    cases[kind]+=1
    examples.setdefault(kind, (key,detail))
    if '--all' in sys.argv:
        print(kind,key,*detail)

def evaluate(dom, form, x, y, new=False):
    D=(extra if new else base)[dom]
    return truth(form,D[x],D[y])

def named(t,roles):
    return t[0],roles[t[1]],roles[t[2]]

def sorites(txt, answer):
    # Order by adjacency from the subject of the conclusion, then reduce
    # one link at a time, preserving all possible conclusions.
    links=[]
    for m in re.finditer(r'(All|No|Some) ([A-Z]) are (not )?([A-Z])',txt):
        w,a,n,b=m.groups()
        links.append(('O' if n else {'All':'A','No':'E','Some':'I'}[w])+a+b)
    target=links.pop()
    if links[0][1]!=target[1]: links.reverse()
    assert all(x[2]==y[1] for x,y in zip(links,links[1:]))
    last={links[0]}
    for t in links[1:]:
        last={v for u in last for v in possible(u,t)}
    return (target in last)==answer.startswith('Valid')

def dilemma(txt, answer):
    t=txt.lower()
    laws=re.findall(r'if ([a-z]) , then ([a-z])', t)
    assert len(laws)==2
    minor=re.search(r'either (.*?) \.',t.split(' so ')[0])[1]
    conclusion=t.split(' so ')[1].split(' .')[0].replace('either ','')
    names=sorted(set(''.join(a+b for a,b in laws)))
    for bits in product((False,True),repeat=len(names)):
        model=dict(zip(names,bits))
        def test(s):
            return any(model[p[-1]]!=p.startswith('not ') for p in s.split(' or '))
        if all(not model[a] or model[b] for a,b in laws) and test(minor) and not test(conclusion):
            return answer.startswith('It does not')
    if answer.startswith('It '):
        return answer.startswith('It concludes') and ('removes' in answer)==('not' in minor)
    return ('simple' in answer)==(' or ' not in conclusion) and ('destructive' in answer)==('not' in minor)

phrases={
    'C4e':'the bat flies', 'C4f':'some rectangles are not squares',
    'C4g':'the crocodile moves','C4h':'birdbath','C4i':'I never said he stole',
    'C4j':'every number is either positive','C4k':'water that bubbles throughout',
    'C4l':'this gate has stood','P02':'a man and a horse, one thing',
    'P03':'roads are useful things','P04':'grant that the earth moves',
    'P05':'plan so badly thought out','P07':'I know the man who is coming',
    'P10a':'best training for the mind','P10b':'let run its course',
    'P11':'so promises need not be kept','P12':'something written by hand',
    'P13':'son inherited nothing','P14':'present the present at present',
    'P15':'whatever laughs','P16':'so there must be a first mover',
    'P17':'can carry one stone','P18':'she has milk','P19':'the new remedy works'
}

def run():
    verify_forms()
    counts=Counter()
    proc=subprocess.Popen(['node',str(Path(__file__).with_name('late.cjs'))],stdout=subprocess.PIPE,text=True)
    for line in proc.stdout:
        kind,*a=json.loads(line)
        counts[kind]+=1
        if kind in ('mc','cards'):
            print(kind,*a)
        elif kind=='domain':
            dom,m=a
            base[dom]={k:set(v) for k,v in m.items()}
            extra[dom]={k:set(v) for k,v in m.items()}
            assert all(base[dom].values())
            if dom=='nature':
                for k in ('thing made by man','thing that can fly','tool'):
                    extra[dom][k].add('powered survey drone')
                for k in ('flower','tree','plant','living thing'):
                    extra[dom][k].add('flowering cherry grown for its blossom')
        elif kind=='examples':
            key,stem=a
            for tag,phrase in phrases.items():
                if phrase.lower() in stem.lower(): flag('bank occurrence '+tag,key)
        elif kind=='empty':
            got,=a
            for form in 'AEIO':
                want=truth(form,set(),{1})
                if got[form]!=want: flag('empty fixture',form,got[form],want)
        elif kind=='fact':
            dom,f,x,y,v=a
            if evaluate(dom,f,x,y)!=v: flag('predicate function',dom,f,x,y)
            if evaluate(dom,f,x,y,True)!=v: flag('changed relation',dom,f,x,y)
        elif kind=='fill':
            g,c,A=a
            if set(A)!=set(supply(g,c)): flag('completion table',g,c,A)
        elif kind=='xix':
            key,dom,code,roles,vals,actual,letter=a
            args=parse(code)
            valid=not violations(*args)
            def verdict(v):
                if not valid: return 'invalid'
                return 'sound' if all(v[:2]) else 'unsound'
            expected,changed=([evaluate(dom,*named(p,roles),n) for p in args] for n in (False,True))
            if vals!=expected or actual!=verdict(expected) or 'abc'[['sound','unsound','invalid'].index(actual)]!=letter:
                flag('XIX internal',key,code,roles)
            if changed!=expected:
                flag('XIX truth feedback',key,code,roles,expected,changed)
            if verdict(changed)!=actual:
                flag('XIX verdict',key,code,roles,actual,verdict(changed))
        elif kind=='xxi':
            key,dom,roles,g,c,hits,graded,misses,order,none=a
            want=set(supply(g,c))
            if want!=set(hits) or none!=bool(not want) or (order=='first')!=('S' in g):
                flag('XXI generation',key,g,c,roles)
            if want!=set(graded) or misses:
                flag('XXI grading',key,g,c,roles,graded,misses)
            if dom:
                counts['concrete']+=1
                printed=evaluate(dom,*named(g,roles))
                wrong=[]
                for h in hits:
                    counts['accepted in domain']+=1
                    true=evaluate(dom,*named(h,roles))
                    if true and not printed:
                        wrong.append(h)
                        counts['false assurances']+=1
                    if true!=evaluate(dom,*named(h,roles),True):
                        flag('XXI changed tacit truth',key,g,c,roles,h)
                if wrong:
                    flag('XXI soundness sentence',key,roles,g,c,wrong)
        elif kind=='chain':
            key,question,prompt,ans,opts=a
            if 'sorites valid' in question:
                counts['sorites']+=1
                if not sorites(prompt,ans): flag('sorites mismatch',key,prompt,ans)
            if question in ('Which form of dilemma is this?', 'Does this dilemma conclude?'):
                counts['letter dilemma']+=1
                if not dilemma(prompt,ans): flag('dilemma mismatch',key,prompt,ans)
            if question.startswith('How many syllogisms'):
                counts['length tests']+=1
                if ans.split()[0].lower()!='zero one two three four five six seven'.split()[prompt.count(';')-1]:
                    flag('chain length',key,prompt,ans)
        else: flag(kind,*a)
    assert proc.wait()==0
    print(dict(counts))
    for k,n in cases.items(): print(k,n,*examples[k])
    assert counts['fill']==64 and counts['xix']==5000 and counts['xxi']>0

if __name__=='__main__':
    run()
