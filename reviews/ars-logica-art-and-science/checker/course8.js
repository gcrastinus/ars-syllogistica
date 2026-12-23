/* Run with node course8.js [path-to-repository] | python3 course8.py
   Exercise ID 22 = XXIII and 23 = XXIV. Exercise grader and printer are
   read from source. The DOM, scores and navigation are stubbed locally. */
'use strict';
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const assert = require('node:assert/strict');
const base = path.resolve(process.argv[2] || path.join(__dirname, '../../..'));
const src = name => fs.readFileSync(path.join(base, name), 'utf8');
const index = src('index.html');
const extract = (start, end) => {
  const from = index.indexOf('function ' + start + '(');
  const to = index.indexOf('function ' + end + '(', from);
  assert(from >= 0 && to > from);
  return index.slice(from, to);
};
let seed = 1684823, prefix = [];
function uniform(){
  if(prefix.length) return prefix.shift();
  seed = (Math.imul(1664525,seed)+1013904223)>>>0;
  return seed / 4294967296;
}
const system = {
  Math:Object.assign(Object.create(Math), {random:uniform}),
  state:{}, $:()=>({}), applyScore:ok=>ok, finishOrNext:()=>{},
  fbHTML:(ok,pts,detail)=>{system.grade={ok,pts,detail};}
};
vm.createContext(system);
const run = code => vm.runInContext(code,system);
run(src('ars-engine.js'));
const mc = extract('answerMc4','answerQuad');
const teacher=src('teacher-runner.js');
assert.equal(mc.trim(),teacher.slice(teacher.indexOf('function answerMc4('),
  teacher.indexOf('function answerQuad(')).trim());
run(mc);
run(extract('orientHeldLast','orientCurQ'));
run(src('ars-reviews.js'));
const output = row => process.stdout.write(JSON.stringify(row)+'\n');
const counts={};
function test(id,d,q){
  const tag = id.split('.')[0];
  counts[tag]=(counts[tag]||0)+1;
  assert.equal(q.kind,'mc4',id);
  assert.equal(q.options.length,4,id);
  assert.equal(new Set(q.options).size,4,id);
  assert(q.why && q.rules && q.mcInstr,id);
  const marked=[];
  for(let j=0;j<4;j++){
    system.state={locked:false,q};
    system.grade=null;
    system.answerMc4(j);
    const {ok,pts,detail}=system.grade;
    assert.equal(ok,pts);
    assert(detail.includes(q.why) && (ok || detail.includes(q.rules)),id);
    if(ok) marked.push(j);
  }
  assert.deepEqual(marked,[q.correctIdx],id);
  const answer=q.options[marked[0]], printed=system.formatQuizItem(q);
  const item=printed.choices.find(o=>o.text===answer);
  assert.equal(printed.answerText,'('+item.letter+') '+answer,id);
  assert.equal(printed.explainHtml,q.why,id);
  output([id,d,q.mcInstr,q.prompt||q.promptRaw,q.options,marked[0],q.why]);
}
const decks = require(path.join(base,'ars-advanced.js'))(
  (prompt,options,correct,explain,wrong)=>({prompt,options,correct,explain,wrong}),{}).slice(0,7);
const displaced={};
for (const {id, deck} of decks){
  const rounds=system.ARS_REVIEWS[id];
  assert.equal(rounds.length,3);
  for (const [n,c] of deck.entries()){
    const forms=[c.q,c.q2,c.q3];
    for (const [k,q] of [...forms,...rounds.map(r=>r.find(x=>x.c===n))].entries()){
      assert(q && q.explain && q.wrong && new Set(q.options).size===4);
      for (let r=0;r<8;r++){
        const x=system.orientShuffleOpts(q);
        assert.equal(q.options[q.correct],x.options[x.correct]);
        const label=[id,n+1,k-2].join('.');
        const positions={'adv-opp.1.1':[3],'adv-opp.5.2':[2,3],
          'adv-modp.2.1':[2,3],'adv-modp.7.2':[2,3]}[label];
        if(positions && positions.some(i=>x.options[i]!==q.options[i])){
          if(label!=='adv-modp.2.1'||positions.some(i=>q.options.indexOf(x.options[i])<2))
            displaced[label]=(displaced[label]||0)+1;
        }
      }
      output([k<3?'study':'review',id,n+1,k%3+1,q.options[q.correct]]);
    }
  }
}
console.error('Shuffles changing the choices referred to by position, out of 8',displaced);
// Normal calls with a fixed random seed. Alternate between both entry points.
for(const id of [22,23]) for(let d=1;d<=5;d++) for(let n=0;n<1000;n++){
  const q=n%2 ? system.genAdvancedQ(id,d) : system.generateQuizQuestion(id,d,'english');
  test('live.'+id+'.'+d+'.'+n,d,q);
}
// Exhaust stem choices by directing the first random draws. Leave subsequent
// distractors and shuffles free. Clear recent history before each stem.
const data=run('({ADV_RECENT,SG_WORDS,SG_KINDS,SG_OTHER_G,SG_EMPTY,SG_EMPTY_PRED,SG_NAT,SG_PEOPLE,SG_ACC,SG_FIG,NAMES,SUPP_ITEMS,SUPP_EXIST,SUPP_ARGS_BAD,SUPP_ARGS_GOOD,COMP_ITEMS,CG_FACTS,CG_COND,CG_YARD,CG_YARD_PRED})');
const clear=()=>{ for(const k in data.ADV_RECENT) delete data.ADV_RECENT[k]; };
const pick = (n,i)=>(i+0.5)/n;
function stem(tag,d,draws){
  clear();
  prefix=[...draws];
  const set=tag.startsWith('s')?22:23;
  const q=system.genAdvancedQ(set,d);
  assert.equal(prefix.length,0,tag);
  test([tag,d,...draws].join('.'),d,q);
}
function bank(tag,d,start,pool){
  pool.forEach((x,i)=>stem(tag,d,[...start,pick(pool.length,i)]));
}
function* indices(...banks){
  if(!banks.length){yield []; return;}
  const [head,...rest]=banks,n=typeof head==='number'?head:head.length;
  for(let i=0;i<n;i++) for(const row of indices(...rest)) yield [pick(n,i),...row];
}
const kinds=data.SG_KINDS.filter(k=>!k.mass);
for (const d of [1,2,3,4,5]){
  if(d>1){
    const tiers=[[],[],[1,2],[1,2,3],[2,3,4],[3,4,5]][d];
    bank('sCurated',d,[.9,.9],data.SUPP_ITEMS.filter(x=>tiers.includes(x.tier)));
  }
  const init=d===1?[.9]:[.9,.2], gen=(r,...draws)=>[...init,r,...draws];
  for (const a of indices(data.SG_WORDS,4)) stem('sWord',d,gen(.1,...a));
  for (const a of indices(data.SG_KINDS,5)) stem('sNature',d,gen(d===1?.4:.2,...a));
  const sing=d===1 ? gen(.75,.1) : gen(.4);
  for (const a of indices(data.NAMES,data.SG_ACC)) stem('sName',d,[...sing,.2,...a]);
  if(d===1 || d>=4) bank('sFigure',d,gen(d===1?.95:.47),data.SG_FIG);
  for (const [i,k] of kinds.entries()){
    const ix=pick(kinds.length,i);
    for (const [a] of indices(k.adj)){
      stem('sThis',d,[...sing,.7,ix,a]);
      if(d===1) stem('sSome',d,gen(.7,.8,ix,a));
    }
    if(d===1) stem('sAll',d,gen(.7,.5,ix));
    else for(const pos of d===2 ? [[]] : [[.1],[.9]]){
      stem('sA',d,gen(.8,.1,...pos,ix));
      for(const [a] of indices(data.SG_OTHER_G[k.g])) stem('sE',d,gen(.8,.3,...pos,ix,a));
    }
  }
  if(d>=2) for (const [i,j] of indices(data.SG_PEOPLE,data.SG_PEOPLE.length-1)){
    for(const pos of d===2?[[]]:[[.1],[.9]]){
      stem('sI',d,gen(.8,.55,...pos,i,j));
      stem('sO',d,gen(.8,.8,...pos,i,j));
    }
  }
  if(d>=4){
    bank('sExists',d,[.25,.9],data.SUPP_EXIST);
    bank('sNatural',d,[.25,.1,.1],data.SG_NAT);
    for(const a of indices(data.SG_EMPTY,data.SG_EMPTY_PRED,4)) stem('sEmpty',d,[.25,.1,.8,...a]);
  }
}
bank('sBad',5,[.1,.9],data.SUPP_ARGS_BAD);
for(const a of indices(kinds,4)){
  stem('sFault',5,[.1,.1,...a]);
  stem('sGood',5,[.1,.9,.1,.1,...a]);
}
bank('sValid',5,[.1,.9,.1,.9],data.SUPP_ARGS_GOOD);
const comp=data.COMP_ITEMS;
for (const d of [1,2,3,4,5]){
  const tiers=[[],[1],[1,2],[1,2,3],[2,3,4],[3,4,5]][d];
  bank('cClass',d,[d===1?.4:d===2?.3:.12],comp.filter(x=>tiers.includes(x.tier)));
  if(d===3) bank('cRule',d,[.38],comp.filter(x=>!x.strict && x.tier<=3 && ['cop','disj','conj','cond','caus'].includes(x.k)));
  if(d>=4){
    bank('cContra',d,[.41,.91],comp.filter(x=>x.p));
    bank('cResolve',d,[.88,.9],comp.filter(x=>x.tier>=3 && (['excl','exc','simp'].includes(x.k) || d===5 && x.k==='redup')));
  }
}
for(const d of [1,2]) bank('cIf',d,[.1,.9],data.CG_COND);
for(const alt of [.1,.8]) for(const [c] of indices(data.CG_COND)) stem('cIfContra',3,[.9,.9,c,alt]);
// Include all distinct ordered pairs of facts, each possible connective and
// both choices of each variable distractor. The generator skips two FF rows.
const nf=data.CG_FACTS.length;
for(const [i,j] of indices(nf,nf-1)){
  for(const [k] of indices(3)) for(const d of [1,2]) stem('cKind',d,[.1,k*.75,i,j]);
  for (const alt of [.1,.8]){
    stem('cAndContra',3,[.9,.1,i,j,alt]);
    for(const alt2 of [.1,.8]) stem('cOrContra',3,[.9,.5,i,j,alt,alt2]);
  }
  const a=Math.floor(i*nf), b=Math.floor(j*(nf-1));
  const ff = a>=14 && (b>=a?b+1:b)>=14;
  for (const [n] of indices(4)){
    if(ff && [0,2].includes(Math.floor(4*n))) continue;
    stem('cTruth',2,[.75,n,i,j]);
    if(n<.25) stem('cTruth',1,[.75,.1,i,j]);
  }
}
const animals = Object.keys(data.CG_YARD);
for (const [i,x] of animals.entries()) for (const [j,k] of indices(data.CG_YARD[x],3)){
  stem('cYardResolve',5,[.9,.3,pick(animals.length,i),j,k]);
}
// One order per group of four animals. Try every candidate. The generator
// skips some of them. Verify the exact selected subject, predicate and yard.
let skip=0;
for (let a=0;a<4;a++) for (let b=a+1;b<5;b++) for(let c=b+1;c<6;c++) for(let e=c+1;e<7;e++){
  const yard=[a,b,c,e].map((x,j)=>pick(7-j,x-j));
  for(const [p] of indices(data.CG_YARD_PRED)){
    for(const t of [0,1,2]) for (const [x] of indices(t===2?3:4)){
      const id=['cYard',a,b,c,e,t,Math.floor(p*12),x].join('.');
      prefix=[.55,...yard,...(t===0?[.1,x,p,.9]:[.8,p,t===1?.8:.1,x])];
      const q=system.genAdvancedQ(23,5);
      const named=[a,b,c,e].map(i=>animals[i]);
      const targets=t===2 ? animals.filter(y=>!named.includes(y)) : named;
      const who=targets[Math.floor(x*targets.length)];
      const mark=t===0?'Only the ':'except the ';
      const end=mark + who + ' ' + data.CG_YARD_PRED[Math.floor(p*12)] + '”';
      const intro='In the yard are a '+named.slice(0,3).join(', a ')+', and a '+named[3]+'.';
      if(q.promptRaw.startsWith(intro) && q.promptRaw.includes(end)){
        assert.equal(prefix.length,0,id);
        test(id,5,q);
      } else skip++;
    }
  }
}
console.error('Exercise draws',counts,'skipped yard candidates',skip);
