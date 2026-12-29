"""The same text must have the same typeface, weight, case and tracking on every device. Reference = iPhone.
Also compares physical text size: Duo is drawn at .86 of the iPhone's points. python3 tools/font-audit.py [--size]"""
import sys, collections
from playwright.sync_api import sync_playwright
J = r"""()=>{const o={};const add=(root)=>{if(!root)return;for(const e of root.querySelectorAll('*')){if(e.closest('.drail,.tabs,.rail,svg,.dstat,.sbar,.pjump'))continue;const t=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').replace(/\s+/g,' ').trim()||(e.matches('input,textarea')?'['+(e.placeholder||e.value||'')+']':'');if(!t||t.length<2)continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const c=getComputedStyle(e);if(c.visibility==='hidden')continue;
 const cl=(e.className||'').toString().split(' ')[0],p=e.parentElement,k=t.slice(0,40)+'|'+e.tagName.toLowerCase()+(cl?'.'+cl:'')+' < '+p.tagName.toLowerCase()+'.'+(p.className||'').toString().split(' ').slice(0,2).join('.');
 if(!o[k])o[k]=[c.fontFamily.split(',')[0].replace(/"/g,''),c.fontWeight,c.fontStyle,c.textTransform,(parseFloat(c.letterSpacing)/parseFloat(c.fontSize)||0).toFixed(2),+(parseFloat(c.fontSize)*(e.currentCSSZoom||1)).toFixed(1)]}};
 add(document.getElementById('app'));add(document.querySelector('.scrim'));return o}"""
DEV = {'phone': (402, 874, '?sat=59'), 'duoF': (466, 678, '?duo=1'), 'duoO': (890, 626, '?duo=1'), 'ipadL': (1180, 820, ''), 'ipadP': (820, 1180, '')}
R = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for d, (W, H, q) in DEV.items():
        g = b.new_page(viewport={'width': W, 'height': H}, reduced_motion='reduce'); g.route('**/*', lambda r: r.continue_() if 'localhost' in r.request.url else r.abort())
        g.goto(f'http://localhost:8765/app/{q}#c09'); g.wait_for_timeout(500); ids = g.evaluate('ORDER')
        for i in ids:
            g.goto('about:blank'); g.goto(f'http://localhost:8765/app/{q}#{i}'); g.wait_for_timeout(260)
            for k, v in g.evaluate(J).items(): R.setdefault((i, k), {})[d] = v
G = collections.OrderedDict(); n = 0
for (i, k), v in R.items():
    ref = v.get('phone') or v.get('ipadL')
    if not ref: continue
    for d, x in v.items():
        bad = [f'{a}→{c}' for j, (a, c) in enumerate(zip(ref[:5], x[:5])) if (abs(float(a) - float(c)) > .015 if j == 4 else a != c)]
        if '--size' in sys.argv: bad = [f'{ref[5]}→{x[5]}'] if d != 'phone' and 'phone' in v and x[5] > ref[5] * 1.06 else []
        if bad: n += 1; G.setdefault((k.split('|', 1)[1], ' '.join(bad)), []).append(f'{d}:{i}')
for (sel, bad), L in sorted(G.items(), key=lambda x: -len(x[1])): print(f'{len(L):4} {sel}  {bad}  ' + ' '.join(L[:6]))
print(n, 'differences'); sys.exit(1 if n and '--size' not in sys.argv else 0)
