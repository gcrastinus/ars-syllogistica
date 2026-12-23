"""First Act and supposition. Python 3 + Node. From the repo root run
python3 reviews/ars-logica-essentials/checker/course1.py [ROOT] [--all].
The long form prints every flagged draw and its accepted text. Numbers are
one-based within a set/level. The sample includes repeats and uses one stream.
The course supplies *questions* and reported keys only. Classification here is
by independent readings of the words, not by the generator's item tags.
"""
import collections, json, os, re, subprocess, sys
from one import partition, check_forms

JS = """
let seed=112358;
Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const a=require('./ars-engine.js');
for (const n of [1,2,3,4,22]) for (let d=1;d<=5;d++) {
 a.resetSessionOneShots();
 for(let i=1;i<=500;i++) {
   let q=a.generateQuizQuestion(n,d);
   const {options,mcInstr,prompt,promptRaw,correctIdxs,correctIdx,why,ruleShow}=q;
   console.log(JSON.stringify([n,d,i,options,mcInstr,prompt||promptRaw,correctIdxs,correctIdx,why,ruleShow]));
 }
}
require('./ars-reviews.js');
for(const deck of ['logic','act1','adv-pred','adv-cat','adv-defdiv','adv-supp']){
  global.ARS_REVIEWS[deck].forEach((round,j)=>round.forEach((q,i)=>{
    console.log(JSON.stringify([deck,j+1,i+1,q.options,q.prompt,'',[q.correct],q.correct,q.explain,'']));
  }));
}
"""
# Representatives suffice here. Every allowed term has one truth value
# throughout each of these cells. Include also a pentagon as a guard.
geometry = {k:set(v) for k,v in {
    'numbers':'23', 'even numbers':'2', 'odd numbers':'3',
    'triangles':'eis', 'equilateral triangles':'e', 'isosceles triangles':'i',
    'scalene triangles':'s', 'figures':'eisqocp', 'quadrilaterals':'qo',
    'squares':'q', 'circles':'c', 'straight lines':'l', 'points':'x'
}.items()}

def verdict(prompt):
    w, right=prompt.lower().split(' divide into ')
    parts=[geometry[t] for t in re.split(r', and | and |, ',right)]
    missing, overlap, outside=partition(geometry[w],*parts)
    # When a member exceeds the whole, two members may also intersect
    # entirely outside it. This still violates their mutual exclusion.
    overlap |= partition(set.union(*parts),*parts)[1]
    hits=[name for test,name in ((missing,'Incomplete'), (overlap,'The members overlap'),
                                  (outside,'One member')) if test]
    return hits or ['A sound']

def pred(t):
    if re.search(r' is (?:an? )?(animal|tree|plant|bird|metal|figure|tool|insect|living thing|color)$',t):
        return 'GENUS'
    if re.search(r' is (?:a |an )(man|dog|robin|horse|daisy|oak|sheep)$',t):
        return 'SPECIES'
    if re.search(r' (?:i?r?rational|three-sided|animate|no body|corporeal|sentient|even)$',t):
        return 'DIFFERENCE'
    if 'able to' in t or 'diagonals' in t or re.match('A triangle has',t):
        return 'PROPERTY'
    return 'ACCIDENT'

def category(t):
    t=t.lower()
    for pat,label in [
        (r'a man|a horse|an ox|a stone|a tree|this individual man','substance'),
        (r'.*feet.*|the number ten|a line|a surface','quantity'),
        ('white|strong|hot|triangular|just|sweet|straight','quality'),
        ('double|half|greater|a master|a neighbor|twice as large','relation'),
        ('cutting|burning|heating|building|healing|teaching','action'),
        ('being .*','passion'),('yesterday|last year|now|an hour ago|tomorrow|at dawn','when (time)'),
        ('in the .*|at home|upon the road','where (place)'),
        ('he lies|he sits|he stands|he reclines|he is bent over|he is stretched out','posture'),
        ('he is shod|he is armed|he is clothed|he is wearing .*|he is carrying .*','having')]:
        if re.fullmatch(pat,t): return label
    raise ValueError(t)

def divkind(t):
    if re.match('Letters|Number|Triangle|Animals|Bodies|Angles|Living things|Plants|Line',t): return 'LOGICAL'
    if re.match('The (?:soul|power|mind|senses)|Prudence',t): return 'DIVISION BY POWERS'
    if re.match('A |The (?:week|body|year)',t): return 'INTEGRAL'
    return 'ACCIDENTAL'

def defkind(t):
    if t.startswith('‘'): return 'NOMINAL'
    if re.match(r'A (?:triangle is a three|square|number|father|line)|Man is a rational',t): return 'ESSENTIAL'
    if re.search('made to|left by|raised to|made by|made for|when fire|when it is|builds to|dug in|baked by',t): return 'CAUSAL'
    return 'DESCRIPTIVE'

count=collections.Counter()
flags=collections.defaultdict(list)
def flag(name):
    flags[name].append(loc)
    if '--all' in sys.argv: print(name,loc,s,p,rule,opts,actual)

def compare(label,hits):
    count[label]+=1
    if set(hits)!=set(actual): flag('mismatch '+label)

if __name__=='__main__':
    check_forms()
    pth=next((s for s in sys.argv[1:] if s!='--all'),os.getcwd())
    proc=subprocess.Popen(['node','-e',JS], cwd=pth,stdout=subprocess.PIPE,text=True)
    for line in proc.stdout:
        n,d,i,opts,s,p,idx,j,why,rule=json.loads(line)
        loc=f'{n}/{d}/{i}'
        count[n]+=1
        if len(opts)!=4 or len(set(opts))!=4 or any(k not in range(4) for k in idx) or j not in idx or not why:
            flag('structure')
        actual=[opts[k] for k in idx]
        if isinstance(n,str): continue
        if n==1 and s.startswith('In which of these does the predicate give'):
            compare('predicable',[o for o in opts if pred(o) in s])
        if n==1 and s.startswith('Two questions'):
            head={'GENUS':'Part of what the subject is, and said of more',
                  'DIFFERENCE':'Part of what the subject is, and said of it alone',
                  'PROPERTY':'Not part of what the subject is, yet',
                  'ACCIDENT':'Not part of what the subject is, and'}[pred(p)]
            compare('predicable sort',[o for o in opts if o.startswith(head)])
        if n==2 and p and s.startswith('To which category does'):
            compare('name category',[category(p)])
        if n==2 and s.startswith('Which of these falls under the category'):
            compare('category example',[o for o in opts if category(o).upper() in s])
        if n==3 and ' divide into ' in p:
            compare('computed division',[o for o in opts if o.startswith(tuple(verdict(p)))])
            if len(idx)>1: count['computed, multiple']+=1
        if n in (3,4) and s.startswith('Which of these is ') and re.search('LOGICAL|INTEGRAL|POWERS|ACCIDENTAL|NOMINAL|ESSENTIAL|DESCRIPTIVE|CAUSAL',s):
            classify=divkind if n==3 else defkind
            compare('division kind' if n==3 else 'definition kind',[o for o in opts if classify(o) in s])
        # Counterexamples to the claim that the selected controls fit exactly.
        # Only flag the key if the defect bears on the rule actually asked.
        if n in (3,4) and s.startswith(('One of these','Three of these')) and 'rule' in s:
            for stem,ruleword,tag in [
                ('Books into those written in prose and those written in verse','overlap','prose'),
                ('A knife is a tool with a blade for cutting','TOO BROAD','knife'),
                ('A window is an opening in a wall made to admit light','TOO NARROW','window'),
                ('A key is a shaped piece of metal made to open a lock','TOO NARROW','key'),
                ('A nest is a shelter a bird builds to hold its eggs and its young','TOO NARROW','nest'),
                ('A seed is the part of a plant from which a new plant grows','TOO BROAD','seed'),
                ('A lamp is a vessel made to give light','TOO NARROW','lamp')]:
                if stem in opts:
                    if ruleword in rule or not rule:
                        flag(tag+(' no keeper' if s.startswith('Three') else ' extra answer'))
                    else: flag(tag+' explanation')
            if 'Statements into the true and the false' in opts: flag('source difference')
            if 'A point is the smallest dot a pen can make' in opts: flag('point explanation')
        if n==22 and s.startswith('Is the proposition'):
            if 'Nobody lives' in p:
                flag('old mill')
                continue
            prop=p.split('“')[1].split('”')[0]
            natural=bool(re.search('has three angles|has all its radii|has four equal|is caused by|is divisible by',prop))
            head='True, since the predicate' if natural else ('True, since a negative' if ' not ' in prop or prop.startswith('No ') else 'False, since its subject')
            compare('actual or natural',[o for o in opts if o.startswith(head)])
        if n==22 and s.startswith('What supposition'):
            bare=re.sub('<.*?>','',p)
            if bare.startswith(('Some ','Every ','No ')) and ' is ' in bare:
                sub=p.startswith('<strong>')
                if d==1: label='Personal'
                elif sub: label='Determinate' if bare.startswith('Some ') else 'Distributive'
                elif bare.startswith('Every '): label='Merely confused'
                elif ' not ' in bare or bare.startswith('No '): label='Distributive'
                else: label='Determinate'
                compare('supposition AEIO',[o for o in opts if o.startswith(label+',')])
    assert proc.wait()==0
    print(count)
    for name,locs in flags.items():
        print(name,len(locs),locs[0],sorted(collections.Counter(k.split('/')[1] for k in locs).items()))
    # The app merges at most five forms from each basic card and three
    # from each advanced card. Count literal Q entries before that merge.
    for filename,first,last,cap in [('index.html',3185,3340,5),
                                    ('index.html',3364,3498,5),
                                    ('index.html',3966,4084,5),
                                    ('ars-advanced.js',32,550,3)]:
        total=0
        with open(os.path.join(pth,filename),encoding='utf8') as f:
            for lineno,row in enumerate(f,1):
                if not first<=lineno<=last: continue
                if 'qs:[' in row: pos=0
                if row.lstrip().startswith('Q('):
                    pos+=1
                    total+=1
                    if pos>cap: print('Unused study form',filename,lineno)
        print(filename,first,last,'authored forms',total)
    keyed=[l for tag,ls in flags.items() for l in ls if tag.endswith(('extra answer','no keeper'))]
    print('Distinct division / definition draws affected by counterexamples:',len(set(keyed)))
