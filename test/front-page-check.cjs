#!/usr/bin/env node
/* The front page of the open course (T, 21 Dec 2026, with Amendment 1): Up Next with Start or Continue, everything finished, a learner in the directed
   course, the door Take It on a Schedule or in a Class, the marks in the contents, and the record kept when a study or
   an exercise is finished. Runs the page in jsdom from a small server of its own over this folder.
     NODE_PATH=/path/to/node_modules node test/front-page-check.cjs      (needs the jsdom package) */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TYPES = {'.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.cjs':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8',
  '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.ttf':'font/ttf'};
const TEST_COPY = 'index-front-page-test.html';
const {JSDOM, VirtualConsole} = require('jsdom');
let BASE = '';
async function load(init){
  const vc = new VirtualConsole(); const errs=[];
  vc.on('jsdomError', e=>{ const m=String(e.message||e); if(!/IntersectionObserver|Could not load|Not implemented|getContext/.test(m)) errs.push(m); });
  const dom = await JSDOM.fromURL(BASE, {runScripts:'dangerously', resources:'usable', pretendToBeVisual:true, virtualConsole:vc,
    beforeParse(w){
      w.matchMedia = q=>({matches:false, media:q, addListener(){}, removeListener(){}, addEventListener(){}, removeEventListener(){}});
      w.IntersectionObserver = class{ observe(){} unobserve(){} disconnect(){} };
      w.scrollTo=()=>{}; w.Element.prototype.scrollIntoView=function(){};
      w.confirm = ()=>true;
      if(init) init(w);
    }});
  await new Promise(r=>dom.window.document.readyState==='complete' ? r() : dom.window.addEventListener('load', r));
  await new Promise(r=>setTimeout(r, 400));
  return {dom, w:dom.window, d:dom.window.document, errs};
}
let fails=0;
const check=(name, ok, info)=>{ console.log((ok?'ok    ':'FAIL  ')+name+(ok||info===undefined?'':'  ['+info+']')); if(!ok) fails++; };
const txt = el => el ? el.textContent.replace(/\s+/g,' ').trim() : null;
const upNext = d => txt(d.querySelector('#course-choice .cch-kicker')) + ' | ' + txt(d.getElementById('cch-next-title')) + ' | ' + txt(d.getElementById('cch-begin'));
const ORDER = 'study-card-method study-card-logic study-card-act1 set-card-1 set-card-2 set-card-3 set-card-4 study-card-act2 set-card-27 set-card-5 set-card-6 set-card-7 study-card-act3 set-card-8 set-card-9 set-card-10 set-card-11 set-card-12 set-card-13 set-card-14 set-card-15 set-card-16 set-card-17 set-card-18 set-card-20 set-card-19 set-card-21 study-card-adv-pred study-card-adv-cat study-card-adv-defdiv study-card-adv-supp set-card-22 study-card-adv-opp study-card-adv-modp study-card-adv-comp set-card-23 study-card-adv-fig study-card-adv-red study-card-adv-mods study-card-adv-carg study-card-adv-ind study-card-adv-dem study-card-adv-fal set-card-24 set-card-25 set-card-26'.split(' ');
const keyOf = id => id.startsWith('study-card-') ? 'study:'+id.slice(11) : 'exercise:'+id.slice(9);
const seed = done => w => { w.localStorage.clear(); w.localStorage.setItem('arsSyllogistica.open.v1', JSON.stringify({v:1, done})); };
(async()=>{
  /* a copy of the page that hands the test showComplete, for an exercise finished; removed at the end */
  const page = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const hook = '  setPath(gpPath, false);   /* reflect stored choice; write nothing for new visitors */';
  fs.writeFileSync(path.join(ROOT, TEST_COPY), page.replace(hook, '  window.__arsTest = {showComplete, state, gpReview, show};\n' + hook));
  const server = http.createServer((req, res)=>{
    const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if(!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ res.writeHead(404); res.end(); return; }
    res.writeHead(200, {'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(res);
  });
  await new Promise(r=>server.listen(0, '127.0.0.1', r));
  BASE = 'http://127.0.0.1:' + server.address().port + '/index.html';
  process.env.TESTCOPY = 'http://127.0.0.1:' + server.address().port + '/' + TEST_COPY;
  try{
  /* 1. nothing finished */
  let {dom, d, w, errs} = await load(w=>w.localStorage.clear());
  const ch = d.getElementById('course-choice');
  check('A: top block shown', !ch.hidden && ch.classList.contains('cch-open'));
  check('A: Up Next names the first item, with Start', upNext(d)==='Up Next | Method: Reading, Recitation, Exercises | Start ⟶', upNext(d));
  check('A: Start is described by the title', d.getElementById('cch-begin').getAttribute('aria-describedby')==='cch-next-title');
  check('A: no Begin wording', !/Begin:|Continue:/.test(txt(ch)));
  check('A: line, nothing finished', txt(ch.querySelector('.cch-line'))==='Every study and exercise is open, in any order; each one finished is marked in the outline below.', txt(ch.querySelector('.cch-line')));
  check('no Explore button, no old wording', !/Explore the Full Contents|Study or Teach|Nothing is recorded|Begin: /.test(d.body.innerHTML.replace(/<script[\s\S]*?<\/script>/g,'')));
  check('contents open', !d.body.classList.contains('contents-closed') && !d.body.classList.contains('course-home'));
  const counted=[...d.querySelectorAll('#scr-home .set-card.om-row')].map(c=>c.id);
  check('counted rows in the outline order', counted.join(' ')===ORDER.join(' '), counted.length);
  check('Up Next on the first item only', d.querySelectorAll('.om-next').length===1 && d.getElementById('study-card-method').classList.contains('om-next') && txt(d.querySelector('#study-card-method .om'))==='Up Next', txt(d.querySelector('#study-card-method .om')));
  check('A: the bar reads Up Next', txt(d.querySelector('#study-bar .sb-go'))==='Up Next: Method: Reading, Recitation, Exercises ⟶', txt(d.querySelector('#study-bar .sb-go')));
  const tog = d.getElementById('studium-door-toggle'), panel = d.getElementById('studium-door-panel');
  check('door closed at first', tog.getAttribute('aria-expanded')==='false' && panel.hidden && txt(tog)==='Take It on a Schedule or in a Class ↓');
  tog.click();
  check('door opens', tog.getAttribute('aria-expanded')==='true' && !panel.hidden && txt(tog)==='Take It on a Schedule or in a Class ↑');
  const links=[...ch.querySelectorAll('a')].map(a=>txt(a)+' '+a.getAttribute('href'));
  check('door links', links.join(' | ')==='Follow the Weekly Plan https://studiuminstitute.org/dashboard?enroll=logica&open=1#studies | Join a Class https://studiuminstitute.org/dashboard?join=1#studies | Teach This Course https://studiuminstitute.org/teach?setup=class&create=logica', links.join(' | '));
  tog.click();
  check('door closes', tog.getAttribute('aria-expanded')==='false' && panel.hidden);
  /* Begin opens the Method deck, as a click on it does */
  d.getElementById('cch-begin').click();
  check('Start opens the first study', d.querySelector('.screen.active').id==='scr-orient' && /Method/.test(txt(d.getElementById('orient-title'))), d.querySelector('.screen.active').id);
  check('nothing recorded by opening', w.localStorage.getItem('arsSyllogistica.open.v1')===null);
  check('no directed record started', !w.localStorage.getItem('arsSyllogistica.path'));
  check('A: no page errors', !errs.length, errs.join(' / '));
  dom.window.close();

  /* 2. some finished (method and logic, exercise 1) */
  ({dom, d, w, errs} = await load(seed({'study:method':1, 'study:logic':2, 'exercise:1':3})));
  check('B: Up Next names the first unfinished, with Start', upNext(d)==='Up Next | The First Act: Simple Apprehension | Start ⟶', upNext(d));
  check('B: line counts', txt(d.querySelector('#course-choice .cch-line'))==='3 of the 46 studies and exercises are finished; every study and exercise is open, in any order.', txt(d.querySelector('#course-choice .cch-line')));
  check('B: checks on finished rows', ['study-card-method','study-card-logic','set-card-1'].every(id=>d.getElementById(id).classList.contains('om-done') && txt(d.getElementById(id).querySelector('.om'))==='✓Finished'));
  check('B: Up Next on act1', d.getElementById('study-card-act1').classList.contains('om-next') && d.querySelectorAll('.om-next').length===1);
  check('B: directed course not begun by the open record', d.getElementById('course-choice').classList.contains('cch-open'));
  check('B: the bar under the header reads Up Next', txt(d.querySelector('#study-bar .sb-go'))==='Up Next: The First Act: Simple Apprehension ⟶', txt(d.querySelector('#study-bar .sb-go')));
  check('B: no page errors', !errs.length, errs.join(' / '));
  dom.window.close();

  /* 3. one finished: singular verb */
  ({dom, d, w, errs} = await load(seed({'study:method':1})));
  check('one finished: "is finished"', txt(d.querySelector('#course-choice .cch-line'))==='1 of the 46 studies and exercises is finished; every study and exercise is open, in any order.', txt(d.querySelector('#course-choice .cch-line')));
  dom.window.close();

  /* 3b. a study finished before (the Recitation Tablet's record) counts as finished */
  ({dom, d, w, errs} = await load(w=>{ w.localStorage.clear(); w.localStorage.setItem('arsSyllogistica.progress.v1', JSON.stringify({recite:{decks:{logic:{done:true, doneAt:1}}}})); }));
  check('study finished before is marked', d.getElementById('study-card-logic').classList.contains('om-done') && txt(d.querySelector('#course-choice .cch-line')).startsWith('1 of the 46'), txt(d.querySelector('#course-choice .cch-line')));
  check('Up Next still names Method (nothing else finished)', upNext(d)==='Up Next | Method: Reading, Recitation, Exercises | Start ⟶', upNext(d));
  check('the old record does not begin the directed course', d.getElementById('course-choice').classList.contains('cch-open'));
  dom.window.close();

  /* 3c. a study left partway (a place kept inside it) reads Continue; a kept place on card 1 or the last card does not */
  ({dom, d, w, errs} = await load(w=>{ w.localStorage.clear(); w.localStorage.setItem('arsSyllogistica.open.v1', JSON.stringify({v:1, done:{'study:method':1}}));
    w.localStorage.setItem('arsSyllogistica.deckPlace', JSON.stringify({logic:{card:2, at:1}})); }));
  check('partway: Continue', upNext(d)==='Up Next | What is Logic? | Continue ⟶', upNext(d));
  check('partway: the bar still reads Up Next', txt(d.querySelector('#study-bar .sb-go'))==='Up Next: What is Logic? ⟶', txt(d.querySelector('#study-bar .sb-go')));
  dom.window.close();
  ({dom, d, w, errs} = await load(w=>{ w.localStorage.clear(); w.localStorage.setItem('arsSyllogistica.open.v1', JSON.stringify({v:1, done:{'study:method':1}}));
    w.localStorage.setItem('arsSyllogistica.deckPlace', JSON.stringify({act1:{card:3, at:1}})); }));
  check('a place kept in a later study does not make Continue', upNext(d)==='Up Next | What is Logic? | Start ⟶', upNext(d));
  dom.window.close();

  /* 4. all finished */
  const all = {}; ORDER.forEach((id,i)=>all[keyOf(id)]=i+1);
  ({dom, d, w, errs} = await load(seed(all)));
  check('C: no button, no Up Next, no title', d.getElementById('cch-begin').hidden && d.getElementById('cch-next').hidden && !txt(d.getElementById('cch-next-title')));
  check('C: line', txt(d.querySelector('#course-choice .cch-line'))==='Every study and exercise in the course is finished.', txt(d.querySelector('#course-choice .cch-line')));
  check('C: no Up Next mark', !d.querySelector('.om-next') && d.querySelectorAll('.om-done').length===46);
  check('C: no bar', !d.getElementById('study-bar') || d.getElementById('study-bar').hidden);
  check('C: door still there', !!d.getElementById('studium-door-toggle'));
  check('C: no page errors', !errs.length, errs.join(' / '));
  dom.window.close();

  /* 5. directed learner, path practice, course begun */
  ({dom, d, w, errs} = await load(w=>{ w.localStorage.clear(); w.localStorage.setItem('arsSyllogistica.progress.v1', JSON.stringify({schemaVersion:1, sets:{}, course:{v:1, startedAt:'2026-12-01', decks:{}, log:[], cohort:null, milestones:[]}}));
    w.localStorage.setItem('arsSyllogistica.open.v1', JSON.stringify({v:1, done:{'study:method':1}})); }));
  const c5 = d.getElementById('course-choice');
  check('D: Resume the Course only', c5.classList.contains('cch-resume') && txt(d.getElementById('cch-begin'))==='Resume the Course ⟶' && !d.getElementById('studium-door-toggle'));
  check('D: Teach This Course', txt(c5.querySelector('.door-teach'))==='Teach This Course');
  check('D: marks kept, no Up Next', d.getElementById('study-card-method').classList.contains('om-done') && !d.querySelector('.om-next'));
  check('D: no page errors', !errs.length, errs.join(' / '));
  dom.window.close();

  /* 6. directed learner on the guided path */
  ({dom, d, w, errs} = await load(w=>{ w.localStorage.clear(); w.localStorage.setItem('arsSyllogistica.path','guided'); w.localStorage.setItem('arsSyllogistica.progress.v1', JSON.stringify({schemaVersion:1, sets:{}, course:{v:1, startedAt:'2026-12-01', decks:{}, log:[], cohort:null, milestones:[]}})); }));
  check('E: guided nav, Resume, no Explore', txt(d.getElementById('btn-progress'))==='Resume the Course ⟶' && !d.getElementById('btn-course-explore') && d.getElementById('course-choice').hidden);
  check('E: Teach link in the guided nav', txt(d.querySelector('#guided-nav .door-teach'))==='Teach This Course' && d.querySelectorAll('#guided-nav .door-teach').length===1);
  check('E: contents open', !d.body.classList.contains('course-home') && !d.body.classList.contains('contents-closed'));
  check('E: directed flags kept', d.getElementById('set-flag-1').style.display==='block');
  check('E: the bar reads Resume the Course', txt(d.querySelector('#study-bar .sb-go'))==='Resume the Course ⟶');
  check('E: no page errors', !errs.length, errs.join(' / '));
  dom.window.close();

  /* 7. finishing the Method deck in the open course records it and moves Continue on */
  ({dom, d, w, errs} = await load(w=>w.localStorage.clear()));
  d.getElementById('cch-begin').click();
  for(let i=0;i<10 && d.querySelector('.screen.active').id==='scr-orient';i++){
    const b = d.getElementById('orient-cont'); if(!b) break; b.click(); await new Promise(r=>setTimeout(r,50));
  }
  const rec = JSON.parse(w.localStorage.getItem('arsSyllogistica.open.v1')||'{}');
  check('F: Method recorded', rec.v===1 && rec.done && rec.done['study:method']>0, JSON.stringify(rec));
  check('F: home again, Up Next moves on', d.querySelector('.screen.active').id==='scr-home' && upNext(d)==='Up Next | What is Logic? | Start ⟶', upNext(d));
  check('F: progress record untouched', !w.localStorage.getItem('arsSyllogistica.progress.v1') || !JSON.parse(w.localStorage.getItem('arsSyllogistica.progress.v1')).course, w.localStorage.getItem('arsSyllogistica.progress.v1'));
  check('F: no page errors', !errs.length, errs.join(' / '));
  dom.window.close();
  /* 9. Follow the Weekly Plan after the open course (T, 21 Dec 2026, "Fix all six"): the studies finished there are
     carried into the directed course's record; the exercise is not; nothing already there changes */
  const day = s => new Date(s+'T12:00:00').getTime();
  ({dom, d, w, errs} = await load(w=>{ w.localStorage.clear();
    w.localStorage.setItem('arsSyllogistica.open.v1', JSON.stringify({v:1, done:{'study:method':day('2026-12-10'), 'study:logic':day('2026-12-11'), 'exercise:1':day('2026-12-12')}}));
    w.localStorage.setItem('arsSyllogistica.progress.v1', JSON.stringify({recite:{decks:{logic:{done:true, doneAt:day('2026-12-11')}}}})); }));
  d.getElementById('studium-door-toggle').click();
  d.querySelector('#course-choice .door-weekly').click();
  await new Promise(r=>setTimeout(r, 100));
  let p9 = JSON.parse(w.localStorage.getItem('arsSyllogistica.progress.v1')||'{}');
  check('H: the directed course begins', !!(p9.course && p9.course.startedAt), JSON.stringify(p9.course));
  check('H: Method and What is Logic? carried, dated when finished', p9.course && p9.course.decks.method==='2026-12-10' && p9.course.decks.logic==='2026-12-11', JSON.stringify(p9.course && p9.course.decks));
  check('H: the exercise is not carried', !(p9.sets && p9.sets[1] && (p9.sets[1].passedOn || p9.sets[1].masteredOn)), JSON.stringify(p9.sets));
  check('H: the course page goes on past both studies', [...d.querySelectorAll('#course-page .ct-next .ct-title')].map(txt).join('|')==='The First Act: Simple Apprehension', [...d.querySelectorAll('#course-page .ct-next .ct-title')].map(txt).join('|'));
  check('H: no page errors', !errs.length, errs.join(' / '));
  dom.window.close();
  /* 9b. a directed record already begun keeps its own dates; a study finished later in the open course is added */
  ({dom, d, w, errs} = await load(w=>{ w.localStorage.clear();
    w.localStorage.setItem('arsSyllogistica.open.v1', JSON.stringify({v:1, done:{'study:method':day('2026-12-10'), 'study:logic':day('2026-12-11')}}));
    w.localStorage.setItem('arsSyllogistica.progress.v1', JSON.stringify({schemaVersion:1, sets:{}, course:{v:1, startedAt:'2026-12-01', decks:{logic:'2026-12-02'}, log:[], cohort:null, milestones:[]}})); }));
  d.getElementById('cch-begin').click();
  await new Promise(r=>setTimeout(r, 100));
  p9 = JSON.parse(w.localStorage.getItem('arsSyllogistica.progress.v1')||'{}');
  check('H2: the date already there is kept; Method added', p9.course.decks.logic==='2026-12-02' && p9.course.decks.method==='2026-12-10' && p9.course.startedAt==='2026-12-01', JSON.stringify(p9.course.decks));
  check('H2: no page errors', !errs.length, errs.join(' / '));
  dom.window.close();

  /* 8. an exercise finished in the open course (a test copy exposes showComplete) */
  if(process.env.TESTCOPY){
    const T = process.env.TESTCOPY;
    const J = JSDOM;
    const vc = new VirtualConsole(); const errs8=[]; vc.on('jsdomError', e=>{ const m=String(e.message||e); if(!/IntersectionObserver|Could not load|Not implemented|getContext/.test(m)) errs8.push(m); });
    const dom8 = await J.fromURL(T, {runScripts:'dangerously', resources:'usable', pretendToBeVisual:true, virtualConsole:vc, beforeParse(w){
      w.matchMedia = q=>({matches:false, media:q, addListener(){}, removeListener(){}, addEventListener(){}, removeEventListener(){}});
      w.IntersectionObserver = class{ observe(){} unobserve(){} disconnect(){} }; w.scrollTo=()=>{}; w.Element.prototype.scrollIntoView=function(){};
      w.localStorage.clear(); w.localStorage.setItem('arsSyllogistica.open.v1', JSON.stringify({v:1, done:{'study:method':1,'study:logic':2,'study:act1':3}})); }});
    await new Promise(r=>dom8.window.document.readyState==='complete' ? r() : dom8.window.addEventListener('load', r));
    await new Promise(r=>setTimeout(r, 400));
    const w8 = dom8.window, d8 = w8.document, T8 = w8.__arsTest;
    T8.state.set = {id:1, title:'The Predicables'}; T8.state.diff = 2;
    T8.showComplete();
    let r8 = JSON.parse(w8.localStorage.getItem('arsSyllogistica.open.v1'));
    check('G: exercise recorded on finishing', r8.done['exercise:1']>0, JSON.stringify(r8));
    T8.state.set = {id:2, title:'The Categories'}; T8.gpReview.active = true; T8.showComplete(); T8.gpReview.active = false;
    r8 = JSON.parse(w8.localStorage.getItem('arsSyllogistica.open.v1'));
    check('G: a review records nothing', !r8.done['exercise:2']);
    d8.getElementById('done-home') ? d8.getElementById('done-home').click() : null;
    T8.show('scr-home');
    check('G: Up Next moves on', upNext(d8)==='Up Next | The Categories | Start ⟶', upNext(d8));
    check('G: no page errors', !errs8.length, errs8.join(' / '));
    dom8.window.close();
  }
  } finally { try{ fs.unlinkSync(path.join(ROOT, TEST_COPY)); }catch(e){} server.close(); }
  console.log(fails ? fails+' FAILED' : 'all front-page checks pass');
  process.exit(fails?1:0);
})();
