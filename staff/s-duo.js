// iPhone Duo, open (html.sduo): the folded page's blocks dealt into two columns, one each side of the hinge, as the customer app does (js/duo.js).
// Nothing sits across the middle fold. Each column is its own container, so the blocks keep their phone layout.
window.sDuo = (app) => {
  if (!document.documentElement.classList.contains('sduo')) return;
  const wrap = app.querySelector('.sview>.sw2'); if (!wrap) return;
  const scr = document.querySelector('.screen'), sr = scr.getBoundingClientRect(), wr = wrap.getBoundingClientRect(), z = sr.width / scr.offsetWidth || 1;
  const GAP = 24, hx = sr.left + sr.width / 2, lw = Math.round((hx - GAP / 2 * z - wr.left) / z), rw = Math.round((wr.right - hx - GAP / 2 * z) / z);
  const hd = app.querySelector('.stop'); if (hd) { hd.style.width = ''; const hr = hd.getBoundingClientRect(); hd.style.width = Math.round((hx - GAP / 2 * z - hr.left) / z) + 'px'; } // the title stays on the left screen, clear of the fold
  // wrappers that only group blocks: their children are dealt one by one
  const OPEN = '.sw2,.v2,.v2-l,.ck2,.ck-r,.pay2,.sl,.aj,.ac,.ac-l,.ac-r,.ac-2,.xnt,.ts2,.do2,.ofl2,.sd,.tw';
  const leaves = (el, out = []) => { for (const c of el.children) { if (c.matches(OPEN) && c.children.length) leaves(c, out); else out.push(c); } return out; };
  wrap.style.width = lw + 'px'; wrap.classList.add('sd-m');                 // measure the blocks at the left column's width, stacked
  let L = leaves(wrap);
  const acL = wrap.querySelector('.ac.ac-0>.ac-l'); if (acL) { const own = leaves(acL); L = L.filter(e => !own.includes(e)).concat(own); } // profile: who you are first, the account menu and Lock / Log out on the right
  const tmp = document.createElement('div'); tmp.className = 'sd-c'; wrap.append(tmp); tmp.append(...L);
  [...wrap.children].forEach(c => { if (c !== tmp) c.remove(); });
  const R = L.map(e => e.getBoundingClientRect()), vis = R.map(r => r.height > 0), V = L.filter((e, i) => vis[i]);
  if (V.length < 2) { wrap.style.width = ''; wrap.classList.remove('sd-m'); return; }
  const top = R.find((r, i) => vis[i]).top, end = Math.max(...R.map(r => r.bottom));
  let k = 0, best = 1e9;
  for (let i = 1; i < L.length; i++) {
    if (!vis[i]) continue; let j = i - 1; while (j >= 0 && !vis[j]) j--; if (j < 0) continue;
    if (R[i].top < R[j].bottom - 4) continue;                                // never cut inside a row
    const a = R[j].bottom - top, b = end - R[i].top, head = R[j].height < 56 || (R[i].height < 56 && L[i].matches('.ac-x,.fix,.va,.xoff'));  // nor right after a small title or filter row
    const c = Math.max(a, b) + (head ? 400 : 0) - (L[i].matches('.pane2,[data-sd-right]') ? 1e5 : 0);
    if (c < best) { best = c; k = i; }
  }
  const right = document.createElement('div'); right.className = 'sd-c sd-r'; tmp.classList.add('sd-l');
  right.append(...L.slice(k)); wrap.append(right);
  wrap.style.width = ''; wrap.classList.remove('sd-m'); wrap.classList.add('sd-pair'); wrap.style.gridTemplateColumns = `${lw}px ${Math.max(rw, 200)}px`; wrap.style.columnGap = GAP + 'px';
};
