/* Run with node driver.cjs from the checker directory. Optional first argument
   is repository root. Append --stream for input to generated.py, --cards for
   local collation only. Never writes to the course or to storage. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv.slice(2).find(x=>!x.startsWith('--'))||path.join(__dirname,'../../..'));
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
let seed=12301227;
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const E=require(path.join(root,'ars-engine.js'));
if(process.argv.includes('--stream')){
  for(let id=8;id<=19;id++)for(let level=1;level<=5;level++)for(let j=0;j<200;j++){
    const q=E.generateQuizQuestion(id,level,'letters');
    console.log(JSON.stringify([id,level,q]));
  }
  process.exitCode=0;
}else{
  const lines=read('index.html').split('\n');
  const chunk=(a,b)=>lines.slice(a-1,b).join('\n');
  const tree={}, record={}, state={}, output={};
  const ctx={...E,Math,state,window:tree, gpPath:'',
    reviewRecord:(id,r)=>r?record[id]=r:record[id],
    $:()=>({style:{},querySelectorAll:()=>[]}),
    applyScore:ok=>output.score=ok, fbHTML:(ok,pts,detail)=>Object.assign(output,{ok,detail}),
    finishOrNext:()=>{},stop:()=>'.'};
  tree.arsAdvancedDecks=require(path.join(root,'ars-advanced.js'));
  const run=s=>vm.runInNewContext(s,ctx);
  run(read('ars-reviews.js')); run(read('recitation-sections.js'));
  const decks=run(chunk(3165,4689)+'\n;[...STUDY_DECKS,...ADVANCED_DECKS]');
  run([chunk(4944,4973),chunk(4992,5007),chunk(5202,5236),chunk(5599,5638),chunk(6290,6300)].join('\n'));
  if(process.argv.includes('--cards')){
    console.log(JSON.stringify([decks,tree.RecitationSections]));return;
  }
  const counts={},issues=[];
  function check(ok,...rest){if(!ok)issues.push(rest);}
  function test(q,expected,label,t){
    const opts=q.options;
    check(!!expected && opts[q.correct]===expected,label,'answer');
    check(new Set(opts).size===opts.length,label,'duplicate');
    opts.forEach((s,i)=>{
      check(ctx.orientShowAnswer(q,i)===(s===expected),label,'scoring',i);
      t.buttons++;
    });
  }
  for(const d of decks){
    const id=d.id, t=counts[id.startsWith('adv-')?'advanced':'basic']??={cards:0,forms:0,review:0,buttons:0};
    d.deck.forEach((f,c)=>{
      t.cards++;
      ctx.orientAllQs(f).forEach((q,i)=>{
        t.forms++;
        for(let r=0;r<6;r++)test(ctx.orientShuffleOpts(q),q.options[q.correct],[id,c+1,i+1],t);
      });
    });
    const rounds=ctx.reviewRounds(id);
    for(let r=0;r<rounds.length;r++){
      const orig=rounds[r].slice().sort((a,b)=>a.c-b.c), rev=ctx.buildReview(d.deck,id);
      assert.equal(orig.length,rev.length);
      assert.equal(d.deck.length,rev.length);
      rev.forEach((q,i)=>{
        let p=orig[i]; t.review++;
        check(q.prompt===p.prompt && p.c===i,id,'review order',r,i);
        test(q,p.options[p.correct],[id,'review',r+1,i+1],t);
      });
    }
  }
  for(const id of E.ADVANCED_SET_IDS){
    let t=counts[id]={draws:0,multi:0,buttons:0};
    for(let diff=1;diff<=5;diff++)for(let j=0;j<200;j++){
      Object.assign(state,{set:{id},diff});
      const q=state.q=ctx.genQ(), key=q.correctIdxs||[q.correctIdx], label=[id,diff,j+1];
      assert.equal(q.kind,'mc4'); t.draws++; if(key.length>1)t.multi++;
      check(new Set(q.options).size===4,label,'duplicate',q.options);
      check(key.includes(q.correctIdx)&&key.every(x=>x>=0&&x<4),label,'indexes');
      q.options.forEach((s,i)=>{
        state.locked=false;output.ok=null;ctx.answerMc4(i);t.buttons++;
        check(output.ok===key.includes(i)&&output.score===output.ok&&q.why&&output.detail.includes(q.why),label,'button',i);
      });
      const print=E.formatQuizItem(q);
      const expected=print.choices.filter(c=>key.some(k=>q.options[k]===c.text))
        .map(c=>'('+c.letter+') '+c.text).join('; or ');
      check(expected===print.answerText && print.explainHtml===q.why,label,'print');
    }
  }
  const checkers={11:E.checkConclusionAnswer,14:E.checkHypAnswer,19:E.checkEnthAnswer};
  for(const mode of ['letters','english'])for(const id of [11,14,19]){
    const t=counts[mode+id]={items:0,answers:0};
    for(let j=0;j<4500;j++){
      const q=E.generateQuizQuestion(id,1+j%5,mode);
      if(q.kind==='mc4')continue;
      t.items++;
      for(const opt of E.formatQuizItem(q).answerText.split('; or ')){
        t.answers++;
        check(checkers[id](q,opt).correct,id,j+1,mode,'own key rejected',opt);
      }
    }
  }
  // A correct index is insufficient for feedback using absolute positions.
  // Each position below is the 1-based ordinal referenced in the explanation.
  const trials=[];
  function place(ref,q,position){
    const answer=q.options[position-1];
    for(let draw=1;draw<=20;draw++){
      const z=ctx.orientShuffleOpts(q);
      assert.equal(z.wrong,q.wrong);
      if(z.options[position-1]!==answer){
        trials.push([ref,position,z.options.indexOf(answer)+1,draw]);return;
      }
    }
    throw Error('no move in '+ref);
  }
  const source=read('ars-reviews.js').split('\n');
  for(const [line,pos] of [[46,4],[126,4],[273,4],[288,3],[288,4],[309,3],[309,4],[323,3],[323,4],[381,4]]){
    place('ars-reviews.js:'+line,JSON.parse(source[line-1].trim().replace(/,$/,'')),pos);
  }
  for(const [line,card,slot,pos] of [[3605,decks[2].deck[5],'q',4],[3704,decks[3].deck[2],'q3',4]]){
    place('index.html:'+line,card[slot],pos);
  }
  const lead=run('LEADINS');
  const item=Object.values(lead).flat().flatMap(ctx.orientAllQs)
    .find(q=>q.prompt.startsWith('How do the predicables differ'));
  place('index.html:4009',item,2);
  console.log('Feedback [line, original slot, new slot, draw]',trials);
  console.log(JSON.stringify({counts,issues},null,2));
}
