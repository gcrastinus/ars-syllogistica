"""node driver.cjs --stream | python3 -B generated.py

Check forms sampled from sets VIII-XIX represented in the three cumulative
reviews. Compare conclusions in both orientations. Treat each offered link
as granted, never as established from the values of its components.
"""
from collections import Counter
import sys, json
from reviews import diagram, conclusions, consequence, missing
from ten import FORM, valid, modal, CONTRA

def premises(q):
    f=FORM[q['fig']]
    a,b=q['mood'][:2] if 'mood' in q else (q['t1'],q['t2'])
    return a+f[:2], b+f[2:]

def venn(q):
    a,b=premises(q)
    # For a subaltern of E with only P affirmative the course explicitly
    # supplies S for the picture. It does not follow from the negative.
    imp=None
    if a[0]+b[0] in ('AA','AE','EA') and q['mood'][2] in 'IO':
        imp={1:'S',2:'S',3:'M',4:'P' if q['mood']=='AAI' else
             ('M' if q['mood']=='EAO' else 'S')}[q['fig']]
    sh,x,circ=diagram(a+' '+b,imp)
    return {r:'shade' if n in sh else 'x' if n in x else 'imp' if n in circ
            else 'none' for r in q['expect'] for n in [''.join(sorted(r))]}

def hypothetical(q):
    def literal(p):
        i=1 if p['c']=='A' else 2
        orig=q['major']['ant' if i==1 else 'cons']
        return i if p['neg']==orig['neg'] else -i
    def prop(p):
        for i,v in enumerate([q['P1'],q['P2']],1):
            if p==v:return i
            if p==dict(v,t=CONTRA[v['t']]):return -i
        raise ValueError(p)
    sing=q['style']=='sing'
    sign=literal if sing else prop
    x=sign(q['minor'] if sing else q['minorRes'])
    y=sign(q['stated'] if sing else q['resolvedConcl'])
    target=3-abs(x)
    k={'cond':'if','disjS':'either','disjI':'or','conj':'incompatible'}[q['hkind']]
    answers=[s for s in [target,-target] if consequence(k,x,s)]
    if q['kind']=='hypc':
        p=q['expected' if sing else 'expectedProp']
        return answers,[sign(p)] if p else []
    return y in answers,q['valid']

def modes(q):
    x={'nec':'N','assert':'X','cont':'C','none':'-'}
    p=q.get('base',q)
    f,m=p['fig'],p['mood']
    mix=''.join(x[a] for a in p['mods'])
    if f==4 and mix in ['NN','XX']:v=mix[0] if valid(f,m) else '-'
    else:v=modal(f,m,mix)
    if v=='?':return None
    # The wild question presents the strongest answer or a stronger one.
    if 'base' in q:
        return (v,v==x[q['stated']]),(x[p['answer']],q['valid'])
    return v,x[p['answer']]

def check(q):
    k=q['kind']
    def term(t):
        return next(r for r,v in q['roles'].items() if v==t)
    def prop(p):
        return (p.get('t') or p['c'])+term(p['S'])+term(p['P'])
    if k=='venn3':return venn(q),q['expect']
    if k in ['validity','ordinary']:return valid(q['fig'],q['mood']),q['valid']
    if k in ['enth','conclusion']:
        if k=='conclusion':a=conclusions(*premises(q))
        else:
            s=q['conclText']
            c='O' if ' are not ' in s else {'Some':'I','All':'A','No':'E'}[s.split()[0]]
            a=missing(prop(q['given']),c+'SP')
        return (a,not a),(sorted(set(map(prop,q['accepted']))),q['none'])
    if k in ['hyp','hypc']:return hypothetical(q)
    if k in ['modsyll','wildmod']:return modes(q)
    if k=='chain':
        links=[valid(p['fig'],p.get('badMajType',p['majType'])+p['minorType']+p['cType'])
               for p in q['links']]
        return (all(links),links.index(False) if False in links else -1),(q['valid'],q['badIdx'])
    if k=='soundness':
        v=valid(q['fig'],q['mood'])
        a='invalid' if not v else 'sound' if all(q['truths']) else 'unsound'
        return (v,a),(q['valid'],q['answer'])
    if k=='mc4':return None # curated restorations, no formal tuple
    raise ValueError(k)

if __name__=='__main__':
    count=Counter()
    for n,s in enumerate(sys.stdin,1):
        i,level,q=json.loads(s)
        pair=check(q)
        status='outside' if pair is None else 'match' if pair[0]==pair[1] else 'different'
        count[i,status]+=1
        if status=='different':print(n,i,level,q['kind'],pair)
    print(dict(count))
