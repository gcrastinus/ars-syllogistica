// Run from the repository root. Only writes JSON Lines to stdout.
let seed=9457029;
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const e = require(process.cwd()+'/ars-engine.js');
require(process.cwd()+'/ars-reviews.js');
const assert = require('node:assert/strict');
const put = x=>console.log(JSON.stringify(x));
const clean = s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
let cards=0;
for (const [deck,rounds] of Object.entries(globalThis.ARS_REVIEWS)) {
  assert.equal(rounds.length,3);
  for (const [i,r] of rounds.entries()) for (const q of r) {
    cards++;
    if (q.options[q.correct]==null || new Set(q.options).size!==q.options.length)
      put(['bank',deck,i,q.c,q.prompt]);
  }
}
put(['cards', cards]);
for(const dom of e.DOM_KEYS) {
  const data=e.DOM_EXT[dom], groups=e.KB_DOMAINS[dom].families||[Object.keys(data)];
  const members=Object.fromEntries(Object.entries(data).map(([t,items])=>[t,items.map(a=>a.id)]));
  put(['domain',dom,members]);
  const seen=new Set();
  for(const g of groups) for(const a of g) for(const b of g) if(a!==b) for(const t of 'AEIO'){
    const id=[t,a,b].join(' ');
    if(seen.has(id)) continue;
    seen.add(id);
    put(['fact',dom,t,a,b,e.propTruth(t,a,b,dom)]);
  }
}
// A local test fixture for the latent empty-subject branch. The engine
// has no such real subject. Remove the test fixture before sampling.
const math=e.DOM_EXT.math;
const fixture='__audit_empty__';
assert(!Object.hasOwn(math,fixture));
math[fixture]=[];
try {
  put(['empty', Object.fromEntries([...'AEIO'].map(t=>[t,e.propTruth(t,fixture,'square','math')]))]);
} finally { delete math[fixture]; }
for (const slot of [0,1]) for(const q of 'AEIO') for(const m of [0,1]) for(const c of 'AEIO'){
  const x = slot?'S':'P', y=slot?'P':'S';
  const given=q+(m?'M'+x:x+'M');
  put(['fill',given,c+'SP',e.enthCandidates(slot,q,m,c).map(h=>h.t+(h.mFirst?'M'+y:y+'M'))]);
}
let multi=0, checks=0;
for(let id of [18,19,20,21,25,26,1,2,3,4,27,22,23,24]) for(let d=1;d<=5;d++){
  for(let n=1;n<=(id===18||id===19?1000:400);n++){
    const key=[id,d,n].join('.');
    const q=e.generateQuizQuestion(id,d,n%2?'english':'letters');
    const out=e.formatQuizItem(q);
    if(q.kind==='mc4'){
      const ix=q.correctIdxs||[q.correctIdx];
      const ok=ix.map(i=>q.options[i]);
      if(ok.length>1) multi++;
      checks++;
      const exact=out.choices.filter(c=>ok.includes(c.text)).map(c=>'('+c.letter+') '+c.text).join('; or ');
      if(!ok.every(Boolean)||!q.options.every(Boolean)||new Set(q.options).size!==q.options.length||
        out.answerText!==exact || !ix.includes(q.correctIdx))
        put(['choice',key,q.mcInstr,clean(q.promptRaw||q.prompt||''),q.options,ix]);
      // Index occurrences of the bank examples discussed in the report.
      // A reference here is not another wrong letter.
      if([19,20,21,25,26].includes(id))
        put(['examples',key,clean(q.promptRaw||q.prompt||'')]);
      if(id===25) put(['chain',key,q.mcInstr,clean(q.promptRaw||q.prompt||''),ok[0],q.options]);
      continue;
    }
    if(q.kind==='soundness'){
      const args=Object.fromEntries(Object.entries(q.roles).map(([k,v])=>[k,v.s]));
      put(['xix',key,q.dom,q.mood+q.fig,args,[...q.truths,q.conclTrue],q.answer,out.answerText[1]]);
    } else if(q.kind==='enth'){
      const roles=Object.fromEntries(Object.entries(q.roles).map(([k,v])=>[k,v.s||v.l]));
      const enc=t=>Object.keys(q.roles).find(k=>q.roles[k]===t);
      function read(line){
        for(const a of 'SMP') for (const b of 'SMP') if(a!==b) for(const t of 'AEIO'){
          if(e.propText(t,q.roles[a],q.roles[b])===line) return t+a+b;
        }
        throw Error(line);
      }
      const hits=q.accepted.map(a=>a.t+enc(a.S)+enc(a.P));
      const accepted=q.accepted.map(a=>a.text);
      if(!accepted.length) accepted.push('none');
      assert.equal(out.answerText,accepted.join('; or '));
      const misses=[];
      for(const ans of accepted) if (!e.checkEnthAnswer(q,ans).correct) misses.push(ans);
      const given=read(q.givenText), conclusion=read(q.conclText);
      const x=given.includes('S')?'P':'S';
      const graded=[];
      for(const pq of ['M'+x,x+'M']) for(const f of 'AEIO'){
        if(e.checkEnthAnswer(q,e.propText(f,q.roles[pq[0]],q.roles[pq[1]])).correct) graded.push(f+pq);
      }
      put(['xxi',key,q.dom,roles,given,conclusion,hits,graded,misses,q.order,e.checkEnthAnswer(q,'none').correct]);
    } else throw Error(q.kind);
  }
}
put(['mc',checks,multi]);
