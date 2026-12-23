"""Check live Ars Logica sets IX–XVIII and the related reductions.

python3 -B course3.py /path/to/course [draws_per_level] [--all]
Defaults to the working directory, 250 draws, first example per discrepancy.
--all lists every deterministic draw address within each family. Node required.
Reads course output only. Does not load a book key or change the course.
"""
import collections, json, re, subprocess, sys
from pathlib import Path
import three

JS = r"""
const engine=require(process.argv[1]), n=+process.argv[2];
const sets=[8,9,10,11,12,13,14,15,16,17,24];
const lt={S:'S',M:'M',P:'P'}, forms='AEIO';
for (let f=1;f<=4;f++) for (let a of forms) for (let b of forms) for(let c of forms){
 const m=a+b+c;
 console.log(JSON.stringify([0,m+f,engine.isValidSyll(f,m),engine.violations(f,m)]));
}
for(let f=1;f<=4;f++) for(let a of forms) for(let b of forms) {
 const roles={S:{kind:'L',l:'S'},M:{kind:'L',l:'M'},P:{kind:'L',l:'P'}};
 const keys=engine.acceptedConclusions(f,a,b,roles,'letters').map(e=>e.c+e.S.l+e.P.l);
 console.log(JSON.stringify([-2,a+b+'A'+f,keys,null]));
}
console.log(JSON.stringify([-1,engine.readout2({A:'shade',AB:'shade'},'S','P'),
  engine.readout3({S:'shade',SP:'shade',SM:'shade',SPM:'shade'},lt),
  engine.spConsequences({S:'shade',SP:'shade',SM:'shade',SPM:'shade'},lt)]));
for (const s of sets) for(let d=1;d<=5;d++) {
 let seed=7253900+10*s+d;
 Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 for(let i=1;i<=n;i++) {
   let q=engine.generateQuizQuestion(s,d,i%2?'english':'letters');
   if(s===8) {
     q.ok=engine.checkVenn3(q,q.expect);
     q.bad=Object.keys(q.expect).some(r=>engine.checkVenn3(q,{...q.expect,[r]:q.expect[r]==='none'?'shade':'none'}));
     if(q.diag.importTerm) {
       q.source=engine.importPremise(q.fig,...q.mood.slice(0,2),q.diag.importTerm);
       const cell=Object.keys(q.expect).find(r=>q.expect[r]==='imp');
       q.missing=engine.vennMistake3(q,{...q.expect,[cell]:'none'});
     }
   }
   if(s===11){
     q.typed=[];
     for(const [x,y] of [['S','P'],['P','S']]) for(const c of forms)
       if(engine.checkConclusionAnswer(q,engine.propText(c,q.roles[x],q.roles[y])).correct)q.typed.push(c+x+y);
     if(engine.checkConclusionAnswer(q,'none').correct) q.typed.push('none');
   }
   if(s===14){
     const p=q.expectedProp;
     q.canonical=p?engine.pPropText(p):q.expected?engine.hcCompText(q,q.expected):'none';
     q.mark=engine.checkHypAnswer(q,q.canonical).correct;
     if(p && 'EI'.includes(p.t)){
       q.reversed=engine.propText(p.t,p.P,p.S);
       q.reverseMark=engine.checkHypAnswer(q,q.reversed).correct;
     }
   }
   if(s===16) q.contFeedback=engine.modalSyllMistake(q,'cont');
   if(s===24) delete q.rules;
   const saved=seed;
   const print=engine.formatQuizItem(q);
   seed=saved; // print reshuffles must not move the next live draw
   q.paper=print.answerText;
   if(s===24) q.paperChoices=print.choices;
   console.log(JSON.stringify([s,d,i,q]));
 }
}
"""
MOODS={1:'Barbara Celarent Darii Ferio Barbari Celaront',
       2:'Cesare Camestres Festino Baroco Cesaro Camestros',
       3:'Darapti Felapton Disamis Datisi Bocardo Ferison',
       4:'Bramantip Camenes Dimaris Fesapo Fresison Camenos'}
NAMES={''.join(c for c in name.upper() if c in 'AEIO')+str(f):name
       for f,names in MOODS.items() for name in names.split()}
# Read the reduction target from the mnemonic. Operations refer to the
# ORIGINAL premises and the FIRST-figure result. See Camestres in report.
OPERATIONS={
 'Cesare':'Convert the major premise simply','Festino':'Convert the major premise simply',
 'Camestres':'Transpose the premises, then convert the minor and the conclusion simply',
 'Baroco':'Reduce it to the impossible, replacing the minor premise',
 'Bocardo':'Reduce it to the impossible, replacing the major premise',
 'Fesapo':'Convert the major simply and the minor by limitation',
 'Fresison':'Convert both premises simply',
 'Darapti':'Convert the minor premise by limitation','Felapton':'Convert the minor premise by limitation',
 'Ferison':'Convert the minor premise simply','Datisi':'Convert the minor premise simply',
 'Disamis':'Convert the major simply, transpose, and convert the conclusion simply',
 'Bramantip':'Transpose the premises and convert the conclusion by limitation',
 'Camenes':'Transpose the premises and convert the conclusion simply',
 'Dimaris':'Transpose the premises and convert the conclusion simply'}
RANK={'nec':'N','assert':'R','cont':'T','none':'-'}
def prop(sentence):
    t=sentence.strip(' .').split()
    return ('A' if t[0]=='All' else 'E' if t[0]=='No' else 'O' if 'not' in t else 'I',t[1],t[-1])

def identify(lines):
    (a,u,v),(b,w,x),(c,s,p)=map(prop,lines)
    m,={u,v}&{w,x}
    assert {s,p}=={u,v}^{w,x} and p in (u,v)
    pos=('MP' if m==u else 'PM','MS' if m==w else 'SM')
    return a+b+c+str(next(f for f in three.PAIR if three.PAIR[f]==pos))

def hyp(q):
    def encode(x):
        if 'c' in x: return ('-' if x['neg'] else '+')+x['c']
        return x['t']+''.join(next(k for k,v in q['roles'].items() if v==x[r]) for r in 'SP')
    op={'cond':'C','conj':'N','disjI':'B','disjS':'X'}[q['hkind']]
    if q['style']=='sing':
        data=q['major']['ant'],q['major']['cons'],q['minor'],q['stated']
    else:
        data=q['P1'],q['P2'],q['minorRes'],q['resolvedConcl']
    code='/'.join([op,*map(encode,data)])
    assert three.compound(code)==q['valid'],code
    if q['kind']=='hypc':
        e=q.get('expectedProp') or q.get('expected')
        assert three.compound(code.rsplit('/',1)[0])==(encode(e) if e else 'none')
    return code

def expected(code):
    # T = two-sided contingency, W = only "need not belong" warranted
    # in the negative cases reduced by I.21 to I.15. OAO-3 uses reductio
    # instead, so separate its disputed status (U). These distinctions are
    # textual tests, not a formal reconstruction of all modal syllogisms.
    if code[3]=='3' and 'T' in code[4:]:
        assert not three.violations(*three.parse(code[:4]))
        if code in ('EAO3RT','EIO3RT'): return 'W'
        if code=='OAO3RT': return 'U'
        return 'T'
    return three.mode(code)

def test():
    args=[t for t in sys.argv[1:] if t!='--all'] + ['.',250]
    path=Path(args[0]).resolve()/'ars-engine.js'
    n=int(args[1]) if args[1]!='.' else 250
    counts,extra=collections.Counter(),collections.Counter()
    flags=collections.defaultdict(list)
    cases=set()
    def flag(label,example=''):
        flags[label].append((f'{s}/{d}/{i}',example))
    assert set(three.verify_forms())==set(NAMES)
    stream=subprocess.Popen(['node','-e',JS,str(path),str(n)],stdout=subprocess.PIPE,text=True,encoding='utf-8')
    for line in stream.stdout:
        s,d,i,q=json.loads(line)
        if s==0:
            reasons=three.violations(*three.parse(d))
            labels={'Exclusive premises':'two negatives','Undistributed middle':'undistributed middle',
                    'Illicit major':'illicit major','Illicit minor':'illicit minor',
                    'A negative premise':'quality','A negative conclusion':'quality','Two particular':'two particulars'}
            returned=[next(reason for prefix,reason in labels.items() if text.startswith(prefix)) for text in q]
            assert i==(not reasons) and sorted(returned)==sorted(reasons),d
            counts[0]+=1
            continue
        if s==-2:
            x,y,_=three.parse(d)
            assert sorted(i)==sorted(three.possible(x,y))
            counts[-2]+=1
            continue
        if s==-1:
            print('Whole S shaded (two circles, three circles, conclusions):',d,i,q)
            continue
        kind=q['kind']
        counts[s,kind]+=1
        if kind in ('validity','ordinary','wildmod','chain','hyp'):
            assert q['paper']==('(a) Valid' if q['valid'] else '(b) Invalid')
        if s==8:
            assert q['paper']=='Valid '+NAMES[q['mood']+str(q['fig'])]+'.'
            bit=lambda r: str(sum(three.BITS[t] for t in r))
            label={'shade':'','imp':'⊗assumed' if q.get('source')==-1 else '⊗','x':'×'}
            state=''.join(sorted(label[v]+bit(r) for r,v in q['expect'].items() if v!='none'))
            code=q['mood']+str(q['fig'])
            assert state==three.diagram(code) and q['ok'] and not q['bad']
            cases.add((s,code))
            if q.get('source')==-1: flag('T6 legend '+code)
            if code[2]=='O' and 'conclusion asserts an existence' in q.get('missing',''):
                flag('O feedback '+code)
        elif kind in ('validity','ordinary'):
            code=q['mood']+str(q['fig'])
            assert q['valid']==(not three.violations(*three.parse(code)))
        elif s==11:
            x,y,z=three.parse(q['t1']+q['t2']+'A'+str(q['fig']))
            assert sorted(q['typed'])==sorted(three.possible(x,y) or ['none'])
            assert q['paper']==('; or '.join(a['text'] for a in q['accepted']) or 'none')
            cases.add((s,x,y))
        elif kind in ('hyp','hypc'):
            code=hyp(q)
            if s==14:
                assert q['mark'] and q['paper']==q['canonical']
                if 'reverseMark' in q and not q['reverseMark']:
                    flag('Rejected simple converse '+q['expectedProp']['t'],[q['lines'],q['canonical'],q['reversed']])
        elif kind in ('modsyll','wildmod'):
            b=q.get('base',q)
            code=b['mood']+str(b['fig'])+''.join(RANK[m] for m in b['mods'])
            result=expected(code)
            if result in 'WU':
                if s==16 or q['valid']:
                    flag(('T13 one-sided ' if result=='W' else 'Unresolved ')+str(s)+' '+code,b['mlines']+[b['concl']])
                else: extra['Strong claim rejected even under weaker reading']+=1
                result='T' # Compare broad 'problematic' category separately.
            assert RANK[b['answer']]==result,(s,d,i,code,result,b['answer'])
            if s==16:
                assert q['paper'][1]==dict(zip('NRT-','abcd'))[result]
                if b['valid'] and result=='-': flag('Plain caption with no modal conclusion',b['mlines']+[b['concl']])
            if s==15:
                assert q['valid']==(RANK[q['stated']]==result)
            elif result in 'RN' and 'weakens further' in q['contFeedback']:
                flag('Contingency treated as weakening of '+result,b['mlines']+[b['concl']])
        elif s==17:
            lines=[t.strip(' ∴') for t in re.sub('<.*?>','',q['html']).split('.') if t.strip()]
            codes=[identify(lines[0:3])]
            for j in range(3,len(lines),2): codes.append(identify([lines[j],lines[j-1],lines[j+1]]))
            bad=[j for j,c in enumerate(codes) if three.violations(*three.parse(c))]
            assert bad==([] if q['valid'] else [q['badIdx']])
            extra['Links']+=len(codes)
        elif s==24:
            code=identify([t for t in re.sub('<.*?>|∴','',q['promptRaw']).split('.') if t])
            name=NAMES[code]
            kind=q['mcInstr']
            right=q['options'][q['correctIdx']]
            assert len(set(q['options']))==4
            assert q['paper']==next('('+opt['letter']+') '+right for opt in q['paperChoices'] if opt['text']==right)
            ordinal='first second third fourth'.split()[int(code[-1])-1]
            if kind.startswith('Name the figure'): assert ordinal in right
            elif kind.startswith('Name the mood'): assert ordinal in right and name in right and code[:3] in right
            elif kind.startswith('To which'):
                target=next(t for t in MOODS[1].split()[:4] if t[0]==name[0])
                assert target in right
            else:
                assert right==OPERATIONS[name]
                if name=='Camestres': flag('Camestres transposition ambiguity',right)
            extra['24 '+kind]+=1
        else: raise ValueError(kind)
    assert stream.wait()==0
    print('Samples',dict(counts),'extras',dict(extra))
    print('Distinct diagrams and premise pairs',collections.Counter(x[0] for x in cases))
    for key,rows in sorted(flags.items()):
        print(key,len(rows),'first',rows[0])
        if '--all' in sys.argv: print(' '.join(x for x,_ in rows))
if __name__=='__main__': test()
