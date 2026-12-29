"""One gap. Blocks that follow each other on a page (cards, tiles, fields, buttons, notes) are all the same distance apart:
12 on every device (iPad uses the Duo open layout since 28 Dec), 16 on the desktop website (--gap in css/app.css). Section titles add their own space (tools/title-gap-audit.py).
Prints every place that differs, grouped by the container that sets the space. Exit code 1 if there are any.
python3 tools/gap-audit.py [ids,comma]"""
import sys, collections
from playwright.sync_api import sync_playwright
J = r"""()=>{
 const view=document.getElementById('view')||document.querySelector('#app'); if(!view) return [];
 const Z=view.currentCSSZoom||1, cs=e=>getComputedStyle(e);
 const vis=e=>{const r=e.getBoundingClientRect(),c=cs(e);return r.width>24&&r.height>6&&c.visibility!=='hidden'&&+c.opacity>.05&&c.position!=='absolute'&&c.position!=='fixed'};
 const solid=e=>{const c=cs(e),b=c.backgroundColor;return (b&&!/, 0\)$|transparent/.test(b))||c.backgroundImage!=='none'||(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none'&&!/, 0\)$/.test(c.borderTopColor)&&parseFloat(c.borderLeftWidth)>0)||/^(IMG|INPUT|TEXTAREA|CANVAS)$/.test(e.tagName)};
 const out=[]; const walk=e=>{ for(const k of e.children){ if(!vis(k)||k.matches('script,style,.sr-only,.dtop,.top')) { if(cs(k).display==='contents') walk(k); continue; }
   const own=[...k.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
   if((solid(k)&&!k.matches('.wrap,.main,.view,section.enter'))||own||!k.children.length||k.matches('p,h1,h2,h3,.note,svg')) out.push(k); else walk(k);} };
 walk(view);
 const B=out.map(e=>{const r=e.getBoundingClientRect();return {e,s:solid(e),l:r.left,r:r.right,t:r.top,b:r.bottom,h:r.height/Z}});
 const head=y=>{for(let e=y,i=0;e&&i<5;i++,e=e.firstElementChild){ if(e.matches('h2,h3,.flabel,.eyebrow')) return true; if(e.matches('.card,.lx-card,button,article')) return false; } return false};
 const nm=x=>x.tagName.toLowerCase()+'.'+[...x.classList].slice(0,3).join('.'), res=[];
 for(const a of B){ if(!a.s||a.h<34||a.e.closest('.chips,.srn-chips,.otp,.ss-row,.lx-scroll')) continue; // next block below in the same column
   const n=B.filter(b=>b!==a&&b.t>=a.b-6&&Math.min(a.r,b.r)-Math.max(a.l,b.l)>Math.min(a.r-a.l,b.r-b.l)*.5).sort((x,y)=>x.t-y.t)[0];
   if(!n||(n.s?n.h<34:!n.e.closest('.note,p'))) continue; if(n.e.matches('.sum-ch,.ci4-stub')||n.e.closest('.ci4-stub')||n.e.closest('.srn-hero')) continue; // C32: the ticket and its stub are one piece; C11b: the picture stands 24 clear of the field
   let c=a.e; while(c&&!c.contains(n.e)) c=c.parentElement; let x=a.e; while(x.parentElement!==c) x=x.parentElement; let y=n.e; while(y.parentElement!==c) y=y.parentElement;
   const C=cs(c); if(c===view||c.id==='app') continue;
   if(x.matches('.between,h2,h3,.flabel,.eyebrow')&&x.querySelector('h2,h3,.eyebrow')) continue; // a title over its card
   const two=x!==a.e&&!head(y)&&y.getBoundingClientRect().top>=x.getBoundingClientRect().bottom&&x.children.length>1&&x.children[1].getBoundingClientRect().left>x.children[0].getBoundingClientRect().right-2; // columns of different height: only the row's own edge counts
   if(head(y)) continue; // opens with a section title: tools/title-gap-audit.py checks it
   const own=(y.getBoundingClientRect().top-x.getBoundingClientRect().bottom)/Z, eye=(n.t-a.b)/Z;
   res.push({g:+(two||Math.abs(own-eye)<3.3?own:eye).toFixed(1),a:nm(a.e),b:nm(n.e),c:nm(c),k:C.display+' gap '+C.rowGap+' mb '+cs(x).marginBottom+' mt '+cs(y).marginTop,cx:nm(x),cy:nm(y)}); }
 for(const a of B){ if(!a.s||a.h<56||a.e.closest('.chips,.otp,.lxp-thumbs,.card,.lx-card,.dlg')&&!a.e.matches('.card,.lx-card')) continue; // cards side by side
   const n=B.filter(b=>b!==a&&b.s&&b.h>=56&&b.l>=a.r-1&&Math.min(a.b,b.b)-Math.max(a.t,b.t)>Math.min(a.b-a.t,b.b-b.t)*.5).sort((x,y)=>x.l-y.l)[0]; if(!n) continue;
   const g=(n.l-a.r)/Z; if(g>22) continue; let c=a.e; while(c&&!c.contains(n.e)) c=c.parentElement; let x=a.e; while(x.parentElement!==c) x=x.parentElement; let y=n.e; while(y.parentElement!==c) y=y.parentElement;
   res.push({g:+g.toFixed(1),c:'across '+nm(c),k:'column-gap '+cs(c).columnGap,cx:nm(x),cy:nm(y)}); }
 return res}"""
DEV = {'phone': (402, 874, '?sat=59'), 'duoF': (466, 678, '?duo=1'), 'duoO': (890, 626, '?duo=1'), 'ipadL': (1180, 820, ''), 'ipadP': (820, 1180, '')}
G = {'phone': 12, 'duoF': 12, 'duoO': 12, 'ipadL': 12, 'ipadP': 12}
DEV = {d: v for d, v in DEV.items() if f'--dev={d}' in sys.argv} or DEV
only = [a for a in sys.argv[1:] if not a.startswith('--')]; bad = collections.defaultdict(list); n = tot = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for d, (W, Ht, q) in DEV.items():
        g = b.new_page(viewport={'width': W, 'height': Ht}, reduced_motion='reduce'); g.route('**/*', lambda r: r.continue_() if 'localhost' in r.request.url else r.abort())
        g.goto(f'http://localhost:8765/app/{q}#c09'); g.wait_for_timeout(500); ids = only[0].split(',') if only else g.evaluate('ORDER')
        for i in ids:
            g.goto('about:blank'); g.goto(f'http://localhost:8765/app/{q}#{i}'); g.wait_for_timeout(300)
            for r in g.evaluate(J):
                tot += 1
                if r['g'] < 40 and abs(r['g'] - G[d]) > 1.2 and not (i in ('c73', 'c74', 'c75')): n += 1; bad[(r['c'], r['cx'] + ' → ' + r['cy'])].append((d, i, r['g'], r['k']))  # above 40: tiles of different height side by side; C73-75 are sample sheets
for (c, k), L in sorted(bad.items(), key=lambda x: -len(x[1])):
    print(f'{len(L):3} {c}  [{k}]  {L[0][3]}\n      ' + ' '.join(f'{d}:{i}={g:g}' for d, i, g, _ in L[:12]))
print(n, 'of', tot, 'gaps differ'); sys.exit(1 if n else 0)
