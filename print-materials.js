'use strict';
/* Print study decks and exercises (Dec 2026). The same file is used in Ars Logica, Ars Grammatica,
   Ars Rhetorica and Elementa; each course supplies an adapter:

   PrintMaterials.init({
     app: 'Ars Logica',                       // title on the printed pages
     mounts: [element, ...],                  // a button is placed after each (under Course settings; the course page)
     catalog: () => ({                        // called each time the screen opens
       directed: boolean,                     // true on the directed course of study
       levels: [{v, label}] | null, level,    // exercise levels, if the course has them
       decks: [{ group, title, open, load: async () => ({ cards: [{ html, src }],
                                                          questions: [{ prompt, options, correct, explain, space? }] }) }],
       exercises: [{ group, title, open, draw: async (n, level) => [{ instr, stem, body, key, explain }] }]
     })
   });

   Optional wording and hooks, for a course whose materials are not study decks (Elementa):
     title, buttonText, subtitle, deckHeading (the list), deckSheet (the printed sheet), questionsLabel
     (null: no study-question choice), studyQHeading, countLabel (null: no count field), levelLabel, multiLevels (true: the levels are
     checkboxes, several may be chosen, and draw receives an array of the chosen values in list order),
     exNote, delegate (a selector: any button matching it opens the screen, for pages drawn again and
     again), beforePrint and afterPrint (called around printing, e.g. to set the light theme).

   Only items with open === true are listed. On the directed course an item is open when it has been
   studied or is open now; in Free Practice every item is open.

   The printed pages: the chosen study decks (with their study questions, every form, if asked), then the
   exercises without answers, then on a new page the answers and explanations of both. Every page carries
   "Studium Institute · © 2026 Timothy Kearns" in light type at the foot. */
(function () {
  const COPY = 'Studium Institute · © 2026 Timothy Kearns';
  const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
  let cfg = null, cat = null, root = null, prevScroll = 0;

  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const plain = html => { const d = document.createElement('div'); d.innerHTML = String(html == null ? '' : html); return (d.textContent || '').replace(/\s+/g, ' ').trim(); };

  const CSS = `
#pm-root{position:fixed; inset:0; z-index:2147483000; overflow:auto; background:var(--paper, #f6f0e1); color:var(--ink, #2b2118);
  font-family:var(--text, Georgia, serif); -webkit-overflow-scrolling:touch}
#pm-root[hidden], #pm-root [hidden]{display:none !important}
#pm-controls{max-width:760px; margin:0 auto; padding:28px 20px 40px}
#pm-controls .pm-back{font:inherit; font-size:16px; background:none; border:0; color:var(--accent, #6b4a2b); cursor:pointer; padding:8px 0; min-height:44px}
#pm-controls h1{font-family:var(--display, Georgia, serif); font-weight:400; font-size:40px; line-height:1.15; text-align:center; margin:10px 0 8px}
#pm-controls .pm-sub{text-align:center; font-style:italic; color:var(--ink-soft, #5a4a38); margin:0 0 26px; font-size:17px}
#pm-controls h2{font-family:var(--text, Georgia, serif); font-weight:400; font-variant:small-caps; letter-spacing:.04em; font-size:20px;
  color:var(--ink-soft, #5a4a38); margin:30px 0 8px; border-bottom:1px solid var(--frame, #d3c29c); padding-bottom:4px}
#pm-controls .pm-note{font-size:15.5px; color:var(--ink-soft, #5a4a38); margin:4px 0 10px; line-height:1.5}
#pm-controls .pm-mini{display:flex; gap:8px; flex-wrap:wrap; margin:6px 0 8px}
#pm-controls .pm-mini button, #pm-controls .pm-btn{font:inherit; font-size:15px; background:transparent; color:var(--ink, #2b2118);
  border:1px solid var(--frame, #d3c29c); padding:6px 14px; cursor:pointer; min-height:40px}
#pm-controls .pm-mini button:hover, #pm-controls .pm-btn:hover{background:var(--hover, #ede4cf)}
#pm-controls .pm-list{border:1px solid var(--frame, #d3c29c); max-height:min(46vh, 440px); overflow:auto; padding:4px 10px; background:var(--card, transparent)}
#pm-controls .pm-grp{font-variant:small-caps; letter-spacing:.04em; color:var(--accent, #6b4a2b); font-size:15.5px; margin:12px 0 2px}
#pm-controls label.pm-row{display:flex; gap:10px; align-items:flex-start; padding:6px 2px; cursor:pointer; font-size:16.5px; line-height:1.4}
#pm-controls label.pm-row input{margin-top:4px; width:18px; height:18px; flex:none; accent-color:var(--accent, #6b4a2b)}
#pm-controls label.pm-opt{display:flex; gap:10px; align-items:flex-start; margin:10px 0 0; font-size:16.5px; cursor:pointer}
#pm-controls label.pm-opt input{margin-top:4px; width:18px; height:18px; flex:none; accent-color:var(--accent, #6b4a2b)}
#pm-controls .pm-fields{display:flex; gap:18px; flex-wrap:wrap; margin:12px 0 0}
#pm-controls .pm-fields label{display:flex; flex-direction:column; gap:4px; font-size:15px; color:var(--ink-soft, #5a4a38)}
#pm-controls .pm-fields select, #pm-controls .pm-fields input{font:inherit; font-size:16px; padding:6px 8px; border:1px solid var(--frame, #d3c29c);
  background:var(--panel2, #fbf6e8); color:var(--ink, #2b2118); min-height:40px}
#pm-controls .pm-fields input{width:90px}
#pm-controls .pm-go{display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin:30px 0 0}
#pm-controls .pm-print{font:inherit; font-size:17px; background:transparent; color:var(--ink, #2b2118); border:1px solid var(--ink, #2b2118);
  padding:10px 22px; cursor:pointer; min-height:48px}
#pm-controls .pm-print:hover{background:var(--hover, #ede4cf)}
#pm-controls .pm-status{font-size:15px; color:var(--ink-soft, #5a4a38)}
#pm-controls .pm-status.err{color:var(--wine, #7b2d26)}
#pm-controls .pm-empty{font-style:italic; color:var(--ink-soft, #5a4a38); padding:8px 2px}
#pm-paper{display:none; max-width:800px; margin:0 auto 60px; background:#fff; color:#111; padding:40px 48px;
  font-family:Georgia, 'Times New Roman', serif; font-size:14.5px; line-height:1.5; box-shadow:0 4px 24px rgba(0,0,0,.15)}
/* the pages are prepared off screen: they are seen only in the print dialog, and cleared after it closes */
@media screen{ #pm-paper.show{display:block; position:absolute; left:-10000px; top:0; width:800px; visibility:hidden} }
#pm-paper *{color:inherit}
#pm-paper .pm-title{font-family:var(--display, Georgia, serif); font-weight:400; font-size:26px; margin:0 0 2px; line-height:1.2}
#pm-paper .pm-meta{font-size:12.5px; color:#555; margin:0 0 14px}
#pm-paper .pm-deck{margin:0 0 26px}
#pm-paper .pm-deck + .pm-deck{border-top:1px solid #ccc; padding-top:18px}
#pm-paper h2.pm-dt{font-family:var(--display, Georgia, serif); font-weight:400; font-size:21px; margin:0 0 10px; line-height:1.25}
#pm-paper h3.pm-sq{font-weight:400; font-variant:small-caps; letter-spacing:.04em; font-size:15.5px; margin:16px 0 8px; color:#333}
#pm-paper h3.pm-set{font-weight:400; font-variant:small-caps; letter-spacing:.04em; font-size:15.5px; margin:18px 0 8px; color:#333;
  border-bottom:1px solid #999; padding-bottom:2px; break-after:avoid; page-break-after:avoid}
#pm-paper .pm-card{margin:0 0 12px; break-inside:auto}
#pm-paper .pm-card p{margin:0 0 8px}
#pm-paper .pm-src{font-size:11.5px; color:#666; margin:2px 0 8px; font-style:italic}
#pm-paper img, #pm-paper svg{max-width:100%; height:auto}
#pm-paper button, #pm-paper input, #pm-paper .no-print, #pm-paper [data-noprint]{display:none !important}
#pm-paper ol.pm-qs, #pm-paper ol.pm-keys{margin:0; padding:0; list-style:none}
#pm-paper li.pm-q, #pm-paper li.pm-k{position:relative; padding-left:32px; margin:0 0 14px; break-inside:avoid; page-break-inside:avoid}
#pm-paper li.pm-q > .pm-n, #pm-paper li.pm-k > .pm-n{position:absolute; left:0; top:0; font-weight:700}
#pm-paper .pm-instr{font-style:italic; font-size:13px; color:#444; margin-bottom:3px}
#pm-paper ol.pm-ch, #pm-paper ol.ch{margin:4px 0 0; padding:0; list-style:none; counter-reset:pmch}
#pm-paper ol.pm-ch > li, #pm-paper ol.ch > li{counter-increment:pmch; position:relative; padding-left:28px; margin:1px 0}
#pm-paper ol.pm-ch > li::before, #pm-paper ol.ch > li::before{content:"(" counter(pmch, lower-alpha) ")"; position:absolute; left:0; color:#333}
#pm-paper .pm-k .pm-ka{font-weight:700}
#pm-paper .pm-k .pm-kx, #pm-paper .kx{font-size:13px; color:#333; margin-top:3px}
#pm-paper .pm-namerow{display:flex; gap:24px; font-size:13px; margin:0 0 16px}
#pm-paper .pm-namerow span{flex:1; border-bottom:1px solid #444; padding-bottom:2px}
#pm-paper .pm-namerow span.sm{flex:0 0 160px}
#pm-paper .ansline{border-bottom:1px solid #555; height:22px; margin:8px 40px 2px 0}
#pm-paper .work{border:1px dashed #bbb; margin:8px 0 0; height:110px; -webkit-print-color-adjust:exact; print-color-adjust:exact;
  background:repeating-linear-gradient(180deg, transparent, transparent 25px, #e2e2e2 25px, #e2e2e2 26px)}
#pm-paper .work.s1{height:72px} #pm-paper .work.s2{height:120px} #pm-paper .work.s3, #pm-paper .work.tall{height:180px}
#pm-paper .argblock{padding-left:12px; border-left:3px solid #bbb; margin-bottom:5px}
#pm-paper .therefore{margin-right:4px}
#pm-paper .qrule{font-size:12.5px; color:#555; margin-bottom:6px; padding:6px 10px; background:#f7f4ea; -webkit-print-color-adjust:exact; print-color-adjust:exact}
#pm-paper .qpass, #pm-paper .qz-passage{margin:4px 0 6px; padding-left:12px; border-left:3px solid #bbb}
#pm-paper .qsrc, #pm-paper .qz-src{font-size:12px; color:#555; font-style:italic; margin:0 0 6px}
#pm-paper .blank-venn, #pm-paper .venn{display:block; max-width:230px; width:100%; margin:6px 0}
#pm-paper .qz-tokens{font-size:15px; margin:4px 0; line-height:1.9}
#pm-paper .qz-blank{display:inline-block; width:44px; border-bottom:1px solid #555; margin-right:6px}
#pm-paper ul.qz-entries, #pm-paper ul.qz-parse{list-style:none; padding:0; margin:6px 0 0}
#pm-paper ul.qz-parse li{display:flex; gap:10px}
#pm-paper ul.qz-parse .qz-line{flex:1; border-bottom:1px solid #777}
#pm-paper .qz-bins span{margin-right:14px}
#pm-paper h2.pm-dt, #pm-paper h3.pm-sq{break-after:avoid; page-break-after:avoid}
#pm-paper .q-prompt, #pm-paper .qprompt, #pm-paper .qstem, #pm-paper .directions{font-size:inherit !important; line-height:inherit !important; font-family:inherit !important; margin:0 0 4px}
#pm-paper ol.ch > li, #pm-paper ol.pm-ch > li{font-size:inherit !important; font-family:inherit !important; line-height:1.45}
#pm-paper ol.ch > li::before, #pm-paper ol.pm-ch > li::before{font-family:inherit !important; font-size:inherit !important}
#pm-paper .pm-foot{display:none}
#pm-paper .pm-break{break-before:page; page-break-before:always}
@media screen{ #pm-paper .pm-sheet + .pm-sheet{margin-top:40px; padding-top:30px; border-top:4px double #bbb} }
@media (max-width:600px){
  #pm-controls h1{font-size:30px}
  #pm-paper{padding:22px 16px}
}
@media print{
  @page{margin:0.6in 0.65in 0.8in}
  html, body{background:#fff !important; height:auto !important; overflow:visible !important}
  body.pm-printing > *:not(#pm-root){display:none !important}
  body.pm-printing #pm-root{position:static !important; overflow:visible !important; background:#fff !important}
  body.pm-printing #pm-controls{display:none !important}
  body.pm-printing #pm-paper{display:block !important; position:static !important; visibility:visible !important; width:auto !important; box-shadow:none; margin:0; padding:0; max-width:none}
  body.pm-printing #pm-paper .pm-foot{display:block; position:fixed; left:0; right:0; bottom:-0.5in; text-align:center;
    font-family:var(--text, Georgia, serif); font-weight:300; font-size:9.5pt; color:#999; letter-spacing:.02em}
}`;

  function ensureStyle() {
    if (document.getElementById('pm-style')) return;
    const st = document.createElement('style');
    st.id = 'pm-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function rowsHtml(list, kind) {
    let html = '', grp = null;
    list.forEach((it, k) => {
      if (it.group !== grp) { grp = it.group; if (grp) html += `<div class="pm-grp">${grp}</div>`; }
      html += `<label class="pm-row"><input type="checkbox" data-kind="${kind}" data-k="${k}"><span>${it.title}${it.sub ? ` <span style="color:var(--ink-soft,#5a4a38);font-size:14px">· ${it.sub}</span>` : ''}</span></label>`;
    });
    return html || `<p class="pm-empty">Nothing is open yet.</p>`;
  }

  let W = null;
  function words() {
    const d = {
      title: 'Print Study Decks and Exercises',
      buttonText: 'Print study decks and exercises',
      subtitle: null,
      deckHeading: 'Study decks',
      deckSheet: 'Study Decks',
      questionsLabel: 'Include the study questions (every form of each question), with their answers',
      studyQHeading: 'Study questions',
      countLabel: 'Questions from each set',
      levelLabel: 'Level',
      exNote: 'The questions are printed first, without answers. The answers and explanations follow on a separate page.'
    };
    Object.keys(d).forEach(k => { if (k in cfg) d[k] = cfg[k]; });
    return d;
  }

  function build() {
    ensureStyle();
    root = document.createElement('div');
    root.id = 'pm-root';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'pm-h1');
    root.innerHTML = `<div id="pm-controls">
      <button type="button" class="pm-back" id="pm-back">⟵ Return to ${esc(cfg.app)}</button>
      <h1 id="pm-h1">${esc(W.title)}</h1>
      <p class="pm-sub" id="pm-sub"></p>
      <section id="pm-decks-sec">
        <h2>${esc(W.deckHeading)}</h2>
        <div class="pm-mini"><button type="button" data-all="deck">Select all</button><button type="button" data-none="deck">Clear</button></div>
        <div class="pm-list" id="pm-decks"></div>
        <label class="pm-opt" id="pm-withq-wrap"${W.questionsLabel ? '' : ' hidden'}><input type="checkbox" id="pm-withq"${W.questionsLabel ? ' checked' : ''}><span>${esc(W.questionsLabel || '')}</span></label>
      </section>
      <section id="pm-ex-sec">
        <h2>Exercises</h2>
        <p class="pm-note">${esc(W.exNote)}</p>
        <div class="pm-mini"><button type="button" data-all="ex">Select all</button><button type="button" data-none="ex">Clear</button></div>
        <div class="pm-list" id="pm-ex"></div>
        <div class="pm-fields">
          <label${W.countLabel ? '' : ' hidden'}>${esc(W.countLabel || '')}<input type="number" id="pm-n" min="1" max="40" value="10"></label>
          <label id="pm-level-wrap">${esc(W.levelLabel)}<select id="pm-level"></select></label>
        </div>
        <div id="pm-levels-multi" hidden><div class="pm-grp">${esc(W.levelLabel)}</div>
          <div class="pm-mini"><button type="button" data-all="lvl">Select all</button><button type="button" data-none="lvl">Clear</button></div>
          <div id="pm-levels-list"></div></div>
      </section>
      <div class="pm-go">
        <button type="button" class="pm-print" id="pm-print">Print</button>
        <span class="pm-status" id="pm-status" aria-live="polite"></span>
      </div>
    </div>
    <div id="pm-paper"></div>`;
    document.body.appendChild(root);
    root.querySelector('#pm-back').onclick = close;
    root.querySelectorAll('[data-all]').forEach(b => { b.onclick = () => root.querySelectorAll(`input[data-kind="${b.dataset.all}"]`).forEach(i => { i.checked = true; }); });
    root.querySelectorAll('[data-none]').forEach(b => { b.onclick = () => root.querySelectorAll(`input[data-kind="${b.dataset.none}"]`).forEach(i => { i.checked = false; }); });
    root.querySelector('#pm-print').onclick = run;
    root.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    window.addEventListener('afterprint', endPrint);
  }

  function open() {
    if (!root) build();
    cat = cfg.catalog() || {};
    cat.decks = (cat.decks || []).filter(d => d && d.open);
    cat.exercises = (cat.exercises || []).filter(x => x && x.open);
    root.querySelector('#pm-sub').textContent = W.subtitle != null ? W.subtitle : cat.directed
      ? 'The directed course of study: what has been studied so far and what is open now'
      : 'Free Practice: every study deck and every set of exercises';
    root.querySelector('#pm-decks').innerHTML = rowsHtml(cat.decks, 'deck');
    root.querySelector('#pm-ex').innerHTML = rowsHtml(cat.exercises, 'ex');
    root.querySelector('#pm-decks-sec').hidden = cfg.noDecks === true;
    const lw = root.querySelector('#pm-level-wrap'), ls = root.querySelector('#pm-level');
    const lm = root.querySelector('#pm-levels-multi');
    lm.hidden = true;
    if (cfg.multiLevels && cat.levels && cat.levels.length) {
      lw.hidden = true;
      lm.hidden = false;
      root.querySelector('#pm-levels-list').innerHTML = cat.levels.map(l => `<label class="pm-row"><input type="checkbox" data-kind="lvl" data-level="${esc(l.v)}"${String(l.v) === String(cat.level) ? ' checked' : ''}><span>${esc(l.label)}</span></label>`).join('');
    } else if (cat.levels && cat.levels.length) {
      lw.hidden = false;
      ls.innerHTML = cat.levels.map(l => `<option value="${esc(l.v)}"${String(l.v) === String(cat.level) ? ' selected' : ''}>${esc(l.label)}</option>`).join('');
    } else lw.hidden = true;
    root.querySelector('#pm-paper').classList.remove('show');
    root.querySelector('#pm-paper').innerHTML = '';
    status('');
    prevScroll = window.scrollY;
    root.hidden = false;
    root.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    root.querySelector('#pm-back').focus();
  }
  function close() {
    if (!root) return;
    root.hidden = true;
    endPrint();
    document.documentElement.style.overflow = '';
    window.scrollTo(0, prevScroll);
    if (cfg.button) cfg.button.focus();
  }
  function status(msg, err) {
    const s = root.querySelector('#pm-status');
    s.className = 'pm-status' + (err ? ' err' : '');
    s.innerHTML = msg;
  }

  function choicesHtml(options) {
    return '<ol class="pm-ch">' + (options || []).map(o => `<li>${o}</li>`).join('') + '</ol>';
  }
  function correctOf(q) {
    const c = Array.isArray(q.correct) ? q.correct : [q.correct];
    return c.filter(x => typeof x === 'number' && q.options && q.options[x] != null)
      .map(x => `(${LETTERS[x]}) ${q.options[x]}`).join('; ');
  }

  /* The line at the foot of every page. Chromium does not repeat a fixed element on each printed page, but it
     prints the page-margin box @bottom-center; Safari and Firefox repeat the fixed .pm-foot instead. The @page
     rule is added only while these pages are printed, so printing the course page itself is unchanged. */
  const CHROMIUM = !!(navigator.userAgentData && (navigator.userAgentData.brands || []).some(b => /Chromium/.test(b.brand)));
  let wasDark = false;
  function startPrint() {
    wasDark = document.body.classList.contains('dark');
    if (wasDark) document.body.classList.remove('dark');   /* the paper takes the light theme's colors */
    document.body.classList.add('pm-printing');
    document.documentElement.style.overflow = '';
    if (cfg.beforePrint) try { cfg.beforePrint(); } catch (e) { console.warn(e); }
    if (CHROMIUM && !document.getElementById('pm-page')) {
      const st = document.createElement('style');
      st.id = 'pm-page';
      st.textContent = `@media print{ body.pm-printing #pm-paper .pm-foot{display:none !important}
        @page{ @bottom-center{ content:"${COPY}"; font-family:Georgia, serif; font-weight:300; font-size:9.5pt; color:#999; vertical-align:middle } } }`;
      document.head.appendChild(st);
    }
  }
  function endPrint() {
    if (document.body.classList.contains('pm-printing') && cfg.afterPrint) try { cfg.afterPrint(); } catch (e) { console.warn(e); }
    const box = root && root.querySelector('#pm-paper');
    if (box) { box.classList.remove('show'); box.innerHTML = ''; }
    document.body.classList.remove('pm-printing');
    if (wasDark) { document.body.classList.add('dark'); wasDark = false; }
    const st = document.getElementById('pm-page');
    if (st) st.remove();
    if (root && !root.hidden) document.documentElement.style.overflow = 'hidden';
  }

  /* Shaded diagrams (an SVG with a mask or a pattern) are printed as pictures: Chrome's PDF output draws
     the masks wrongly. CSS variables in the SVG are resolved first, since the picture stands alone. */
  async function flattenSvgs(box) {
    /* the light theme's colors, whatever the reader has chosen on screen */
    const dark = document.body.classList.contains('dark');
    if (dark) document.body.classList.remove('dark');
    const cs0 = getComputedStyle(document.body), vars = {};
    const read = v => (v in vars) ? vars[v] : (vars[v] = (cs0.getPropertyValue(v) || '').trim());
    box.querySelectorAll('svg').forEach(svg => { (svg.outerHTML.match(/var\(--[\w-]+\)/g) || []).forEach(m => read(m.slice(4, -1))); });
    if (dark) document.body.classList.add('dark');
    const cs = { getPropertyValue: v => vars[v] || '' };
    const jobs = [...box.querySelectorAll('svg')].filter(svg => svg.querySelector('mask, pattern')).map(svg => new Promise(res => {
      const r = svg.getBoundingClientRect();
      const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      let src = new XMLSerializer().serializeToString(svg)
        .replace(/var\((--[\w-]+)\)/g, (m, v) => (cs.getPropertyValue(v) || '').trim() || '#444');
      if (!/xmlns=/.test(src)) src = src.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      src = src.replace(/<svg([^>]*?)>/, (m, a) => '<svg' + a.replace(/\s(width|height)="[^"]*"/g, '') + ` width="${w * 3}" height="${h * 3}">`);
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = w * 3; c.height = h * 3;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        const out = document.createElement('img');
        out.src = c.toDataURL('image/png');
        out.className = svg.getAttribute('class') || '';
        out.style.width = w + 'px';
        out.style.height = h + 'px';
        out.alt = '';
        svg.replaceWith(out);
        res();
      };
      img.onerror = () => res();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
    }));
    await Promise.all(jobs);
  }

  async function run() {
    const pick = kind => [...root.querySelectorAll(`input[data-kind="${kind}"]:checked`)].map(i => +i.dataset.k);
    const decks = pick('deck').map(k => cat.decks[k]);
    const exs = pick('ex').map(k => cat.exercises[k]);
    if (!decks.length && !exs.length) { status('Choose at least one item to print.', true); return; }
    const withQ = !!W.questionsLabel && root.querySelector('#pm-withq').checked;
    const n = W.countLabel ? Math.max(1, Math.min(40, +root.querySelector('#pm-n').value || 10)) : 1;
    const multi = !!(cfg.multiLevels && cat.levels && cat.levels.length);
    const level = multi ? [...root.querySelectorAll('#pm-levels-list input:checked')].map(i => i.dataset.level) : root.querySelector('#pm-level').value;
    if (multi && exs.length && !level.length) { status('Choose at least one kind of exercise.', true); return; }
    const btn = root.querySelector('#pm-print');
    btn.disabled = true;
    status('Preparing the pages…');
    try {
      const date = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
      let study = '', exq = '', keyStudy = '', keyEx = '';
      const short = [];
      for (const d of decks) {
        const got = await d.load();
        let h = `<section class="pm-deck"><h2 class="pm-dt">${d.title}</h2>`;
        (got.cards || []).forEach(c => {
          h += `<div class="pm-card">${c.html || ''}</div>`;
          if (c.src) h += `<div class="pm-src">Sources: ${c.src}</div>`;
        });
        const qs = withQ ? (got.questions || []).filter(q => q && q.prompt) : [];
        if (qs.length) {
          h += `<h3 class="pm-sq">${esc(W.studyQHeading)}</h3><ol class="pm-qs">`;
          let kh = `<h3 class="pm-set">${d.title}</h3><ol class="pm-keys">`;
          qs.forEach((q, i) => {
            h += `<li class="pm-q"><span class="pm-n">${i + 1}.</span><div>${q.prompt}</div>${q.options && q.options.length ? choicesHtml(q.options) : (q.space || '<div class="ansline"></div>')}</li>`;
            kh += `<li class="pm-k"><span class="pm-n">${i + 1}.</span><div class="pm-ka">${correctOf(q) || plain(q.answer || '')}</div>${q.explain ? `<div class="pm-kx">${q.explain}</div>` : ''}</li>`;
          });
          h += '</ol>';
          keyStudy += kh + '</ol>';
        }
        study += h + '</section>';
      }
      let num = 0;
      for (const x of exs) {
        let items = [];
        try { items = await x.draw(n, level); } catch (e) { console.warn(e); }
        if (!items.length) { short.push(`${plain(x.title)} gave no questions.`); continue; }
        if (items.length < n) short.push(`${plain(x.title)} gave ${items.length} of ${n}.`);
        exq += `<h3 class="pm-set">${x.title}</h3><ol class="pm-qs">`;
        keyEx += `<h3 class="pm-set">${x.title}</h3><ol class="pm-keys">`;
        items.forEach(it => {
          num++;
          exq += `<li class="pm-q"><span class="pm-n">${num}.</span>${it.instr ? `<div class="pm-instr">${it.instr}</div>` : ''}<div>${it.stem || ''}</div>${it.body || ''}</li>`;
          keyEx += `<li class="pm-k"><span class="pm-n">${num}.</span><div class="pm-ka">${it.key || ''}</div>${it.explain ? `<div class="pm-kx">${it.explain}</div>` : ''}</li>`;
        });
        exq += '</ol>';
        keyEx += '</ol>';
      }
      const levelLabel = multi ? '' : cat.levels && cat.levels.length ? ((cat.levels.find(l => String(l.v) === String(level)) || {}).label || '') : '';
      let paper = '';
      if (study) paper += `<div class="pm-sheet"><div class="pm-title">${esc(cfg.app)} · ${esc(W.deckSheet)}</div><div class="pm-meta">${date}</div>${study}</div>`;
      if (exq) paper += `<div class="pm-sheet${study ? ' pm-break' : ''}"><div class="pm-title">${esc(cfg.app)} · Exercises</div><div class="pm-meta">${[date, levelLabel].filter(Boolean).join(' · ')}</div>
        <div class="pm-namerow"><span>Name</span><span class="sm">Date</span></div>${exq}</div>`;
      if (keyStudy || keyEx) paper += `<div class="pm-sheet pm-break"><div class="pm-title">${esc(cfg.app)} · Answers and Explanations</div><div class="pm-meta">${date}</div>
        ${keyStudy ? `<h2 class="pm-dt">${esc(W.studyQHeading)}</h2>${keyStudy}` : ''}${keyEx ? `<h2 class="pm-dt"${keyStudy ? ' style="margin-top:24px"' : ''}>Exercises</h2>${keyEx}` : ''}</div>`;
      paper += `<div class="pm-foot">${COPY}</div>`;
      const box = root.querySelector('#pm-paper');
      box.innerHTML = paper;
      box.classList.add('show');
      await flattenSvgs(box);
      status(short.length ? short.join(' ') : '');
      startPrint();
      await new Promise(r => setTimeout(r, 60));
      window.print();
      if (!('onafterprint' in window)) endPrint();
    } catch (e) {
      console.error(e);
      status('The pages could not be prepared: ' + esc(e.message || String(e)), true);
    } finally {
      btn.disabled = false;
    }
  }

  function init(c) {
    cfg = c;
    W = words();
    ensureStyle();
    if (cfg.delegate) document.addEventListener('click', ev => {
      const b = ev.target.closest && ev.target.closest(cfg.delegate);
      if (b) { cfg.button = b; open(); }
    });
    const mounts = (cfg.mounts || [cfg.mount]).filter(Boolean);
    mounts.forEach((m, k) => {
      const wrap = document.createElement('div');
      wrap.className = 'pm-launch';
      wrap.style.cssText = 'text-align:center; margin:14px 0 4px';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pm-open' + (cfg.buttonClass ? ' ' + cfg.buttonClass : '');
      b.textContent = W.buttonText;
      if (!cfg.buttonClass) b.style.cssText = 'font:inherit; font-size:16px; background:transparent; color:var(--ink,#2b2118); border:1px solid var(--frame,#d3c29c); padding:7px 16px; cursor:pointer; min-height:44px';
      b.onclick = () => { cfg.button = b; open(); };
      wrap.appendChild(b);
      m.insertAdjacentElement(cfg.insert || 'afterend', wrap);
    });
  }

  window.PrintMaterials = { init, open, close };
})();
