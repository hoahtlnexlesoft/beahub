#!/usr/bin/env python3
"""Every card, on every screen: is the space from its edge to its content even?
Flags a card when top and bottom differ, left and right differ, or (one-row cards) the leading icon sits
closer to the top than to the side. Usage: python3 tools/pad-audit.py WIDTH HEIGHT "?duo=1"   (server on :8765)"""
import sys
from playwright.sync_api import sync_playwright
w, h, q = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3] if len(sys.argv) > 3 else ''
JS = r"""(()=>{
 const z=(document.querySelector('.dshell')?.getBoundingClientRect().width||1)/(document.querySelector('.dshell')?.offsetWidth||1)||1, out=[], seen=new Set;
 const vis=e=>{const s=getComputedStyle(e);return s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>.05};
 const ink=(root)=>{let b=null;const add=r=>{if(r.width<1||r.height<1)return;b=b?[Math.min(b[0],r.left),Math.min(b[1],r.top),Math.max(b[2],r.right),Math.max(b[3],r.bottom)]:[r.left,r.top,r.right,r.bottom]};
  const go=e=>{for(const c of e.childNodes){if(c.nodeType===3){if(!c.textContent.trim())continue;const g=document.createRange();g.selectNodeContents(c);for(const r of g.getClientRects())add(r);continue}
   if(c.nodeType!==1||!vis(c))continue;const s=getComputedStyle(c);if(s.position==='absolute')continue;
   const box=/svg|img|input|textarea|canvas/i.test(c.tagName)||s.backgroundColor!=='rgba(0, 0, 0, 0)'||s.backgroundImage!=='none'||parseFloat(s.borderTopWidth)>0&&parseFloat(s.borderLeftWidth)>0;
   const q=c.getBoundingClientRect(),R=root.getBoundingClientRect(),bleed=q.width>=R.width-6&&!/svg|img|input|textarea|canvas/i.test(c.tagName);
   if(/^img$/i.test(c.tagName)&&q.width>=R.width-6)continue;if(box&&!bleed)add(q);else go(c)}};go(root);return b};
 document.querySelectorAll('.view *').forEach(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();
  if(r.width<120||r.height<44||!vis(e)||parseFloat(s.borderTopLeftRadius)<10)return;
  if(s.backgroundColor==='rgba(0, 0, 0, 0)'&&s.backgroundImage==='none'&&parseFloat(s.borderTopWidth)===0)return;
  if(/^(IMG|INPUT|TEXTAREA|svg)$/i.test(e.tagName)||e.matches('.btn,.seg,.seg *'))return;
  const b=ink(e);if(!b)return;const t=(b[1]-r.top)/z,l=(b[0]-r.left)/z,ri=(r.right-b[2])/z,bo=(r.bottom-b[3])/z;
  const row=(b[3]-b[1])/z<=56, f=[];
  if(row&&Math.abs(t-bo)>2.5)f.push('top/bottom');
  if(row&&e.querySelector('svg,img,.av')&&Math.abs(Math.min(t,bo)-l)>3)f.push('icon');
  if(!row&&t<0||!row&&bo<0||l<0||ri<0)f.push('overflow');
  if(!row&&Math.abs(t-bo)>4&&t<40)f.push('top/bottom');
  if(!row&&Math.abs(t-l)>4&&l>2&&t>2&&t<40)f.push('top/left');
  if(e.matches('.lx-hero,.rd2-hero,.pih,.state-card,.ci2,.pf3-code,.cat')||e.closest('.dsolo')||getComputedStyle(e).textAlign==='center')f.length=0;
  if(f.length){const k=(e.className.baseVal??e.className).toString().slice(0,40)||e.tagName;const m=k+'|'+[t,ri,bo,l].map(Math.round);if(!seen.has(m)){seen.add(m);out.push([k,'T R B L '+[t,ri,bo,l].map(x=>Math.round(x)).join(' '),f.join(','),Math.round(r.width/z)+'x'+Math.round(r.height/z)])}}
 });return out})()"""
agg = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); g = b.new_page(viewport={'width': w, 'height': h})
    g.route('**/*', lambda r: r.continue_() if 'localhost' in r.request.url else r.abort())
    for n in range(9, 77):
        g.goto('about:blank'); g.goto(f'http://localhost:8765/app/{q}#c{n:02d}'); g.wait_for_timeout(220)
        for k, m, f, s in g.evaluate(JS): agg.setdefault((k, m, f, s), []).append(n)
for (k, m, f, s), v in sorted(agg.items(), key=lambda x: x[0][2]): print(f'{f:18} {m:22} {s:9} {k:42} C{v}')
print(len(agg), 'to look at')
