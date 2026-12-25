# Spacing audit: card insets (top vs bottom, min 12) and list-row padding (above vs below) on every screen.
import asyncio, json, sys
from playwright.async_api import async_playwright
JS = r"""
() => {
  const R=e=>e.getBoundingClientRect();
  const shown=e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity!==0};
  const boxy=n=>{const s=getComputedStyle(n);const bg=s.backgroundColor;const a=bg.match(/rgba?\([^)]*?(?:,\s*([\d.]+))?\)$/);const hasBg=(a&&(a[1]===undefined||+a[1]>0.05))||s.backgroundImage!=='none';return hasBg||parseFloat(s.borderTopWidth)>0||parseFloat(s.borderBottomWidth)>0};
  const isCtl=n=>boxy(n)||['SVG','svg','IMG','INPUT','TEXTAREA','SELECT','VIDEO','CANVAS'].includes(n.tagName)||/(^| )(ico|lx-ic|btn|tag|chip|opt|sbox|otp|seg|pill|ibtn|ph|art|thumb|av)( |$)/.test(n.className&&n.className.toString());
  const content=el=>{let t=1e9,b=-1e9,l=1e9;const w=document.createTreeWalker(el,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:n=>{if(n.nodeType===1&&!shown(n))return NodeFilter.FILTER_REJECT;if(n.nodeType===1){const p=getComputedStyle(n).position;if(p==='absolute'||p==='fixed')return NodeFilter.FILTER_REJECT}return NodeFilter.FILTER_ACCEPT}});let n;
    while((n=w.nextNode())){let rc;if(n.nodeType===3){if(!n.textContent.trim())continue;const g=document.createRange();g.selectNodeContents(n);rc=g.getBoundingClientRect()}else if(isCtl(n)&&n!==el){rc=n.getBoundingClientRect()}else continue;
      if(!rc.width||!rc.height)continue;t=Math.min(t,rc.top);b=Math.max(b,rc.bottom);l=Math.min(l,rc.left)}return t<1e9?{t,b,l}:null};
  const nm=e=>(e.tagName.toLowerCase()+'.'+[...e.classList].join('.')).slice(0,46);
  const out=[];
  const roots=[document.querySelector('#app')||document.body,...document.querySelectorAll('.scrim,.sheet,.dlg')];
  const seen=new Set();
  roots.forEach(root=>root.querySelectorAll('.card,[class*="lx-card"],.dlg,.pi-box,.lx-facts,.pay-sum,.bk-sum').forEach(c=>{
    if(seen.has(c)||!shown(c))return;seen.add(c);const r=R(c);if(r.height<44||r.width<80)return;
    const s=getComputedStyle(c); if(parseFloat(s.paddingTop)===0&&parseFloat(s.paddingLeft)===0)return; // frame-less wrapper
    // skip cards whose first or last child is edge-to-edge media
    const k=content(c);if(!k)return;const bt=parseFloat(s.borderTopWidth)||0;
    const ins={t:Math.round(k.t-r.top-bt),b:Math.round(r.bottom-k.b-bt),l:Math.round(k.l-r.left)};
    if(ins.t<2||ins.b<2)return; // media bleeding to the edge
    const stretched=c.parentElement&&getComputedStyle(c.parentElement).display.includes('grid')&&[...c.parentElement.children].some(x=>x!==c&&Math.abs(R(x).top-r.top)<2);if((!stretched&&Math.abs(ins.t-ins.b)>3)||ins.l<12||ins.t<12)out.push(['card',nm(c),ins.t,ins.b,ins.l]);
    c.querySelectorAll(':scope .list>.li').forEach(li=>{if(!shown(li))return;const a=R(li),q=content(li);if(!q)return;const pt=Math.round(q.t-a.top),pb=Math.round(a.bottom-q.b);if(Math.abs(pt-pb)>3)out.push(['row',nm(c)+' '+(li.querySelector('b')?.textContent||'').slice(0,18),pt,pb])});
  }));
  return out;
}
"""
async def main():
    which=sys.argv[1]; vp={'p':(375,812,''),'t':(1180,820,''),'d':(375,812,'?duo=1')}[which]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':vp[0],'height':vp[1]})
        await pg.goto(f'http://localhost:8765/app/{vp[2]}#c09');await pg.wait_for_timeout(900)
        ids=sys.argv[2].split(',') if len(sys.argv)>2 else await pg.evaluate("Object.keys(SC)")
        res={}
        for sid in ids:
            try:
                await pg.evaluate(f"go('{sid}')");await pg.wait_for_timeout(160)
                r=await pg.evaluate(JS)
                if r:res[sid]=r
            except Exception as e:res[sid]=[['err',str(e)[:80]]]
        for k,v in res.items():
            for row in v: print(which,k,*row)
        await b.close()
asyncio.run(main())
