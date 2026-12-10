"""Per-exercise level picker, unlocked course and directed course of study.
Usage: BASE=http://localhost:8931/index.html python3 test/level-picker-check.py"""
import os
from playwright.sync_api import sync_playwright
BASE = os.environ.get('BASE', 'http://localhost:8013/index.html')
PKEY = 'arsSyllogistica.path'
res = []
def check(n, c, x=''): res.append(bool(c)); print(('ok   ' if c else 'FAIL ') + n, '' if c else x)
def open_set(pg, n, again=False):
    if again:  # the lead-in asks for its study check on each visit; reach the picker by its address
        pg.goto(BASE + '?cb=r%d#ex/%d' % (n, n)); pg.reload(); pg.wait_for_timeout(1200); return
    pg.evaluate(f"() => document.getElementById('set-card-{n}').click()")
    pg.wait_for_timeout(300)
    if pg.evaluate("() => document.getElementById('scr-levelpick').classList.contains('active')"): return
    pg.evaluate("() => { const b = document.getElementById('lead-skip'); if(b) b.click(); }")
    pg.wait_for_timeout(300)
def on_picker(pg): return pg.evaluate("() => document.getElementById('scr-levelpick').classList.contains('active')")
def levels(pg): return pg.evaluate("() => [...document.querySelectorAll('#lp-levels .lp-lvl')].map(b => ({t:b.textContent, locked:b.classList.contains('locked')}))")
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': 1100, 'height': 900}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '?cb=1'); pg.wait_for_timeout(1500)
    # unlocked course
    open_set(pg, 1)
    check('u1 free practice: Predicables opens on the level picker', on_picker(pg))
    L = levels(pg)
    check('u2 five levels, all open', len(L) == 5 and not any(x['locked'] for x in L), L)
    check('u3 title names the exercise', 'Predicables' in pg.inner_text('#lp-title'), pg.inner_text('#lp-title'))
    pg.click('#lp-levels .lp-lvl:nth-child(3)'); pg.wait_for_timeout(300)
    check('u4 choosing Level III starts the exercise at Level III', 'Level III' in pg.inner_text('#quiz-badge'), pg.inner_text('#quiz-badge'))
    check('u5 the level reaches the question generator', pg.evaluate("() => window.__arsPrint.level()") == 3)
    # level changes the questions: Exercise VIII (syllogisms by figure) uses only figure I at Level I
    open_set(pg, 1, True)
    check('u6 level remembered for this exercise', 'Last used' in pg.inner_text('#lp-levels .lp-lvl:nth-child(3)'), pg.inner_text('#lp-levels'))
    check('u7 not marked on other levels', 'Last used' not in pg.inner_text('#lp-levels .lp-lvl:nth-child(1)'))
    pg.click('#lp-levels .lp-lvl:nth-child(1)'); pg.wait_for_timeout(300)
    check('u8 Level I chosen for Exercise I', 'Level I ' in pg.inner_text('#quiz-badge') + ' ', pg.inner_text('#quiz-badge'))
    open_set(pg, 2, True)
    check('u9 another exercise keeps its own choice', 'Last used' not in pg.inner_text('#lp-levels'), pg.inner_text('#lp-levels'))
    pg.click('#lp-levels .lp-lvl:nth-child(5)'); pg.wait_for_timeout(300)
    check('u10 Level V for Exercise II', 'Level V' in pg.inner_text('#quiz-badge'), pg.inner_text('#quiz-badge'))
    open_set(pg, 1, True)
    check('u11 Exercise I still remembers Level I', 'Last used' in pg.inner_text('#lp-levels .lp-lvl:nth-child(1)'))
    # sizes
    m = pg.evaluate("() => [...document.querySelectorAll('#lp-levels .lp-lvl')].map(b => b.getBoundingClientRect().height)")
    check('a1 level buttons at least 44px tall', min(m) >= 44, m)
    fs = pg.evaluate("() => [...document.querySelectorAll('#lp-levels *')].map(e => parseFloat(getComputedStyle(e).fontSize))")
    check('a2 picker text at least 18px', min(fs) >= 18, min(fs))
    pg.focus('#lp-levels .lp-lvl:nth-child(2)'); pg.keyboard.press('Tab'); pg.keyboard.press('Shift+Tab')
    ow = pg.evaluate("() => parseFloat(getComputedStyle(document.activeElement).outlineWidth)")
    check('a3 focus outline at least 3px', ow >= 3, ow)
    pg.click('#lp-levels .lp-lvl:nth-child(1)'); pg.wait_for_timeout(300)
    # directed course
    pg2 = br.new_page(viewport={'width': 1100, 'height': 900}); pg2.on('pageerror', lambda e: errs.append(str(e)))
    pg2.goto(BASE + '?cb=2'); pg2.evaluate(f"() => localStorage.setItem('{PKEY}','guided')"); pg2.reload(); pg2.wait_for_timeout(1500)
    open_set(pg2, 1)
    check('g1 directed course: picker shown', on_picker(pg2))
    L = levels(pg2)
    check('g2 Levels IV and V locked before a pass', [x['locked'] for x in L] == [False, False, False, True, True], L)
    pg2.click('#lp-levels .lp-lvl:nth-child(2)'); pg2.wait_for_timeout(300)
    check('g3 Level II starts', 'Level II' in pg2.inner_text('#quiz-badge'), pg2.inner_text('#quiz-badge'))
    open_set(pg2, 1, True)
    check('g4 directed course remembers the level', 'Last used' in pg2.inner_text('#lp-levels .lp-lvl:nth-child(2)'))
    pg2.click('#lp-levels .lp-lvl:nth-child(4)', force=True); pg2.wait_for_timeout(300)
    check('g5 a locked level does not start', on_picker(pg2))
    check('no page errors', not errs, errs)
    br.close()
print('%d/%d passed' % (sum(res), len(res))); raise SystemExit(0 if all(res) else 1)
