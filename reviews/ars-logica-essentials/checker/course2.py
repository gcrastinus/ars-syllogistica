"""Judgment, generated course exercises. Run python3 course2.py [course root] [--all].
--all gives each flagged draw, including repeated examples and review flags.

Requires Node and two.py alongside this file. The JS bridge only samples and
grades. Python independently derives the requested results from the terms,
wording, and item structure. No course files need to be edited. Bank order
and line numbers refer to 72539fed. English and interpretation of examples
are human judgments, including the review of the advanced reading cards.
"""
import json
import re
import subprocess
import sys
from pathlib import Path
from collections import Counter, defaultdict
from functools import lru_cache
import two

ROOT = Path(next((s for s in sys.argv[1:] if s!='--all'), '.')).resolve()
js = r"""
let seed=298734;
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const e=require('./ars-engine.js'), seen=new Set();
function emit(x){ process.stdout.write(JSON.stringify(x)+'\n') }
emit([e.CATPROP_ORDINARY.map(x=>x.text),e.SENSE_POOL.map(x=>x.sent)]);
const states=['none','shade','x','imp'];
function tries(q,n){
 const cells=n===2 ? ['A','AB','B'] : ['S','P','M','SP','SM','PM','SPM'];
 const accepts=[];
 for(let j=0;j<4**cells.length;j++){
   const u=Object.fromEntries(cells.map((c,i)=>[c,states[(j>>2*i)&3]]));
   if((n===2?e.checkVenn:e.checkVenn3)(q,u)) accepts.push(u);
 }
 return accepts;
}
for (const id of [27,5,6,7,23])
 for (let level=1;level<=5;level++)
  for (const lang of ['letters','english'])
   for(let j=1;j<=600;j++){
    const q=e.generateQuizQuestion(id,level,lang);
    if(q.kind==='mc4') {delete q.rules; delete q.why}
    if(id===5){
      let sig=q.kind==='venn'?q.type+q.sLune:q.fig+q.t1+q.t2;
      if(!seen.has(sig)){seen.add(sig); q.accepts=tries(q,q.kind==='venn'?2:3)}
    }
    if(id===6 && q.sub==='op'){
      q.key=q.expected?e.immPropText(q.expected):'none';
      q.round=e.checkImm(q,q.key).correct||false;
      const m=e.immMarks(q.expected||q.pr);
      q.marks=[[...m.shaded],m.xs.flatMap(x=>x.regions)];
      if(!q.expected) q.wrong=e.checkImm(q,'no contradictory').correct;
      if(q.op==='converse' && q.pr.t==='E')
          q.weaker=e.checkImm(q,'Some '+e.termLabel(q.P)+' are not '+e.termLabel(q.S)).correct;
      if(q.op==='contrapositive' && q.expected){
          const s=e.termLabel(q.S),p=e.termLabel(q.P);
          q.swap=e.immMistakeOp(q,e.parseImmAnswer('Some '+p+' are not '+s));
          q.inc=e.immMistakeOp(q,e.parseImmAnswer('All non-'+s+' are '+p));
      }
    }
    if(id===7 && q.sub==='msq') q.tip=e.modalSquareMistake(q);
    emit([[id,level,lang,j],q])
   }
"""
count=Counter()
coverage=defaultdict(set)
problems=Counter()
example={}
def flag(key, detail=''):
    problems[key]+=1
    if '--all' in sys.argv: print('case',key,'/'.join(map(str,where)),detail)
    example.setdefault(key, (where,detail))

def test(label,actual,expected):
    if actual!=expected:
        flag('unexpected '+label,(actual,expected,q))

def distribution(text):
    s=text.lower()
    return '' if 'neither' in s else 'SP' if 'both' in s else 'P' if 'predicate' in s else 'S'

def cat(text):
    if text in ordinary:
        coverage['V ordinary'].add(text)
        return ordinary[text]
    if re.match('[AEIO] [(]', text): return text[0]
    if 'affirmative' in text or 'negative' in text:
        return ('A' if 'universal' in text.lower() else 'I') if 'affirmative' in text else ('E' if 'universal' in text.lower() else 'O')
    if re.match('Not all |Not every ', text) or re.search(r' are not | fail to be ',text): return 'O'
    if re.match('No |Not a single |Nothing |There is no ',text) or ' are never ' in text: return 'E'
    if re.match('Some |There are |At least |A few |Certain ',text): return 'I'
    assert re.match('All |Only |Every |If |Whatever |Any ',text) or ' are always ' in text or ' are, without ' in text,text
    return 'A'

def v(q):
    ask,p,opts=q['mcInstr'],q['prompt'],q['options']
    coverage['V formats'].add(re.split('distributes|is an |is universal|is particular|has the form',ask)[0])
    if not p:
        if 'distributes' in ask:
            return [i for i,x in enumerate(opts) if two.distributed(cat(x))==distribution(ask)]
        letter=re.search(r'\b([AEIO])\b',ask)
        target=letter.group(1) if letter else cat(ask)
        return [i for i,x in enumerate(opts) if cat(x)==target]
    f=cat(p)
    if 'distributed' not in ask: return [i for i,x in enumerate(opts) if cat(x)==f]
    if ask.startswith('Which term is'):
        return [i for i,x in enumerate(opts) if x.startswith('Only “'+exclusive[p])]
    return [i for i,x in enumerate(opts) if distribution(x)==two.distributed(f)]

def vi(q):
    tiny=q['kind']=='venn'
    if tiny:
        x='A' if q['left']==q['S'] else 'B'
        y='B' if x=='A' else 'A'
        props=[cat(q['sentence'])+x+y]
        cells=['A','AB','B']
        coverage['VI single orientations'].add(tuple(props))
    else:
        pairs=['MP SM','PM SM','MP MS','PM MS'][q['fig']-1].split()
        props=[cat(text)+pair for text,pair in zip(q['lines'],pairs)]
        cells=['S','P','M','SP','SM','PM','SPM']
        coverage['VI pairs by figure'].add(tuple(props))
    shade,marks,imp=two.diagram(props, 'AB' if tiny else 'SPM')
    assert all(len(z)==1 for _,z in marks)
    wanted={c:('shade' if ''.join(sorted(c)) in shade else
               'x' if any(''.join(sorted(c)) in z for _,z in marks) else 'none') for c in cells}
    test('VI',q['correct' if tiny else 'expect'],wanted)
    if 'accepts' in q:
        count['VI answer states'] += 4**len(cells)
        accepted=[wanted]
        if tiny and imp: accepted.append(dict(wanted,AB='imp'))
        test('VI accepted states',q['accepts'],accepted)

sq=lru_cache(None)(two.square)
op=lru_cache(None)(two.transform)
def vii(q):
    if q['sub']=='truth':
        a,b,g=q['p1']['t'],q['p2']['t'],q['given']
        coverage['VII square'].add(a+g+b)
        test('VII truth',q['answer'],sq(a,g=='T',b).replace('?','U'))
        if (a,b)==('E','O'): flag('E to O witness text '+g,g)
        return
    count['VII keys resubmitted']+=1
    name=q['op']
    f=q['pr']['t']
    empty=q.get('emptyS',False)
    if name=='equipollent':
        stem=q['stem']
        pre=stem.startswith(('Not ','It is not '))
        post=stem.startswith('Some ') or (f in 'AE' and re.search(r' (is|are) not ',stem.split('that ')[-1]) is not None)
        r=two.equipollent(f,pre,post)
        expected=r+'SP' if r!='-' else '-'
        coverage['VII placements'].add((f,pre,post))
    else:
        operation=dict(obverse='obvert',contrapositive='contrapose',contradictory='contradict',converse='converse')[name]
        expected=op(operation,f+'SP','' if empty else 'SPsp','S' if empty else '')
        coverage['VII operations'].add((name,f,empty))
        if not empty and expected!=op(operation,f+'SP'):
            flag('tacit '+name+' '+f,q['key'])
    def code(side):
        t='S' if side['term']==q['S'] else 'P'
        return t.lower() if side['neg'] else t
    e=q['expected']
    test('VII key',e['t']+code(e['s'])+code(e['p']) if e else '-',expected)
    if not q['round']: flag('roundtrip',q['key'])
    if q.get('wrong'): flag('wrong named operation accepted '+('empty ' if empty else '')+name, name+' '+f)
    if empty and name=='contrapositive':
        count['empty contraposition feedback']+=1
        flag('empty contraposition feedback',q['key'])
    if q.get('weaker') is False: flag('E accidental converse rejected',q['key'])
    if 'That is the converse' in q.get('swap','') and f in 'AO':
        flag('O reversal called converse of '+f,q['key'])
    if 'complements are right' in q.get('inc',''): flag('one complement praised',q['key'])
    # Always in original order S on the left and P on the right,
    # exactly as in the classroom and teacher displays.
    a,s,p=expected if e else f+'SP'
    def belongs(x,cell):
        return (x.upper() in cell)!=x.islower()
    region=[c for c,z in [('A','S'),('B','P'),('AB','SP')] if belongs(s,z) and belongs(p,z)==(a in 'EI')]
    marks=[region,[]] if a in 'AE' else [[],region]
    if q['marks']!=marks: flag('picture '+name+' '+f,(q['key'],q['marks'],marks))

def mode(s):
    m=re.fullmatch('It is (not )?(necessary|possible|impossible) that .+? is (not )?.+',s)
    return ('-' if m[1] else '')+dict(necessary='N',possible='P',impossible='X')[m[2]]+('-' if m[3] else '')

def viii(q):
    if q['sub']=='sense':
        s=q['item']['sent']
        coverage['VIII sense'].add(s)
        test('VIII sense',q['answer'],dict(a='comp',b='div',c='both',d='neither')[senses[s]])
        if s==sent[-1] and q['answer']!='both':
            flag('single sum as subject in divided modal',s)
        return
    a,b=mode(q['t1']),mode(q['t2'])
    if q['sub']=='equip':
        coverage['VIII equip'].add((a,b))
        test('VIII equivalence',q['valid'],two.compare_modes(a,b)=='a')
    else:
        g=q['given']
        coverage['VIII square'].add((a,g,b))
        test('VIII square',q['answer'],sq(two.corner(a),g=='T',two.corner(b)).replace('?','U'))
        if 'possibly so and possibly not' in q['tip']: flag('modal feedback '+a,q['t1'])

# Exercise 23. Identify sentences by position in the printed vocabulary of
# the code, but assign forms and factual judgments independently. For the yard,
# test the internal table as stipulated and separately flag dependence on horns.
source=(ROOT/'ars-engine.js').read_text().splitlines()
bank={re.search(r"s:'([^']+)'",source[n-1])[1]:k for n,k in
      enumerate('c'*6+'s'*3+'d'*5+'s'+'j'*4+'i'*6+'b'*4+'x'*5+'e'*5+'c'*5+'s'*6+'r'*5,4635)}
facts=re.findall(r"\['([^']+)'", ' '.join(source[4752:4765]))
assert len(facts)==26
fact={s.lower():i<14 for i,s in enumerate(facts)}
features={'has four legs':'dog cat cow horse','has two legs':'goose duck hen',
          'has fur':'dog cat','has horns':'cow','neighs':'horse','has a mane':'horse',
          'chews the cud':'cow','purrs':'cat','barks':'dog','swims':'goose duck',
          'has feathers':'goose duck hen','lays eggs':'goose duck hen'}
kind=dict(c='Copulative',s='Simple',d='Disjunctive',j='Conjunctive',i='Conditional',b='Causal',
          x='Exclusive',e='Exceptive',r='Reduplicative')
def compound(q):
    ask,p,opts=q['mcInstr'],q['prompt'] or q['promptRaw'],q['options']
    def choice(start): return [i for i,x in enumerate(opts) if x.startswith(start)]
    if p.startswith('In the yard'):
        left,claim=p.split('. Is “')
        yard=set(re.findall('a (\\w+)',left))
        assert len(yard)==4
        form,x,pred=re.fullmatch('(Only|Every animal in the yard except) the (\\w+) (.+)” true or false[?]',claim).groups()
        has=set(features[pred].split())
        if form=='Only':
            answer='True, since it has the feature and' if has&yard=={x} else 'False, since '+('something' if x in has else 'it does')
        else:
            answer=('False, since the one excepted is' if x not in yard else
                    'False, since the one excepted has' if x in has else
                    'False, since one of' if (yard-{x})-has else 'True')
        if pred=='has horns' and 'cow' in yard: flag('cow horns '+form,p)
        coverage['23 yard'].add((form,answer))
        return choice(answer)
    if p.startswith('“'):
        s=p.split('”')[0][1:-1].lower()
        if s.startswith('it is not true both that '): k='j'; a,b=s[25:].split(' and that ')
        elif s.endswith(', but not both'): k='xor'; a,b=s[7:-14].split(' or ')
        elif s.startswith('either '): k='d'; a,b=s[7:].split(', or ')
        else: k='c'; a,b=s.split(', and ')
        a,b=fact[a],fact[b]
        truth={'c':a and b, 'd':a or b, 'j':not (a and b),'xor':a!=b}[k]
        coverage['23 truth'].add((k,a+b))
        why={'c':'each' if truth else 'one','d':'at least' if truth else 'both',
             'j':'the parts' if truth else 'both','xor':'exactly' if truth else 'both'}[k]
        if why=='both': why+=' of its parts are '+str(bool(a)).lower()
        return choice(str(truth)+', since '+why)
    if p in bank:
        k=bank[p]
        coverage['23 stock prompts'].add(p)
    else:
        k=next((z for prefix,z in [('If ','i'),('Either ','d'),('It is not true','j'),('Only the','x'),
                                    ('Every animal in','e')] if p.startswith(prefix)),'c' if ', and ' in p else 's')
    coverage['23 items'].add((ask,k))
    if ask.startswith('What kind'):
        if p.startswith('The prisoner is'):
            count['prisoner prompts']+=1
            if choice('Simple'): flag('prisoner with simple option',p)
        return choice(kind[k])
    if ask.startswith('Which is'):
        if k=='i': return choice('It is not the case that if '+p[3:])
        return [i for i,x in enumerate(opts) if (', or ' if k=='c' else ', and ') in x and x.count(' not ')==2-p.count(' never ')]
    if ask.startswith('Into what'):
        return choice(dict(s='Into nothing',r='That the subject has the',x='That the subject has it',e='That the rest')[k])
    assert ask.startswith('When'),ask
    return choice(dict(c='Only when',d='When at least',j='When its two',i='When the second',b='When both',x='When the subject',e='When the others')[k])

with subprocess.Popen(['node','-e',js],cwd=ROOT,text=True,stdout=subprocess.PIPE) as proc:
    ordtext,sent=json.loads(next(proc.stdout))
    forms='OOOOOO'+'AAAAAAA'+'AAAEEE'+'AAAIIIEEA'+'AAAEEE'+'IIIOOI'+'AIEEEEE'
    assert len(ordtext)==len(forms)==47 and len(sent)==20
    ordinary=dict(zip(ordtext,forms))
    exclusive=dict(zip(ordtext[6:13],['those who deserve','those who may vote','animals that nurse','those who pass',
                                    'those who may enter','animals that laugh','regular four-sided']))
    # Last code uses the compound/distributive reading of the numeral
    # phrase. Compare it separately with modal scope over a single sum.
    senses=dict(zip(sent,'bbbbbbcccaaddbbbddaa'))
    for line in proc.stdout:
        where,q=json.loads(line)
        id=where[0]
        count[id]+=1
        if id in (27,23):
            indices=(v if id==27 else compound)(q)
            test('MC '+str(id),q['correctIdxs'],indices)
        else:
            {5:vi,6:vii,7:viii}[id](q)
    assert proc.wait()==0
# Separate static comparisons. The indices in these regression checks record agreement
# after manual review. They provide no independent proof of the doctrine. The two adjacent later
# questions on syllogism diagrams (index 4193 and 4196) are excluded.
for file, start, end, answers in [
    ('index.html',3522,3631,'0'*14+'1'+'0'*9),
    ('index.html',3825,3843,'0000'),
    ('index.html',4087,4188,'0'*8+'3'+'0'*19),
    ('ars-advanced.js',576,699,'0'*27),
    ('ars-advanced.js',722,817,'0'*21),
    ('ars-advanced.js',842,951,'0'*24)]:
    rows=(ROOT/file).read_text().splitlines()
    seen=[]
    for n in range(start,end+1):
        if 'Q(`' in rows[n-1]:
            seen.append(re.search(r'\], (\d),',' '.join(rows[n-1:n+1]))[1])
    assert ''.join(seen)==answers,(file,start,seen)
    count[file+' check questions']+=len(seen)
reviews=(ROOT/'ars-reviews.js').read_text().splitlines()
for start,end,N in [(82,113,24),(271,305,27),(306,334,21),(335,366,24)]:
    items=[json.loads(row.strip().rstrip(',')) for row in reviews[start-1:end] if '{"c"' in row]
    wanted='12130123'+'12301312'+'13021322' if start==82 else '0'*N
    assert len(items)==N and ''.join(str(q['correct']) for q in items)==wanted
    count['review items']+=N
# Truth table for the blanket rule about negating a disjunctive.
for a,b in [(0,0),(0,1),(1,0),(1,1)]:
    neg_parts=not a and not b
    assert (not (a or b))==neg_parts
    if (not (a!=b))!=neg_parts: print('Strict contradiction counterexample',a,b)
# The course admits exactly the pairs with at most one particular
# and no unresolved choice of marker cell. Reconstruct this set.
admitted=set()
for config in ['MP SM','PM SM','MP MS','PM MS']:
    left,right=config.split()
    for a in two.FORMS:
        for b in two.FORMS:
            inputs=(a+left,b+right)
            _,marks,_=two.diagram(inputs,'SPM')
            if len(marks)<=1 and all(len(c)==1 for kind,c in marks):
                admitted.add(inputs)
assert coverage['VI pairs by figure']==admitted
for name,n in [('V ordinary',47),('VI single orientations',8),('VII operations',20),
               ('VII square',24),('VII placements',10),('VIII square',24),
               ('VIII equip',36),('VIII sense',20),('23 stock prompts',55),
               ('23 truth',10),('23 yard',7)]:
    assert len(coverage[name])==n,name
print('Question and test counts',count)
print('Patterns', {k:len(v) for k,v in coverage.items()})
print('Disagreements, tacit conditions, and review flags (set, level, language, count from 1):')
for k,n in sorted(problems.items()): print(k,n,example[k])
assert not any(k.startswith('unexpected') for k in problems)
