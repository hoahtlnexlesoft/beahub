import asyncio, json, sys, collections
from playwright.async_api import async_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 375
Q=sys.argv[2] if len(sys.argv)>2 else ''
JS="""(()=>{const v=document.getElementById('view')||document.querySelector('#app>*');if(!v)return[];const cards=[];
document.querySelectorAll('#app *').forEach(c=>{const s=getComputedStyle(c),r=c.getBoundingClientRect();
 if(r.width<160||r.height<36)return; if(s.position==='fixed'||s.position==='absolute')return;
 const bg=s.backgroundColor, card=(bg!=='rgba(0, 0, 0, 0)'&&parseFloat(s.borderTopLeftRadius)>=10)||c.classList.contains('card');
 if(!card)return; if(c.parentElement.closest('.card,.lx-hero,.hero,.opt'))return;
 cards.push({c:(c.className.baseVal??c.className).toString().slice(0,40),x:Math.round(r.left),w:Math.round(r.width),t:Math.round(r.top+(v.scrollTop||0)),b:Math.round(r.bottom+(v.scrollTop||0))})});
const out=[];cards.sort((a,b)=>a.t-b.t);
for(let i=0;i<cards.length;i++){const a=cards[i];let n=null;for(let j=i+1;j<cards.length;j++){const c=cards[j];if(Math.abs(c.x-a.x)<4&&Math.abs(c.w-a.w)<4&&c.t>=a.b-1){n=c;break}}
 if(n){const g=n.t-a.b; if(g<40) out.push([a.c,n.c,g])}}
return out})()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':W,'height':812})
        await pg.goto(f'http://localhost:8765/app/{Q}#c09'); await pg.wait_for_timeout(900)
        await pg.add_style_tag(content='*{animation:none!important;transition:none!important}')
        tot=collections.Counter(); bad={}
        for sid in await pg.evaluate("Object.keys(SC)"):
            await pg.evaluate(f"go('{sid}')"); await pg.wait_for_timeout(200)
            gs=await pg.evaluate(JS)
            for a,c,g in gs: tot[g]+=1
            odd=[(a,c,g) for a,c,g in gs if g not in (16,)]
            if odd: bad[sid]=odd
            for a,c,g in gs:
                if g==16: print("G16",sid,a,c)
        print('gap histogram', sorted(tot.items(), key=lambda x:-x[1])[:15])
        for k,v in bad.items(): print(k, v[:4])
        await b.close()
asyncio.run(main())
