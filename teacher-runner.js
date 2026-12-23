'use strict';
/* Ars Logica · Teacher Page runner.
   Uses ars-engine.js and the exact interactive exercise UI of index.html,
   with no reviews, no progress tracking, no gating, and fresh printable exercises & quizzes with answer keys. */
(function () {
  const $ = id => document.getElementById(id);
  const SETS = window.TEACHER_SETS || [];
  const GROUPS = window.TEACHER_GROUPS || [];
  const OPENING_PAGES = window.TEACHER_OPENING_PAGES || [];
  const SET_BY = {};
  SETS.forEach(s => { SET_BY[s.id] = s; });

  const ROMAN = {
    1:'I',2:'II',3:'III',4:'IV',5:'V',6:'VI',7:'VII',8:'VIII',9:'IX',10:'X',
    11:'XI',12:'XII',13:'XIII',14:'XIV',15:'XV',16:'XVI',17:'XVII',18:'XVIII',
    19:'XIX',20:'XX',21:'XXI',22:'XXII',23:'XXIII',24:'XXIV',25:'XXV',26:'XXVI',27:'XXVII'
  };
  const SET_ROMAN = {1:'I',2:'II',3:'III',4:'IV',27:'V',5:'VI',6:'VII',7:'VIII',8:'IX',9:'X',10:'XI',11:'XII',12:'XIII',13:'XIV',14:'XV',15:'XVI',16:'XVII',17:'XVIII',18:'XIX',19:'XXI',20:'XX',21:'XXII',22:'XXIII',23:'XXIV',24:'XXV',25:'XXVI',26:'XXVII'};
  const MODE_SETS = new Set([5,6,7,8,11,12,13,14,16,19]);
  const gpReview = { active: false };

  const state = {
    diff: 3,
    mode: 'letters',
    set: null,
    score: 0,
    answered: 0,
    correct: 0,
    streak: 0,
    bestStreak: 0,
    q: null,
    locked: false,
    mistakes: [],
    pendingComplete: false
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  }

  function show(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = $(id);
    if (el) el.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ---- dark mode (uses the app's arsDark preference only) ---- */
  function setDark(on) {
    document.documentElement.setAttribute('data-mode', on ? 'dark' : 'light');
    try { localStorage.setItem('arsDark', on ? '1' : '0'); } catch (e) {}
    const b = $('btn-dark');
    if (b) {
      b.textContent = on ? 'Light page' : 'Dark page';
      b.setAttribute('aria-pressed', String(on));
    }
  }
  const darkBtn = $('btn-dark');
  if (darkBtn) {
    const isDark = document.documentElement.getAttribute('data-mode') === 'dark';
    darkBtn.textContent = isDark ? 'Light page' : 'Dark page';
    darkBtn.setAttribute('aria-pressed', String(isDark));
    darkBtn.onclick = () => setDark(document.documentElement.getAttribute('data-mode') !== 'dark');
  }

  /* ---- secondary teacher reference pages (verbatim card text from index.html) ---- */
  let openPageIdx = 0;
  function renderReferencePage(idx) {
    openPageIdx = Math.max(0, Math.min(OPENING_PAGES.length - 1, idx));
    const page = OPENING_PAGES[openPageIdx];
    if (!page) return;
    document.querySelectorAll('.tp-tab').forEach((btn, i) => {
      const sel = i === openPageIdx;
      btn.classList.toggle('is-active', sel);
      btn.setAttribute('aria-selected', String(sel));
    });
    const host = $('tp-page-body');
    if (!host) return;
    let html = '<div class="tp-page-head">'
      + '<div class="tp-page-kicker">' + esc(page.num) + '</div>'
      + '<h2 class="tp-page-title">' + esc(page.title) + '</h2>'
      + '<p class="tp-page-sub">' + esc(page.subtitle) + '</p>'
      + '</div><div class="tp-cards">';
    page.cards.forEach(c => {
      html += '<article class="tp-card">'
        + '<div class="tp-card-body">' + c.h + '</div>'
        + (c.src ? '<div class="tp-card-src">Sources: ' + c.src + '</div>' : '')
        + '</article>';
    });
    html += '</div>';
    host.innerHTML = html;
    if ($('tp-prev')) $('tp-prev').disabled = openPageIdx === 0;
    if ($('tp-next')) $('tp-next').disabled = openPageIdx === OPENING_PAGES.length - 1;
  }

  const tabBar = $('tp-tabs');
  if (tabBar && OPENING_PAGES.length) {
    OPENING_PAGES.forEach((p, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tp-tab';
      b.setAttribute('role', 'tab');
      b.innerHTML = '<span class="tp-tab-n">' + esc(p.num) + '</span><span class="tp-tab-t">' + esc(p.title) + '</span>';
      b.onclick = () => renderReferencePage(i);
      tabBar.appendChild(b);
    });
    if ($('tp-prev')) $('tp-prev').onclick = () => renderReferencePage(openPageIdx - 1);
    if ($('tp-next')) $('tp-next').onclick = () => renderReferencePage(openPageIdx + 1);
    renderReferencePage(0);
  }
  document.querySelectorAll('[data-open-ref]').forEach(el => {
    el.onclick = e => { e.preventDefault(); renderReferencePage(0); show('scr-reference'); };
  });
  if ($('ref-back')) $('ref-back').onclick = () => show('scr-home');

  /* ---- grouped exercise list (old Ars Syllogistica grouping) ---- */
  const groupsHost = $('teacher-groups');
  if (groupsHost) {
    GROUPS.forEach(g => {
      const sec = document.createElement('section');
      sec.className = 'act-block teacher-group';
      sec.id = 'group-' + g.key;
      sec.innerHTML = '<div class="act-label sec-head" role="heading" aria-level="2">'
        + '<span class="sec-kicker">' + esc(g.kicker) + '</span> '
        + '<span class="sec-title">' + esc(g.title) + '</span>'
        + '</div>'
        + '<div class="section-gloss">' + esc(g.gloss) + '</div>'
        + '<div class="sets" id="tsets-' + g.key + '"></div>';
      groupsHost.appendChild(sec);
      const grid = sec.querySelector('#tsets-' + g.key);
      g.ids.forEach(id => {
        const s = SET_BY[id];
        if (!s) return;
        const c = document.createElement('div');
        c.className = 'set-card exercise-set';
        c.id = 'set-card-' + s.id;
        c.setAttribute('tabindex', '0');
        c.setAttribute('role', 'button');
        c.innerHTML = '<span class="tile-main">'
          + '<div class="set-num"><span class="cx-word">EXERCISE </span><span class="cx-n">' + SET_ROMAN[s.id] + '</span></div>'
          + '<h3>' + esc(s.title) + '</h3>'
          + '<p>' + esc(s.desc) + '</p>'
          + '<span class="begin">BEGIN ⟶</span>'
          + '</span>';
        const openIt = () => pickLevel(s);
        c.onclick = openIt;
        c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIt(); } };
        grid.appendChild(c);
      });
    });
  }

  /* ---- level picker (all five levels open, no tracking) ---- */
  function pickLevel(s) {
    state.set = s;
    $('lp-title').textContent = 'Exercise ' + SET_ROMAN[s.id] + ' · ' + s.title;
    $('lp-instr').textContent = 'Choose the level at which to work this exercise. A higher level gives harder questions. All five levels are open, and each run draws questions in a fresh random order.';
    const box = $('lp-levels');
    box.innerHTML = '';
    for (let d = 1; d <= 5; d++) {
      const name = DIFF[d].label.split('—')[0].trim();
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lp-lvl';
      b.innerHTML = '<span class="lp-num">Level ' + ROMAN[d] + '</span><span class="lp-name">' + esc(name) + '</span>';
      b.onclick = () => { state.diff = d; startSet(s); };
      box.appendChild(b);
    }
    show('scr-levelpick');
  }
  $('lp-back').onclick = () => show('scr-home');

  /* ---- interactive quiz runner ---- */
  function setMiniMode(m) {
    state.mode = m;
    $('mm-let').classList.toggle('sel', m === 'letters');
    $('mm-eng').classList.toggle('sel', m === 'english');
  }
  $('mm-let').onclick = () => { setMiniMode('letters'); nextQuestion(); };
  $('mm-eng').onclick = () => { setMiniMode('english'); nextQuestion(); };

  function startSet(s, mode) {
    if (typeof resetSessionOneShots === 'function') resetSessionOneShots();
    state.set = s;
    state.score = 0;
    state.answered = 0;
    state.correct = 0;
    state.mistakes = [];
    $('quiz-title').textContent = SET_ROMAN[s.id] + ' · ' + s.title;
    if ($('cx-ex-desc')) $('cx-ex-desc').innerHTML = s.desc || '';
    $('quiz-badge').textContent = 'Level ' + ROMAN[state.diff] + ' · ' + DIFF[state.diff].label.split('—')[0].trim();
    const capable = MODE_SETS.has(s.id);
    $('mode-mini').style.display = capable ? 'flex' : 'none';
    if (capable) setMiniMode(mode || 'letters');
    show('scr-quiz');
    nextQuestion();
  }
  $('btn-back').onclick = () => show('scr-home');
  if ($('btn-change-level')) $('btn-change-level').onclick = () => pickLevel(state.set);

  function updateProgress() {
    const lbl = $('q-count-label');
    if (lbl) lbl.textContent = state.answered > 0 ? (state.answered + ' answered') : 'Open practice';
  }

  /* ---- extracted verbatim from index.html ---- */
  function genQ(){
    const d = state.diff, id = state.set.id;
    if(id===20) return genDialecticQ(d);
    if(id===21) return genFallacyQ(d);
    if(ADVANCED_SET_IDS.indexOf(id)>=0) return genAdvancedQ(id, d);
    if(id===1) return genPredicableQ(d);
    if(id===2) return genCategoryQ(d);
    if(id===3) return genDivQ(d);
    if(id===4) return genDefQ(d);
    if(id===27) return genCatPropQ(d);
    if(id===5) return exCooldown('venn',
      ()=> state.answered>=4 ? genVenn2Q(d, state.mode) : genVennQ(d, state.mode),
      q=> q.kind==='venn' ? 'v1:'+q.type : 'v2:'+q.t1+q.t2);
    if(id===6) return genImmediateQ(d, state.mode);
    if(id===7) return exCooldown('modal', ()=>{
        const r = Math.random();
        if(r<0.4) return genModalEquipQ(d, state.mode);
        if(r<0.75) return genModalSquareQ(d, state.mode);
        return genModalSenseQ();
      }, q=> q.sub==='equip' ? 'eq:'+[q.c1,q.c2].sort().join('')
           : q.sub==='msq' ? 'sq:'+q.rel : 'se');
    if(id===8) return genVennSyllQ(d, state.mode);
    if(id===9) return genValidityQ(d, 'letters');
    if(id===10) return genValidityQ(d, 'english');
    if(id===11) return genConclusionQ(d, state.mode);
    if(id===12) return genHypQ(d, state.mode, rand(['conj','disjS','disjI']));
    if(id===13) return genHypQ(d, state.mode, 'cond');
    if(id===14) return genHypConclQ(d, state.mode);
    if(id===15){
      const r = Math.random();
      if(r<0.45) return genOrdinaryQ(d);
      if(r<0.72) return genWildHypQ(d);
      return genWildModalQ(d);
    }
    if(id===16) return genModalSyllQ(d, state.mode);
    if(id===17) return genChainQ(d);
    if(id===18) return genSoundnessQ(d);
    if(id===19) return Math.random()<0.55 ? genEnthQ(d, state.mode) : genEnthCuratedQ(d);
    return genOrdinaryQ(d);
  }
  function nextQuestion(){
    if(typeof window.__arsStopSpeak==='function') window.__arsStopSpeak();
    state.q = genQ(); state.locked = false;
    state.pendingComplete = false;
    $('btn-next').textContent = 'Next Question ⟶';
    $('scr-quiz').classList.toggle('is-first-page', state.answered===0);   /* The Codex: the set's title stands large over its first question only */
    /* The examination paper (13 Dec 2026): the question's number in the margin is the count of this run's answers so far,
       plus one; the answer taken on the last question is unmarked. */
    $('q-num').textContent = (state.answered+1) + '.';
    cxClearPick();
    updateProgress();
    $('q-instr').textContent = state.q.kind==='venn3'
      ? (state.q.sub==='pair' ? 'Diagram what the two premises together assert.'
                              : 'Diagram the full syllogism: shade the universal premises, place the ×s, and place a ⊗ if the conclusion needs one.')
      : state.q.kind==='imm'
      ? (state.q.sub==='op' ? 'Type the result of the operation in standard form.'
                            : 'What truth-value does the square of opposition assign?')
      : state.q.kind==='modal'
      ? (state.q.sub==='equip' ? 'Are these two expressions equipollent, that is, equal in force and at the same corner of the square?'
        : state.q.sub==='msq' ? 'What does the modal square determine?'
        : 'In which sense is this proposition true?')
      : state.q.kind==='mc4'
      ? ''
      : state.set.instr;
    $('q-instr').style.display = state.q.kind==='mc4' ? 'none' : '';
    const fb = $('feedback'); fb.className='feedback'; fb.innerHTML='';
    $('btn-next').classList.remove('show');
    const q = state.q, body = $('q-body');
    if(q.kind==='ordinary' || q.kind==='wildmod' || (q.kind==='hyp' && q.prose)){
      body.innerHTML = `<div class="prose-arg">“${q.prose}”</div>`;
    } else if(q.kind==='enth'){
      body.innerHTML = `<div class="prose-arg">“${q.prose}”</div>
        <div class="q-instr" style="margin-top:12px">What premise is left unsaid?</div>`;
    } else if(q.kind==='conclusion' || q.kind==='hypc'){
      body.innerHTML = `<div class="syllogism"><div class="cx-line">${q.lines[0]}.</div><div class="cx-line">${q.lines[1]}.</div>
        <div class="concl"><span class="therefore">∴</span><em>?</em></div></div>`;
    } else if(q.kind==='venn'){
      state.venn = {A:'none', AB:'none', B:'none'};
      body.innerHTML = `<div class="syllogism" style="width:auto; text-align:center">${q.sentence}.</div>
        <div class="venn-wrap"><div id="venn-box"></div>
        <div class="venn-legend" data-directions>Click a region: once to shade it (declared empty) · twice for an × (region marked; for I, something exists) · three times for a ⊗ (existence asserted by an affirmative universal) · a fourth time to clear</div>
        ${vennKeyHtml(true)}
        <div class="venn-submit-row"><button class="submit-btn" id="btn-venn-submit">Submit Diagram</button></div></div>`;
      renderVennBox();
      $('btn-venn-submit').onclick = submitVenn;
    } else if(q.kind==='venn3'){
      state.venn3 = {}; REGIONS3.forEach(r=>state.venn3[r]='none');
      const conclHtml = q.sub==='syll'
        ? `<div class="concl"><span class="therefore">∴</span>${q.concl}.</div>` : '';
      body.innerHTML = `<div class="syllogism"><div class="cx-line">${q.lines[0]}.</div><div class="cx-line">${q.lines[1]}.</div>${conclHtml}</div>
        <div class="venn-wrap"><div id="venn-box"></div>
        ${q.sub==='syll' ? '<div class="venn-legend" data-directions>Click a region: once to shade it (declared empty) · twice for an × (region marked; for I, something exists) · three times for a ⊗ (existence asserted by an affirmative universal) · a fourth time to clear</div>' + vennKeyHtml() : '<div class="venn-legend" data-directions>Click a region: once to shade it (declared empty) · twice for an × (region marked; for I, something exists) · a third time to clear</div>'}
        <div class="venn-submit-row"><button class="submit-btn" id="btn-venn-submit">Submit Diagram</button></div></div>`;
      renderVennBox3();
      $('btn-venn-submit').onclick = submitVenn3;
    } else if(q.kind==='imm'){
      if(q.sub==='op'){
        const shown = q.stem || immPropText(q.pr);
        body.innerHTML = (q.note ? `<div class="gloss">${q.note}</div>` : '') + `<div class="q-instr" style="margin-bottom:6px">${q.op==='equipollent' ? 'Does this placing of the negative make an equipollent of an opposed proposition? If it does, give it in standard form; if not, write “none.”' : `Give the <strong>${immOpName(q)}</strong> of:`}</div>
          <div class="syllogism" style="width:auto; text-align:center">${shown}.</div>`;
      } else {
        body.innerHTML = `<div class="syllogism" style="width:auto; text-align:center">
          Suppose it is <strong>${q.given==='T'?'true':'false'}</strong> that:<br>“${immPropText(q.p1)}.”<br>
          <span style="font-size:max(18px, .82em); color:var(--ink-soft); font-style:italic">what then of:</span><br>“${immPropText(q.p2)}”?</div>`;
      }
    } else if(q.kind==='modal'){
      const mg = `<div class="gloss">${MODAL_GLOSS[q.sub]}</div>`;
      if(q.sub==='equip'){
        body.innerHTML = mg + `<div class="syllogism" style="width:auto; text-align:center">
          “${q.t1}.”<br><span style="font-size:max(18px, .82em); color:var(--ink-soft); font-style:italic">and</span><br>“${q.t2}.”</div>`;
      } else if(q.sub==='msq'){
        body.innerHTML = mg + `<div class="syllogism" style="width:auto; text-align:center">
          Suppose it is <strong>${q.given==='T'?'true':'false'}</strong> that:<br>“${q.t1}.”<br>
          <span style="font-size:max(18px, .82em); color:var(--ink-soft); font-style:italic">what then of:</span><br>“${q.t2}”?</div>`;
      } else {
        body.innerHTML = mg + `<div class="syllogism" style="width:auto; text-align:center">“${q.item.sent}.”</div>`;
      }
    } else if(q.kind==='modsyll'){
      body.innerHTML = `<div class="syllogism"><div class="cx-line">${q.mlines[0]}.</div><div class="cx-line">${q.mlines[1]}.</div>
        <div class="concl"><span class="therefore">∴</span>${q.concl} <em>(in what mode?)</em></div></div>`;
    } else if(q.kind==='mc4'){
      /* rule/definitions first, then the material, then the question itself —
         the question set larger than the rule as the strong, clear part */
      let h = '';
      if(q.ruleShow) h += `<div class="rule-view"><div class="rule-tag">THE RULE</div>${q.ruleShow}</div>`;
      if(q.promptRaw) h += `<div class="disp-block">${q.promptRaw}</div>`;
      else if(q.prompt) h += `<div class="syllogism" style="width:auto; text-align:center">“${q.prompt}${stop(q.prompt)}”</div>`;
      if(q.mcInstr) h += `<div class="mc-question">${q.mcInstr}</div>`;
      body.innerHTML = h;
    } else if(q.kind==='soundness'){
      const g = (q.gloss && q.gloss.length)
        ? `<div class="gloss"><div class="gloss-head">Key terms</div>${q.gloss.map(x=>`<div><em>${x.term}</em>: ${x.def}</div>`).join('')}</div>` : '';
      body.innerHTML = g + `<div class="syllogism"><div class="cx-line">${q.lines[0]}.</div><div class="cx-line">${q.lines[1]}.</div>
        <div class="concl"><span class="therefore">∴</span>${q.concl}.</div></div>`;
    } else if(q.kind==='chain'){
      body.innerHTML = `<div class="syllogism chain-wrap">${q.html}</div>`;
    } else {
      body.innerHTML = `<div class="syllogism"><div class="cx-line">${q.lines[0]}.</div><div class="cx-line">${q.lines[1]}.</div>
        <div class="concl"><span class="therefore">∴</span>${q.concl}.</div></div>`;
    }
    const typed = q.kind==='conclusion' || q.kind==='hypc' || q.kind==='enth' || (q.kind==='imm' && q.sub==='op');
    const venn = (q.kind==='venn'||q.kind==='venn3'), snd = q.kind==='soundness';
    const tf = (q.kind==='imm' && q.sub==='truth') || (q.kind==='modal' && q.sub==='msq');
    const quad = (q.kind==='modal' && q.sub==='sense') || q.kind==='modsyll' || q.kind==='mc4';
    const equip = q.kind==='modal' && q.sub==='equip';
    $('vi-row').style.display = (typed||venn||snd||tf||quad)?'none':'flex';
    $('snd-row').style.display = snd?'flex':'none';
    $('tf-row').style.display = tf?'flex':'none';
    $('quad-row').style.display = quad?'flex':'none';
    $('btn-v').textContent = equip ? 'Equipollent' : 'Valid';
    $('btn-i').textContent = equip ? 'Not Equipollent' : 'Invalid';
    if(quad){
      const labs = q.kind==='mc4' ? q.options : q.kind==='modsyll' ? MODSYLL_LABELS : SENSE_LABELS;
      // mc4 (definition/division): full sentences — use the body serif, not the
      // capitals-only display face; and keep all four buttons neutral there
      const prose = q.kind==='mc4' ? ' quad-prose' : '';
      [0,1,2,3].forEach(i=>{ const b = $('qbtn-'+i); b.textContent = labs[i]; b.disabled = false; });
      [0,1,2].forEach(i=>{ $('qbtn-'+i).className = 'ans-btn btn-quad'+prose; });
      $('qbtn-3').className = 'ans-btn ' + (q.kind==='mc4' ? 'btn-quad'+prose : 'btn-quad-last');
    }
    $('type-row').style.display = typed?'flex':'none';
    $('input-hint').style.display = typed?'block':'none';
    if(typed){
      $('input-hint').textContent = q.kind==='imm'
        ? 'Standard form; write complements with “non-” (e.g. “No B are non-C”, “All non-C are non-B”). If the operation cannot be performed, type “none”.'
        : q.kind==='enth'
        ? 'Type the tacit premise in standard form (e.g. “All B are C”, “No B are C”), or “none” if no premise can validly complete the argument. Any premise that completes it is accepted.'
        : q.kind==='hypc'
        ? (q.style==='prop'
          ? 'Standard form, e.g. “Some B are not C”. To deny a proposition, assert its contradictory (or write “it is not the case that …”). Type “none” if nothing follows.'
          : `e.g. “${termLabel(q.subj)} is ${q.X.kind==='L' ? q.Y.l : art(q.Y.s)+' '+q.Y.s}”, “${termLabel(q.subj)} is not ${q.X.kind==='L' ? q.X.l : art(q.X.s)+' '+q.X.s}”, or “none” if nothing follows.`)
        : 'Standard form, e.g. “All B are C”, “No B are C”, “Some B are C”, “Some B are not C”, or “none” if nothing follows. Any conclusion that validly follows is accepted.';
      const inp = $('type-input'); inp.value=''; inp.disabled=false;
      setTimeout(()=>inp.focus(), 60);
      $('btn-submit').disabled = false;
    } else if(snd){
      $('btn-sound').disabled = false; $('btn-vun').disabled = false; $('btn-inv2').disabled = false;
    } else if(tf){
      $('btn-true').disabled = false; $('btn-false').disabled = false; $('btn-und').disabled = false;
    } else if(!venn){
      $('btn-v').disabled = false; $('btn-i').disabled = false;
    }
    $('kbd-hint').textContent = typed ? 'Press Enter to submit · Enter again for the next question'
                              : venn ? 'Click the regions to mark them · Enter = submit / next'
                              : snd  ? 'Keys: 1 = valid & sound · 2 = valid, unsound · 3 = invalid · Enter = next'
                              : tf   ? 'Keys: T = true · F = false · U = undetermined · Enter = next'
                              : quad ? 'Keys: 1–4 · Enter = next'
                              : equip? 'Keys: V = equipollent · I = not equipollent · Enter = next'
                                     : 'Keys: V = valid · I = invalid · Enter = next';
  }

  /* ---- set I: immediate inference ---- */
  function answerImmOp(){
    if(state.locked || !state.q || state.q.kind!=='imm') return;
    const q = state.q, raw = $('type-input').value;
    if(!raw.trim()) return;
    const res = checkImm(q, raw);
    const fb = $('feedback');
    if(!res.parsed){
      fb.className = 'feedback show neutral';
      fb.innerHTML = `<div class="fb-detail">I could not read that as a standard-form proposition.
        Try e.g. <em>“No B are non-C”</em>, <em>“All non-C are non-B”</em>, or <em>“none”</em>. (No points lost.)</div>`;
      return;
    }
    state.locked = true;
    $('type-input').disabled = true; $('btn-submit').disabled = true;
    const pts = applyScore(res.correct);
    const eTxt = q.expected ? immPropText(q.expected) : null;
    const shown = q.stem || immPropText(q.pr);
    let detail;
    if(q.emptyS){
      detail = `<strong>Nothing follows.</strong> ${BURIDAN_NOTE}`;
    } else if(!q.expected){
      detail = q.op==='converse'
        ? 'An <strong>O proposition has no converse</strong>, so this operation cannot be performed.'
        : q.op==='equipollent'
        ? (q.equipNone==='postO'
          ? 'A second negative after the negative is only a repetition, so <strong>there is no equipollent</strong>.'
          : 'Subcontraries have no equipollent. A negative after the subject of a particular affirmative makes the particular negative, and <strong>there is no equipollent</strong> of the opposed proposition.')
        : 'An <strong>I proposition has no contrapositive</strong>, so this operation cannot be performed.';
    } else {
      detail = `The ${immOpName(q)} of “${shown}” is: <strong>${eTxt}</strong>.`;
      if(q.perAcc) detail += q.pr.t==='A'
        ? ' (Conversion by limitation: the universal is reduced to a particular, and existential import supplies the witness.)'
        : ' (Contraposition by limitation: an E contraposes only to an O.)';
    }
    if(!res.correct && !q.emptyS) detail += `<div class="fb-why">${immMistakeOp(q, res.parsedAns)}</div>`;
    const marks = immMarks(q.expected || q.pr, q.S);
    const labels = {A:termLabel(q.S), B:termLabel(q.P)};
    detail += `<div class="fb-venn">${svgVenn(V2, labels, marks.shaded, marks.xs, {bigLabels:true})}
      <div class="venn-cap">${q.expected
        ? `“${eTxt}” pictured on the original circles; a complement is simply the region outside its circle.`
        : q.emptyS ? 'The original proposition; with its subject empty, the operation yields nothing that follows.'
        : 'The original proposition; the operation yields no proposition from it.'}</div></div>`;
    fbHTML(res.correct, pts, detail);
    finishOrNext();
  }
  function answerImmTruth(choice){
    if(state.locked || !state.q || !(state.q.kind==='imm' && state.q.sub==='truth')) return;
    state.locked = true;
    ['btn-true','btn-false','btn-und'].forEach(id=>$(id).disabled=true);
    const q = state.q, ok = (choice===q.answer);
    const pts = applyScore(ok);
    const ANS = {T:'true', F:'false', U:'undetermined'};
    let detail = `“${immPropText(q.p1)}” and “${immPropText(q.p2)}” are ${relText(q)}.
      Given the ${q.given==='T'?'truth':'falsity'} of the first, the second is <strong>${ANS[q.answer]}</strong>.`;
    if(!ok) detail += `<div class="fb-why">${immMistakeTruth(q, choice)}</div>`;
    const marks = immMarks(q.p1);
    const labels = {A:termLabel(q.S), B:termLabel(q.P)};
    detail += `<div class="fb-venn">${svgVenn(V2, labels, marks.shaded, marks.xs, {bigLabels:true})}
      <div class="venn-cap">The first proposition pictured${q.given==='F'
        ? ', assumed false, so that exactly this picture is denied' : ''}.</div></div>`;
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  function tfAnswer(v){
    cxPick({T:'btn-true', F:'btn-false', U:'btn-und'}[v]);
    if(state.q && state.q.kind==='modal' && state.q.sub==='msq') answerModalSquare(v);
    else answerImmTruth(v);
  }
  $('btn-true').onclick = ()=>tfAnswer('T');
  $('btn-false').onclick = ()=>tfAnswer('F');
  $('btn-und').onclick = ()=>tfAnswer('U');

  /* ---- interactive 3-circle Venn (sets V phase 2 & VI) ---- */
  function renderVennBox3(){
    const q = state.q;
    const shaded = new Set(), xs = [];
    REGIONS3.forEach(r=>{
      if(state.venn3[r]==='shade') shaded.add(r);
      if(state.venn3[r]==='x') xs.push({regions:[r], kind:'def'});
      if(state.venn3[r]==='imp') xs.push({regions:[r], kind:'import'});
    });
    const labels = {S:termLabel(q.roles.S), P:termLabel(q.roles.P), M:termLabel(q.roles.M)};
    const box = $('venn-box');
    box.innerHTML = svgVenn(V3, labels, shaded, xs, {cls:'clickable', bigLabels:true});
    box.querySelector('svg').addEventListener('click', e=>{
      if(state.locked) return;
      const svg = box.querySelector('svg'), rect = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      const x = vb.x + (e.clientX-rect.left)/rect.width*vb.width;
      const y = vb.y + (e.clientY-rect.top)/rect.height*vb.height;
      let reg = '';
      for(const k of ['S','P','M']){
        const c = V3.circles[k];
        if((x-c.x)**2+(y-c.y)**2 <= c.r*c.r) reg += k;
      }
      if(!reg) return;
      state.venn3[reg] = (q.sub==='syll'
        ? {none:'shade', shade:'x', x:'imp', imp:'none'}
        : {none:'shade', shade:'x', x:'none'})[state.venn3[reg]];
      renderVennBox3();
    });
  }
  function submitVenn3(){
    if(state.locked || !state.q || state.q.kind!=='venn3') return;
    state.locked = true;
    $('btn-venn-submit').disabled = true;
    const q = state.q, ok = checkVenn3(q, state.venn3);
    const pts = applyScore(ok);
    let detail = q.sub==='syll'
      ? (q.diag.importTerm
          ? `<em>${q.name}</em> (${q.mood}, figure ${q.fig}). ${importExplain(q.fig, q.mood[0], q.mood[1], q.diag.importTerm, q.roles)}${importPremise(q.fig, q.mood[0], q.mood[1], q.diag.importTerm)>=0 ? (q.mood[2]==='O' ? ' The drawing requires that existence.' : ' The conclusion requires that existence.') : ''}`
          : `<em>${q.name}</em> (${q.mood}, figure ${q.fig}); once the premises are pictured, the conclusion is already contained in the diagram.`)
      : 'Universals shade a lens of two cells; a particular’s × goes where the shading leaves room.';
    if(!ok) detail += `<div class="fb-why">${vennMistake3(q, state.venn3)}</div>`;
    const labels = {S:termLabel(q.roles.S), P:termLabel(q.roles.P), M:termLabel(q.roles.M)};
    detail += `<div class="fb-venn">${svgVenn(V3, labels, q.diag.shaded, q.diag.xs, {bigLabels:true})}
      <div class="venn-cap">The correct diagram.</div>${q.sub==='syll' ? vennKeyHtml() : ''}</div>`;
    fbHTML(ok, pts, detail);
    finishOrNext();
  }

  /* ---- set VII: soundness ---- */
  function answerSound(choice){
    cxPick({sound:'btn-sound', unsound:'btn-vun', invalid:'btn-inv2'}[choice]);
    if(state.locked || !state.q || state.q.kind!=='soundness') return;
    state.locked = true;
    ['btn-sound','btn-vun','btn-inv2'].forEach(id=>$(id).disabled=true);
    const q = state.q, ok = (choice===q.answer);
    const pts = applyScore(ok);
    const VER = {sound:'valid and sound', unsound:'valid in form, but unsound', invalid:'invalid'};
    let detail = `This argument is <strong>${VER[q.answer]}</strong>. `;
    detail += q.valid
      ? `The form is <em>${q.name}</em> (${q.mood}-${q.fig}).`
      : (q.viols[0]||'');
    if(q.answer==='sound') detail += ' The premises are true and the form is valid, so the conclusion is proved.';
    if(q.answer==='unsound') detail += ' A valid form proves nothing from false matter.';
    if(q.answer==='invalid' && q.premisesTrue) detail += ' Even true premises cannot make an invalid form valid.';
    const pl = ['Major premise','Minor premise'].map((lbl,i)=>{
      const tp = premiseTerms(q.fig, i, q.roles);
      return `The ${lbl.toLowerCase()}, “${q.lines[i]},” is ${q.truths[i] ? 'true'
        : '<strong>false</strong>: '+counterexample(q.mood[i], tp[0].s, tp[1].s, q.dom)}.`;
    }).join('<br>');
    detail += `<div class="fb-standard">${pl}<br>The conclusion, “${q.concl},” is ${q.conclTrue?'true':'false'} in fact.</div>`;
    if(!ok) detail += `<div class="fb-why">${mistakeNoteSound(q, choice)}</div>`;
    detail += diagramBlock(q);
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  $('btn-sound').onclick = ()=>answerSound('sound');
  $('btn-vun').onclick = ()=>answerSound('unsound');
  $('btn-inv2').onclick = ()=>answerSound('invalid');

  /* ---- interactive Venn (set V) ---- */
  function renderVennBox(){
    const q = state.q, marks = vennStateToMarks(state.venn);
    const labels = {A:termLabel(q.left), B:termLabel(q.right)};
    const box = $('venn-box');
    box.innerHTML = svgVenn(V2, labels, marks.shaded, marks.xs, {cls:'clickable', bigLabels:true});
    box.querySelector('svg').addEventListener('click', e=>{
      if(state.locked) return;
      const svg = box.querySelector('svg'), rect = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      const x = vb.x + (e.clientX-rect.left)/rect.width*vb.width;
      const y = vb.y + (e.clientY-rect.top)/rect.height*vb.height;
      const dA = (x-V2.circles.A.x)**2+(y-V2.circles.A.y)**2 <= V2.circles.A.r**2;
      const dB = (x-V2.circles.B.x)**2+(y-V2.circles.B.y)**2 <= V2.circles.B.r**2;
      const reg = dA&&dB ? 'AB' : dA ? 'A' : dB ? 'B' : null;
      if(!reg) return;
      state.venn[reg] = {none:'shade', shade:'x', x:'imp', imp:'none'}[state.venn[reg]];
      renderVennBox();
    });
  }
  function submitVenn(){
    if(state.locked || !state.q || state.q.kind!=='venn') return;
    state.locked = true;
    $('btn-venn-submit').disabled = true;
    const q = state.q, ok = checkVenn(q, state.venn);
    const pts = applyScore(ok);
    const DESC = {A:'the subject’s region outside the predicate is shaded empty (a ⊗ in the overlap, for the existence of the subject that the affirmative asserts, may also be drawn)',
                  E:'the overlap is shaded empty',
                  I:'an × sits in the overlap',
                  O:'an × sits in the subject’s region outside the predicate'};
    let detail = `“${q.sentence}” is an <strong>${q.type}</strong> proposition: ${DESC[q.type]}.`;
    if(!ok) detail += `<div class="fb-why">${vennMistake(q, state.venn)}</div>`;
    else if(q.optImp && state.venn[q.optImp]==='imp')
      detail += `<div class="fb-why">The ⊗ is also correct, but it is not required here. “All S are P” asserts that some S exists, and since every S is P, that S is in the overlap.</div>`;
    const cm = vennStateToMarks(q.correct);
    const labels = {A:termLabel(q.left), B:termLabel(q.right)};
    detail += `<div class="fb-venn">${svgVenn(V2, labels, cm.shaded, cm.xs, {bigLabels:true})}
      <div class="venn-cap">The correct diagram.</div></div>`;
    fbHTML(ok, pts, detail);
    finishOrNext();
  }

  /* ---- feedback diagrams ---- */
  function diagramBlock(q){
    const labels = {S:termLabel(q.roles.S), P:termLabel(q.roles.P), M:termLabel(q.roles.M)};
    const diag = diagramSyllogism(q.fig, q.mood);
    const concl = q.kind==='ordinary' && q.standard ? q.standard.concl : q.concl;
    let cap;
    if(q.valid){
      cap = diag.importTerm
        ? `${importExplain(q.fig, q.mood[0], q.mood[1], diag.importTerm, q.roles)} With the ⊗, the premises contain the conclusion: ${concl}.`
        : `The diagram of the premises already contains the conclusion: ${concl}.`;
    } else {
      const tc = q.mood[2];
      const where = (tc==='E'||tc==='I')
        ? `the region shared by <em>${labels.S}</em> and <em>${labels.P}</em>`
        : `the part of <em>${labels.S}</em> outside <em>${labels.P}</em>`;
      const ambig = diag.xs.some(x=>x.regions && x.regions.length>1);
      cap = (tc==='A'||tc==='E')
        ? `“${concl}” would require ${where} to be wholly shaded, but the premises leave it open.`
        : `“${concl}” would require an × in ${where}, but the premises force none there.`;
      if(ambig)
        cap += ` Where a “some” could sit in more than one open cell, each candidate is marked <strong>×?</strong>, since the × belongs in one of those cells, but the premises do not say which.`;
    }
    return `<div class="fb-venn">${svgVenn(V3, labels, diag.shaded, diag.xs, {bigLabels:true})}<div class="venn-cap">${cap}</div>${vennKeyHtml()}</div>`;
  }
  function diagramBlock3(q){
    const labels = {S:termLabel(q.roles.S), P:termLabel(q.roles.P), M:termLabel(q.roles.M)};
    const diag = diagram3(q.fig, q.t1, q.t2);
    let cap;
    if(q.none){
      cap = 'The premises force no relation between the extreme terms, so nothing follows.';
    } else {
      const a = q.accepted[0];
      const subj = termKey(a.S)===termKey(q.roles.S) ? 'S' : 'P';
      const pred = subj==='S' ? 'P' : 'S';
      if(!conclSatisfiedFor(diag, a.c, subj, pred)) tryImport(diag, a.c, subj, pred);
      cap = (diag.importTerm
        ? `${importExplain(q.fig, q.t1, q.t2, diag.importTerm, q.roles)} With the ⊗, the diagram yields: `
        : 'The diagram yields: ') + a.text + '.';
    }
    return `<div class="fb-venn">${svgVenn(V3, labels, diag.shaded, diag.xs, {bigLabels:true})}<div class="venn-cap">${cap}</div>${vennKeyHtml()}</div>`;
  }

  function figMood(q){ return `${q.mood}-${q.fig}`; }
  /* Some sets (e.g. the Chain of Syllogisms) carry their own fixed gain/loss,
     the same at every level — so a laborious exercise still finishes in a few
     questions. Otherwise the level's scoring governs. */
  function setGain(){ return (state.set && state.set.gain) || DIFF[state.diff].gain; }
  function setLoss(){ return (state.set && state.set.loss) || DIFF[state.diff].loss; }
  function applyScore(correct){
    state.answered++;
    if(correct){ state.correct++; }
    updateProgress();
    return '';
  }
  function finishOrNext(){
    $('btn-next').textContent = 'Next Question ⟶';
    $('btn-next').classList.add('show');
  }
  /* ---- record of the errors made in this run, shown when the set is finished ---- */
  function recordMistake(detailHTML){
    try{
      const body = $('q-body');
      /* Take the matter of the question and leave the furniture behind — the
         click-a-region legend, the submit button, the rule already displayed. */
      const parts = [];
      body.querySelectorAll('.prose-arg, .syllogism, .mc-question').forEach(n=>{
        const t = (n.textContent||'').replace(/\s+/g,' ').trim();
        if(t) parts.push(t);
      });
      let q = parts.join(' — ');
      if(!q) q = (body.textContent||'').replace(/\s+/g,' ').trim().slice(0,220);
      const instr = ($('q-instr').textContent || '').trim();
      if(!q) q = instr;
      else if(instr && $('q-instr').style.display !== 'none') q = instr + ' — ' + q;
      const opts = Array.from(document.querySelectorAll('.answer-row'))
        .filter(r=>r.offsetParent!==null)
        .reduce((a,r)=>a.concat(Array.from(r.querySelectorAll('.ans-btn'))), [])
        .map(b=>(b.textContent||'').trim()).filter(Boolean);
      state.mistakes.push({
        n: state.answered,
        q: q,
        options: opts,
        detail: detailHTML || '',
        setId: state.set ? state.set.id : 0
      });
    }catch(e){ /* the record is a convenience; never let it break the exercise */ }
  }
  /* The examination paper (13 Dec 2026): the answer taken is marked once it is checked: its ring filled, then a tick
     if it is right or a cross if it is wrong. Presentation only; the scoring and the keys are untouched. */
  var cxPickId = null;
  function cxPick(id){ if(!state.locked) cxPickId = id || null; }
  function cxMarkPick(ok){
    const b = cxPickId ? $(cxPickId) : null;
    cxPickId = null;
    if(b && b.disabled) b.classList.add('cx-chosen', ok ? 'cx-right' : 'cx-wrong');
  }
  function cxClearPick(){
    cxPickId = null;
    document.querySelectorAll('#scr-quiz .ans-btn').forEach(b=>b.classList.remove('cx-chosen', 'cx-right', 'cx-wrong'));
  }
  function fbHTML(ok, pts, detailHTML){
    cxMarkPick(ok);
    const fb = $('feedback');
    fb.className = 'feedback show '+(ok?'good':'bad');
    fb.innerHTML = '<span class="fb-verdict '+(ok?'good':'bad')+'">'+(ok?'Correct.':'Incorrect.')+'</span> <span class="fb-detail">'+detailHTML+'</span>';
  }
  function validityDetail(q){
    if(q.valid){
      const sub = SUBALTERN.has(q.fig+q.mood)
        ? ' This is a weakened (subaltern) mood, since its particular conclusion is weaker than the universal one the premises allow. It is valid on the traditional reading, where an affirmative proposition asserts that its subject exists and a particular negative asserts no existence. The weakened moods stand or fall with subalternation on the square.' : '';
      return `This syllogism is <strong>valid</strong>: <em>${q.name}</em> (${figMood(q)}, figure ${q.fig}).${sub}`;
    }
    return `This syllogism is <strong>invalid</strong> (${figMood(q)}, figure ${q.fig}). ${q.viols[0]||''}`;
  }
  /* ---- sets VII–IX: conjunctive & hypothetical ---- */
  function answerHyp(saysValid){
    if(state.locked) return; state.locked = true;
    $('btn-v').disabled = true; $('btn-i').disabled = true;
    const q = state.q, ok = (saysValid===q.valid);
    const pts = applyScore(ok);
    const info = HYP_INFO[hypMoodKey(q)];
    let detail = q.valid
      ? `This ${q.hkind==='conj'?'conjunctive':'hypothetical'} syllogism is <strong>valid</strong>: ${info.name}. ${info.why}`
      : `This ${q.hkind==='conj'?'conjunctive':'hypothetical'} syllogism is <strong>invalid</strong>: ${info.name}. ${info.why}`;
    if(!ok) detail += `<div class="fb-why">${hypMistake(q, saysValid)}</div>`;
    if(q.prose) detail += `<div class="fb-standard"><em>In standard form:</em><br>
      ${q.lines[0]}.<br>${q.lines[1]}.<br>∴ ${q.concl}.</div>`;
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  function answerWildMod(saysValid){
    if(state.locked) return; state.locked = true;
    $('btn-v').disabled = true; $('btn-i').disabled = true;
    const q = state.q, b = q.base, ok = (saysValid===q.valid);
    const pts = applyScore(ok);
    let detail;
    if(!b.valid){
      detail = `<strong>Invalid</strong>: the underlying form (${b.mood}-${b.fig}) breaks the rules. ${b.viols[0]||''}`;
    } else if(b.modalNone){
      detail = `<strong>Invalid</strong>. The form <em>${b.name}</em> (${b.mood}-${b.fig}) is valid with plain premises, but here both premises are contingent. ${MODAL_NONE_NOTE}`;
    } else if(q.valid){
      detail = `<strong>Valid</strong>: <em>${b.name}</em> (${b.mood}-${b.fig}), and the conclusion claims no stronger mode (${MOD_NAME[q.stated]}) than the premises allow, since ${modalRuleClause(b)}.`;
    } else {
      detail = `<strong>Invalid</strong>. The form itself is valid (<em>${b.name}</em>), but the conclusion claims the <strong>${MOD_NAME[q.stated]}</strong> mode where the premises warrant only the <strong>${MOD_NAME[b.answer]}</strong>, since ${modalRuleClause(b)}.`;
    }
    if(!ok){
      const why = !b.valid ? mistakeNoteValidity(b, 'english')
        : b.modalNone ? 'The form would be valid with plain premises, but in the second figure two contingent premises give no conclusion, so the argument is invalid.'
        : !q.valid ? 'The modal language hides the flaw. Reducing the argument to its form and then checking the modes shows it, since a conclusion can be no stronger in mode than the premises allow.'
        : 'Modal language makes valid arguments seem doubtful. When it is reduced to its form and tested, with the rules of mode applied, this argument proves to be in order.';
      detail += `<div class="fb-why">${why}</div>`;
    }
    detail += `<div class="fb-standard"><em>In standard form:</em><br>
      ${q.standard.lines[0]}.<br>${q.standard.lines[1]}.<br>∴ ${q.standard.concl}.</div>`;
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  function answerEnthTyped(){
    if(state.locked || !state.q || state.q.kind!=='enth') return;
    const q = state.q, raw = $('type-input').value;
    if(!raw.trim()) return;
    const res = checkEnthAnswer(q, raw);
    const fb = $('feedback');
    if(!res.parsed){
      fb.className = 'feedback show neutral';
      fb.innerHTML = `<div class="fb-detail">I could not read that as a standard-form proposition.
        Try e.g. <em>“All B are C”</em>, <em>“Some B are not C”</em>, or <em>“none”</em>. (No points lost.)</div>`;
      return;
    }
    state.locked = true;
    $('type-input').disabled = true; $('btn-submit').disabled = true;
    const pts = applyScore(res.correct);
    let detail;
    if(q.none){
      detail = res.correct
        ? 'That is right: <strong>no premise can complete this argument validly</strong>, since the conclusion claims more than any premise built from the remaining term could support.'
        : 'In fact <strong>nothing can complete it</strong>: no arrangement of the middle term with the conclusion’s term that is missing from the given premise yields a valid mood for that conclusion.';
    } else {
      const best = res.hit || q.accepted[0];
      detail = `The tacit premise is <strong>${best.text}</strong>, which completes <em>${best.name}</em> (${best.mood}-${best.fig}). This is a ${q.order}-order enthymeme, in which the ${q.missingRole} lay hidden.`;
      if(q.accepted.length>1){
        const alts = q.accepted.filter(a=>a!==best).map(a=>`“${a.text}” <em>(${a.name})</em>`).join('&ensp;·&ensp;');
        detail += ` Also accepted: ${alts}.`;
      }
      if(q.dom){
        const tp = propTruth(best.t, best.S.s, best.P.s, q.dom);
        const g = q.given, gp = g && propTruth(g.t, g.S.s, g.P.s, q.dom);
        detail += tp
          ? (!g ? ' <em>And the tacit premise is true by the classical definitions.</em>'   /* a question saved before the given premise was kept with it */
            : gp ? ' <em>And both premises, the tacit one and the one given, are true by the classical definitions, so the argument is valid and sound.</em>'
            : ` <em>And the tacit premise is true by the classical definitions, so the argument is valid. But the given premise is <strong>false</strong>: ${counterexample(g.t, g.S.s, g.P.s, q.dom)}, so the argument is not sound.</em>`)
          : ` <em>But the tacit premise is <strong>false</strong>: ${counterexample(best.t, best.S.s, best.P.s, q.dom)}. The argument hid its weakness in the unstated premise, as enthymemes usually do.</em>`;
      }
    }
    if(!res.correct) detail += `<div class="fb-why">${enthMistake(q, res)}</div>`;
    if(!q.none){
      const best = res.hit || q.accepted[0];
      detail += diagramBlock({fig:best.fig, mood:best.mood, roles:q.roles, valid:true,
        concl:q.conclText, name:best.name, kind:'enth'});
    }
    fbHTML(res.correct, pts, detail);
    finishOrNext();
  }
  function answerHypTyped(){
    if(state.locked || !state.q || state.q.kind!=='hypc') return;
    const q = state.q, raw = $('type-input').value;
    if(!raw.trim()) return;
    const res = checkHypAnswer(q, raw);
    const fb = $('feedback');
    if(!res.parsed){
      fb.className = 'feedback show neutral';
      fb.innerHTML = `<div class="fb-detail">I could not read that. Try e.g.
        <em>${q.style==='prop' ? '“Some B are not C”' : '“'+termLabel(q.subj)+' is not '+(q.X.kind==='L'?q.Y.l:art(q.Y.s)+' '+q.Y.s)+'”'}</em>, or <em>“none”</em>. (No points lost.)</div>`;
      return;
    }
    state.locked = true;
    $('type-input').disabled = true; $('btn-submit').disabled = true;
    const pts = applyScore(res.correct);
    const info = HYP_INFO[hypMoodKey(q)];
    const conclTxt = q.style==='prop'
      ? (q.expectedProp ? pPropText(q.expectedProp) : null)
      : (q.expected ? hcCompText(q, q.expected) : null);
    let detail = conclTxt
      ? `What follows is “<strong>${conclTxt}</strong>”${(q.style==='prop'&&q.statedDenied)?' (the denial of the other component, asserted as its contradictory)':''}, by ${info.name}. ${info.why}`
      : `<strong>Nothing follows</strong>: ${info.name}. ${info.why}`;
    if(!res.correct) detail += `<div class="fb-why">${hypcMistake(q, res)}</div>`;
    fbHTML(res.correct, pts, detail);
    finishOrNext();
  }

  /* ---- sets XII–XIII: modal handlers ---- */
  function answerModalEquip(saysEquip){
    if(state.locked || !(state.q && state.q.kind==='modal' && state.q.sub==='equip')) return;
    state.locked = true;
    $('btn-v').disabled = true; $('btn-i').disabled = true;
    const q = state.q, ok = (saysEquip===q.valid);
    const pts = applyScore(ok);
    let detail = q.valid
      ? `Equipollent (equal in force): both reduce to the corner <strong>${CORNER_NAME[q.c1]}</strong> of the modal square (“${q.t1}” ≡ “${q.t2}”), so they have the same meaning and the same truth-value.`
      : `Not equipollent: they are not equal in force. The first reduces to <strong>${CORNER_NAME[q.c1]}</strong>, the second to <strong>${CORNER_NAME[q.c2]}</strong>, which are different corners of the square.`;
    if(!ok) detail += `<div class="fb-why">${modalEquipMistake(q)}</div>`;
    detail += `<div class="fb-venn">${modalSquareSvg(q.valid?[q.c1]:[q.c1,q.c2])}
      <div class="venn-cap">The modal square. The scholastics tabled these equipollences under the mnemonic vowels of “Amabimus, Edentuli, Iliace, Purpurea.”</div></div>`;
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  function answerModalSquare(choice){
    if(state.locked || !(state.q && state.q.kind==='modal' && state.q.sub==='msq')) return;
    state.locked = true;
    ['btn-true','btn-false','btn-und'].forEach(id=>$(id).disabled=true);
    const q = state.q, ok = (choice===q.answer);
    const pts = applyScore(ok);
    const ANS = {T:'true', F:'false', U:'undetermined'};
    let detail = `“${q.t1}” and “${q.t2}” are ${MREL_TEXT[q.rel]}. Given the ${q.given==='T'?'truth':'falsity'} of the first, the second is <strong>${ANS[q.answer]}</strong>.`;
    if(!ok) detail += `<div class="fb-why">${modalSquareMistake(q)}</div>`;
    detail += `<div class="fb-venn">${modalSquareSvg([q.ca, q.cb])}
      <div class="venn-cap">The modal square of opposition.</div></div>`;
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  function answerModalSense(choice){
    if(state.locked || !(state.q && state.q.kind==='modal' && state.q.sub==='sense')) return;
    state.locked = true;
    [0,1,2,3].forEach(i=>$('qbtn-'+i).disabled=true);
    const q = state.q, ok = (choice===q.answer);
    const pts = applyScore(ok);
    const LBL = {comp:'in the composite sense only', div:'in the divided sense only',
                 both:'in both senses', neither:'in neither sense'};
    let detail = `“${q.item.sent}” is true <strong>${LBL[q.answer]}</strong>. ${q.item.why}`;
    if(!ok) detail += `<div class="fb-why">${modalSenseNote()}</div>`;
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  function answerModalSyll(choice){
    if(state.locked || !(state.q && state.q.kind==='modsyll')) return;
    state.locked = true;
    [0,1,2,3].forEach(i=>$('qbtn-'+i).disabled=true);
    const q = state.q, ok = (choice===q.answer);
    const pts = applyScore(ok);
    let detail;
    if(!q.valid){
      detail = `The form is <strong>invalid</strong> (${q.mood}-${q.fig}). ${q.viols[0]||''} No mode can make an invalid form valid, so <strong>nothing follows</strong>.`;
    } else if(q.modalNone){
      detail = `The form <em>${q.name}</em> (${q.mood}-${q.fig}) is valid with plain premises, but here both premises are contingent. ${MODAL_NONE_NOTE}`;
    } else {
      const conclSent = q.answer==='assert' ? q.concl : MOD_PRE[q.answer].toLowerCase()+decap(q.concl);
      detail = `The form is valid: <em>${q.name}</em> (${q.mood}-${q.fig}). The premises stand in the ${MOD_NAME[q.mods[0]]} and the ${MOD_NAME[q.mods[1]]} mode, and ${modalRuleClause(q)}, so the conclusion follows in the <strong>${MOD_NAME[q.answer]}</strong> mode: ${conclSent}.`;
    }
    if(!ok) detail += `<div class="fb-why">${modalSyllMistake(q, choice)}</div>`;
    if(!q.modalNone) detail += diagramBlock(q);   /* where the modes prevent a conclusion, the diagram of the plain premises would show one */
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  function answerMc4(i){
    if(state.locked || !(state.q && state.q.kind==='mc4')) return;
    state.locked = true;
    [0,1,2,3].forEach(j=>$('qbtn-'+j).disabled=true);
    const q = state.q, okIdx = q.correctIdxs || [q.correctIdx], ok = okIdx.indexOf(i)>=0;
    const pts = applyScore(ok);
    let detail = `${okIdx.map(j=>`<strong>${q.options[j]}${stop(q.options[j])}</strong>`).join(' ')} ${q.why}`;
    if(!ok) detail += `<div class="fb-why">${q.rules}</div>`;
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  function answerQuad(i){
    cxPick('qbtn-'+i);
    const q = state.q;
    if(!q) return;
    if(q.kind==='mc4') answerMc4(i);
    else if(q.kind==='modal' && q.sub==='sense') answerModalSense(SENSE_VALUES[i]);
    else if(q.kind==='modsyll') answerModalSyll(MODSYLL_VALUES[i]);
  }
  [0,1,2,3].forEach(i=>{ $('qbtn-'+i).onclick = ()=>answerQuad(i); });

  function answerChain(saysValid){
    if(state.locked) return; state.locked = true;
    $('btn-v').disabled = true; $('btn-i').disabled = true;
    const q = state.q, ok = (saysValid===q.valid);
    const pts = applyScore(ok);
    let detail = q.valid
      ? `The chain is <strong>valid</strong>: every one of its ${q.k} links is a valid syllogism, so the reasoning holds from first premise to last conclusion.`
      : `The chain is <strong>invalid</strong>. Link ${q.badIdx+1} does not hold, since its stated conclusion does not follow from the two propositions above it, and one invalid link makes the whole chain invalid.`;
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  function answerValidity(saysValid){
    cxPick(saysValid ? 'btn-v' : 'btn-i');
    if(state.locked) return;
    if(state.q && state.q.kind==='chain') return answerChain(saysValid);
    if(state.q && state.q.kind==='hyp') return answerHyp(saysValid);
    if(state.q && state.q.kind==='wildmod') return answerWildMod(saysValid);
    if(state.q && state.q.kind==='modal'){
      if(state.q.sub==='equip') return answerModalEquip(saysValid);
      return;
    }
    if(state.q && state.q.kind==='modsyll') return;
    state.locked = true;
    $('btn-v').disabled = true; $('btn-i').disabled = true;
    const q = state.q, ok = (saysValid===q.valid);
    const pts = applyScore(ok);
    let detail = validityDetail(q);
    if(!ok) detail += `<div class="fb-why">${mistakeNoteValidity(q, state.set.id===9?'letters':'english')}</div>`;
    if(q.kind==='ordinary'){
      detail += `<div class="fb-standard"><em>In standard form:</em><br>
        ${q.standard.lines[0]}.<br>${q.standard.lines[1]}.<br>∴ ${q.standard.concl}.</div>`;
    }
    detail += diagramBlock(q);
    fbHTML(ok, pts, detail);
    finishOrNext();
  }
  $('btn-v').onclick = ()=>answerValidity(true);
  $('btn-i').onclick = ()=>answerValidity(false);

  function answerTyped(){
    if(state.locked) return;
    const q = state.q, raw = $('type-input').value;
    if(!raw.trim()) return;
    const res = checkConclusionAnswer(q, raw);
    const fb = $('feedback');
    if(!res.parsed){
      fb.className = 'feedback show neutral';
      fb.innerHTML = `<div class="fb-detail">I could not read that as a standard-form proposition.
        Try e.g. <em>“All B are C”</em>, <em>“Some B are not C”</em>, or <em>“none”</em>. (No points lost.)</div>`;
      return;
    }
    state.locked = true;
    $('type-input').disabled = true; $('btn-submit').disabled = true;
    const pts = applyScore(res.correct);
    let detail;
    if(q.none){
      detail = res.correct
        ? 'That is right: <strong>no conclusion follows</strong> from these premises by any valid mood.'
        : 'In fact <strong>nothing follows</strong>: no arrangement of these premises yields a valid syllogism.';
    } else {
      const best = res.hit || q.accepted[0];
      const alts = q.accepted.map(a=>`“${a.text}” <em>(${a.name})</em>`).join('&ensp;·&ensp;');
      detail = res.correct
        ? `“${cap(best.text)}” follows; the mood is <em>${best.name}</em>. Accepted answers: ${alts}.`
        : `The conclusion that follows: <strong>${cap(q.accepted[0].text)}</strong> <em>(${q.accepted[0].name})</em>.` +
          (q.accepted.length>1 ? ` Also accepted: ${alts}.` : '');
    }
    if(!res.correct) detail += `<div class="fb-why">${mistakeNoteConclusion(q, parseAnswer(raw))}</div>`;
    detail += diagramBlock3(q);
    fbHTML(res.correct, pts, detail);
    finishOrNext();
  }
  $('btn-submit').onclick = ()=>{
    if(state.q && state.q.kind==='imm') answerImmOp();
    else if(state.q && state.q.kind==='hypc') answerHypTyped();
    else if(state.q && state.q.kind==='enth') answerEnthTyped();
    else answerTyped();
  };

  $('btn-next').onclick = ()=>{ nextQuestion(); };
  document.addEventListener('keydown', e=>{
    if(!$('scr-quiz').classList.contains('active')) return;
    const immOp = state.q && state.q.kind==='imm' && state.q.sub==='op';
    const immTf = state.q && state.q.kind==='imm' && state.q.sub==='truth';
    const hypcK = state.q && state.q.kind==='hypc';
    const enthK = state.q && state.q.kind==='enth';
    const typed = (state.q && state.q.kind==='conclusion') || immOp || hypcK || enthK;
    const venn2 = state.q && state.q.kind==='venn';
    const venn3k = state.q && state.q.kind==='venn3';
    const snd = state.q && state.q.kind==='soundness';
    if(e.key==='Enter'){
      if($('btn-next').classList.contains('show')) { $('btn-next').click(); e.preventDefault(); }
      else if(typed && !state.locked){ (immOp ? answerImmOp() : hypcK ? answerHypTyped() : enthK ? answerEnthTyped() : answerTyped()); e.preventDefault(); }
      else if(venn2 && !state.locked){ submitVenn(); e.preventDefault(); }
      else if(venn3k && !state.locked){ submitVenn3(); e.preventDefault(); }
      return;
    }
    if(state.locked) return;
    if(document.activeElement && document.activeElement.tagName==='INPUT') return;
    if(snd){
      if(e.key==='1') answerSound('sound');
      if(e.key==='2') answerSound('unsound');
      if(e.key==='3') answerSound('invalid');
      return;
    }
    const msqK = state.q && state.q.kind==='modal' && state.q.sub==='msq';
    if(immTf || msqK){
      if(e.key==='t'||e.key==='T') tfAnswer('T');
      if(e.key==='f'||e.key==='F') tfAnswer('F');
      if(e.key==='u'||e.key==='U') tfAnswer('U');
      return;
    }
    const quadK = (state.q && state.q.kind==='modal' && state.q.sub==='sense') ||
                  (state.q && state.q.kind==='modsyll') ||
                  (state.q && state.q.kind==='mc4');
    if(quadK){
      const n = parseInt(e.key, 10);
      if(n>=1 && n<=4) answerQuad(n-1);
      return;
    }
    if(typed || venn2 || venn3k) return;
    if(e.key==='v'||e.key==='V') answerValidity(true);
    if(e.key==='i'||e.key==='I') answerValidity(false);
  });

  /* =========================================================================
     PRINT EXERCISES & PRINT A QUIZ PANES
     Freshly generated items from ars-engine.js every time, with answer keys.
     ========================================================================= */
  const COPY = '© 2026 Timothy Kearns · Studium Institute · logica.studiuminstitute.org';
  let paneKind = 'exercises'; // 'exercises' | 'quiz'
  let genSerial = 0;

  // Build the grouped exercise checkboxes inside the print pane once
  const pListHost = $('pp-ex-list');
  if (pListHost) {
    let html = '';
    GROUPS.forEach(g => {
      html += '<div class="pp-grp">' + esc(g.kicker + ' — ' + g.title) + '</div>';
      g.ids.forEach(id => {
        const s = SET_BY[id];
        if (!s) return;
        const modeTag = MODE_SETS.has(id) ? ' <span class="pp-tag">Letters / English</span>' : '';
        html += '<label class="pp-row">'
          + '<input type="checkbox" class="pp-ex-cb" value="' + s.id + '">'
          + '<span><strong>Exercise ' + SET_ROMAN[s.id] + '</strong> · ' + esc(s.title) + modeTag + '</span>'
          + '</label>';
      });
    });
    pListHost.innerHTML = html;
  }

  // Populate single-level select & multi-level checkboxes from DIFF
  const singleSel = $('pp-single-level');
  const multiHost = $('pp-multi-levels');
  if (singleSel && multiHost) {
    for (let d = 1; d <= 5; d++) {
      const name = DIFF[d].label.split('—')[0].trim();
      const opt = document.createElement('option');
      opt.value = String(d);
      opt.textContent = 'Level ' + ROMAN[d] + ' — ' + name;
      if (d === 3) opt.selected = true;
      singleSel.appendChild(opt);

      const lab = document.createElement('label');
      lab.className = 'pp-lvl-chip';
      const checked = (d >= 2 && d <= 4) ? ' checked' : '';
      lab.innerHTML = '<input type="checkbox" class="pp-lvl-cb" value="' + d + '"' + checked + '>'
        + '<span>Level ' + ROMAN[d] + ' <small>(' + esc(name) + ')</small></span>';
      multiHost.appendChild(lab);
    }
  }

  function syncLevelModeUI() {
    const mode = document.querySelector('input[name="pp-lvl-mode"]:checked')?.value || 'single';
    $('pp-single-wrap').hidden = (mode !== 'single');
    $('pp-multi-wrap').hidden = (mode !== 'multi');
  }
  document.querySelectorAll('input[name="pp-lvl-mode"]').forEach(r => {
    r.onchange = syncLevelModeUI;
  });
  syncLevelModeUI();

  function setStatus(msg, err) {
    const el = $('pp-status');
    if (!el) return;
    el.textContent = msg || '';
    el.classList.toggle('is-err', !!err);
  }

  function openPrintPane(kind) {
    paneKind = kind === 'quiz' ? 'quiz' : 'exercises';
    const isQuiz = paneKind === 'quiz';
    $('pp-title').textContent = isQuiz ? 'Print a Quiz' : 'Print Exercises';
    $('pp-sub').textContent = isQuiz
      ? 'Select one or more exercises to generate a fresh printable quiz with Name and Date lines and an answer key on a separate page.'
      : 'Select one or more exercises to generate a fresh printable exercise sheet with an answer key on a separate page.';
    $('pp-quiz-meta').hidden = !isQuiz;
    $('pp-count-label-text').textContent = isQuiz ? 'Questions per exercise' : 'Number of items per exercise';
    $('pp-count').value = isQuiz ? '5' : '15';
    $('pp-preview-bar').hidden = true;
    $('pp-paper').innerHTML = '';
    $('pp-paper').classList.remove('show');
    setStatus('');

    // Clear previous selections so the teacher starts clean (or keep? Clean default: none checked)
    document.querySelectorAll('.pp-ex-cb').forEach(cb => { cb.checked = false; });

    const modal = $('print-pane');
    modal.hidden = false;
    document.body.classList.add('pp-open');
    $('pp-close').focus();
  }

  function closePrintPane() {
    $('print-pane').hidden = true;
    document.body.classList.remove('pp-open');
    document.body.classList.remove('pp-printing');
  }

  if ($('btn-print-exercises')) $('btn-print-exercises').onclick = () => openPrintPane('exercises');
  if ($('btn-print-quiz')) $('btn-print-quiz').onclick = () => openPrintPane('quiz');
  if ($('pp-close')) $('pp-close').onclick = closePrintPane;
  if ($('pp-all')) $('pp-all').onclick = () => document.querySelectorAll('.pp-ex-cb').forEach(cb => { cb.checked = true; });
  if ($('pp-none')) $('pp-none').onclick = () => document.querySelectorAll('.pp-ex-cb').forEach(cb => { cb.checked = false; });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('print-pane').hidden) {
      closePrintPane();
    }
  });

  // Compute level sequence for n items across sorted levels (e.g. n=15, levels=[2,3,4] => 5 at 2, 5 at 3, 5 at 4)
  function stagedPlan(n, levels) {
    const sorted = [...levels].sort((a, b) => a - b);
    const k = sorted.length;
    const base = Math.floor(n / k);
    let rem = n % k;
    const seq = [];
    for (let i = 0; i < k; i++) {
      const cnt = base + (rem > 0 ? 1 : 0);
      if (rem > 0) rem--;
      for (let j = 0; j < cnt; j++) seq.push(sorted[i]);
    }
    return seq;
  }

  // Draw fresh items from ars-engine.js for one exercise set
  function drawExerciseItems(setId, n, levels, mode) {
    if (typeof resetSessionOneShots === 'function') resetSessionOneShots();
    const plan = levels.length > 1 ? stagedPlan(n, levels) : Array(n).fill(levels[0]);
    const out = [];
    const seen = new Set();
    for (let idx = 0; idx < plan.length; idx++) {
      const lvl = plan[idx];
      let got = null;
      for (let tries = 0; tries < 40; tries++) {
        let q;
        try { q = generateQuizQuestion(setId, lvl, mode); } catch (e) { continue; }
        if (!q) continue;
        const fp = quizFingerprint(q);
        if (seen.has(fp)) continue;
        seen.add(fp);
        got = { q, lvl, f: formatQuizItem(q) };
        break;
      }
      if (!got) continue;
      const f = got.f;
      let body = '';
      if (f.choices && f.choices.length) {
        body = '<ol class="pm-ch">' + f.choices.map(c => '<li>' + c.text + '</li>').join('') + '</ol>';
      } else if (f.workClass) {
        body = '<div class="ansline"></div><div class="work ' + f.workClass + '"></div>';
      } else if (!f.stemHtml || f.stemHtml.indexOf('blank-venn') < 0) {
        body = '<div class="ansline"></div>';
      }
      out.push({
        lvl: got.lvl,
        instr: f.instr || '',
        stem: f.stemHtml || '',
        body,
        key: f.answerText || '',
        explain: (f.explainHtml || '') + (f.diagramHtml || '')
      });
    }
    return out;
  }

  // Flatten inline SVGs (Venn diagrams) to PNG images for crisp printing, matching print-materials.js
  function flattenSvgs(box) {
    const svgs = [...box.querySelectorAll('svg')];
    return Promise.all(svgs.map(svg => new Promise(resolve => {
      try {
        const clone = svg.cloneNode(true);
        if (!clone.getAttribute('xmlns')) clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        const vb = (clone.getAttribute('viewBox') || '0 0 240 180').split(/s+/).map(Number);
        const w = vb[2] || 240, h = vb[3] || 180;
        const xml = new XMLSerializer().serializeToString(clone);
        const img = new Image();
        img.onload = () => {
          const cv = document.createElement('canvas');
          const scale = 2;
          cv.width = w * scale; cv.height = h * scale;
          const ctx = cv.getContext('2d');
          ctx.scale(scale, scale);
          ctx.drawImage(img, 0, 0, w, h);
          const out = document.createElement('img');
          out.src = cv.toDataURL('image/png');
          out.className = 'pm-svg-img';
          out.style.maxWidth = w + 'px';
          out.style.width = '100%';
          out.style.height = 'auto';
          svg.replaceWith(out);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
      } catch (e) { resolve(); }
    })));
  }

  async function generatePrintSheet(triggerPrint) {
    const selectedIds = [...document.querySelectorAll('.pp-ex-cb:checked')].map(cb => +cb.value);
    if (!selectedIds.length) {
      setStatus('Choose at least one exercise to print.', true);
      return;
    }
    const n = Math.max(1, Math.min(40, parseInt($('pp-count').value, 10) || 10));
    const termMode = document.querySelector('input[name="pp-terms"]:checked')?.value || 'letters';
    const lvlMode = document.querySelector('input[name="pp-lvl-mode"]:checked')?.value || 'single';
    let levels = [];
    if (lvlMode === 'multi') {
      levels = [...document.querySelectorAll('.pp-lvl-cb:checked')].map(cb => +cb.value).sort((a, b) => a - b);
      if (!levels.length) {
        setStatus('Choose at least one level.', true);
        return;
      }
    } else {
      levels = [parseInt($('pp-single-level').value, 10) || 3];
    }

    genSerial++;
    const isQuiz = paneKind === 'quiz';
    const customTitle = isQuiz ? ($('pp-quiz-title').value || '').trim() : '';
    const customCourse = isQuiz ? ($('pp-quiz-course').value || '').trim() : '';
    const date = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    const lvlSummary = levels.length === 1
      ? ('Level ' + ROMAN[levels[0]] + ' — ' + DIFF[levels[0]].label.split('—')[0].trim())
      : ('Staged: Levels ' + levels.map(l => ROMAN[l]).join(', '));
    const termSummary = termMode === 'english' ? 'English words' : 'Letters (S, P, M)';

    setStatus('Generating fresh questions…');
    let qHtml = '';
    let kHtml = '';
    let num = 0;
    const notes = [];

    for (const id of selectedIds) {
      const s = SET_BY[id];
      if (!s) continue;
      const items = drawExerciseItems(id, n, levels, termMode);
      if (!items.length) {
        notes.push('Exercise ' + SET_ROMAN[id] + ' gave no questions.');
        continue;
      }
      if (items.length < n) {
        notes.push('Exercise ' + SET_ROMAN[id] + ' gave ' + items.length + ' of ' + n + ' unique items.');
      }
      qHtml += '<h3 class="pm-set">Exercise ' + SET_ROMAN[id] + ' · ' + esc(s.title) + '</h3><ol class="pm-qs">';
      kHtml += '<h3 class="pm-set">Exercise ' + SET_ROMAN[id] + ' · ' + esc(s.title) + '</h3><ol class="pm-keys">';
      let curStage = null;
      items.forEach(it => {
        num++;
        if (levels.length > 1 && it.lvl !== curStage) {
          curStage = it.lvl;
          const stName = DIFF[curStage].label.split('—')[0].trim();
          const band = '<li class="pm-stage-band">Level ' + ROMAN[curStage] + ' · ' + esc(stName) + '</li>';
          kHtml += band;   /* level headings appear only on the answer key (T, Dec 20) */
        }
        qHtml += '<li class="pm-q"><span class="pm-n">' + num + '.</span>'
          + (it.instr ? '<div class="pm-instr">' + it.instr + '</div>' : '')
          + '<div>' + it.stem + '</div>'
          + it.body + '</li>';
        kHtml += '<li class="pm-k"><span class="pm-n">' + num + '.</span>'
          + '<div class="pm-ka">' + it.key + '</div>'
          + (it.explain ? '<div class="pm-kx">' + it.explain + '</div>' : '')
          + '</li>';
      });
      qHtml += '</ol>';
      kHtml += '</ol>';
    }

    const sheetTitle = customTitle || (isQuiz ? 'Ars Logica · Quiz' : 'Ars Logica · Exercises');
    const metaParts = [customCourse, date, lvlSummary, termSummary].filter(Boolean);

    const paper = '<div class="pm-sheet">'
      + '<div class="pm-title">' + esc(sheetTitle) + '</div>'
      + '<div class="pm-author">By Timothy Kearns</div>'
      + '<div class="pm-meta">' + esc(metaParts.join(' · ')) + '</div>'
      + '<div class="pm-namerow"><span>Name</span><span class="sm">Date</span>' + (isQuiz ? '<span class="sm">Score</span>' : '') + '</div>'
      + qHtml
      + '<div class="pm-foot">' + COPY + '</div>'
      + '</div>'
      + '<div class="pm-sheet pm-break">'
      + '<div class="pm-title">' + esc(sheetTitle) + ' · Answer Key</div>'
      + '<div class="pm-author">By Timothy Kearns</div>'
      + '<div class="pm-meta">' + esc(metaParts.join(' · ')) + '</div>'
      + kHtml
      + '<div class="pm-foot">' + COPY + '</div>'
      + '</div>';

    const box = $('pp-paper');
    box.innerHTML = paper;
    box.classList.add('show');
    await flattenSvgs(box);
    $('pp-preview-bar').hidden = false;
    $('pp-gen-info').textContent = 'Generated ' + num + ' fresh ' + (num === 1 ? 'item' : 'items')
      + ' (' + lvlSummary + ', ' + termSummary + ') with answer key · Set #' + genSerial;
    setStatus(notes.join(' '));

    if (triggerPrint) {
      document.body.classList.add('pp-printing');
      await new Promise(r => setTimeout(r, 80));
      window.print();
      if (!('onafterprint' in window)) document.body.classList.remove('pp-printing');
    } else {
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  window.addEventListener('afterprint', () => {
    document.body.classList.remove('pp-printing');
  });

  if ($('pp-btn-preview')) $('pp-btn-preview').onclick = () => generatePrintSheet(false);
  if ($('pp-btn-print')) $('pp-btn-print').onclick = () => generatePrintSheet(true);
  if ($('pp-btn-regen')) $('pp-btn-regen').onclick = () => generatePrintSheet(false);
  if ($('pp-btn-print-now')) $('pp-btn-print-now').onclick = () => {
    document.body.classList.add('pp-printing');
    setTimeout(() => window.print(), 60);
  };
})();
