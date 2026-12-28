#!/usr/bin/env python3
"""Nothing in the frame of the page (header, page edge, rails) may flash when something on the page is tapped (Triet 28 Dec).
Taps the controls of every screen that redraw it in place and lists every transition that starts on the header, .main or #view while the page is not scrolled.
python3 tools/flash-audit.py [ids,comma] [--dev=phone]"""
import sys
from collections import Counter
from playwright.sync_api import sync_playwright
B = 'http://localhost:8765/app/'
DEV = {'phone': ('?sat=59', 402, 874), 'duoF': ('?duo=1', 466, 678), 'duoO': ('?duo=1', 890, 626), 'ipadL': ('', 1180, 820), 'ipadP': ('', 820, 1180)}
DEV = {d: v for d, v in DEV.items() if f'--dev={d}' in sys.argv} or DEV
only = [a for a in sys.argv[1:] if not a.startswith('--')]
WATCH = """()=>{window.__f=[];const F='.main,.top,.top *,#view,.drail,.rail,.tabs,.shell,.dshell';
 for(const t of ['transitionrun','animationstart']) document.addEventListener(t,e=>{const x=e.target; if(x.matches&&x.matches(F)&&!x.closest('button')) __f.push(t+' '+(e.propertyName||e.animationName)+' on '+x.tagName.toLowerCase()+'.'+String(x.className).split(' ').join('.'))},true)}"""
PICK = "[...document.querySelectorAll('#view button,#view [role=radio],#view [data-set],#view label')].filter(e=>e.offsetParent&&!e.disabled&&(!e.dataset.go||e.dataset.md))"
bad = Counter(); where = {}; taps = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for d, (q, w, h) in DEV.items():
        g = b.new_page(viewport={'width': w, 'height': h})
        g.route('**/*', lambda r: r.continue_() if 'localhost' in r.request.url else r.abort())
        g.goto(B + q + '#c09'); g.wait_for_timeout(400)
        ids = only[0].split(',') if only else [i for i in g.evaluate('Object.keys(SC)') if i.startswith('c') and i not in ('c01',)]
        for i in ids:
            g.goto('about:blank'); g.goto(B + q + '#' + i); g.wait_for_timeout(700); g.evaluate(WATCH)
            n = g.evaluate(PICK + '.length')
            for k in range(min(n, 8)):
                if k == 1: g.evaluate("[document.getElementById('view'),...document.querySelectorAll('.md2>*')].forEach(e=>e&&e.scrollTo({top:150,behavior:'instant'}))"); g.wait_for_timeout(350)  # the rest of the taps on a scrolled page
                y0 = g.evaluate("Math.max(...[document.getElementById('view'),...document.querySelectorAll('.md2>*')].map(e=>e?e.scrollTop:0))"); g.evaluate('__f.length=0;0')
                ok = g.evaluate(f"(()=>{{const e={PICK}[{k * max(1, n // 8)}];if(!e)return 0;e.click();return 1}})()")
                g.wait_for_timeout(90)
                if not ok or not g.evaluate(f"location.hash.startsWith('#{i}')"): break
                taps += 1
                y1 = g.evaluate("Math.max(...[document.getElementById('view'),...document.querySelectorAll('.md2>*')].map(e=>e?e.scrollTop:0))")
                for f in set(g.evaluate('__f')) if (y0 > 4) == (y1 > 4) else (): bad[f] += 1; where.setdefault(f, set()).add(f'{d}:{i}')
                g.evaluate("document.querySelectorAll('.scrim').forEach(x=>x.remove())")
for f, c in bad.most_common(): print(c, f, ' ', ' '.join(sorted(where[f])[:10]))
print(sum(bad.values()), 'flashes in', taps, 'taps'); sys.exit(1 if bad else 0)
