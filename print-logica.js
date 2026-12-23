'use strict';
/* Ars Logica: the adapter for print-materials.js. The decks and sets are listed in the order of the home page,
   under the label of the part of the course that holds them. The study decks are the Method deck, the four
   Introduction decks, the opening cards of each set of exercises, and the Logic as a Science studies; the
   exercises are the twenty-six sets, drawn fresh by the generators of the Quiz Maker (ars-engine.js). */
(function () {
  const P = window.__arsPrint;
  if (!P || !window.PrintMaterials) return;
  const $ = id => document.getElementById(id);
  const txt = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');

  function groupOf(tile) {
    const blk = tile && tile.closest('.act-block');
    if (!blk) return '';
    return txt(blk.querySelector('.act-label') || blk.querySelector('.section-label'));
  }
  function questionsOf(card) {
    return [card.q, card.q2, card.q3, card.q4, card.q5, card.q6].filter(q => q && q.prompt).map(q => ({
      prompt: q.prompt, options: q.options, correct: q.correct, explain: q.explain
    }));
  }
  function deckItem(d, title, group, open) {
    return {
      id:d.id, group, title, open,
      load: async () => {
        const cards = d.deck || d;
        return {
          cards: cards.map(c => ({ html: c.h || '', src: c.src || '' })),
          questions: [].concat(...cards.map(questionsOf))
        };
      }
    };
  }
  function exItem(s, group, open) {
    return {
      id:String(s.id), group, open,
      title: `Exercise ${(P.SET_ROMAN || P.ROMAN)[s.id]} · ${s.title}`,
      draw: async (n, level) => {
        if (typeof resetSessionOneShots === 'function') resetSessionOneShots();
        const out = [], seen = new Set();
        const mode = P.mode ? P.mode() : 'letters';
        for (let tries = 0; out.length < n && tries < n * 30; tries++) {
          let q;
          try { q = generateQuizQuestion(s.id, +level || 3, mode); } catch (e) { continue; }
          if (!q) continue;
          const fp = quizFingerprint(q);
          if (seen.has(fp)) continue;
          seen.add(fp);
          const f = formatQuizItem(q);
          let body = '';
          if (f.choices && f.choices.length) body = '<ol class="pm-ch">' + f.choices.map(c => `<li>${c.text}</li>`).join('') + '</ol>';
          else if (f.workClass) body = `<div class="ansline"></div><div class="work ${f.workClass}"></div>`;
          else if (!f.stemHtml || f.stemHtml.indexOf('blank-venn') < 0) body = '<div class="ansline"></div>';
          out.push({ instr: f.instr, stem: f.stemHtml || '', body, key: f.answerText || '', explain: (f.explainHtml || '') + (f.diagramHtml || '') });
        }
        return out;
      }
    };
  }

  function catalog() {
    const guided = P.guided();
    const decks = [], exercises = [];
    const SET_BY = {}; P.SETS.forEach(s => { SET_BY[s.id] = s; });
    decks.push(deckItem(P.METHOD_DECK, P.METHOD_DECK.title, 'Method', true));
    /* the home page, top to bottom */
    document.querySelectorAll('#scr-home .study-tile, #scr-home .exercise-set').forEach(tile => {
      const group = groupOf(tile);
      let m = /^study-card-(.+)$/.exec(tile.id);
      if (m) {
        const id = m[1];
        const main = P.STUDY_DECKS.find(d => d.id === id);
        const adv = P.ADVANCED_DECKS.find(d => d.id === id);
        if (main) decks.push(deckItem(main, main.title, group, true));
        else if (adv) decks.push(deckItem(adv, adv.title, group, !guided || P.deckOpen(adv)));
        return;
      }
      m = /^set-card-(\d+)$/.exec(tile.id);
      if (!m) return;
      const s = SET_BY[+m[1]];
      if (!s) return;
      const open = !guided || P.setOpen(s.id);
      if (P.LEADINS[s.id]) decks.push(deckItem(P.LEADINS[s.id], `Before Exercise ${(P.SET_ROMAN || P.ROMAN)[s.id]} · ${s.title}`, group, open));
      exercises.push(exItem(s, group, open));
    });
    const levels = [1, 2, 3, 4, 5].map(v => ({ v, label: `Level ${P.ROMAN[v]}` + (P.DIFF[v] && P.DIFF[v].label ? ` · ${P.DIFF[v].label.split(' — ')[0]}` : '') }));
    return { directed: guided, decks, exercises, levels, level: P.level() || 3 };
  }

  window.studiumPaperCatalog=catalog;
  PrintMaterials.init({
    app: 'Ars Logica',
    mount: $('guided-nav'),
    delegate: '#course-print',
    catalog
  });
})();
