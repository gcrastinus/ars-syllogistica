/* Stream rendered exercise prompts to course10.py. Run the Python entry point.
 * No DOM or network needed. Only output and score sinks are stubbed.
 * No code or banks are replaced. Randomness is local to this test process.
 */
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.resolve(process.argv[2] || path.resolve(__dirname,'../../..'));
const N = Number(process.argv[3] || 3000);
const read = p => fs.readFileSync(path.join(root,p),'utf8');
let seed = 241225;
Math.random = function(){
  seed = (Math.imul(seed,1664525)+1013904223)>>>0;
  return seed/4294967296;
};
const emit = x => process.stdout.write(JSON.stringify(x)+'\n');
const source = read('ars-engine.js'), index = read('index.html');
const engine = require(path.join(root,'ars-engine.js'));
const text = s => s.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const cut = (first,after) => {
  const i=index.indexOf(first), j=index.indexOf(after,i+1);
  assert(i>=0&&j>i); return index.slice(i,j);
};
const state={}, sink={style:{}, querySelectorAll:()=>[]};
const stubs={
  state,$:()=>sink,applyScore:b=>Number(b),stop:t=>/[.!?]$/.test(t)?'':'.',
  fbHTML(ok,points,detail){state.verdict=ok;state.detail=detail;}, finishOrNext(){}
};
const logic = Function(...Object.keys(stubs),
    cut('function orientHeldLast(','function orientCurQ(')+
    cut('function orientShowAnswer(','const ORIENT_COUNT')+
    cut('function answerMc4(','function answerQuad(')+
    'return {orientShuffleOpts,orientShowAnswer,answerMc4}')(...Object.values(stubs));
const qfn=(prompt,options,correct,explain,wrong)=>({prompt,options,correct,explain,wrong});
const decks = require(path.join(root,'ars-advanced.js'))(qfn,{}).slice(-7);
require(path.join(root,'ars-reviews.js'));
let nStudy=0, nReview=0;
for (const d of decks){
  const r=global.ARS_REVIEWS[d.id];
  assert.equal(r.length,3);
  for(const round of r){
    assert.deepStrictEqual(round.map(q=>q.c).sort((a,b)=>a-b),d.deck.map((_,i)=>i));
  }
  const qs=d.deck.flatMap(c=>[c.q,c.q2,c.q3]);
  nStudy+=qs.length; nReview+=r.flat().length;
  for(const q of [...qs,...r.flat()]){
    const key=q.options[q.correct];
    assert.equal(new Set(q.options).size,4);
    const shuffled=logic.orientShuffleOpts(q);
    for(let i=0;i<4;i++){
      const ok=logic.orientShowAnswer(shuffled,i);
      assert.equal(ok,shuffled.options[i]===key);
      assert(sink.innerHTML.includes(q.explain));
      if(!ok && q.wrong) assert(sink.innerHTML.includes(q.wrong));
    }
  }
}
emit(['decks',nStudy,nReview]);
for(let f=1;f<=4;f++) for(const a of 'AEIO') for(const b of 'AEIO') for(const c of 'AEIO')
  emit(['valid',f,a+b+c,engine.isValidSyll(f,a+b+c),engine.moodName(f,a+b+c)]);
// Derive stable bank identifiers from source line and intraline position.
// These registers link prompts only. Our labels are in the separate checker.
const bank=new Map();
for(const [i,line] of source.split('\n').entries()){
  const j=i+1;
  if (!(j>=2836&&j<=2910 || j>=5032&&j<=5053 || j>=5063&&j<=5072 ||
        j>=5366&&j<=5398 || j>=5430&&j<=5554)) continue;
  let k=0;
  for(const match of line.matchAll(/\b(t|pq|eff):'([^']+)'/g)){
    k++;
    const t=match[2];
    if(!bank.has(t)) bank.set(t,[]);
    bank.get(t).push(j+(k>1?'.'+k:''));
  }
}
for (const [t,refs] of bank) emit(['bank',refs,t]);
for(let set of [24,25,26]) for(let d=1;d<=5;d++) for(let i=1;i<=N;i++){
  const id=set+'/'+d+'/'+i, q=engine.generateQuizQuestion(set,d,'letters');
  const key=q.options[q.correctIdx], print=engine.formatQuizItem(q);
  assert.equal(q.kind,'mc4');
  assert.equal(new Set(q.options).size,4);
  assert.deepStrictEqual(q.correctIdxs,[q.correctIdx]);
  assert(q.why && key && q.rules && q.mcInstr);
  for(let j=0;j<4;j++){
    Object.assign(state,{locked:false,q,verdict:null,detail:''});
    logic.answerMc4(j);
    assert.strictEqual(state.verdict,j===q.correctIdx,id);
    assert(state.detail.includes(key)&&state.detail.includes(q.why));
    if(j!==q.correctIdx) assert(state.detail.includes(q.rules));
  }
  const chosen=print.choices.find(c=>c.text===key);
  assert.deepStrictEqual(print.choices.map(c=>c.text).sort(),q.options.slice().sort());
  assert.equal(print.answerText,'('+chosen.letter+') '+key,id);
  assert.equal(print.explainHtml,q.why,id);
  emit(['item',id,q.mcInstr,text(q.promptRaw||q.prompt),key,q.options,text(q.why)]);
}
