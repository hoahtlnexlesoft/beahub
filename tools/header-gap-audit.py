"""The space under the page header must match the space above it. Lists, per device, every screen with a header:
above = screen top (or status bar) to the header row, below = header row to the first thing on the page, left and right column.
python3 tools/header-gap-audit.py [--all] [--dev=duoO] [c48]"""
import sys, collections
from playwright.sync_api import sync_playwright
J = r"""()=>{
 const Z=document.querySelector('#app').currentCSSZoom||1, V=document.getElementById('view'), top=document.querySelector('.main>.top'); if(!V||!top) return null;
 const vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>1&&r.height>1&&c.visibility!=='hidden'&&+c.opacity>.05};
 const back=[...top.querySelectorAll('button,.ttl,.ht-b,.ht-a,.crumb')].filter(vis); if(!back.length) return null;
 const txt=e=>{const g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect()};
 const H=back.map(e=>e.matches('button')?e.getBoundingClientRect():txt(e)), ht=Math.min(...H.map(r=>r.top)), hb=Math.max(...H.map(r=>r.bottom));
 const solid=e=>{const c=getComputedStyle(e),b=c.backgroundColor;return !/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(b)||c.backgroundImage!=='none'||(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none')||/^(IMG|SVG|svg|CANVAS|VIDEO)$/.test(e.tagName)};
 const vr=V.getBoundingClientRect(), all=[...V.querySelectorAll('*')].filter(e=>vis(e)&&(solid(e)||[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))).map(e=>[e,solid(e)?e.getBoundingClientRect():txt(e)]).filter(([e,r])=>r.bottom>hb-2);
 const mid=vr.left+vr.width/2, f=a=>a.sort((x,y)=>x[1].top-y[1].top)[0], L=f(all.filter(([e,r])=>r.left<mid-20)), R=f(all.filter(([e,r])=>r.left>=mid-20));
 const n=x=>x?[Math.round((x[1].top-hb)/Z),(x[0].className.baseVal??x[0].className).toString().slice(0,26)||x[0].tagName]:[null,''];
 return {above:Math.round(ht/Z),h:Math.round((hb-ht)/Z),L:n(L),R:n(R),vt:Math.round((vr.top-hb)/Z)}}"""
DEV = {'phone': (402, 874, '?sat=59'), 'duoF': (466, 678, '?duo=1'), 'duoO': (890, 626, '?duo=1'), 'ipadL': (1180, 820, ''), 'ipadP': (820, 1180, '')}
A = sys.argv[1:]; DEV = {d: v for d, v in DEV.items() if f'--dev={d}' in A} or DEV; only = [a for a in A if a[0] != '-']
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for d, (W, H, q) in DEV.items():
        g = b.new_page(viewport={'width': W, 'height': H}, reduced_motion='reduce'); g.route('**/*', lambda r: r.continue_() if 'localhost' in r.request.url else r.abort())
        g.goto(f'http://localhost:8765/app/{q}#c09'); g.wait_for_timeout(500); G = collections.OrderedDict()
        for i in only or g.evaluate("ORDER"):
            g.goto('about:blank'); g.goto(f'http://localhost:8765/app/{q}#{i}'); g.wait_for_timeout(900); m = g.evaluate(J)
            if m: G.setdefault((m['above'], m['h'], m['L'][0], m['R'][0] if d in ('duoO', 'ipadL') else None), []).append(f"{i}({m['L'][1]})")
        print('==', d)
        for k, v in sorted(G.items(), key=lambda x: -len(x[1])): print(f'above {k[0]} header {k[1]} below {k[2]} right {k[3]}  x{len(v)}: ' + ' '.join(v if '--all' in A else v[:9]))
