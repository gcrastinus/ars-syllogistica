// Recompute the notices from the native study cards, independently of the section list.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const ctx=vm.createContext({document:{getElementById:()=>null},$:()=>null,console});ctx.window=ctx;
const run=f=>vm.runInContext(read(f),ctx,{filename:f});
run('recite-notes.js');run('recitation-sections.js');run('recitation-parts.js');
run('ars-advanced.js');
const html=read('index.html'),start=html.indexOf('const Q = '),end=html.indexOf('function makeStudyTile',start);
const decks=vm.runInContext(html.slice(start,end)+';[...STUDY_DECKS,...ADVANCED_DECKS]',ctx);
const reached=new Set();let cards=0;
for(const deck of decks){
 if(deck.id==='method'||!deck.recitation?.length)continue;
 const panels=deck.panels||deck.deck,parts=ctx.StudyRecitations.parts(deck.id);
 const ends=ctx.ReciteNotes.breaks(panels.length,i=>!!(panels[i].q||panels[i].qp||panels[i].qpTodo));
 ends.push(panels.length-1);
 assert.equal(parts.length,ends.length,deck.id);let start=1;
 for(const i of ends){
  const p=ctx.StudyRecitations.at(deck.id,i+1);
  assert(p,deck.id+' card '+(i+1));assert.equal(p.first,start);assert.equal(p.last,i+1);
  assert(!reached.has(p.id));reached.add(p.id);cards+=p.last-p.first+1;start=i+2;
  assert(p.mastery.length);assert(p.brief.length&&p.full.length);
  assert(ctx.StudyRecitations.note(p).includes('data-recite-part="'+p.id+'"'));
 }
}
assert.deepEqual([...reached].sort(),[...ctx.StudyRecitations.byId.keys()].sort());
console.log(cards+' study cards; '+reached.size+' notices; every model reached exactly once, each range complete.');
