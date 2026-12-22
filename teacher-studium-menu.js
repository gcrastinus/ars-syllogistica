/* The teacher page's + menu: the same full Studium Institute menu as the studiuminstitute.org homepage
   (Table of Contents, every course, About Studium, Studium Bookstore, Sign in).
   The list of courses is read from the homepage's own catalogue (the shared template#contents-template
   in https://studiuminstitute.org/), and laid out by the same rules as the homepage's portal/shell.js,
   so the two menus stay in step when the homepage catalogue changes. If the homepage cannot be read,
   the copy of the catalogue saved below is used. */
(function () {
  var SITE = 'https://studiuminstitute.org/';
  var menu = document.querySelector('details.dashboard-menu');
  if (!menu) return;
  var panel = menu.querySelector('.dashboard-menu-panel');
  var links = panel.querySelector('#menu-links');

  /* Copy of the homepage catalogue, saved Dec 20, 2026, used only if the homepage cannot be read. */
  var FALLBACK = "\n<div class=\"part\"><div class=\"no\">Part I</div><h2>The Trivium</h2><p>The arts of speech: grammar, logic, and rhetoric</p></div>\n<a class=\"e\" data-reading=\"trivium\" href=\"/trivium/\"><span class=\"n\"></span><span class=\"line\"><span class=\"t\">READING: Preface to the Trivium</span></span><span class=\"d\">An overview of grammar, logic, and rhetoric: why the study of language, logic, and rhetoric should come first in higher studies and how these three relate to one another in a coherent whole.</span></a>\n<div class=\"part\"><h2>COURSES</h2></div>\n<a class=\"e\" data-course=\"grammatica\" href=\"https://grammatica.studiuminstitute.org\"><span class=\"n\">1</span><span class=\"line\"><span class=\"t\">Ars Grammatica <span class=\"english-title\">\u00b7 The Art of Grammar</span></span></span><span class=\"d\">A course of study in grammar: the art of correct speech and interpretation.</span></a>\n<a class=\"e\" data-course=\"logica\" href=\"https://logica.studiuminstitute.org\"><span class=\"n\">2</span><span class=\"line\"><span class=\"t\">Ars Logica <span class=\"english-title\">\u00b7 The Art of Logic</span></span></span><span class=\"d\">A course of study in scholastic logic: predicables, categories, propositions, syllogisms, dialectic, and fallacy.</span></a>\n<a class=\"e\" data-course=\"rhetorica\" href=\"https://rhetorica.studiuminstitute.org\"><span class=\"n\">3</span><span class=\"line\"><span class=\"t\">Ars Rhetorica <span class=\"english-title\">\u00b7 The Art of Rhetoric</span></span></span><span class=\"d\">A course of study in rhetoric, which is ordered to persuasion and truth, especially since the true and the just are by nature more powerful than their opposites (cf. Aristotle, <em>Rhetoric</em> I.1). It is carried beside the syllogism: the enthymeme, and the hidden premise brought into the open.</span></a>\n<div class=\"part\"><div class=\"no\">Part II</div><h2>Greek and Latin Texts and Readings</h2></div>\n<a class=\"e\" data-course=\"lectio\" href=\"https://lectio.studiuminstitute.org\"><span class=\"n\">4</span><span class=\"line\"><span class=\"t\">LECTIO <span class=\"english-title\">\u00b7 Reading Greek and Latin</span></span></span><span class=\"d\">Guided reading in Greek and Latin, with a library of classical and biblical texts.</span></a>\n<div class=\"part\"><div class=\"no\">Part III</div><h2>The Quadrivium</h2><p>Number, figure, harmony, and the heavens</p></div>\n<div class=\"e unavailable\" aria-disabled=\"true\"><span class=\"n\"></span><span class=\"line\"><span class=\"t\">READING: Preface to the Quadrivium</span></span></div>\n<div class=\"part\"><h2>COURSES</h2></div>\n<a class=\"e\" data-course=\"elementa\" href=\"https://elements.studiuminstitute.org/\"><span class=\"n\">5</span><span class=\"line\"><span class=\"t\">Elementa <span class=\"english-title\">\u00b7 Classical Mathematics</span></span><span class=\"st\">Books I-XIII</span></span><span class=\"d\">Geometry and arithmetic through Euclid\u2019s Elements, interactive.</span></a>\n<a class=\"e\" data-reading=\"numerus\" href=\"/numerus/\"><span class=\"n\">6</span><span class=\"line\"><span class=\"t\">Numerus <span class=\"english-title\">\u00b7 Arithmetic</span></span></span><span class=\"d\">Number and its kinds, ratios, and means through the Introduction to Arithmetic of Nicomachus, with proofs from Jordanus de Nemore.</span></a>\n<a class=\"e\" data-course=\"musica\" href=\"https://musica.studiuminstitute.org\"><span class=\"n\">7</span><span class=\"line\"><span class=\"t\">Ars Musica <span class=\"english-title\">\u00b7 The Art of Music</span></span><span class=\"st\">[Complete but Being Edited]</span></span><span class=\"d\">Music as a liberal art.</span></a>\n<div class=\"e unavailable\" aria-disabled=\"true\"><span class=\"n\">8</span><span class=\"line\"><span class=\"t\">Astronomia <span class=\"english-title\">\u00b7 Astronomy</span></span></span><span class=\"d\">Magnitude in motion: the measure of the heavens, and the ordered courses of the stars.</span></div>\n<div class=\"part\"><h2>Nature</h2></div>\n<div class=\"e unavailable\" aria-disabled=\"true\"><span class=\"n\">9</span><span class=\"line\"><span class=\"t\">Natural History</span></span><span class=\"d\">Readings from the classical naturalists, with interactive illustrations.</span></div>\n<div class=\"part\"><h2>Further Explorations</h2></div>\n<a class=\"e\" data-reading=\"philosophy\" href=\"https://philosophy.studiuminstitute.org\"><span class=\"n\"></span><span class=\"line\"><span class=\"t\">Philosophical Explorations</span></span><span class=\"d\">Interactive philosophy exercises after the harrycola.com site of Harry Gensler, S.J.</span></a>\n<a class=\"e\" data-reading=\"vademecum\" href=\"https://vademecum.studiuminstitute.org/\"><span class=\"n\"></span><span class=\"line\"><span class=\"t\">Timeline of the Arts from 1100</span></span><span class=\"d\">A course of study in painting, sculpture, building, and music across the centuries from 1050 to 1510.</span></a>\n<a class=\"e\" data-reading=\"literatura\" href=\"https://literatura.studiuminstitute.org\"><span class=\"n\"></span><span class=\"line\"><span class=\"t\">Literatura</span></span><span class=\"d\">Read Chaucer, Montaigne, Luther, and Cervantes with Fluid Reading.</span></a>\n<a class=\"e\" data-reading=\"arithmetica\" href=\"https://arithmetica.studiuminstitute.org\"><span class=\"n\"></span><span class=\"line\"><span class=\"t\">Analytica</span><span class=\"st\">[Under Review]</span></span><span class=\"d\">Number, ratio, bound, and real and complex number, from the unit, after Euclid and Landau.</span></a>\n<a class=\"e\" data-reading=\"chant\" href=\"https://chant.studiuminstitute.org\"><span class=\"n\"></span><span class=\"line\"><span class=\"t\">Byzantine Voice</span></span><span class=\"d\">A set of exercises for Byzantine liturgical chant: reading, following, and singing the score.</span></a>\n";

  function el(tag, text, cls) { var n = document.createElement(tag); if (text != null) n.textContent = text; if (cls) n.className = cls; return n; }

  function menuLink(entry) {
    var a;
    if (entry.matches('a')) {
      a = document.createElement('a');
      var url = new URL(entry.getAttribute('href'), SITE);
      /* Courses open at their public address with ?explore=1, as from the homepage menu. */
      if (entry.dataset.course) url.searchParams.set('explore', '1');
      a.href = url.href;
      a.tabIndex = 0;
      if (entry.dataset.course) a.dataset.course = entry.dataset.course;
      if (entry.dataset.reading) a.dataset.reading = entry.dataset.reading;
    } else {
      a = el('span', null, 'unavailable');
      a.setAttribute('aria-disabled', 'true');
    }
    a.append(el('span', entry.querySelector('.t').textContent, 'menu-t'));
    var st = entry.querySelector('.st');
    if (st && st.textContent) a.append(el('span', st.textContent, 'st'));
    return a;
  }

  /* The same grouping as portal/shell.js on the homepage. */
  function build(catalogueHTML) {
    var tpl = document.createElement('template');
    tpl.innerHTML = catalogueHTML;
    var contents = tpl.content;
    var sections = [];
    Array.prototype.forEach.call(contents.children, function (n) {
      if (n.classList.contains('part')) sections.push({ title: n.querySelector('h2').textContent, hasNo: !!n.querySelector('.no'), entries: [] });
      else if (n.matches('a.e, .e.unavailable') && sections.length) sections[sections.length - 1].entries.push(n);
    });
    if (!sections.length) return false;
    links.innerHTML = '';
    var parent = null, afterLectio = false;
    sections.forEach(function (section) {
      var group;
      if (!section.entries.length) {
        parent = el('div', null, 'menu-group');
        if (afterLectio) { parent.classList.add('menu-ruled'); afterLectio = false; }
        parent.append(el('h3', section.title));
        links.append(parent);
        return;
      }
      if (parent && section.hasNo) {
        var sub = el('div', null, 'menu-sub');
        sub.append(el('h4', section.title));
        section.entries.forEach(function (entry) { sub.append(menuLink(entry)); });
        parent.append(sub);
        return;
      }
      parent = null;
      var lastGroup = links.lastElementChild;
      if (section.title.trim() === 'Greek and Latin Texts and Readings' && lastGroup) {
        section.entries.forEach(function (entry) { lastGroup.append(menuLink(entry)); });
        afterLectio = true;
        return;
      }
      group = el('div', null, 'menu-group');
      if (afterLectio) { group.classList.add('menu-ruled'); afterLectio = false; }
      if (section.title.trim() === 'Nature') group.classList.add('menu-ruled');
      group.append(el('h3', section.title));
      section.entries.forEach(function (entry) { group.append(menuLink(entry)); });
      links.append(group);
    });
    return true;
  }

  /* Links to the Studium Institute site itself (Table of Contents, About, Bookstore) go to that site. */
  Array.prototype.forEach.call(panel.querySelectorAll('a[href^="/"]'), function (a) {
    a.href = new URL(a.getAttribute('href'), SITE).href;
  });

  build(FALLBACK);
  if (window.fetch) {
    fetch(SITE, { credentials: 'omit', cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var tpl = doc.querySelector('template#contents-template');
      if (tpl) build(tpl.innerHTML);
      /* The menu's fixed wording (Table of Contents, About Studium, Studium Bookstore, Dark mode) follows the homepage too. */
      var home = doc.querySelector('nav#menu-panel');
      if (home) {
        [['.menu-heading a', '.menu-heading a'], ['.menu-pages .menu-about:not(.menu-bookstore)', '.menu-pages .menu-about:not(.menu-bookstore)'], ['.menu-pages .menu-bookstore', '.menu-pages .menu-bookstore']].forEach(function (pair) {
          var src = home.querySelector(pair[0]), dst = panel.querySelector(pair[1]);
          if (src && dst) { dst.textContent = src.textContent; dst.href = new URL(src.getAttribute('href'), SITE).href; }
        });
      }
      panel.dataset.menuSource = 'homepage';
    }).catch(function () { panel.dataset.menuSource = 'saved copy'; });
  }

  /* The Dark mode line in the menu switches this page between light and dark, as the header button does. */
  var theme = panel.querySelector('.si-theme-toggle');
  function reflect() { if (theme) theme.setAttribute('aria-pressed', String(document.documentElement.getAttribute('data-mode') === 'dark')); }
  reflect();
  if (theme) theme.addEventListener('click', function () {
    var dt = document.getElementById('dark-toggle');
    if (dt) dt.click();
    reflect();
  });
  var dt0 = document.getElementById('dark-toggle');
  if (dt0) dt0.addEventListener('click', reflect);

  /* Closing: a click outside the menu, or Escape, as on the homepage. */
  /* A click on the header's Light / dark button is not a click outside (the menu's own Dark mode line presses that button). */
  document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target) && !(e.target.closest && e.target.closest('#dark-toggle'))) menu.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
  var sum = menu.querySelector('summary');
  function label() { var o = menu.open; sum.setAttribute('aria-expanded', String(o)); sum.setAttribute('aria-label', o ? 'Close menu' : 'Studium menu'); }
  menu.addEventListener('toggle', label); label();
})();
