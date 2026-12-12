/* Shared by the portal and standalone courses. Edit portal/studium-print.js
   and use tools/sync-print-layout.mjs to update the course copies. */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.StudiumPrint) return;

  // The year of first publication, then the current year once it differs.
  const credit = () => {
    const year = new Date().getFullYear();
    return '© ' + (year > 2026 ? '2026–' + year : '2026') + ' Timothy Kearns · Studium Institute';
  };
  // An answer key is detached before the quiz is handed out, so a total that
  // counts its pages would mislead. Its pages say whose they are instead.
  const folio = (n, total, key, keyed) =>
    key ? 'Answer key · page ' + n : keyed ? 'Page ' + n : 'Page ' + n + ' of ' + total;
  const clean = text => String(text || '').replace(/[\s\x00-\x1f\x7f]+/g, ' ').trim();
  // Course titles and user-defined labels are data, including inside a style element.
  const quote = text => '"' + text.replace(/["\\<>]/g, ch => '\\' + ch.codePointAt(0).toString(16) + ' ') + '"';
  function banner(course, title) {
    const parts = ['Studium Institute', clean(course), clean(title)];
    const label = [...new Set(parts.filter(Boolean))].join(' · ');
    if (label.length <= 93) return label;
    const short = label.slice(0, 93);
    const end = short.lastIndexOf(' ');
    return (end >= 60 ? short.slice(0, end) : short).replace(/[ ·,–-]+$/, '') + '…';
  }

  const base = `
    html:root, html body {
      background: white !important; color-scheme: light; height: auto !important;
      min-height: 0 !important; overflow: visible !important; margin: 0 !important; padding: 0 !important;
    }
    [data-si-paper] { overflow-wrap: anywhere; min-width: 0 }
    [data-si-paper] :is(h1,h2,h3,h4,h5) { break-after: avoid }
    [data-si-paper] :is(tr,figure,img,svg) { break-inside: avoid }
    [data-si-paper] :is(img,svg,table) { max-width: 100% }
    [data-si-paper] pre { white-space: pre-wrap }
  `;
  const type = 'font: normal 9pt/1.25 Georgia, "Times New Roman", serif; color: #555;';
  const rule = 'border-bottom: 0.5pt solid #abb0b4;';
  function pagedCSS(sheets) {
    // A different page name begins a fresh sheet without resetting either counter.
    // Print engines reset a counter on every page of a name, not on its first, so
    // the key's pages keep counting from the quiz rather than starting again.
    const keyed = sheets.some(sheet => sheet.key);
    const count = keyed ? '"Page " counter(page)' : '"Page " counter(page) " of " counter(pages)';
    return base + `
      @page {
        margin: .9in .78in .78in;
        @bottom-right { content: ${count}; ${type} }
      }
      @page :first { @bottom-left { content: ${quote(credit())}; ${type} } }
    ` + sheets.map(({label, key}, i) => `
      [data-si-page="${i}"] { page: studium${i} }
      @page studium${i} {
        @top-center {
          content: ${quote(label)}; ${type} ${rule}
          width: 100%; margin: .18in 0 .16in; text-align: left; white-space: pre-wrap;
        }
        ${key ? `@bottom-right { content: "Answer key · page " counter(page); ${type} }` : ''}
      }
    `).join('');
  }

  let current;
  function clear(root) {
    if (!current || (root && current.paper !== root)) return;
    const {paper, sheets, style} = current;
    current = null;
    style.remove();
    paper.removeAttribute('data-si-paper');
    for (const {element, pages} of sheets) {
      element.removeAttribute('data-si-page');
      if (pages) pages.remove();
    }
  }
  function prepare(paper, course, sections) {
    clear();
    if (!paper || !sections.length) return;
    const style = document.createElement('style');
    const sheets = sections.map(({element, title, key}) => ({element, key: !!key, label: banner(course, title)}));
    current = {paper, style, sheets};
    paper.setAttribute('data-si-paper', '');
    sheets.forEach(({element}, i) => element.setAttribute('data-si-page', i));
    style.media = 'print';
    style.textContent = pagedCSS(sheets);
    document.head.append(style);
    if (!('CSSMarginRule' in window)) {
      try { measuredPages(paper, sheets, style); }
      catch (error) {
        // Preserve the printable originals even if layout measurements fail.
        for (const sheet of sheets) sheet.pages?.remove();
        style.media = 'print';
        style.textContent = pagedCSS(sheets);
        console.warn('Could not measure print pages', error);
      }
    }
  }

  function prepareQuiz(paper, course) {
    const student = paper.firstElementChild, key = paper.querySelector('.key-sheet');
    if (!student) return;
    const topics = [...new Set(Array.from(student.querySelectorAll('.qsetline'), el => clean(el.textContent)).filter(Boolean))];
    const topic = topics.length > 2 ? topics[0] + ' + ' + (topics.length - 1) : topics.join(' · ');
    const title = kind => [kind, topic].filter(Boolean).join(' · ');
    const sheets = [{element: student, title: title('Quiz')}];
    if (key) sheets.push({element: key, title: title('Answer key'), key: true});
    prepare(paper, course, sheets);
  }

  // Where @page has no margin boxes, compose physical sheets. The same box
  // fits portrait Letter and A4 at normal scale. Keep live controls and their
  // handlers intact; only the temporary copies are split and then discarded.
  function measuredPages(paper, sheets, style) {
    // Some engines call beforeprint while screen styles still apply. Measure
    // with the course's actual paper rules (notably diagrams and recitations).
    const measuring = document.createElement('style');
    const rules = [];
    for (const sheet of document.styleSheets) {
      let css;
      try { css = sheet.cssRules; } catch { continue; } // Cross-origin font sheets.
      for (const rule of css) {
        if (rule.media?.mediaText === 'print' && rule.cssRules) {
          for (const child of rule.cssRules) rules.push(child.cssText);
        }
      }
    }
    measuring.media = 'screen';
    measuring.textContent = rules.join('\n');
    const pages = [];
    style.media = 'all';
    style.textContent = `
      @media print {
        ${base}
        @page { margin: .5in .72in }
        [data-si-page] + [data-si-page] { break-before: page }
        [data-si-paper]:not([data-si-measuring]) [data-si-page] > :not(.si-pages) { display: none !important }
      }
      @media screen {
        [data-si-measuring] .si-pages { width: 6.7in; max-width: none }
        [data-si-paper]:not([data-si-measuring]) .si-pages { display: none }
      }
      .si-pages { width: 6.7in; max-width: 100%; margin: 0 auto; overflow-wrap: anywhere }
      .si-leaf { box-sizing: border-box; margin: 0; padding: 0; display: flex; flex-direction: column; justify-content: space-between; height: 9.8in }
      .si-leaf + .si-leaf { page-break-before: always; break-before: page }
      .si-running, .si-folio { ${type} text-align: left; letter-spacing: normal }
      .si-running { ${rule} padding: 0 0 .09in; margin: 0 0 .16in }
      .si-folio { display: flex; justify-content: space-between; padding: .16in 0 0 }
      .si-content { flex: none; display: flow-root; font: 11pt/1.45 Georgia, serif }
      .si-content .recite-print-cols { display: block }
      .si-content .recite-print-col + .recite-print-col { border: 0; padding: 0 }
      .si-content :is(.recite-print-text,.el-rc-printtext) { white-space: pre-wrap }
      .si-content :is(img, svg) { max-width: 100%; max-height: 7.6in }
      .si-content :is(button,iframe,.print-controls) { display: none !important }
    `;
    const box = (parent, name, value = '') => {
      const div = document.createElement('div');
      div.className = name;
      div.textContent = value;
      parent.append(div);
      return div;
    };
    document.head.append(measuring);
    paper.setAttribute('data-si-measuring', '');
    try {
      for (const sheet of sheets) {
        const nodes = Array.from(sheet.element.children).filter(node =>
          !node.matches('button, iframe, nav, .print-controls, [hidden], .print-list > a') &&
          getComputedStyle(node).display !== 'none'); // Hidden on paper by the course's print rules.
        const host = sheet.pages = box(sheet.element, 'si-pages');
        let content, limit, used;
        const path = [];
        function nextPage() {
          const leaf = box(host, 'si-leaf');
          const main = box(leaf, 'si-main');
          box(main, 'si-running', sheet.label);
          content = box(main, 'si-content');
          const bottom = box(leaf, 'si-folio');
          box(bottom, 'si-credit', pages.length ? '' : credit());
          pages.push({count: box(bottom, 'si-count', 'Page 1'), key: sheet.key});
          limit = bottom.offsetTop - content.offsetTop - 16;
          used = false;
          for (const level of path) open(level);
        }
        function parent() {
          return path.length ? path[path.length - 1].copy : content;
        }
        function open(level) {
          const list = level.copy = level.node.cloneNode(false);
          if (list.tagName === 'OL' && level.index) {
            list.start = (level.node.start || 1) + level.index;
            // A passage can start a fresh list at a nonzero question number.
            const counter = list.matches('.qs,.keys') ? 'qn' :
              list.matches('.pm-ch,.ch') ? (paper.id === 'pm-paper' ? 'pmch' : 'cn') : '';
            if (counter) {
              const start = Number(list.style.counterReset.split(/\s+/)[1]) || 0;
              list.style.counterReset = counter + ' ' + (start + level.index);
            }
          }
          (path[path.indexOf(level) - 1]?.copy || content).append(list);
        }
        function full() {
          return limit > 0 && content.offsetHeight > limit;
        }
        // A long written recitation may consist of just one text node.
        function splitText(value) {
          const words = value.match(/[^\S\n]+|\n|\S{1,80}/gu) || [];
          for (let start = 0; start < words.length;) {
            const part = document.createTextNode('');
            parent().append(part);
            let low = start, high = words.length;
            while (low < high) {
              const mid = Math.ceil((low + high) / 2);
              part.data = words.slice(start, mid).join('');
              if (full()) high = mid - 1;
              else low = mid;
            }
            if (low === start && used) {
              part.remove();
              nextPage();
              continue;
            }
            const end = Math.max(start + 1, low);
            part.data = words.slice(start, end).join('');
            start = end;
            if (start < words.length) nextPage();
          }
        }
        function place(node) {
          const copy = node.cloneNode(true);
          parent().append(copy);
          if (!full()) { used = true; return; }
          // Fill the space before a page break with individual cards or questions.
          const group = node.nodeType === 1 && (copy.offsetHeight > limit ||
            node.matches('ol,ul,section,article,.pm-deck,.recite-print-cols,.recite-print-col,.recite-print-text,.el-rc-printtext,.el-rc-printmodel,.packet-pages'));
          if (!group && used && node.nodeType === 1) {
            copy.remove();
            nextPage();
            parent().append(copy);
            if (!full()) { used = true; return; }
          }
          if (node.nodeType === 3) {
            copy.remove();
            splitText(node.data);
          } else if (node.childNodes.length && !node.matches('svg,table,figure')) {
            copy.remove();
            const level = {node, index: 0};
            path.push(level);
            open(level);
            for (const child of node.childNodes) {
              if (child.nodeType === 3 && !child.data.trim() && node.matches('ol,ul')) continue;
              place(child);
              if (child.nodeName === 'LI') level.index++;
            }
            path.pop();
          }
          used = true;
        }
        nextPage();
        for (const node of nodes) place(node);
      }
      const keyed = sheets.some(sheet => sheet.key);
      pages.forEach(({count, key}, i) => { count.textContent = folio(i + 1, pages.length, key, keyed); });
    } finally {
      measuring.remove();
      paper.removeAttribute('data-si-measuring');
    }
  }

  window.StudiumPrint = {prepare, prepareQuiz, clear};
  window.addEventListener('afterprint', () => clear());
})();
