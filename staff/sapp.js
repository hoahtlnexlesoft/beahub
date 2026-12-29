// theme, same rule as the customer app (js/app.js)
{ const thSet = () => { const q = new URLSearchParams(location.search).get('brand'); let v = q !== '0'; try { if (q === null) v = localStorage.getItem('bh-theme') !== 'wine'; } catch (e) {} document.documentElement.classList.toggle('th-brand', v); }; thSet(); addEventListener('storage', e => { if (e.key === 'bh-theme') thSet(); }); }
// Staff app: shell (bottom tabs on phones, side rail on wide screens), router, device frame
var H = [];
{
  const app = document.getElementById('app'), screenEl = document.querySelector('.screen');
  let cur = null;
  const TABS = [['home', 'home', 'Home', 'home'], ['queue', 'grid', 'Queue', 's13'], ['sched', 'cal', 'Schedule', 's19'], ['me', 'user', 'Profile', 's21']];
  window.current = () => cur;
  window.dialog = html => { const s = document.createElement('div'); s.className = 'scrim sheet'; s.innerHTML = `<div class="dlg" role="dialog" aria-modal="true"><div class="sh-grab"></div>${html}</div>`; s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-close]')) s.remove(); }); screenEl.appendChild(s); const d = s.firstElementChild; d.tabIndex = -1; (d.querySelector('input:not([type=checkbox]),textarea') || d).focus({ preventScroll: true }); return s; };
  window.closeDlg = () => screenEl.querySelectorAll('.scrim').forEach(x => x.remove());

  const tabBtn = (def, [k, i, l, g], cls) => `<button class="${cls}${def.tab === k ? ' on' : ''}" ${g === 'home' ? 'data-act="home"' : `data-go="${g}"`} aria-current="${def.tab === k ? 'page' : 'false'}">${ic(i, 24)}<span>${l}</span></button>`;
  function head(def) {
    const n = unread(), bell = `<button class="ibtn sx-bell" data-go="s24" aria-label="Notifications, ${n} unread">${ic('bell')}${n ? '<i class="sx-bdot"></i>' : ''}</button>`;
    if (def.head === 'home') return `<header class="sx-top"><span class="sx-loc">${ic('pin', 16)}${ME.loc}</span><span class="sp"></span>${bell}<button class="sx-me" data-go="s21" aria-label="Profile">${av(stf('er'), 40)}</button></header>`;
    const back = def.back && H.length > 1;
    return `<header class="sx-top${def.back ? ' push' : ''}">${def.back ? `<button class="ibtn" data-act="back" aria-label="Back">${ic('left')}</button>` : ''}<h1 class="sx-ttl">${def.title || def.n}</h1><span class="sp"></span>${def.right ? def.right() : ''}${def.tab ? bell : ''}</header>`;
  }
  function shell(def, body) {
    const pushed = !def.tab;
    return `<div class="sx-shell${pushed ? ' pushed' : ''}"><nav class="sx-rail" aria-label="Main"><span class="sx-mk">${ART.mark(36)}</span>${TABS.map(t => tabBtn(def, t, 'sx-rb')).join('')}</nav>
      <div class="sx-main">${head(def)}<div class="sx-view" id="view"><div class="sx-in${def.nar ? ' nar' : ''}">${body}</div></div></div>
      ${pushed ? '' : `<nav class="sx-tabs" aria-label="Main">${TABS.map(t => tabBtn(def, t, 'sx-tb')).join('')}</nav>`}</div>`;
  }
  function render(id, anim = true) {
    if (anim) closeDlg();
    const def = SC[id] || SC.s04; cur = def.id;
    const keep = !anim && document.getElementById('view')?.scrollTop;
    let body; try { body = def.render(); } catch (e) { console.error(e); body = '<p>Could not draw this screen.</p>'; }
    app.innerHTML = def.layout === 'bare' ? `<div class="sx-bare">${body}</div>` : shell(def, body);
    const v = document.getElementById('view');
    if (v && anim) v.classList.add('enter');
    if (v && keep) v.scrollTop = keep;
    document.title = `${def.n} · BeaHub Staff`;
    try { def.mount && def.mount(app); } catch (e) { console.error(e); }
    drawer();
  }
  const timers = [];
  window.every = (f, ms) => timers.push(setInterval(f, ms));
  window.later = (f, ms) => timers.push(setTimeout(f, ms));
  // demo: opened from the screen list or a link, a screen sets up the state it shows (e.g. S11 puts the shift on break)
  window.go = (id, push = true, demo = false) => { if (!SC[id]) return; timers.splice(0).forEach(t => { clearInterval(t); clearTimeout(t); }); closeDlg(); if (demo && SC[id].demo) SC[id].demo(); if (push) H.push(id); history.replaceState(null, '', '#' + id); render(id); };
  window.rerender = () => render(cur, false);
  ACT.back = () => { H.pop(); const p = H[H.length - 1]; if (p) go(p, false); else ACT.home(); };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act],[data-go]'); if (!el || el.disabled) return;
    if (el.dataset.act) { const [n, ...r] = el.dataset.act.split(':'); ACT[n] && ACT[n](r.join(':'), el, e); return; }
    const fromDr = !!el.closest('#drawer'); if (fromDr) dr.classList.remove('open');
    const g = el.dataset.go, tabRoot = SC[g] && SC[g].tab && !el.closest('.sx-view');
    if (tabRoot || fromDr) H.length = 0;
    go(g, true, fromDr);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDlg(); dr.classList.remove('open'); } });

  // screen directory
  const dr = document.getElementById('drawer');
  function drawer() {
    const groups = [...new Set(ORDER.map(i => SC[i].g))];
    dr.innerHTML = `<div class="between"><div>${ART.logo(26)}<p class="mut xs" style="margin-top:6px">Staff app · ${ORDER.length} screens</p></div>${ibtn('x', { act: 'dr', aria: 'Close' })}</div>` + groups.map(g => `<h4>${g}</h4>` + ORDER.filter(i => SC[i].g === g).map(i => `<button class="s${i === cur ? ' on' : ''}" data-go="${i}"><small>${i.toUpperCase()}</small>${SC[i].n}</button>`).join('')).join('');
  }
  ACT.dr = () => dr.classList.toggle('open');
  const allBtn = document.getElementById('all'); allBtn.textContent = ORDER.length + ' screens'; allBtn.addEventListener('click', () => dr.classList.toggle('open'));
  document.getElementById('lg').innerHTML = ART.logo(30);

  // device frame: phone, iPhone Duo folded / open, iPad landscape / portrait; full screen on a real device or inside the review page (frame=0)
  const dev = document.getElementById('device'), holder = document.getElementById('holder'), wrap = document.getElementById('wrap');
  const SZ = { phone: [440, 956, 12, 'iPhone 16 Pro Max'], fold: [466, 678, 12, 'iPhone Duo · folded'], open: [890, 626, 12, 'iPhone Duo · open'], land: [1194, 834, 18, 'iPad · landscape'], port: [834, 1194, 18, 'iPad · portrait'] };
  const native = matchMedia('(pointer: coarse)').matches && !/frame=1/.test(location.search) || /frame=0/.test(location.search);
  if (native) document.body.classList.add('native');
  { const m = location.search.match(/[?&]sat=(\d+)/); if (m) document.body.style.setProperty('--sat', m[1] + 'px'); }
  let D0 = 'phone'; try { D0 = localStorage.getItem('bh-staff-dev') || 'phone'; } catch (e) {}
  if (!SZ[D0]) D0 = 'phone';
  function fit() {
    if (native) return;
    const [w, h, B] = SZ[D0], W = w + B * 2, Hh = h + B * 2;
    const s = Math.min((wrap.clientWidth - 32) / W, (wrap.clientHeight - 24) / Hh, 1);
    dev.style.width = W + 'px'; dev.style.height = Hh + 'px'; dev.style.padding = B + 'px'; dev.style.transform = `scale(${s})`;
    holder.style.width = W * s + 'px'; holder.style.height = Hh * s + 'px';
  }
  function setDev(k) { D0 = k; try { localStorage.setItem('bh-staff-dev', k); } catch (e) {} dev.className = k; document.querySelectorAll('#devs button').forEach(b => b.classList.toggle('on', b.dataset.d === k)); document.getElementById('devn').textContent = SZ[k][3]; fit(); }
  document.getElementById('devs').innerHTML = [['phone', 'Phone'], ['fold', 'Duo folded'], ['open', 'Duo open'], ['port', 'iPad portrait'], ['land', 'iPad landscape']].map(([k, l]) => `<button data-d="${k}" role="tab">${l}</button>`).join('');
  document.getElementById('devs').addEventListener('click', e => { const b = e.target.closest('[data-d]'); b && setDev(b.dataset.d); });
  new ResizeObserver(fit).observe(wrap);
  setDev(D0);

  window.addEventListener('hashchange', () => { const id = location.hash.slice(1); if (id !== cur && SC[id]) { H.length = 0; go(id, true, true); } });
  const start = location.hash.slice(1);
  if (SC[start]) go(start, true, true); else { ST.boot = 1; go('s01'); }
}
