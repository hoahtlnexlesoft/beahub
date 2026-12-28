# every action that opens an overlay, on every page and device: must sit at the bottom right with four round corners (open wide screens)
import sys
from playwright.sync_api import sync_playwright
D={'port':(834,1194,'?sat=30'),'mini':(744,1133,'?sat=24'),'land':(1194,834,'?sat=30'),'duo':(1008,720,'?duo=1'),'fold':(520,720,'?duo=1'),'phone':(393,852,'')}
JS="()=>{const e=[...document.querySelectorAll('.scrim>.dlg,.sh-sheet')].filter(x=>x.offsetWidth).pop();if(!e)return null;const r=e.getBoundingClientRect(),c=getComputedStyle(e);return [Math.round(innerWidth-r.right),Math.round(innerHeight-r.bottom),Math.round(r.width),c.borderTopLeftRadius+'/'+c.borderBottomRightRadius,Math.round(r.top),(e.querySelector('h2,h3,b')||e).textContent.trim().slice(0,28)]}"
with sync_playwright() as p:
  b=p.chromium.launch()
  for d,(w,h,q) in D.items():
    g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');g.on('dialog',lambda x:x.dismiss())
    U=f'http://localhost:8765/app/{q}';g.goto(U+'#c09');g.wait_for_timeout(600);ids=g.evaluate('ORDER');S={};n=0
    for i in ids:
      g.goto('about:blank');g.goto(U+'#'+i);g.wait_for_timeout(260)
      acts=g.evaluate("()=>[...new Set([...document.querySelectorAll('#app [data-act]')].filter(e=>e.offsetWidth&&!e.disabled).map(e=>e.dataset.act))].filter(a=>!/^(toast|copy|back|q:|seg|chip|fav|pick|book|day|slot|qty)/.test(a)).slice(0,14)")
      for a in acts:
        try:
          g.evaluate("a=>{const e=[...document.querySelectorAll('#app [data-act]')].find(x=>x.dataset.act===a);e&&e.click()}",a);g.wait_for_timeout(70);r=g.evaluate(JS)
          if r:
            n+=1;S.setdefault(str(r[:2]+[r[3]])+' w'+str(r[2]),[]).append(f'{i}:{r[5]}@{r[4]}')
            g.goto('about:blank');g.goto(U+'#'+i);g.wait_for_timeout(200)
        except Exception as x: pass
    print('==',d,n)
    for k,v in S.items():print('  ',k,len(v),v[:5],flush=True)
