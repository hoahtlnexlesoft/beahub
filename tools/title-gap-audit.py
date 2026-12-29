"""Section titles must sit close to the card they name. Lists, per device, every title that stands outside a card with
the visible space below it (to its card) and above it (to the previous block). python3 tools/title-gap-audit.py [--all]"""
import sys, collections
from playwright.sync_api import sync_playwright
J = r"""()=>{
 const root=document.getElementById('view')||document.querySelector('#app'); if(!root) return [];
 const Z=document.querySelector('#app').currentCSSZoom||1, vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>1&&r.height>1&&c.visibility!=='hidden'&&+c.opacity>.05};
 const solid=e=>{const c=getComputedStyle(e),b=c.backgroundColor;return (b&&!/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(b))||c.backgroundImage!=='none'||(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none'&&c.borderTopColor!=='rgba(0, 0, 0, 0)')||/^(IMG|INPUT|SVG|CANVAS)$/i.test(e.tagName)};
 const all=[...root.querySelectorAll('*')].filter(vis), inner=e=>{for(let p=e.parentElement;p&&p!==root;p=p.parentElement) if(solid(p)&&!p.matches('.wrap')) return true; return false};
 const B=all.filter(e=>!inner(e)&&(solid(e)||[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))).map(e=>{const s=solid(e);let r;if(s) r=e.getBoundingClientRect(); else {const g=document.createRange();g.selectNodeContents(e);r=g.getBoundingClientRect();} return {e,s,r}}).filter(b=>!b.e.closest('.dtop,.top,.drail,.sr-only'));
 const T=B.filter(b=>!b.s&&(b.e.matches('h2,h3,h4,.flabel,.srn-lb,.lbl,[class*="-lb"],[class$="-h"]>*,.eyebrow,.lx-ey,label')||+getComputedStyle(b.e).fontWeight>=600)&&b.r.height<60);
 const out=[];
 for(const t of T){ if(!t.e.matches('h2,h3,h4,label,[class*="label"],[class*="-lb"],.eyebrow,.lx-ey')&&!t.e.closest('h2,h3,h4,[class$="-h"],.between,.lx-sh')) continue;
  const ox=b=>Math.min(b.r.right,t.r.right)-Math.max(b.r.left,t.r.left)>4||(b.r.left<=t.r.left+2&&b.r.right>=t.r.left+4);
  const dn=B.filter(b=>b!==t&&b.r.top>=t.r.bottom-3&&ox(b)).sort((a,b)=>a.r.top-b.r.top)[0], up=B.filter(b=>b!==t&&b.r.bottom<=t.r.top+3&&ox(b)).sort((a,b)=>b.r.bottom-a.r.bottom)[0];
  if(!dn||!dn.s) continue; const cs=getComputedStyle(t.e), lh=t.r.height/Math.max(1,Math.round(t.r.height/(parseFloat(cs.fontSize)*Z*1.25))), pad=0;
  out.push([t.e.tagName.toLowerCase()+'.'+[...t.e.classList].join('.')+' < '+(t.e.parentElement.className||t.e.parentElement.tagName),t.e.textContent.trim().slice(0,24),Math.round((dn.r.top-t.r.bottom)/Z),up?Math.round((t.r.top-up.r.bottom)/Z):null,(dn.e.className||dn.e.tagName).toString().slice(0,28)]);
 } return out}"""
# level with a card or a title in the next column, or the first line of a sign-up step
BESIDE = {('c50', 'Your vouchers'), ('c37', 'Reviews'), ('c38', 'Reviews'), ('c67', 'Get in touch'), ('c07', 'Step 1 of 3'), ('c08', 'Preferred salon')}
DEV = {'duoF': (466, 678, '?duo=1'), 'duoO': (890, 626, '?duo=1'), 'phone': (402, 874, '?sat=59'), 'ipadL': (1180, 820, ''), 'ipadP': (820, 1180, '')}
DEV = {d: v for d, v in DEV.items() if f'--dev={d}' in sys.argv} or DEV
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); R = collections.OrderedDict()
    for d, (W, H, q) in DEV.items():
        g = b.new_page(viewport={'width': W, 'height': H}, reduced_motion='reduce'); g.route('**/*', lambda r: r.continue_() if 'localhost' in r.request.url else r.abort())
        g.goto(f'http://localhost:8765/app/{q}#c09'); g.wait_for_timeout(500); ids = g.evaluate("ORDER")
        for i in ids:
            g.goto('about:blank'); g.goto(f'http://localhost:8765/app/{q}#{i}'); g.wait_for_timeout(220)
            for k, t, dn, up, c in g.evaluate(J): R.setdefault((k, c), []).append((d, i, t, dn, up))
bad = 0
for (k, c), L in sorted(R.items(), key=lambda x: x[0]):
    w = [x for x in L if not k.startswith('button') and (x[1], x[2]) not in BESIDE and x[1] not in ('c73', 'c74', 'c75') and '.field' not in k and '< field' not in k and (x[3] > 9 or x[3] < 4 or (x[4] is not None and x[4] < 17))]
    bad += len(w)
    if w or '--all' in sys.argv: print(f'{k}  ->  {c}\n    ' + '  '.join(f'{d}:{i} "{t}" below {dn} above {up}' for d, i, t, dn, up in (L if '--all' in sys.argv else w)[:10]) + (f'  … {len(w)}' if len(w) > 10 else ''))
print(bad, 'to look at'); sys.exit(1 if bad else 0)
