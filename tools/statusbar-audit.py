"""On iPad and iPhone nothing may sit under the system status bar (clock on the left, signal and battery on the right), and only one
clock may show. python3 tools/statusbar-audit.py"""
import sys
from playwright.sync_api import sync_playwright
J = r"""s=>{const W=innerWidth,out=[],b=s-6;document.querySelectorAll('#app *').forEach(e=>{const c=getComputedStyle(e);if(c.visibility==='hidden'||+c.opacity<.05||e.closest('svg')&&e.tagName!=='svg')return;
 const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!own&&e.tagName!=='svg'&&!e.matches('button,input'))return;const g=document.createRange();g.selectNodeContents(e);const r=own&&!e.matches('button')?g.getBoundingClientRect():e.getBoundingClientRect();
 if(r.width&&r.height&&r.bottom>4&&r.top<b&&(r.left<90&&r.right>20||r.right>W-100&&r.left<W-20)&&r.height<200)out.push(String(e.getAttribute("class")||e.tagName)+' "'+e.textContent.trim().slice(0,18)+'" '+Math.round(r.top))});
 const k=[...document.querySelectorAll('.dstat')].filter(e=>e.getBoundingClientRect().height).length;if(k)out.push('second clock');return out}"""
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for d, (W, H, s) in {'ipadL': (1194, 834, 30), 'ipadP': (834, 1194, 30), 'phone': (440, 956, 58)}.items():
        g = b.new_page(viewport={'width': W, 'height': H}, reduced_motion='reduce'); g.route('**/*', lambda r: r.continue_() if 'localhost' in r.request.url else r.abort())
        g.goto(f'http://localhost:8765/app/?sat={s}#c09'); g.wait_for_timeout(500); ids = g.evaluate('ORDER')
        for i in ids:
            g.goto('about:blank'); g.goto(f'http://localhost:8765/app/?sat={s}#{i}'); g.wait_for_timeout(500); o = g.evaluate(J, s)
            if o: bad += 1; print(d, i, o[:4])
        print(d, len(ids), 'screens')
print('OK' if not bad else f'{bad} to fix'); sys.exit(1 if bad else 0)
