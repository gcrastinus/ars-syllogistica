#!/usr/bin/env python3
"""Browser check for the recitation step of the directed course of study (Timothy, 4 Dec 2026).
   python3 test/course-recite-step-check.py [SHOTS_DIR]   (Playwright for Python, Chromium; serves this folder)
   After a finished study deck comes "Recite" as its own line in the course contents; Continue opens the Recitation
   Tablet on Full Study and stays on the recitation until at least 15 words are written and Show is pressed. The
   tablet's buttons read Brief Outline, Full Study, Mastery, left to right; Brief Outline turns on for every deck with
   lines, and the tablet still opens on Full Study; Mastery opens after Full Study. Finishing a deck opens the tablet on
   Full Study; a Full Study written before the deck was finished leaves Continue open; a deck finished before the update
   has no step. The last card of a deck has a button that
   opens the recitation. In Free Practice there is no recitation step, and the tablet is as before."""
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
    check('reached the last card', to_last(pg), step(pg))
    check('last card: Recite this lesson button', pg.is_visible('#orient-recite') and pg.inner_text('#orient-recite') == 'Recite this lesson')
    check('last card: note names Full Study', 'Full Study' in pg.inner_text('.deck-recite-note-end'))
    pg.locator('#orient-recite').scroll_into_view_if_needed()
    pg.screenshot(path=os.path.join(SHOTS, 'last-card-button.png'))
    pg.click('#orient-recite'); tablet_ready(pg)
    check('last-card button opens Full Study', pg.get_attribute('#recite-kind-initial', 'aria-pressed') == 'true' and pg.text_content('#recite-menu-label') != 'Choose a deck', pg.text_content('#recite-menu-label'))
    pg.click('#recite-close'); settle(pg)
    check('closing the tablet keeps the deck', screen(pg) == 'scr-orient', screen(pg))
    advance(pg); settle(pg, 400)
    tablet_ready(pg)
    check('finishing the deck opens the tablet on Full Study', pg.is_visible('#recite-overlay')
          and pg.get_attribute('#recite-kind-initial', 'aria-pressed') == 'true', pg.text_content('#recite-menu-label'))
    pg.click('#recite-close'); settle(pg)
    check('Continue is the recitation', screen(pg) == 'scr-progress' and 'Recite:' in cc(pg) and 'at least 15 words' in cc(pg), (screen(pg), cc(pg)))
    r = rows(pg); i = next((k for k, x in enumerate(r) if x.startswith('recite')), -1)
    check('contents: Recite is its own line, after its study', i > 0 and r[i - 1].startswith('study') and 'next' in r[i], r[:6])
    pg.locator('#course-continue').scroll_into_view_if_needed(); pg.screenshot(path=os.path.join(SHOTS, 'course-recite-step.png'))
    pg.locator('#cc-list .ct-item').nth(i).scroll_into_view_if_needed(); pg.screenshot(path=os.path.join(SHOTS, 'course-contents-recite.png'))
    pg.click('#cc-btn'); tablet_ready(pg)
    order = pg.evaluate("""() => [...document.querySelectorAll('#recite-kind .recite-kind-btn')]
      .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left).map(b => b.querySelector('.recite-kind-full').textContent)""")
    check('button order: Brief Outline, Full Study, Mastery', order == ['Brief Outline', 'Full Study', 'Mastery'], order)
    check('opens on Full Study', pg.get_attribute('#recite-kind-initial', 'aria-pressed') == 'true' and pg.get_attribute('#recite-kind-brief', 'aria-pressed') == 'false')
    check('Brief Outline turned on', not pg.is_disabled('#recite-kind-brief') and 'is-unwritten' not in (pg.get_attribute('#recite-kind-brief', 'class') or '')
          and 'not yet written' not in pg.inner_text('#recite-kind-note'), pg.inner_text('#recite-kind-note'))
    check('Mastery locked', pg.is_disabled('#recite-kind-mastery') and 'Mastery opens after you finish the Full Study.' in pg.inner_text('#recite-kind-note'))
    pg.screenshot(path=os.path.join(SHOTS, 'tablet-full-study.png'))
    pg.click('#recite-kind-brief'); settle(pg)
    check('Brief Outline chosen', pg.get_attribute('#recite-kind-brief', 'aria-pressed') == 'true')
    pg.fill('#recite-text', ' '.join(WORDS[:15])); pg.click('#recite-see'); settle(pg)
    nb = pg.locator('#recite-full .recite-point').count()
    nf = pg.evaluate("window.__arsQuickRecitations['%s'].length" % FIRST)
    check('Brief Outline shown, 4 to 6 lines, shorter than the Full Study', pg.is_visible('#recite-full')
          and pg.text_content('.recite-full-h') == 'Brief Outline' and 4 <= nb <= 6 and nb < nf, (nb, nf))
    pg.screenshot(path=os.path.join(SHOTS, 'tablet-brief-outline.png'))
    pg.click('#recite-close'); settle(pg)
    check('Brief Outline alone does not complete the step', 'Recite:' in cc(pg), cc(pg))
    pg.click('#cc-btn'); tablet_ready(pg)
    check('reopens on Full Study, not on the Brief Outline', pg.get_attribute('#recite-kind-initial', 'aria-pressed') == 'true')
    pg.fill('#recite-text', ' '.join(WORDS[:14])); pg.click('#recite-see'); settle(pg)
    check('14 words: Show stays closed', pg.is_hidden('#recite-full') and pg.is_visible('#recite-show-msg'))
    pg.click('#recite-close'); settle(pg)
    check('14 words: Continue still on the recitation', 'Recite:' in cc(pg), cc(pg))
    pg.click('#cc-btn'); tablet_ready(pg)
    pg.fill('#recite-text', ' '.join(WORDS[:15])); pg.click('#recite-see'); settle(pg)
    check('15 words: Full Study shown', pg.is_visible('#recite-full') and pg.text_content('.recite-full-h') == 'Full Study')
    pg.screenshot(path=os.path.join(SHOTS, 'tablet-full-study-shown.png'))
    pg.click('#recite-close'); settle(pg)
    check('after Show: Continue goes on', 'Recite:' not in cc(pg), cc(pg))
    check('contents: recitation marked Recited', any(x.startswith('recite') and x.endswith('recited') for x in rows(pg)), rows(pg)[:6])
    check('Mastery not required: step done without Done on Full Study', pg.evaluate("ARS.reciteTried('%s') && !courseStore().recitations.items['%s'].quickDoneAt" % (FIRST, FIRST)))
    # reciting early: a Full Study written before the deck is finished; finishing still opens the tablet, Continue is open
    check('next step is a study', 'Study:' in cc(pg), cc(pg))
    pg.click('#cc-btn'); settle(pg, 400)
    check('second deck: reached the last card', to_last(pg), step(pg))
    pg.click('#orient-recite'); tablet_ready(pg)
    second = 'act1'
    check('second deck: the tablet is on the first act', 'First Act' in pg.text_content('#recite-menu-label') or 'first act' in pg.text_content('#recite-menu-label').lower(), pg.text_content('#recite-menu-label'))
    pg.fill('#recite-text', ' '.join(WORDS[:15])); pg.click('#recite-see'); settle(pg)
    check('early Full Study shown', pg.is_visible('#recite-full') and pg.text_content('.recite-full-h') == 'Full Study')
    pg.click('#recite-close'); settle(pg)
    advance(pg); settle(pg, 400); tablet_ready(pg)
    check('early recitation: finishing still opens the tablet on Full Study', pg.is_visible('#recite-overlay')
          and pg.get_attribute('#recite-kind-initial', 'aria-pressed') == 'true' and len(pg.input_value('#recite-text').split()) >= 15)
    pg.click('#recite-close'); settle(pg)
    check('early recitation: Continue is open', 'Recite:' not in cc(pg), cc(pg))
    # decks finished before this update: no Recite step and nothing held
    def reload_course():
        pg.goto(base + 'index.html'); settle(pg, 1200); pg.click('#btn-progress'); settle(pg, 500)
    pg.evaluate("(id) => { delete courseStore().recitations.items[id]; save(); }", second)
    reload_course()
    check('a deck finished after the update and not recited: Continue on its recitation', 'Recite:' in cc(pg), cc(pg))
    pg.evaluate("""(id) => { const st = courseStore(); delete st.recitations.stepSince;
      st.decks[id].doneAt = Date.now() - 86400000; save(); }""", second)
    reload_course()
    check('update: first load records when the step came in', pg.evaluate("courseStore().recitations.stepSince > 0"))
    r = rows(pg)
    check('a deck finished before the update: no Recite step', r and not any(x.startswith('recite') for x in r[:4]), r[:6])
    check('a deck finished before the update: Continue is not held', 'Recite:' not in cc(pg), cc(pg))
    # Free Practice
    pg.evaluate("() => localStorage.setItem('arsSyllogistica.path', 'practice')")
    pg.goto(base + 'index.html'); settle(pg, 1200)
    check('free practice: home', screen(pg) == 'scr-home', screen(pg))
    pg.click('#recite-open'); tablet_ready(pg); pg.click('#recite-menu-btn')
    later = pg.locator('.recite-opt[data-key="act2"]')
    check('free practice: an unfinished deck still waits', later.is_disabled() and 'Complete this deck first.' in later.inner_text(), later.inner_text() if later.count() else 'none')
    pg.click('#recite-menu-btn'); pg.screenshot(path=os.path.join(SHOTS, 'free-practice-tablet.png'))
    check('no page errors', not errs, errs)
    br.close(); srv.shutdown()
print(f"\n{len(res)} checks, {res.count(False)} failed.")
sys.exit(1 if False in res else 0)
