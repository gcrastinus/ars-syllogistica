/* Studium top bar on small portrait phones (T, Dec 14 2026).
   On a portrait phone the course name leaves the bar and "Studium Institute" stays.
   If the controls on the right still don't fit, the words go too and only the small
   Studium mark is left; it links to the Studium home page. The right-side controls
   keep their order. Nothing changes on wider screens or in landscape. */
(function(){
  'use strict';
  var NARROW = '(max-width:600px) and (orientation:portrait)';
  var PATH = 'M4 10q10-3 20 4 10-7 20-4v27q-10-3-20 4-10-7-20-4zM24 14v27M9 16q6-1 11 3m8 0q5-4 11-3M9 22q6-1 11 3m8 0q5-4 11-3';
  var mq = window.matchMedia ? window.matchMedia(NARROW) : null;
  var root = document.documentElement;
  var queued = false;

  function bars(){ return Array.prototype.slice.call(document.querySelectorAll('.cx-top, [data-studium-bar]')); }

  function prep(bar){
    if (!bar.classList.contains('cx-bar-on')) bar.classList.add('cx-bar-on');
    var a = bar.querySelector('a.cx-site');
    if (!a || a.getAttribute('data-mark') === '1') return;
    a.setAttribute('data-mark', '1');
    var name = (a.textContent || '').replace(/\s+/g, ' ').trim() || 'Studium Institute';
    a.setAttribute('aria-label', name);
    a.textContent = '';
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'cx-site-mark');
    svg.setAttribute('viewBox', '0 0 48 48');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var p = document.createElementNS(ns, 'path');
    p.setAttribute('d', PATH);
    svg.appendChild(p);
    var word = document.createElement('span');
    word.className = 'cx-site-word';
    word.textContent = name;
    a.appendChild(svg);
    a.appendChild(word);
  }

  function setClass(name, on){
    if (root.classList.contains(name) !== on) root.classList.toggle(name, on);
  }

  function over(list){
    for (var i = 0; i < list.length; i++){
      var b = list[i];
      if (b.offsetParent === null && getComputedStyle(b).position !== 'fixed') continue;
      if (b.scrollWidth > b.clientWidth + 1) return true;
    }
    return false;
  }

  function lum(c){
    var m = /rgba?\(([^)]+)\)/.exec(c || '');
    if (!m) return null;
    var v = m[1].split(',').map(parseFloat);
    if (v.length > 3 && v[3] === 0) return null;
    return (0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]) / 255;
  }

  function tint(){
    bars().forEach(function(bar){
      var mark = bar.querySelector('.cx-site-mark');
      if (!mark) return;
      var el = bar, l = null;
      while (el && l === null){ l = lum(getComputedStyle(el).backgroundColor); el = el.parentElement; }
      var dark = l !== null && l < 0.4;
      if (mark.classList.contains('is-dark') !== dark) mark.classList.toggle('is-dark', dark);
    });
  }

  function fit(){
    queued = false;
    var list = bars();
    list.forEach(prep);
    var narrow = !!(mq && mq.matches);
    setClass('cx-bar-icon', false);
    setClass('cx-bar-wrap', false);
    setClass('cx-bar-narrow', narrow);
    if (narrow && over(list)){
      setClass('cx-bar-icon', true);
      if (over(list)) setClass('cx-bar-wrap', true);
    }
    tint();
  }

  function soon(){ if (!queued){ queued = true; (window.requestAnimationFrame || setTimeout)(fit); } }

  function start(){
    fit();
    window.addEventListener('resize', soon);
    window.addEventListener('orientationchange', function(){ setTimeout(fit, 120); });
    if (mq && mq.addEventListener) mq.addEventListener('change', soon);
    if (window.MutationObserver){
      var mo = new MutationObserver(soon);
      bars().forEach(function(b){ mo.observe(b, {childList:true, subtree:true, characterData:true}); });
      var to = new MutationObserver(tint);
      to.observe(root, {attributes:true, attributeFilter:['class','data-theme','data-mode']});
      if (document.body) to.observe(document.body, {attributes:true, attributeFilter:['class','data-theme']});
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(soon);
    [300, 1000, 2500].forEach(function(ms){ setTimeout(soon, ms); });
    window.addEventListener('load', soon);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
