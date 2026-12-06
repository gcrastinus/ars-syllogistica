#!/usr/bin/env python3
"""Verify the guided short recitation, its writing gate, Mastery, and earlier progress."""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'shots')
os.makedirs(SHOTS, exist_ok=True)
FIRST = 'logic'
res = []
def check(n, c, x=''):
    res.append(bool(c)); print(('ok   ' if c else 'FAIL ') + n, '' if c else x)
def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d/' % srv.server_address[1]
WORDS = 'reason art logic reasoning well mind apprehension judgment term proposition syllogism premise conclusion valid true false'.split()
def settle(pg, ms=250): pg.wait_for_timeout(ms)
def screen(pg): return pg.evaluate("() => (document.querySelector('.screen.active') || {}).id")
def cc(pg): return pg.inner_text('#course-continue')
def step(pg): return pg.evaluate("() => { const e = document.querySelector('#orient-body .orient-prog'); return e ? e.textContent.trim() : ''; }")
def advance(pg):
    for _ in range(30):
        b = pg.locator('#orient-cont')
        if b.count() and b.is_enabled(): b.click(); settle(pg); return True
        pg.evaluate("() => { const d = document.querySelector('#orient-body details.check'); if (d) d.open = true; }")
        opts = pg.locator('#orient-body .orient-opt:not([disabled])')
        if not opts.count(): return False
        opts.first.click(); settle(pg, 120)
        r = pg.locator('#orient-retry')
        if r.count(): r.click(); settle(pg, 120)
    return False
def to_last(pg):
    for _ in range(80):
        s = step(pg)
        try:
            a, b = s.split(' of ')[0].split()[-1], s.split(' of ')[1].split()[0]
            if a == b: return True
        except Exception: pass
        if not advance(pg): return False
    return False
def rows(pg):
    if pg.is_hidden('#cc-list'): pg.click('#cc-toggle')
    return [' '.join(r.split()).lower() for r in pg.locator('#cc-list .ct-item').all_inner_texts()]
def tablet_ready(pg): pg.wait_for_selector('#recite-menu-list[data-ready="1"]', state='attached'); settle(pg, 200)

with sync_playwright() as p:
    srv, base = serve()
    br = p.chromium.launch(args=['--no-sandbox'])
    errs = []
    ctx = br.new_context(viewport={'width': 1200, 'height': 900})
    ctx.add_init_script("localStorage.getItem('arsSyllogistica.path') || localStorage.setItem('arsSyllogistica.path', 'guided')")
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(base + 'index.html'); settle(pg, 1200)
    pg.evaluate("() => { window.confirm = () => true; }")
    pg.click('#btn-progress'); settle(pg, 500)
    check('course page open', screen(pg) == 'scr-progress', screen(pg))
    check('course opens on the method', 'Study:' in cc(pg), cc(pg))
    pg.click('#cc-btn'); settle(pg, 400); to_last(pg); advance(pg); settle(pg, 400)
    check('method has no recitation step', screen(pg) == 'scr-progress' and 'Recite' not in cc(pg), cc(pg))
    pg.click('#cc-btn'); settle(pg, 400)
    while not pg.locator('[data-recite-part]').count(): assert advance(pg)
    button=pg.locator('[data-recite-part]');key=button.get_attribute('data-recite-part')
    parent=key.split('~')[0]
    check('notice identifies the first section',key.startswith(parent+'~1-'))
    button.click();pg.wait_for_selector('#recite-menu-list[data-ready="1"]',state='attached')
    check('deck opens Full Study with a fixed topic', pg.get_attribute('#recite-kind-initial','aria-pressed')=='true' and pg.is_hidden('#recite-picker'))
    check('Mastery opens after Full Study is marked Done',pg.is_disabled('#recite-kind-mastery'))
    pg.click('#recite-kind-brief');pg.fill('#recite-text',' '.join(WORDS[:15]));pg.click('#recite-see')
    check('Brief Outline alone does not complete Full Study',not pg.evaluate('(key)=>ARS.reciteTried(key)',key))
    pg.click('#recite-close');pg.wait_for_timeout(180)
    pg.click('#orient-back');pg.wait_for_selector('#scr-progress.active')
    check('guided Continue returns to the outstanding part','Recite:' in cc(pg) and 'Cards' in cc(pg),cc(pg))
    pg.click('#cc-btn');pg.wait_for_selector('#recite-menu-list[data-ready="1"]',state='attached')
    check('guided tablet names the same section',pg.is_hidden('#recite-picker') and pg.get_attribute('#recite-kind-initial','aria-pressed')=='true')
    pg.fill('#recite-text',' '.join(WORDS[:14]));pg.click('#recite-see')
    check('14 words keep the step closed',not pg.evaluate('(key)=>ARS.reciteTried(key)',key))
    pg.fill('#recite-text',' '.join(WORDS[:15]));pg.click('#recite-see');pg.wait_for_selector('#recite-full:visible')
    check('15 words and Show finish the section',pg.evaluate('(key)=>ARS.reciteTried(key)',key))
    pg.click('#recite-done');check('Mastery becomes available',pg.is_enabled('#recite-kind-mastery'))
    check('the neighboring section remains incomplete',pg.evaluate('(id)=>!ARS.reciteTried(StudyRecitations.parts(id)[1].id)',parent))
    pg.click('#recite-close');pg.wait_for_timeout(240)
    check('Continue returns to the unfinished study','Study:' in cc(pg),cc(pg))
    pg.evaluate("""id=>{const s=courseStore();s.decks[id]={done:true,doneAt:1};save();}""",parent)
    pg.goto(base+'index.html');pg.wait_for_timeout(500);pg.click('#btn-progress');pg.wait_for_selector('#scr-progress.active')
    check('the earlier finished study does not hold Continue', 'Recite:' not in cc(pg),cc(pg))
    check('zero page errors',not errs,errs)
    br.close();srv.shutdown()
print(f"{len(res)} checks, {res.count(False)} failed.")
sys.exit(1 if False in res else 0)
