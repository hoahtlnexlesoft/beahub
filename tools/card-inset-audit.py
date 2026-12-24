import asyncio, collections, sys
from playwright.async_api import async_playwright
W=int(sys.argv[1]); Q=sys.argv[2] if len(sys.argv)>2 else ''
JS="""(()=>{const res=[];
document.querySelectorAll('#view .card, #view [class*="lx-card"], .dlg').forEach(c=>{if(c.parentElement.closest('.card'))return;const r=c.getBoundingClientRect();if(r.width<160||r.height<40)return;
 const tw=document.createTreeWalker(c,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.textContent.trim()?1:2});let n,top=1e9,bot=-1e9,left=1e9;
 while(n=tw.nextNode()){const rg=document.createRange();rg.selectNodeContents(n);for(const q of rg.getClientRects()){if(q.width<1)continue;top=Math.min(top,q.top);bot=Math.max(bot,q.bottom);left=Math.min(left,q.left)}}
 c.querySelectorAll('img,svg,.av,.ico,.lx-ic,input,button').forEach(e=>{const q=e.getBoundingClientRect();if(q.width>8&&q.height>8&&q.top>=r.top-1&&q.bottom<=r.bottom+1){top=Math.min(top,q.top);bot=Math.max(bot,q.bottom);left=Math.min(left,q.left)}});
 if(top>1e8)return; res.push([(c.className||'').toString().slice(0,28),Math.round(top-r.top),Math.round(r.bottom-bot),Math.round(left-r.left)])});return res})()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':W,'height':812})
        await pg.goto(f'http://localhost:8765/app/{Q}#c09'); await pg.wait_for_timeout(800)
        await pg.add_style_tag(content='*{animation:none!important;transition:none!important}')
        T=collections.Counter();B=collections.Counter();L=collections.Counter(); odd=collections.defaultdict(list)
        for sid in await pg.evaluate("Object.keys(SC)"):
            await pg.evaluate(f"go('{sid}')"); await pg.wait_for_timeout(150)
            for c,t,bt,l in await pg.evaluate(JS):
                T[t]+=1;B[bt]+=1;L[l]+=1
                if not (12<=t<=18) or not (12<=bt<=18) or not(14<=l<=18): odd[sid].append((c,t,bt,l))
        print('top',T.most_common(12));print('bottom',B.most_common(12));print('left',L.most_common(10))
        for k,v in odd.items(): print(k,v[:4])
        await b.close()
asyncio.run(main())
