// iPhone Duo, open: the same page as folded, not a new layout (Apple HIG: reflow — one column folded, the same blocks in two columns open).
// 1. fit(): shell screens keep the folded sizes. Width-based @media rules answer as if the screen were still the folded width.
// 2. pair(): the page's blocks are dealt into two columns, one on each side of the hinge, in reading order.
const Duo = (() => {
  const VW = 466, VH = 678, orig = new Map(); let on = null;
  const test = t => t.split(',').some(q => q.trim().split(/\s+and\s+/).every(f => {
    const m = f.match(/\((min|max)-(width|height|aspect-ratio):\s*([\d.]+)(?:\/([\d.]+))?/); if (!m) return /portrait/.test(f) || !/landscape/.test(f);
    const v = m[2] === 'width' ? VW : m[2] === 'height' ? VH : VW / VH, x = m[4] ? m[3] / m[4] : +m[3]; return m[1] === 'min' ? v >= x : v <= x; }));
  const walk = (rules, f) => { for (const r of rules) if (r.type === 4) { f(r); walk(r.cssRules, f); } };
  function fit(want) {
    if (want === on) return; on = want;
    for (const s of document.styleSheets) { let rules; try { rules = s.cssRules; } catch (e) { continue; }
      walk(rules, r => { const t = orig.get(r) || r.media.mediaText; if (!/width|height|aspect|orientation/.test(t)) return; orig.set(r, t); r.media.mediaText = want ? (test(t) ? 'all' : 'not all') : t; }); }
  }
  // wrappers that only group blocks: they may continue in the second column
  const OPEN = '.wrap>div:not([class]),.split>div:not(.card,.lx-card),.ad3-list,.sec:has(>.lc2-list),.lc2-list,.lx,.hm7,.ap,.nt-wrap,.split,.split>.sec,.lx-split,.lx-split>*,.lx-g2,.g2,.fu-two,.lx-rwtop,.lxp-hero,.lx-grid,.lxp-grid,.tm-all,.bk-pick,.of3,.gfl-g,.gfl,.gfd,.gb,.pi3,.pi-cols,.pi-cols>*,.lr,.dl2,.ofl,.rd2,.rp-wrap,.ci2-wrap,.ad3-wrap,.lx-g3,.wl-more,.cf,.side:not(.bk-step),.sec:has(>:is(.lx-grid,.lxp-grid)),.sec:has(>.card+.card),.sec:has(>.lx-card+.lx-card),.g4';
  const SKIP = '.lx-bar2';
  const opens = c => c.matches(OPEN) && (c.children.length > 1 || (c.children.length === 1 && c.firstElementChild.matches(OPEN)));
  const leaves = (el, out = []) => { for (const c of el.children) { if (c.matches(SKIP)) continue; if (opens(c)) leaves(c, out); else out.push(c); } return out; };
  const recipe = {};
  function pair(root, id, measure) {
    const wrap = root.querySelector('.dtwo .view>.wrap'); if (!wrap) return; if (wrap.querySelector(':scope>[data-duo-grid]')) { recipe[id] = recipe[id] || { k: 0, n: 0 }; return; } // [data-duo-grid] lays out its own two columns in CSS
    let f = wrap; for (;;) { const k = [...f.children].filter(c => !c.matches(SKIP + ',.lx-pagehead,.pi-sub,nav.seg')); if (k.length === 1 && opens(k[0])) f = k[0]; else break; }
    // a product's name, price and Add to bag open the second column, next to the photo
    const pull = f.querySelector('.lxp-hero>.lxp-info'), ph = pull && measure ? pull.getBoundingClientRect().height + 12 : 0; if (pull) pull.remove();
    const L = leaves(f); let k = 0, bare = false;
    if (measure) {
      const R = L.map(e => e.getBoundingClientRect()), vis = R.map(r => r.height > 0), end = Math.max(...R.map(r => r.bottom), 0), top = Math.min(...R.filter((r, i) => vis[i]).map(r => r.top), 0) || 0;
      let best = 1e9;
      for (let i = 1; i < L.length; i++) {
        if (!vis[i]) continue; let j = i - 1; while (j >= 0 && !vis[j]) j--; if (j < 0) continue;
        if (R[i].top < R[j].bottom - 4) continue;                       // never cut inside a row of tiles
        const a = R[j].bottom - R[0].top, b = end - R[i].top + ph, h = R[j].height < 60 && a > 60;  // nor right after a title, a search field or tabs
        const side = L[i].closest('.side,aside'), lead = side && !side.contains(L[j]);
        const note = R[i].height < 60 && i < L.length - 1 && L[i].firstElementChild && L[i].firstElementChild.matches('svg') && !L[i].matches('button,a'); // a small note belongs under what came before it
        const c = Math.max(a, b) + (b > a ? 24 : 0) + (h ? 160 : 0) + (note ? 160 : 0) - (lead ? 140 : 0) - (L[i].matches('.bk-step,[data-duo-right]') ? 1e5 : 0);
        if (c < best) { best = c; k = i; }
      }
      recipe[id] = { k, n: L.length };
    } else { const r = recipe[id]; k = r ? r.k : 0; bare = !!k && k >= L.length; }
    if (!k || (!L[k] && !bare)) { if (pull) f.append(pull); wrap.classList.add('dsolo'); return; }
    const right = document.createElement('div'), left = document.createElement('div'), cls = f === wrap ? '' : f.className;
    const bar = [...f.children].filter(c => c.matches(SKIP));
    if (!bare) { const rg = document.createRange(); rg.setStartBefore(L[k]); rg.setEndAfter(f.lastElementChild); right.append(rg.extractContents()); } // bare: a filter left too few rows, the right half stays empty
    while (f.firstChild) left.append(f.firstChild);
    if (pull) right.prepend(pull);
    left.className = (cls + ' dcol').trim(); right.className = (cls + ' dcol').trim(); f.classList.add('dpair');
    // the same photo cards on both sides: equal halves, so every card is one size (kept while filters change)
    const both = ['.lx-svc', '.lxp', '.tm-card', '.ofx', '.lx-gbtn'].some(t => left.querySelector(t) && right.querySelector(t));
    if (measure && both && id !== 'c50') recipe[id].eq = true;
    if (recipe[id] && recipe[id].eq) f.classList.add('deq'); f.append(left, right); bar.forEach(b => { b.classList.add('dside'); right.append(b); }); // the price + Book now card sits in the right column, under what it is about (never across the hinge)
  }
  // 3. sheets on the open screen are as wide as the screen and cut at the hinge: what it is about on the left, what to do on the right.
  //    The cut is one point in the sheet's own order, so folding simply puts the same children back in one column.
  const RIGHT = '.dls-lockable,.dls-blk~.dls-f,.gtm>ul,.vt-list,.ad3-big+h3,.es-dlg+p,.wh+*,.sh-f~.sh-f,.sh-note';
  function deal(box, open) {
    const host = box.querySelector('.dls,.gtm,.ad3-sheet') || box, done = host.querySelector(':scope>.ds2-c');
    if (open === !!done) return;
    if (!open) { host.querySelectorAll(':scope>.ds2-c').forEach(c => c.replaceWith(...c.childNodes)); box.classList.remove('ds2'); host.classList.remove('ds2-h'); return; }
    const E = [...host.children].filter(e => !e.matches('.sh-grab,.sh-h,.between,style,script')); if (E.length < 2 && !host.querySelector('.sh-opts')) return;
    box.classList.add('ds2'); host.classList.add('ds2-h');
    if (host.querySelector(':scope>.sh-opts')) return; // choices sit in two columns by CSS
    const pair2 = E.findIndex(e => e.matches('.sh-2')), k = pair2 > 0 ? pair2 : Math.max(1, E.findIndex(e => e.matches(RIGHT))), mk = (c, list) => { const d = document.createElement('div'); d.className = 'ds2-c ' + c; list[0].before(d); d.append(...list); };
    mk('ds2-l', E.slice(0, k)); mk('ds2-r', E.slice(k));
  }
  const sheets = (open = document.body.classList.contains('duo') && innerWidth >= 700) => document.querySelectorAll('.scrim.sheet>.dlg,.sh-sheet').forEach(b => {
    const at = [...b.querySelectorAll('.wh-c')].map(c => [c, c.scrollTop]); deal(b, false); /* sheets keep their phone layout everywhere; on open Duo they float on the right (CSS) */ at.forEach(([c, y]) => { c.scrollTop = y; }); }); // moving a wheel resets its scroll
  // 4. while one side scrolls, the shorter side stays put (stuck under the header); a side taller than the screen scrolls until its end, then holds
  let ro;
  function stick() {
    const v = document.getElementById('view'), cols = [...document.querySelectorAll('.dtwo .dpair>.dcol')];
    if (!v || !cols.length) return;
    const vr = v.getBoundingClientRect(), vh = v.clientHeight;
    const z = vr.height / v.offsetHeight || 1, pt = parseFloat(getComputedStyle(v).paddingTop) || 0; // the Duo page is scaled; sticky offsets are unscaled and count from inside the view's padding
    cols.forEach(c => { // stick where the column starts on an unscrolled page; a column taller than the screen holds once its end is in view
      const start = Math.max(0, (c.parentElement.getBoundingClientRect().top - vr.top) / z + v.scrollTop - pt);
      c.style.position = 'sticky'; c.style.alignSelf = 'start'; c.style.top = Math.round(Math.min(start, vh - pt - c.offsetHeight - 16)) + 'px'; });
    if (!ro && 'ResizeObserver' in window) ro = new ResizeObserver(() => requestAnimationFrame(stick));
    if (ro) { ro.disconnect(); cols.forEach(c => ro.observe(c)); ro.observe(v); }
  }
  return { sheets, refit: () => { const w = on; on = null; fit(w); }, fit, pair: (...a) => { pair(...a); requestAnimationFrame(stick); setTimeout(stick, 900); } /* again once the page's entrance motion has settled */, stick, known: id => !!recipe[id] };
})();
