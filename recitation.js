'use strict';
/* Recitation Tablet, the same code as in Ars Grammatica (recitation.js there).
   In Ars Rhetorica, recitation-adapter.js supplies ARS.structure, ARS.decks, courseStore, and loadDeck,
   and the record is kept in the course progress (localStorage key ars-rhetorica-progress), under recite.recitations:

   {
     unlocked: { 'i.sign': true },     // set the first time that deck is completed; never cleared
     lastKey: 'i.sign',                 // the deck or section last opened
     items: {
       'i.sign': { ... },               // one deck
       'section:i': { ... }             // one whole section
     }
   }

   Each item:
   {
     text: string,                      // the writing in the box now
     locked: boolean,                   // true after "See full recitation" for this attempt
     revealedAt: number|null,
     groups: [                          // the outline as shown, null until it is shown
       { deck, title, points: [ { text, checked } ] }
     ] | null,
     record: {                          // the latest shown attempt, for a later print view
       text, revealedAt, groups         // groups is the same array as item.groups while that attempt is open,
     } | null,                          // so the boxes stay as the student marked them
     lastRecitedAt: number|null,        // when a full recitation was last opened
     intervalStage: number              // index into RECITE_AFTER_DAYS
   }

   Quick then Full (Ars Logica, Oct 30, 2026). A deck with a Quick outline (deck.quick, from recitation-quick.js) has two
  recitations in the menu. Quick is keyed 'quick:<deck>' in the menu, but its attempt is kept inside the deck's item:
     items[deck].quick = { text, locked, revealedAt, groups, record }   // the attempt only; the schedule is on items[deck]
     items[deck].quickDoneAt = number|null                              // set by "Done" on Quick; opens Full
     items[deck].fullDoneAt, lastKind ('quick'|'full')                   // the latest Full, and which kind was last recited
  The schedule (lastRecitedAt, intervalStage) stays on items[deck] alone, and seeing either the Quick or the Full outline
  advances it the same way, so the deck is listed once in "Time to recite again", due from its latest recitation.
  Saved progress from before Quick: once (recitations.quickMigrated), every deck item already present is a Full
  recitation, and it is marked Quick done too (quickDoneAt from revealedAt, or lastRecitedAt, or the time of migration).
  The whole-section recitations have no Quick: they are Full only, as before.
  The topic list shows one row per deck (plain title). Brief Outline, Full Study, and Mastery are chosen inside the tablet.
  "Done" on Full Study unlocks Mastery in the chooser only; the tablet stays on the revealed Full Study.
  Quick needs the same minimum of writing as Full (15 words, every word counted).
  Names shown to the student (Timothy, 4 Dec 2026): Quick is "Full Study", Full is "Mastery", and a third, optional kind,
  "Brief Outline" (the core distinctions and their definitions only), sits first, to the left. The storage keys are
  unchanged (quick, full), so saved progress is kept. Brief is keyed 'brief:<deck>' in the menu, and its attempt is kept
  inside the deck's item as items[deck].brief, like Quick; it opens nothing and does not move the schedule. Its lines
  come from deck.brief or window.__arsBriefRecitations[deck]; while a deck has none, the button stays in the row,
  disabled and marked "not yet written". Mastery still opens only after "Done" on Full Study. Brief locks nothing.
  The Course of Study (the course page) makes the recitation of a finished deck a step of its own: ARS.reciteStepFor(id) says
  whether the deck has one, ARS.reciteTried(id) whether the student has written at least the minimum in Full Study and
  pressed Show, and window.__reciteOpen(id) opens the tablet on that deck's Full Study.

  A later print view sets record.text beside record.groups. Each point's text is the outline line,
   and checked is the box as the student left it. The line is copied when the outline is opened,
   so the print does not depend on the deck file staying the same.
*/
let renderReciteReminderImpl = function () {};
function renderReciteReminder(){ renderReciteReminderImpl(); }

(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  const ARS = root.ARS = root.ARS || {};

  /* Days after a recitation before the homepage asks for it again.
     The first wait is the first number. Each later recitation uses the next number.
     After the last number, that wait repeats. Change the numbers here. */
  const RECITE_AFTER_DAYS = [3, 7, 30];
  const DAY_MS = 24 * 60 * 60 * 1000;

  /* A study deck, or one of the method decks that the course lists as an exercise (IX.1–IX.3, X.2)
     and marks with recite:true in data/structure.js. */
  function recitable(it){
    return !!it && (it.kind === 'study' || it.kind === 'study-ex' || it.recite === true);
  }

  const sections=root.StudyRecitations;
  if(sections){
    ARS.decks=ARS.decks||{};
    for(const part of sections.byId.values()){
      ARS.decks[part.id]={id:part.id,title:part.title,brief:part.brief,quick:part.full,recitation:part.mastery||part.full};
    }
  }
  function sectionRecitation(sectionId){
    const sec = (ARS.structure || []).find(s => s.id === sectionId);
    if (!sec) return [];
    return sec.items
      .filter(recitable)
      .map(it => ARS.decks && ARS.decks[it.id])
      .filter(d => d && Array.isArray(d.recitation) && d.recitation.length)
      .map(d => ({ deck: d.id, title: d.title, points: d.recitation }));
  }

  function reciteDistinctCount(text){
    const plain = String(text == null ? '' : text).replace(/<[^>]*>/g, ' ');
    const found = plain.match(/[A-Za-z\u00C0-\u024F\u0370-\u03FF\u1F00-\u1FFF]{3,}/g);
    if (!found) return 0;
    const set = new Set();
    found.forEach(w => set.add(w.toLowerCase()));
    return set.size;
  }

  /* The writing minimum: every word counts (anything between spaces with a letter in it). Nov 16, 2026: 15 words (Timothy). */
  const RECITE_MIN_WORDS = 15;
  function reciteWordCount(text){
    const plain = String(text == null ? '' : text).replace(/<[^>]*>/g, ' ');
    return plain.split(/\s+/).filter(w => /[A-Za-z\u00C0-\u024F\u0370-\u03FF\u1F00-\u1FFF]/.test(w)).length;
  }

  function pointStrings(groups){
    const out = [];
    (groups || []).forEach(g => (g.points || []).forEach(p => out.push(typeof p === 'string' ? p : p.text)));
    return out;
  }

  /* Every recitation needs the same minimum of writing (RECITE_MIN_WORDS). */
  function reciteMinimum(groups){
    return RECITE_MIN_WORDS;
  }

  /* Quick needs the same minimum of writing as Full. */
  function quickMinimum(groups){
    return RECITE_MIN_WORDS;
  }

  function reciteIsDue(item, now){
    if (!item || !item.lastRecitedAt) return false;
    const stage = Math.max(0, Math.min(item.intervalStage || 0, RECITE_AFTER_DAYS.length - 1));
    const at = now == null ? Date.now() : now;
    return at >= item.lastRecitedAt + RECITE_AFTER_DAYS[stage] * DAY_MS;
  }

  ARS.sectionRecitation = sectionRecitation;
  ARS.recitable = recitable;
  ARS.RECITE_AFTER_DAYS = RECITE_AFTER_DAYS;
  ARS.reciteDistinctCount = reciteDistinctCount;
  ARS.reciteWordCount = reciteWordCount;
  ARS.reciteMinimum = reciteMinimum;
  ARS.reciteIsDue = reciteIsDue;

  /* The Course of Study's recitation step (the course page). A deck has the step when it has a Full Study
     (its Quick lines), which is what the step opens on. Read before the deck file is loaded. */
  function stepLines(id){
    const d = ARS.decks && ARS.decks[id];
    if (d && Array.isArray(d.quick) && d.quick.length) return d.quick;
    const raw = (root.__arsQuickRecitations || {})[id];
    return Array.isArray(raw) ? raw : [];
  }
  ARS.reciteStepFor = function (id){
    if (!id || String(id).indexOf('section:') === 0) return false;
    return stepLines(id).length > 0;
  };
  /* Tried: the student has written the minimum in Full Study and pressed Show at least once (or recited the deck
     before Full Study existed, or recited its Mastery). The writing is not checked against the outline. */
  ARS.reciteTried = function (id){
    if (typeof courseStore !== 'function') return false;
    const store = courseStore();
    const it = store && store.recitations && store.recitations.items && store.recitations.items[id];
    if (!it) return false;
    return !!(it.lastRecitedAt || it.quickDoneAt || (it.quick && (it.quick.revealedAt || it.quick.record)));
  };

  if (typeof document === 'undefined' || typeof courseStore !== 'function') return;

  function bag(){
    const store = courseStore();
    if (!store.recitations) store.recitations = { unlocked: {}, items: {} };
    if (!store.recitations.unlocked) store.recitations.unlocked = {};
    if (!store.recitations.items) store.recitations.items = {};
    const r = store.recitations;
    if (!r.quickMigrated){
      /* Before Quick existed, every deck item was a Full recitation: count it as Quick done as well. */
      Object.keys(r.items).forEach(k => {
        const it = r.items[k];
        if (k.indexOf(':') >= 0 || !it || typeof it !== 'object' || it.quickDoneAt) return;
        it.quickDoneAt = it.revealedAt || (it.record && it.record.revealedAt) || it.lastRecitedAt || Date.now();
        if (it.lastRecitedAt){ it.fullDoneAt = it.fullDoneAt || it.lastRecitedAt; it.lastKind = it.lastKind || 'full'; }
      });
      r.quickMigrated = 1;
    }
    return r;
  }

  /* The recitation step belongs to decks finished after it came in (Timothy, 4 Dec 2026). The first load of this
     version records the time in recitations.stepSince; a deck finished before then (its doneAt is earlier, or it has
     none) has no Recite step in the Course of Study and does not hold Continue. ARS.reciteStepNew(id) is true for a
     deck finished since then. */
  (function stepSinceOnce(){
    const b = bag();
    if (!b.stepSince){ b.stepSince = Date.now(); save(); }
  })();
  ARS.reciteStepNew = function (id){
    const decks = courseStore().decks;
    const st = decks && decks[id];
    const since = bag().stepSince;
    return !!(st && st.done && st.doneAt && since && st.doneAt >= since);
  };

  function studies(){
    const out = [];
    (ARS.structure || []).forEach(sec => {
      sec.items.forEach(it => {
        if (recitable(it) && it.built) out.push({ sec, it });
      });
    });
    return out;
  }

  function sectionStudies(sec){
    return sec.items.filter(it => recitable(it) && it.built);
  }

  function isUnlocked(id){ return !!bag().unlocked[id]; }
  /* A deck studied as far as its first recitation note (recite-notes.js) can be recited before it is finished, a part
     at a time: the writing stays in the box, kept with the course record, until the student comes back to add more.
     The whole-section recitation still waits until every deck in the section is finished. (Timothy, 27 Nov 2026) */
  function canRecite(id){
    const parent=sections?.byId.has(id)?id.split('~')[0]:null;
    return isUnlocked(id)||!!bag().early?.[id]||!!(parent&&isUnlocked(parent));
  }
  root.__reciteEarly = function (id){
    const b = bag();
    if (!id || b.unlocked[id]) return;
    if (!b.early || typeof b.early !== 'object') b.early = {};
    if (b.early[id]) return;
    b.early[id] = true;
    save();
  };

  function latchUnlocked(){
    const b = bag();
    let changed = false;
    studies().forEach(({ it }) => {
      const st = courseStore().decks && courseStore().decks[it.id];
      if (st && st.done && !b.unlocked[it.id]){ b.unlocked[it.id] = true; changed = true; }
    });
    if (changed) save();
  }

  function hasOutline(id){
    const d = ARS.decks && ARS.decks[id];
    return !!(d && Array.isArray(d.recitation) && d.recitation.length);
  }

  function isQuickKey(key){ return typeof key === 'string' && key.indexOf('quick:') === 0; }
  function isBriefKey(key){ return typeof key === 'string' && key.indexOf('brief:') === 0; }
  /* A kind of a deck (Brief Outline or Full Study), not the deck's Mastery. */
  function isSubKey(key){ return isQuickKey(key) || isBriefKey(key); }
  function baseId(key){ return isSubKey(key) ? key.slice(6) : key; }
  /* Brief Outline lines: deck.brief, or window.__arsBriefRecitations[id] (recitation-brief.js, written 4 Dec 2026). */
  function briefLines(id){
    if (typeof id === 'string' && id.indexOf('section:') === 0) return [];
    const d = ARS.decks && ARS.decks[id];
    if (!d) return [];
    if (Array.isArray(d.brief) && d.brief.length) return d.brief;
    const raw = (root.__arsBriefRecitations || {})[id];
    return Array.isArray(raw) ? raw.map(q => (typeof q === 'string' ? q : q && q.html)).filter(Boolean) : [];
  }
  function hasBrief(id){ return briefLines(id).length > 0; }
  function hasQuick(id){
    if (typeof id === 'string' && id.indexOf('section:') === 0) return false;   /* whole sections: Full only */
    const d = ARS.decks && ARS.decks[id];
    return !!(d && Array.isArray(d.quick) && d.quick.length);
  }
  function quickDone(id){
    if (!hasQuick(id)) return true;
    const it = bag().items[id];
    return !!(it && it.quickDoneAt);
  }
  /* Whether a menu key can be opened now. */
  function keyOpen(key){
    if (!key) return false;
    if (key.indexOf('section:') === 0) return sectionReady((ARS.structure || []).find(s => s.id === key.slice(8)) || { items:[] });
    const id = baseId(key);
    if (!canRecite(id)) return false;
    if (isQuickKey(key)) return hasQuick(id);
    if (isBriefKey(key)) return hasQuick(id) && hasBrief(id);
    return hasOutline(id) && quickDone(id);
  }

  function sectionReady(sec){
    const list = sectionStudies(sec);
    return list.length > 0 && list.every(it => isUnlocked(it.id) && hasOutline(it.id));
  }

  /* Ars Rhetorica names its parts Divisions; ARS.reciteWords may set the words used here. */
  function sectionWholeLabel(sec){
    const w = ARS.reciteWords || {};
    const label = sec.roman ? (w.section || 'Section') + ' ' + sec.roman + ': ' + sec.name : (w.prelim || 'The Preliminary section') + ': ' + sec.name;
    return label.indexOf('Optional: ') === 0 ? label : 'Optional: ' + label;
  }

  function labelHTML(key){
    const part=sections?.byId.get(baseId(key));if(part)return part.title;
    if (isSubKey(key)) return labelHTML(baseId(key));
    if (key.indexOf('section:') === 0){
      const sec = (ARS.structure || []).find(s => s.id === key.slice(8));
      return sec ? sectionWholeLabel(sec) : key;
    }
    for (const sec of ARS.structure || []){
      const it = sec.items.find(x => x.id === key);
      if (it) return it.title;
    }
    return key;
  }

  function courseOrder(key){
    let n = 0;
    for (const sec of ARS.structure || []){
      for (const it of sec.items){
        if (recitable(it) && it.built){
          if (it.id === key) return n;
          n += 1;
        }
      }
      if (key === 'section:' + sec.id) return n;
      n += 1;
    }
    return 9999;
  }

  function blankItem(){
    return { text:'', locked:false, revealedAt:null, groups:null, record:null, lastRecitedAt:null, intervalStage:0 };
  }

  function ensureItem(key){
    if (isSubKey(key)){
      const host = ensureItem(baseId(key));
      const slot = isBriefKey(key) ? 'brief' : 'quick';
      if (!host[slot] || typeof host[slot] !== 'object') host[slot] = { text:'', locked:false, revealedAt:null, groups:null, record:null };
      if (typeof host[slot].text !== 'string') host[slot].text = '';
      return host[slot];
    }
    const items = bag().items;
    if (!items[key]) items[key] = blankItem();
    const it = items[key];
    if (typeof it.text !== 'string') it.text = '';
    if (typeof it.intervalStage !== 'number') it.intervalStage = 0;
    return it;
  }

  function liveGroups(key){
    if (!key) return null;
    const old=bag().items[baseId(key)],prior=isBriefKey(key)?old?.brief:isQuickKey(key)?old?.quick:old;
    if(prior?.retryGroups?.length)return prior.retryGroups;
    if (key.indexOf('section:') === 0){
      const id = key.slice(8);
      const sec = (ARS.structure || []).find(s => s.id === id);
      if (!sec || !sectionReady(sec)) return null;
      const parts = sectionRecitation(id);
      return parts.length ? parts : null;
    }
    if (!keyOpen(key)) return null;
    const d = ARS.decks[baseId(key)];
    if (isQuickKey(key)) return [{ deck: d.id, title: d.title, points: d.quick }];
    if (isBriefKey(key)) return [{ deck: d.id, title: d.title, points: briefLines(d.id) }];
    return [{ deck: d.id, title: d.title, points: d.recitation }];
  }

  const overlay = document.getElementById('recite-overlay');
  const desc = document.getElementById('recite-desc');
  /* The instructions are a dropdown: a click anywhere else on the tablet closes it. */
  document.addEventListener('pointerdown', function (e) { if (desc && desc.open && !desc.contains(e.target)) desc.open = false; }, true);
  const dueHost = document.getElementById('recite-due');

  renderReciteReminderImpl = function () {
    latchUnlocked();
    if (!dueHost) return;
    const items = bag().items;
    const due = Object.keys(items).filter(k => reciteIsDue(items[k])).sort((a, b) => courseOrder(a) - courseOrder(b));
    dueHost.replaceChildren();
    if (!due.length){ dueHost.hidden = true; return; }
    dueHost.hidden = false;
    due.forEach((k, i) => {
      if (i){
        const sep = document.createElement('span');
        sep.textContent = ' · ';
        dueHost.appendChild(sep);
      }
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'recite-due-btn';
      b.innerHTML = labelHTML(k);
      b.addEventListener('click', () => openOverlay(k));
      dueHost.appendChild(b);
    });
    if (due.length){
      const lead = document.createElement('span');
      lead.textContent = 'Time to recite again: ';
      dueHost.insertBefore(lead, dueHost.firstChild);
    }
  };

  if (!overlay) { renderReciteReminder(); return; }

  const menuBtn = document.getElementById('recite-menu-btn');
  const menuLabel = document.getElementById('recite-menu-label');
  const menuList = document.getElementById('recite-menu-list');
  const picker = document.getElementById('recite-picker');
  const seeBtn = document.getElementById('recite-see');
  const printBtn = document.getElementById('recite-print');
  const printSheet = document.getElementById('recite-sheet');
  const newBtn = document.getElementById('recite-new');
  const note = document.getElementById('recite-note');
  const text = document.getElementById('recite-text');
  const full = document.getElementById('recite-full');
  const columns = document.getElementById('recite-columns');
  const doneBtn = document.getElementById('recite-done');
  const SEE_INITIAL = 'Show the Full Study';
  const SEE_MASTERY = 'Show the Mastery outline';
  const SEE_BRIEF = 'Show the Brief Outline';
  const kindBar = document.getElementById('recite-kind-bar');
  const showMsg = document.getElementById('recite-show-msg');
  const NOTE_INITIAL_FIRST = 'Write the Full Study first and later the Mastery recitation.';
  const NOTE_MASTERY_LOCKED = 'Mastery opens after you finish the Full Study.';
  const NOTE_BRIEF_MISSING = 'Brief Outline: not yet written.';
  const DONE_OPEN_MSG = 'Mastery is now available.';
  const kindBox = document.getElementById('recite-kind');
  const kindInitial = document.getElementById('recite-kind-initial');
  const kindMastery = document.getElementById('recite-kind-mastery');
  const kindBrief = document.getElementById('recite-kind-brief');
  const kindNote = document.getElementById('recite-kind-note');
  let fullAsked = false;   // kept so older notes stay hidden; the chooser carries the lock note
  let selectedKey = '';
  let justOpened = '';
  const doneMsg = document.getElementById('recite-done-msg');
  let openGen = 0;
  let saveTimer = 0;

  /* Hide: the model can be put away after it has been shown, so the student can keep
     editing the same recitation. locked stays true (Print, New, Done, and the record remain).
     The model and an editable box are never open together. (Timothy, 27 Nov 2026) */
  const modelHiddenKeys = new Set();
  const SEE_HTML = 'Show <span aria-hidden="true">›</span>';
  function modelVisible(item){
    return !!(item && item.locked && item.groups && item.groups.length && selectedKey && !modelHiddenKeys.has(selectedKey));
  }
  function writingOpen(item){
    return !!(item && !modelVisible(item));
  }


  function currentItem(){
    if (!selectedKey) return null;
    if (isSubKey(selectedKey)){
      const host = bag().items[baseId(selectedKey)];
      const slot = isBriefKey(selectedKey) ? 'brief' : 'quick';
      return host && host[slot] ? host[slot] : null;
    }
    return bag().items[selectedKey] || null;
  }
  function minimumFor(key, groups){ return isSubKey(key) ? quickMinimum(groups) : reciteMinimum(groups); }
  /* The menu and the tablet name the two recitations of a deck that has a Quick one. */
  function menuName(key){
    return labelHTML(key);
  }
  function kindLabel(key){
    if (isBriefKey(key)) return 'Brief Outline';
    return isQuickKey(key) ? 'Full Study' : 'Mastery';
  }
  /* A menu row is the deck or section id. Open the kind last chosen (or last recited), else Full Study. */
  function resolveMenuKey(key){
    if (!key || isSubKey(key) || key.indexOf('section:') === 0 || !hasQuick(key)) return key;
    const last = bag().lastKey || '';
    if (baseId(last) === key && keyOpen(last) && !isBriefKey(last)) return last;
    const host = bag().items[key];
    if (quickDone(key) && host && host.lastKind === 'full') return key;
    return 'quick:' + key;
  }

  function commitText(){
    const item = currentItem();
    if (writingOpen(item) && item.text!==text.value){
      item.text=text.value;item.editedAt=Date.now();
    }
  }

  function queueSave(){
    clearTimeout(saveTimer);
    markSaved(false);
    saveTimer = setTimeout(() => { saveTimer = null; save(); markSaved(true); }, 250);
  }
  /* "Saved": a quiet word in the top row of the tablet, beside Close, shown once the writing has been written to this
     browser's storage. It goes out while the student types and comes back a moment after he stops. It takes no row
     of its own, so the writing box does not move. (Timothy, 27 Nov 2026) */
  const savedEl = (function(){
    const close = document.getElementById('recite-close');
    if (!close || !close.parentNode) return null;
    const s = document.createElement('span');
    s.className = 'recite-saved'; s.id = 'recite-saved'; s.textContent = 'Saved';
    s.setAttribute('role', 'status'); s.setAttribute('aria-live', 'polite');
    close.parentNode.insertBefore(s, close);
    return s;
  })();
  function markSaved(on){ if (savedEl) savedEl.classList.toggle('is-on', !!on); }
  function showSavedState(){
    if (saveTimer) return;
    const it = currentItem();
    markSaved(!!(it && typeof it.text === 'string' && it.text.trim()));
  }

  function closeMenu(){
    menuList.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  function updateGate(){
    const item = currentItem();
    const live = writingOpen(item) ? liveGroups(selectedKey) : null;
    const enough = !!(live && reciteWordCount(text.value) >= minimumFor(selectedKey, live));
    const quick = isQuickKey(selectedKey);
    const shown = modelVisible(item);
    seeBtn.hidden = !item;
    if (item){
      if (shown){
        seeBtn.textContent = 'Hide';
        seeBtn.setAttribute('aria-label', 'Hide the ' + kindLabel(selectedKey));
        seeBtn.setAttribute('aria-pressed', 'true');
      } else {
        seeBtn.innerHTML = SEE_HTML;
        seeBtn.setAttribute('aria-label', isBriefKey(selectedKey) ? SEE_BRIEF : (quick ? SEE_INITIAL : SEE_MASTERY));
        seeBtn.setAttribute('aria-pressed', 'false');
      }
    } else {
      seeBtn.removeAttribute('aria-pressed');
    }
    note.textContent = NOTE_INITIAL_FIRST;
    if (doneBtn) doneBtn.hidden = !(quick && item && item.locked && !quickDone(baseId(selectedKey)));
    if (doneMsg) doneMsg.hidden = !(quick && item && item.locked && justOpened === selectedKey);
    seeBtn.disabled = false;
    seeBtn.classList.toggle('is-ready', !!(enough || (item && item.locked)));
    if (showMsg && (enough || seeBtn.hidden)) showMsg.hidden = true;
    if (kindBar) kindBar.hidden = !item && (!kindBox || kindBox.hidden);
    if (printBtn) printBtn.hidden = !(item && item.locked && item.groups && item.groups.length);
    newBtn.hidden = !(item && item.locked);
    note.hidden = true;
  }

  function renderOutline(item){
    full.replaceChildren();
    if (!modelVisible(item)){
      full.hidden = true;
      columns.classList.remove('is-split');
      return;
    }
    full.hidden = false;
    columns.classList.add('is-split');
    const h = document.createElement('div');
    h.className = 'recite-full-h';
    h.textContent = kindLabel(selectedKey);
    full.appendChild(h);
    item.groups.forEach((g, gi) => {
      if (item.groups.length > 1){
        const dh = document.createElement('div');
        dh.className = 'recite-deck-h';
        dh.innerHTML = g.title;
        full.appendChild(dh);
      }
      g.points.forEach((pt, pi) => {
        const label = document.createElement('label');
        label.className = 'recite-point';
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.dataset.g = String(gi);
        box.dataset.p = String(pi);
        box.checked = !!pt.checked;
        const span = document.createElement('span');
        span.innerHTML = pt.text;
        label.appendChild(box);
        label.appendChild(span);
        full.appendChild(label);
      });
    });
  }

  function paint(){
    const item = currentItem();
    menuLabel.innerHTML = selectedKey ? labelHTML(selectedKey) : 'Choose a deck';
    text.value = item ? item.text : '';
    text.readOnly = modelVisible(item);
    text.disabled = !item;
    if (showMsg) showMsg.hidden = true;
    renderKind();
    updateGate();
    renderOutline(item);
    const onKey = selectedKey && selectedKey.indexOf('section:') === 0 ? selectedKey : baseId(selectedKey);
    menuList.querySelectorAll('.recite-opt').forEach(el => {
      el.classList.toggle('is-on', el.dataset.key === onKey);
    });
    showSavedState();
    if (!overlay.hidden) layoutTabletTools();
  }

  function renderKind(){
    if (!kindBox) return;
    const show = !!(selectedKey && selectedKey.indexOf('section:') !== 0 && hasQuick(baseId(selectedKey)));
    kindBox.hidden = !show;
    if (!show){
      if (kindNote) kindNote.hidden = true;
      if (kindMastery){
        kindMastery.removeAttribute('title');
        kindMastery.removeAttribute('aria-describedby');
      }
      return;
    }
    const id = baseId(selectedKey);
    const open = quickDone(id);
    const onInitial = isQuickKey(selectedKey);
    const onBrief = isBriefKey(selectedKey);
    const briefOn = hasBrief(id);
    if (kindBrief){
      kindBrief.setAttribute('aria-pressed', onBrief ? 'true' : 'false');
      kindBrief.disabled = !briefOn;
      kindBrief.classList.toggle('is-unwritten', !briefOn);
      kindBrief.setAttribute('aria-label', briefOn ? 'Brief Outline' : 'Brief Outline, not yet written');
      if (briefOn) kindBrief.removeAttribute('title');
      else kindBrief.setAttribute('title', NOTE_BRIEF_MISSING);
    }
    if (kindInitial) kindInitial.setAttribute('aria-pressed', onInitial ? 'true' : 'false');
    if (kindMastery){
      kindMastery.setAttribute('aria-pressed', (onInitial || onBrief) ? 'false' : 'true');
      kindMastery.disabled = !open;
      if (open){
        kindMastery.removeAttribute('title');
        kindMastery.removeAttribute('aria-describedby');
      } else {
        kindMastery.setAttribute('title', NOTE_MASTERY_LOCKED);
        if (kindNote) kindMastery.setAttribute('aria-describedby', 'recite-kind-note');
      }
    }
    if (kindNote){
      const parts = [];
      if (kindBrief && !briefOn) parts.push(NOTE_BRIEF_MISSING);
      if (!open) parts.push(NOTE_MASTERY_LOCKED);
      kindNote.textContent = parts.join(' ');
      kindNote.hidden = !parts.length;
    }
    if (doneMsg) doneMsg.textContent = DONE_OPEN_MSG;
  }

  function optButton(key, html, noteText, on){
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'recite-opt' + (key.indexOf('section:') === 0 ? ' recite-opt-section' : '');
    b.dataset.key = key;
    b.setAttribute('role', 'option');
    if (!on) b.disabled = true;
    const name = document.createElement('span');
    name.className = 'recite-opt-name';
    name.innerHTML = html;
    b.appendChild(name);
    if (noteText){
      const n = document.createElement('span');
      n.className = 'recite-opt-note';
      n.setAttribute('data-directions', '');
      n.textContent = noteText;
      b.appendChild(n);
    }
    if (on) b.addEventListener('click', () => choose(key));
    return b;
  }

  function renderMenu(loaded){
    menuList.replaceChildren();
    (ARS.structure || []).forEach(sec => {
      const list = sectionStudies(sec);
      if (!list.length) return;
      const head = document.createElement('div');
      head.className = 'recite-menu-head';
      head.textContent = sec.roman ? sec.roman + ' · ' + sec.name : sec.name;
      menuList.appendChild(head);
      list.forEach(it=>{
        for(const part of sections.parts(it.id)){
          const open=canRecite(part.id)||isUnlocked(it.id);
          menuList.appendChild(optButton(part.id,part.title,open?'':'Read these cards first.',open));
        }
      });
    });
    menuList.dataset.ready = loaded ? '1' : '0';
  }

  function choose(key, exact){
    fullAsked = false;
    commitText();
    selectedKey = exact ? key : resolveMenuKey(key);
    modelHiddenKeys.delete(selectedKey);
    bag().lastKey = selectedKey;
    ensureItem(selectedKey);
    save();
    closeMenu();
    paint();
    text.focus();
  }

  // The regular tablet and the deck entry point edit the same saved item.
  let deckReturn=null,openedPart=null,returnPart=null;
  const partTitle=document.createElement('strong');
  partTitle.className='recite-part-title';picker.before(partTitle);
  function showPartLabel(){
    picker.hidden=!!openedPart;
    partTitle.hidden=!openedPart;
    partTitle.textContent=openedPart?.title||'';
  }
  root.openRecitationPart=function(id,returnToDeck){
    const part=StudyRecitations.byId.get(id);if(!part)return;
    openedPart=part;returnPart=part;deckReturn=returnToDeck||null;showPartLabel();
    root.__reciteEarly(id);openOverlay('quick:'+id);
  };
  function savedKeyLabel(key){
    const id=baseId(key),part=StudyRecitations.byId.get(id);
    if(part)return part.title;
    const tmp=document.createElement('span');tmp.innerHTML=labelHTML(id);
    return tmp.textContent+' (earlier)';
  }
  const past=document.createElement('button'),history=document.createElement('dialog');
  past.type='button';past.className='btn recite-past';past.textContent='Past recitations';
  document.getElementById('recite-close').before(past);
  history.className='recite-history';history.setAttribute('aria-label','Past recitations');overlay.append(history);
  const append=(tag,value,parent)=>{const node=document.createElement(tag);node.textContent=value;parent.append(node);return node;};
  function picked(key){
    if(returnPart){openedPart=sections.byId.get(baseId(key))||{title:savedKeyLabel(key)};showPartLabel();}
    if(!key.startsWith('section:'))root.__reciteEarly(baseId(key));
    choose(key,true);
  }
  function historyEntries(){
    const rows=[];
    for(const [id,item] of Object.entries(bag().items)){
      for(const [key,entry] of [[id,item],['brief:'+id,item.brief],['quick:'+id,item.quick]]){
        if(!entry)continue;
        const record=entry.record||entry;
        if(record.text?.trim() && (entry.record||entry.locked||entry.revealedAt))rows.push({key,record,date:record.revealedAt||entry.lastRecitedAt||entry.editedAt||0});
        for(const old of entry.previous||[])if(old.text?.trim() && (old.revealedAt!==record.revealedAt || old.text!==record.text))rows.push({key,record:old,date:old.revealedAt||0,older:true});
      }
    }
    return rows.sort((a,b)=>b.date-a.date);
  }
  function historyList(){
    history.replaceChildren();append('h2','Past recitations',history);
    const close=append('button','Close',history);close.type='button';close.className='btn';close.onclick=()=>history.close();
    const list=append('ul','',history),rows=historyEntries();
    if(!rows.length)append('p','Your saved recitations will appear here.',history);
    for(const row of rows){
      const li=append('li','',list),b=append('button',savedKeyLabel(row.key)+' · '+kindLabel(row.key)+' · '+(row.date?new Date(row.date).toLocaleDateString():'Date unavailable'),li);
      b.type='button';b.className='btn';b.onclick=()=>{
        history.replaceChildren();append('h2',savedKeyLabel(row.key),history);append('p',kindLabel(row.key),history);
        const writing=append('textarea','',history);writing.setAttribute('aria-label','Saved recitation');writing.value=row.record.text;
        const apply=append('button','Save additions',history);apply.className='btn';
        apply.onclick=()=>{
          const entry=ensureItem(row.key);
          row.record.text=writing.value;
          if(!row.older){if(entry.locked||row.record===entry)entry.text=writing.value;if(entry.record)entry.record.text=writing.value;}
          save();historyList();paint();
        };
        const redo=append('button','Recite again',history);redo.className='btn';redo.onclick=async()=>{
          const id=baseId(row.key);
          if(!StudyRecitations.byId.has(id)&&!id.startsWith('section:'))await loadDeck(id).catch(()=>null);
          history.close();picked(row.key);
          const entry=ensureItem(row.key);archiveRecord(entry);
          if(!sections.byId.has(id)&&row.record.groups?.length)entry.retryGroups=row.record.groups.map(g=>({...g,points:g.points.map(p=>p.text??p)}));entry.text='';entry.groups=null;entry.locked=false;entry.revealedAt=null;
          save();paint();text.focus();
        };
        const back=append('button','Back to past recitations',history);back.className='btn';back.onclick=historyList;writing.focus();
      };
    }
  }
  function archiveRecord(entry){
    // Earlier versions saved the revealed writing and checklist directly on the item.
    if(!entry.record && entry.text?.trim() && (entry.locked||entry.revealedAt)){
      entry.record={text:entry.text,revealedAt:entry.revealedAt||entry.lastRecitedAt||null,groups:entry.groups||[]};
    }
    if(!entry.record?.text)return;
    const versions=entry.previous||=[];
    if(!versions.some(old=>old.revealedAt===entry.record.revealedAt && old.text===entry.record.text)) versions.push(JSON.parse(JSON.stringify(entry.record)));
  }
  past.onclick=()=>{commitText();save();historyList();history.showModal();};
  history.addEventListener('cancel',e=>e.stopPropagation());
  history.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation();});
  showPartLabel();

  function openOverlay(prefer){
    if (typeof dismissReciteNudge === 'function') dismissReciteNudge();
    const gen = ++openGen;
    const was = !overlay.hidden;
    overlay.hidden = false;
    if (!was && window.Nav) Nav.openLayer('recite', closeOverlay);
    if (desc) desc.open = false;
    document.body.classList.add('recite-lock');
    latchUnlocked();
    selectedKey = '';
    closeMenu();
    renderMenu(false);
    paint();
    const ids = studies().filter(({ it }) => canRecite(it.id)).map(({ it }) => it.id);
    const pending = ids.filter(id => !(ARS.decks && ARS.decks[id])).map(id => loadDeck(id).catch(() => null));
    Promise.all(pending).then(() => {
      if (gen !== openGen || overlay.hidden) return;
      const want = prefer || bag().lastKey || '';
      selectedKey = '';
      renderMenu(true);
      let pick = want;
      /* A deck with a Quick recitation opens on the kind last recited, or on Quick if neither has been. */
      if (pick && !isSubKey(pick) && pick.indexOf('section:') !== 0 && hasQuick(pick)){
        const host = bag().items[pick];
        if (!host || !host.lastRecitedAt || host.lastKind === 'quick') pick = 'quick:' + pick;
      }
      /* Full Study is the default view: the tablet never reopens on the Brief Outline by itself (Timothy, 4 Dec 2026). */
      if (pick && isBriefKey(pick)) pick = 'quick:' + baseId(pick);
      /* Full not yet open: offer Quick instead. */
      if (pick && !keyOpen(pick) && keyOpen('quick:' + pick)) pick = 'quick:' + pick;
      if (pick && keyOpen(pick)){
        selectedKey = pick;
        ensureItem(pick);
      }
      paint();
      if (selectedKey) text.focus();
      else menuBtn.focus();
    });
  }

  function closeOverlay(){
    const was = !overlay.hidden;
    closeConfirm(false);   /* Back or Close while the confirm window is up: it counts as Cancel */
    commitText();
    clearTimeout(saveTimer);
    save();
    closeMenu();
    if (typeof closeOptions === 'function') closeOptions();
    modelHiddenKeys.clear();
    overlay.hidden = true;
    document.body.classList.remove('recite-lock');
    openGen += 1;
    renderReciteReminder();
    const opener = document.getElementById('recite-open');
    if (opener) opener.focus();
    const part=returnPart,after=deckReturn;
    openedPart=null;returnPart=null;deckReturn=null;showPartLabel();
    const returning=was&&window.Nav&&Nav.layerClosed('recite');
    /* The course page redraws its recitation step. */
    if (was) document.dispatchEvent(new CustomEvent('recite:closed'));
    if(after&&part){
      const resume=()=>after(ARS.reciteTried(part.id));
      if(returning)window.addEventListener('popstate',resume,{once:true});
      else queueMicrotask(resume);
    }
  }

  document.getElementById('recite-open').addEventListener('click', () => openOverlay());
  /* The course's recitation step and the button on a deck's last card open the deck on Full Study
     (on Mastery only where the deck has no Full Study). The deck may be recited before it is finished. */
  root.__reciteOpen = function (id){
    if (!id) return;
    if (!isUnlocked(id) && typeof root.__reciteEarly === 'function') root.__reciteEarly(id);
    openOverlay(root.ARS.reciteStepFor(id) ? 'quick:' + id : id);
  };
  document.getElementById('recite-close').addEventListener('click', closeOverlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeOverlay(); });

  menuBtn.addEventListener('click', () => {
    const open = menuList.hidden;
    menuList.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    /* The list now runs to some seventy entries; keep its bottom on the screen, so the last sections can be reached
       by scrolling the list itself (the CSS maximum still applies when there is room). */
    if (open){
      menuList.style.maxHeight = '';
      let room = window.innerHeight - menuList.getBoundingClientRect().top - 12;
      /* On a very short screen, fold the account of recitation to make room for the list. */
      if (room < 160 && desc && desc.open){ desc.open = false; room = window.innerHeight - menuList.getBoundingClientRect().top - 12; }
      if (room < menuList.offsetHeight) menuList.style.maxHeight = Math.max(120, room) + 'px';
    }
  });
  document.addEventListener('click', e => {
    if (!menuList.hidden && picker && !picker.contains(e.target)) closeMenu();
    if (optionsList && !optionsList.hidden && optionsWrap && !optionsWrap.contains(e.target)) closeOptions();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || overlay.hidden) return;
    if (optionsList && !optionsList.hidden){ closeOptions(); return; }
    if (!menuList.hidden){ closeMenu(); return; }
    closeOverlay();
  });

  text.addEventListener('paste', e => e.preventDefault());
  text.addEventListener('drop', e => e.preventDefault());
  text.addEventListener('dragover', e => e.preventDefault());
  text.addEventListener('beforeinput', e => {
    if (e.inputType === 'insertFromPaste' || e.inputType === 'insertFromDrop') e.preventDefault();
  });
  text.addEventListener('input', () => {
    const item = currentItem();
    if (!writingOpen(item)) return;
    item.text = text.value;item.editedAt=Date.now();
    updateGate();
    queueSave();
  });

  const RECITE_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  function formatReciteDate(ms){
    const d = new Date(ms);
    return RECITE_MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  }

  function preparePrint(){
    if (!printSheet) return false;
    printSheet.replaceChildren();
    const item = currentItem();
    if (overlay.hidden || !item || !item.locked || !item.groups || !item.groups.length){
      document.body.classList.remove('recite-printing');
      printSheet.setAttribute('aria-hidden', 'true');
      return false;
    }
    const head = document.createElement('header');
    head.className = 'recite-print-head';
    const h = document.createElement('h1');
    h.innerHTML = labelHTML(selectedKey);
    const date = document.createElement('p');
    date.className = 'recite-print-date';
    date.textContent = formatReciteDate(item.revealedAt || Date.now());
    head.appendChild(h);
    head.appendChild(date);

    const cols = document.createElement('div');
    cols.className = 'recite-print-cols';
    const left = document.createElement('section');
    left.className = 'recite-print-col';
    const lh = document.createElement('h2');
    lh.textContent = 'Recitation';
    const written = document.createElement('div');
    written.className = 'recite-print-text';
    written.textContent = item.text || '';
    left.appendChild(lh);
    left.appendChild(written);

    const right = document.createElement('section');
    right.className = 'recite-print-col';
    const rh = document.createElement('h2');
    rh.textContent = kindLabel(selectedKey);
    right.appendChild(rh);
    item.groups.forEach(g => {
      if (item.groups.length > 1){
        const dh = document.createElement('h3');
        dh.className = 'recite-print-deck';
        dh.innerHTML = g.title;
        right.appendChild(dh);
      }
      (g.points || []).forEach(pt => {
        const row = document.createElement('div');
        row.className = 'recite-print-point';
        const box = document.createElement('span');
        box.className = 'recite-print-box';
        box.setAttribute('role', 'checkbox');
        box.setAttribute('aria-checked', pt.checked ? 'true' : 'false');
        if (pt.checked){
          box.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.2 6.3 L4.7 8.8 L9.8 3.2" fill="none" stroke="#2b2118" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        }
        const span = document.createElement('div');
        span.innerHTML = typeof pt === 'string' ? pt : pt.text;
        row.appendChild(box);
        row.appendChild(span);
        right.appendChild(row);
      });
    });
    cols.appendChild(left);
    cols.appendChild(right);
    printSheet.appendChild(head);
    printSheet.appendChild(cols);
    printSheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('recite-printing');
    return true;
  }

  if (printBtn) printBtn.addEventListener('click', () => {
    if (!preparePrint()) return;
    window.print();
  });
  window.addEventListener('beforeprint', () => {
    if (!overlay.hidden) preparePrint();
  });
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('recite-printing');
    if (printSheet) printSheet.setAttribute('aria-hidden', 'true');
  });

  seeBtn.addEventListener('click', () => {
    const item = currentItem();
    if (item && item.locked && modelVisible(item)){
      commitText();
      modelHiddenKeys.add(selectedKey);
      save();
      paint();
      text.focus();
      return;
    }
    if (item && item.locked){
      item.text = text.value;item.editedAt=Date.now();
      if (item.record) item.record = { text: item.text, revealedAt: item.revealedAt, groups: item.groups };
      modelHiddenKeys.delete(selectedKey);
      clearTimeout(saveTimer);
      save();
      markSaved(true);
      paint();
      return;
    }
    const live = liveGroups(selectedKey);
    if (!item || item.locked || !live) return;
    const need = minimumFor(selectedKey, live);
    const have = reciteWordCount(text.value);
    if (have < need){
      if (showMsg){
        showMsg.textContent = "Your recitation is too short to continue.";
        showMsg.hidden = false;
      }
      text.focus();
      return;
    }
    if (showMsg) showMsg.hidden = true;
    item.text = text.value;item.editedAt=Date.now();
    item.groups = live.map(g => ({
      deck: g.deck,
      title: g.title,
      points: g.points.map(t => ({ text: t, checked: false }))
    }));
    item.locked = true;
    item.revealedAt = Date.now();
    if (isBriefKey(selectedKey)){
      /* Brief Outline is optional: it keeps its own attempt and opens nothing. */
      item.record = { text: item.text, revealedAt: item.revealedAt, groups: item.groups };
      clearTimeout(saveTimer);
      save();
      paint();
      return;
    }
    if (isQuickKey(selectedKey)){
      /* Quick and Full share one schedule, on the deck's own item: the latest recitation of either kind sets it. */
      item.record = { text: item.text, revealedAt: item.revealedAt, groups: item.groups };
      const host = ensureItem(baseId(selectedKey));
      if (host.lastRecitedAt) host.intervalStage = Math.min((host.intervalStage || 0) + 1, RECITE_AFTER_DAYS.length - 1);
      else host.intervalStage = 0;
      host.lastRecitedAt = item.revealedAt;
      host.lastKind = 'quick';
      clearTimeout(saveTimer);
      save();
      paint();
      if (doneBtn && !doneBtn.hidden) doneBtn.focus();
      return;
    }
    if (item.lastRecitedAt) item.intervalStage = Math.min((item.intervalStage || 0) + 1, RECITE_AFTER_DAYS.length - 1);
    else item.intervalStage = 0;
    item.lastRecitedAt = item.revealedAt;
    if (hasQuick(selectedKey)){ item.lastKind = 'full'; item.fullDoneAt = item.revealedAt; }
    item.record = { text: item.text, revealedAt: item.revealedAt, groups: item.groups };
    clearTimeout(saveTimer);
    save();
    paint();
  });

  if (doneBtn) doneBtn.addEventListener('click', () => {
    if (!isQuickKey(selectedKey)) return;
    const id = baseId(selectedKey);
    const item = currentItem();
    if (!item || !item.locked) return;
    const host = ensureItem(id);
    if (!host.quickDoneAt) host.quickDoneAt = Date.now();
    clearTimeout(saveTimer);
    save();
    /* Done unlocks Mastery in the chooser; the tablet stays on the revealed Full Study. */
    justOpened = selectedKey;
    renderMenu(true);
    paint();
    if (kindMastery && !kindMastery.disabled) kindMastery.focus();
    else menuBtn.focus();
  });

  if (kindInitial) kindInitial.addEventListener('click', () => {
    const id = selectedKey ? baseId(selectedKey) : '';
    if (!id) return;
    if (isQuickKey(selectedKey)){
      const item = currentItem();
      if (item && item.locked && modelHiddenKeys.has(selectedKey)){
        modelHiddenKeys.delete(selectedKey);
        paint();
      }
      return;
    }
    choose('quick:' + id, true);
  });
  if (kindBrief) kindBrief.addEventListener('click', () => {
    const id = selectedKey ? baseId(selectedKey) : '';
    if (!id || !hasBrief(id)) return;
    if (isBriefKey(selectedKey)){
      const item = currentItem();
      if (item && item.locked && modelHiddenKeys.has(selectedKey)){
        modelHiddenKeys.delete(selectedKey);
        paint();
      }
      return;
    }
    choose('brief:' + id, true);
  });
  if (kindMastery) kindMastery.addEventListener('click', () => {
    const id = selectedKey ? baseId(selectedKey) : '';
    if (!id || !quickDone(id)) return;
    if (!isSubKey(selectedKey) && selectedKey === id){
      const item = currentItem();
      if (item && item.locked && modelHiddenKeys.has(selectedKey)){
        modelHiddenKeys.delete(selectedKey);
        paint();
      }
      return;
    }
    choose(id, true);
  });

  /* "Start a new recitation" asks in the tablet's own window, in the colors and faces of the page, not in the browser's
     system dialog (Timothy, 16 Nov 2026). Escape or a click outside cancels, Enter confirms, and the keyboard starts on Cancel. */
  let confirmBox = null, confirmThen = null, confirmFrom = null;
  function closeConfirm(ok){
    if (!confirmBox || confirmBox.hidden) return;
    confirmBox.hidden = true;
    const then = confirmThen, from = confirmFrom;
    confirmThen = null; confirmFrom = null;
    if (!ok && from && !overlay.hidden && document.contains(from)) from.focus();
    if (then) then(ok);
  }
  function askConfirm(question, detail, okLabel, then){
    if (!confirmBox){
      confirmBox = document.createElement('div');
      confirmBox.className = 'recite-confirm';
      confirmBox.hidden = true;
      confirmBox.innerHTML = '<div class="recite-confirm-box" role="alertdialog" aria-modal="true"'
        + ' aria-labelledby="recite-confirm-q" aria-describedby="recite-confirm-d">'
        + '<p class="recite-confirm-q" id="recite-confirm-q"></p>'
        + '<p class="recite-confirm-d" id="recite-confirm-d"></p>'
        + '<div class="recite-confirm-btns">'
        + '<button type="button" class="btn" data-act="cancel">Cancel</button>'
        + '<button type="button" class="btn primary" data-act="ok"></button>'
        + '</div></div>';
      /* Inside the tablet's panel, so its buttons take the tablet's own button style. */
      (overlay.querySelector('.recite-panel') || overlay).appendChild(confirmBox);
      confirmBox.addEventListener('click', e => {
        if (e.target === confirmBox){ closeConfirm(false); return; }
        const b = e.target.closest && e.target.closest('button[data-act]');
        if (b) closeConfirm(b.dataset.act === 'ok');
      });
      /* Capture, so the tablet's own Escape (which closes the tablet) does not also run. */
      document.addEventListener('keydown', e => {
        if (!confirmBox || confirmBox.hidden) return;
        if (e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); closeConfirm(false); return; }
        if (e.key === 'Enter'){ e.preventDefault(); e.stopPropagation(); if (!e.repeat) closeConfirm(true); return; }
        if (e.key === 'Tab'){
          const bs = confirmBox.querySelectorAll('button');
          const first = bs[0], last = bs[bs.length - 1];
          if (!confirmBox.contains(document.activeElement)){ e.preventDefault(); first.focus(); }
          else if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
        }
      }, true);
    }
    confirmBox.querySelector('.recite-confirm-q').textContent = question;
    confirmBox.querySelector('.recite-confirm-d').textContent = detail;
    confirmBox.querySelector('[data-act="ok"]').textContent = okLabel;
    confirmThen = then;
    confirmFrom = document.activeElement;
    confirmBox.hidden = false;
    confirmBox.querySelector('[data-act="cancel"]').focus();
  }

  newBtn.addEventListener('click', () => {
    const item = currentItem();
    if (!item || !item.locked) return;
    askConfirm('Start a new recitation?', 'The writing will be cleared.', 'Start a new recitation', ok => {
      if (!ok) return;
      archiveRecord(item);
      item.text = '';
      item.locked = false;
      modelHiddenKeys.delete(selectedKey);
      item.revealedAt = null;
      item.groups = null;
      save();
      paint();
      text.focus();
    });
  });

  full.addEventListener('change', e => {
    const box = e.target;
    if (!box || box.type !== 'checkbox') return;
    const item = currentItem();
    if (!item || !item.groups) return;
    const g = Number(box.dataset.g), p = Number(box.dataset.p);
    if (!item.groups[g] || !item.groups[g].points[p]) return;
    item.groups[g].points[p].checked = box.checked;
    // After a reload, record.groups is a copy. Point it at the live boxes so a later print matches.
    if (item.locked) item.record = { text: item.text, revealedAt: item.revealedAt, groups: item.groups };
    save();
  });


  /* Lesson list: as wide as the longest title, with a cap and ellipsis, so it no longer
     stretches to the kind buttons. Print and Start a new recitation sit on that
     freed line; when the line is crowded they fold into Options. The Show / Hide button
     and the kind buttons stay on the line. (Timothy, 27 Nov 2026) */
  const toolsRow = document.getElementById('recite-tools-row') || document.querySelector('.recite-tools-row') || document.querySelector('.recite-tools');
  const optionsWrap = document.getElementById('recite-options');
  const optionsBtn = document.getElementById('recite-options-btn');
  const optionsList = document.getElementById('recite-options-list');

  function closeOptions(){
    if (!optionsList || !optionsBtn) return;
    optionsList.hidden = true;
    optionsBtn.setAttribute('aria-expanded', 'false');
  }

  function secondaryButtons(){
    /* Print, New, and Done fold into Options when the line is crowded.
       Brief Outline / Full Study / Mastery / Hide stay on the line. */
    return [past, printBtn, newBtn].filter(Boolean);
  }

  function syncOptionsMenu(){
    if (!optionsList) return;
    optionsList.replaceChildren();
    /* On a phone held upright the boxed "?" gives way, and "What is recitation?" is the first entry here. */
    if (desc && overlay.classList.contains('is-phone') && !overlay.classList.contains('is-land')){
      const help = document.createElement('button');
      help.type = 'button'; help.className = 'recite-options-item'; help.setAttribute('role', 'menuitem');
      help.textContent = 'What is recitation?';
      help.addEventListener('click', () => { closeOptions(); desc.open = true; });
      optionsList.appendChild(help);
    }
    secondaryButtons().forEach(btn => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'recite-options-item';
      item.setAttribute('role', 'menuitem');
      item.textContent = (btn.textContent || '').replace(/\s+/g, ' ').trim();
      const available = !btn.hidden && !btn.disabled;
      item.disabled = !available;
      item.setAttribute('aria-disabled', available ? 'false' : 'true');
      item.addEventListener('click', () => {
        if (item.disabled) return;
        closeOptions();
        btn.click();
      });
      optionsList.appendChild(item);
    });
  }

  function measureLongestTitle(){
    const names = [];
    if (menuLabel) names.push((menuLabel.textContent || '').trim());
    if (menuList) menuList.querySelectorAll('.recite-opt-name').forEach(n => names.push((n.textContent || '').trim()));
    if (!names.length) names.push('Choose a deck');
    const probe = document.createElement('span');
    const cs = menuBtn ? getComputedStyle(menuBtn) : null;
    probe.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;pointer-events:none;';
    if (cs){
      probe.style.fontFamily = cs.fontFamily;
      probe.style.fontSize = cs.fontSize;
      probe.style.fontWeight = cs.fontWeight;
      probe.style.letterSpacing = cs.letterSpacing;
      probe.style.fontStyle = cs.fontStyle;
    }
    document.body.appendChild(probe);
    let longest = 0;
    names.forEach(t => { probe.textContent = t; longest = Math.max(longest, probe.offsetWidth); });
    probe.remove();
    const btnCs = menuBtn ? getComputedStyle(menuBtn) : null;
    let chrome = 28;
    if (btnCs){
      chrome = (parseFloat(btnCs.paddingLeft) || 0) + (parseFloat(btnCs.paddingRight) || 0)
        + (parseFloat(btnCs.borderLeftWidth) || 0) + (parseFloat(btnCs.borderRightWidth) || 0);
    }
    const caret = (menuBtn && menuBtn.querySelector('.recite-caret')) ? menuBtn.querySelector('.recite-caret').offsetWidth : 18;
    const gap = 12;
    return longest + chrome + caret + gap + 2;
  }

  function rowLimitRight(row){
    const panel = row.closest('.recite-panel');
    if (panel){
      const cs = getComputedStyle(panel);
      return panel.getBoundingClientRect().right - (parseFloat(cs.paddingRight) || 0);
    }
    return row.getBoundingClientRect().right;
  }
  function rowOverflows(row){
    if (!row) return false;
    const box = row.getBoundingClientRect();
    if (box.width < 8) return false;
    const kids = [...row.children].filter(el => el.offsetParent && !el.hidden);
    if (!kids.length) return false;
    const right = Math.max(...kids.map(el => el.getBoundingClientRect().right));
    return right > rowLimitRight(row) + 1;
  }

  function naturalWidth(el){
    if (!el || el.hidden) return 0;
    const prevMin = el.style.minWidth, prevFlex = el.style.flex;
    el.style.minWidth = 'max-content';
    el.style.flex = '0 0 auto';
    const w = el.getBoundingClientRect().width;
    el.style.minWidth = prevMin;
    el.style.flex = prevFlex;
    return w;
  }

  function reserveWidth(row, extra){
    if (!row) return 0;
    if (extra === 'stacked') return 0;
    let w = 0, n = 0;
    [...row.children].forEach(el => {
      if (el === picker || el.hidden) return;
      if (el.classList && el.classList.contains('recite-in-options')) return;
      if (el.id === 'recite-options' && extra === 'expanded') return;
      const cw = naturalWidth(el);
      if (cw){ w += cw; n += 1; }
    });
    const gap = parseFloat(getComputedStyle(row).columnGap || getComputedStyle(row).gap) || 10;
    return w + gap * (n + 1);
  }

  function anySecondaryVisible(){
    return secondaryButtons().some(btn => !btn.hidden);
  }

  function applyPickerSize(row, needed, minW, maxPref, extra){
    const rowW = Math.max(0, rowLimitRight(row) - row.getBoundingClientRect().left);
    const reserve = reserveWidth(row, extra);
    const cap = Math.max(minW, Math.min(maxPref, rowW ? Math.max(minW, rowW - reserve) : maxPref));
    const w = Math.min(cap, Math.max(minW, needed));
    picker.style.width = Math.round(w) + 'px';
    picker.style.maxWidth = Math.round(cap) + 'px';
    return { w, cap, reserve, rowW };
  }

  /* The chooser is as wide as its longest title, up to 22em, and gives way when the line is crowded; on a narrow
     screen it opens beneath the line instead (see the end of this file). */
  function layoutTabletTools(){
    if (!picker || !overlay || overlay.hidden) return;
    if (optionsWrap) optionsWrap.hidden = false;
    secondaryButtons().forEach(btn => btn.classList.add('recite-in-options'));
    if (overlay.classList.contains('is-compact')){ picker.style.width = ''; picker.style.maxWidth = ''; return; }
    const fontSize = (menuBtn && parseFloat(getComputedStyle(menuBtn).fontSize)) || 16;
    picker.style.width = Math.round(Math.min(measureLongestTitle(), 22 * fontSize)) + 'px';
    picker.style.maxWidth = '';
  }

  if (optionsBtn && optionsList){
    optionsBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = optionsList.hidden;
      if (open) closeMenu();
      optionsList.hidden = !open;
      optionsBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) syncOptionsMenu();
    });
  }
  if (typeof ResizeObserver === 'function' && toolsRow){
    const ro = new ResizeObserver(() => { if (!overlay.hidden) layoutTabletTools(); });
    ro.observe(toolsRow);
  }
  window.addEventListener('resize', () => { if (!overlay.hidden) layoutTabletTools(); });

  /* ---------- One line of controls, and the tablet on a phone (Timothy, 12 Dec 2026) ----------
     The top line holds everything: the title, a boxed "?" that opens "What is recitation?", the deck chooser with
     Brief Outline / Full Study / Mastery, Done when it applies, Show with a caret that opens the rest (Past recitations,
     Print, Start a new recitation), Saved, and a boxed × to close.  As in the Recitation Tablet of Elementa.
     On a phone (either way round) the tablet covers the whole screen with a dark edge, and the page's own controls
     are hidden behind it.  One short button names the deck and the kind and opens the chooser beneath the line.
     With the keyboard up, the tablet shrinks to the part of the screen that is still visible. */
  const topLine = overlay.querySelector('.recite-top');
  const closeBtnEl = document.getElementById('recite-close');
  const actionsEl = document.getElementById('recite-actions');
  const split = document.createElement('div');
  split.className = 'recite-split';
  const ctlBtn = document.createElement('button');
  ctlBtn.type = 'button'; ctlBtn.className = 'recite-menu-btn recite-ctl-btn'; ctlBtn.id = 'recite-ctl-btn';
  ctlBtn.setAttribute('aria-expanded', 'false'); ctlBtn.setAttribute('aria-controls', 'recite-tools-row');
  ctlBtn.innerHTML = '<span class="recite-ctl-label" id="recite-ctl-label">Choose a deck</span><span class="recite-caret" aria-hidden="true">▾</span>';
  if (topLine && toolsRow && closeBtnEl){
    const savedNow = document.getElementById('recite-saved');
    topLine.insertBefore(ctlBtn, savedNow || closeBtnEl);
    topLine.insertBefore(toolsRow, savedNow || closeBtnEl);
    if (doneBtn) topLine.insertBefore(doneBtn, savedNow || closeBtnEl);
    topLine.insertBefore(split, savedNow || closeBtnEl);
    split.appendChild(seeBtn);
    if (optionsWrap) split.appendChild(optionsWrap);
    if (actionsEl) actionsEl.hidden = true;
    closeBtnEl.classList.add('recite-x');
    closeBtnEl.setAttribute('aria-label', 'Close'); closeBtnEl.title = 'Close';
    closeBtnEl.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  }
  if (optionsBtn){
    optionsBtn.innerHTML = '<span aria-hidden="true">▾</span>';
    optionsBtn.setAttribute('aria-label', 'More: past recitations, print, start a new recitation');
    optionsBtn.title = 'More: past recitations, print, start a new recitation';
  }
  if (desc){
    const sum = desc.querySelector('summary');
    if (sum){ sum.setAttribute('aria-label', 'What is recitation?'); sum.title = 'What is recitation?'; }
  }
  past.classList.add('recite-in-options');

  const phoneMQ = root.matchMedia ? root.matchMedia('(max-width:700px), (max-height:520px)') : null;
  const compactMQ = root.matchMedia ? root.matchMedia('(max-width:820px), (max-height:520px)') : null;
  const isPhone = () => overlay.classList.contains('is-phone');
  function fitViewport(){
    const vv = root.visualViewport;
    if (!overlay.hidden && vv && isPhone()){
      overlay.style.top = vv.offsetTop + 'px'; overlay.style.bottom = 'auto'; overlay.style.height = vv.height + 'px';
    } else { overlay.style.top = overlay.style.bottom = overlay.style.height = ''; }
  }
  function syncPhone(){
    const ph = !!(phoneMQ && phoneMQ.matches);
    overlay.classList.toggle('is-phone', ph);
    overlay.classList.toggle('is-compact', !!(compactMQ && compactMQ.matches));
    overlay.classList.toggle('is-land', ph && root.innerWidth > root.innerHeight);
    document.body.classList.toggle('recite-phone', ph);
    fitViewport();
    if (!overlay.hidden) layoutTabletTools();
  }
  function setCtl(open){
    if (!topLine) return;
    topLine.classList.toggle('ctl-open', !!open);
    ctlBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function paintCtl(){
    const lab = document.getElementById('recite-ctl-label');
    if (!lab) return;
    const tmp = document.createElement('span'); tmp.innerHTML = menuLabel.innerHTML;
    let s = (tmp.textContent || '').replace(/\s+/g, ' ').trim() || 'Choose a deck';
    if (selectedKey && kindBox && !kindBox.hidden) s += ' · ' + ({ 'Brief Outline': 'Brief', 'Full Study': 'Full', 'Mastery': 'Mastery' })[kindLabel(selectedKey)];
    lab.textContent = s;
    ctlBtn.title = s;
    if (!selectedKey && overlay.classList.contains('is-compact')) setCtl(true);
  }
  ctlBtn.addEventListener('click', e => { e.stopPropagation(); closeMenu(); closeOptions(); setCtl(!topLine.classList.contains('ctl-open')); });
  /* choosing a deck or a kind folds the chooser away on a phone */
  menuList.addEventListener('click', e => { if (overlay.classList.contains('is-compact') && selectedKey && e.target.closest('.recite-opt')) setTimeout(() => setCtl(false), 0); });
  if (kindBox) kindBox.addEventListener('click', e => { if (overlay.classList.contains('is-compact') && e.target.closest('button')) setTimeout(() => setCtl(false), 0); });
  document.addEventListener('pointerdown', e => {
    if (overlay.hidden || !topLine || !topLine.classList.contains('ctl-open') || !selectedKey) return;
    if (!e.target.closest('#recite-tools-row, #recite-ctl-btn')) setCtl(false);
  }, true);
  text.addEventListener('focus', () => overlay.classList.add('is-typing'));
  text.addEventListener('blur', () => overlay.classList.remove('is-typing'));
  if (phoneMQ){ if (phoneMQ.addEventListener) phoneMQ.addEventListener('change', syncPhone); else if (phoneMQ.addListener) phoneMQ.addListener(syncPhone); }
  root.addEventListener('resize', syncPhone);
  root.addEventListener('orientationchange', () => setTimeout(syncPhone, 120));
  if (root.visualViewport){ root.visualViewport.addEventListener('resize', fitViewport); root.visualViewport.addEventListener('scroll', fitViewport); }
  new MutationObserver(() => { if (!overlay.hidden){ syncPhone(); paintCtl(); } else { setCtl(false); fitViewport(); } })
    .observe(overlay, { attributes: true, attributeFilter: ['hidden'] });
  new MutationObserver(paintCtl).observe(menuLabel, { childList: true, characterData: true, subtree: true });
  if (kindBox) new MutationObserver(paintCtl).observe(kindBox, { attributes: true, subtree: true, attributeFilter: ['hidden', 'aria-pressed'] });
  syncPhone();

  renderReciteReminder();
})();
