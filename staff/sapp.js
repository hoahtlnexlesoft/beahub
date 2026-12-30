// theme, same rule as the customer app (js/app.js)
{ const thSet = () => { const q = new URLSearchParams(location.search).get('brand'); let v = q !== '0'; try { if (q === null) v = localStorage.getItem('bh-theme') !== 'wine'; } catch (e) {} document.documentElement.classList.toggle('th-brand', v); }; thSet(); addEventListener('storage', e => { if (e.key === 'bh-theme') thSet(); }); }
// Staff app: shell, router, iPad frame
{
  const app = document.getElementById('app'), screenEl = document.querySelector('.screen');
  const H = []; let cur = null;
  const NAV = [['today', 'home', 'Home', 's02'], ['schedule', 'hourglass', 'Queue', 's04'], ['clock', 'clock', 'Clock', 's05'], ['pay', 'wallet', 'Pay', 's07'], ['me', 'user', 'Profile', 's10']];
  window.current = () => cur;
  // dialogs + toasts live inside the iPad screen
  window.dialog = html => { const s = document.createElement('div'); s.className = 'scrim sheet'; s.innerHTML = `<div class="dlg" role="dialog" aria-modal="true"><div class="sh-grab"></div>${html}</div>`; s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-close]')) s.remove(); }); screenEl.appendChild(s); const d = s.firstElementChild; d.tabIndex = -1; (d.querySelector('input:not([type=checkbox])') || d).focus({ preventScroll: true }); return s; };
  window.closeDlg = () => screenEl.querySelector('.scrim')?.remove();

  // centre Clock button: raised like the customer app's, colour = shift state, ring = share of today's shift done. Tapping opens S05, never clocks.
  const ckMid = (on, g) => { const st = ckSt(), sh = shiftOf(TK), tot = sh ? (sh[1] - sh[0]) * 60 : 0, f = st === 'out' || !tot ? 0 : Math.min(1, worked() / tot), C = 2 * Math.PI * 25, lab = { in: 'on shift', break: 'on break', out: 'not clocked in' }[st];
    return `<button class="sn mid ck-${st}${on ? ' on' : ''}" data-go="${g}"${on ? ' aria-current="page"' : ''} aria-label="Clock, ${lab}"><span class="sn-o">${st === 'out' ? '' : `<svg class="sn-r" viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="25"/><circle cx="29" cy="29" r="25" class="p" stroke-dasharray="${(f * C).toFixed(1)} ${C.toFixed(1)}"/></svg>`}${ic(st === 'break' ? 'cup' : 'clock', 28)}</span><span>Clock</span></button>`; };
  function shell(def, body) {
    const who = stf(ME()), sn = ([k, i, l, g]) => k === 'clock' ? ckMid(def.nav === k, g) : `<button class="sn${def.nav === k ? ' on' : ''}" data-go="${g}"${def.nav === k ? ' aria-current="page"' : ''}>${ic(i, 24)}<span>${l}</span>${k === 'clock' && ckSt() !== 'out' ? `<i class="lv ${ckSt()}"></i>` : ''}</button>`;
    return `<div class="ss">
      <div class="smain" data-nav="${def.nav || ""}"${def.back ? " data-sub" : ""}><span class="s-band" aria-hidden="true"></span><header class="stop${def.split ? ' split' : ''}">${def.back ? ibtn('left', { act: 'back', aria: 'Back' }) + (def.split ? hdLogo() : '') : hdLogo()}<div class="ttl">${hdTitle(def.title || def.n, def.crumb, /\d|your |Only/.test(def.crumb || ''))}</div>${def.id === 's11' ? '' : ibtn('bell', { go: 's11', dot: true, aria: 'Notifications' })}</header>
        <div class="sview" id="view">${body}</div><nav class="stab" aria-label="Main">${NAV.map(sn).join('')}</nav></div>
      <nav class="sdr" aria-label="Main"><div class="sdr-st"><b>9:41</b><span><svg viewBox="0 0 18 12" width="15" height="10"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor"/><rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg viewBox="0 0 26 12" width="22" height="10"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="18" height="8" rx="2" fill="currentColor"/></svg></span></div>
        <div class="dpill sdr-p"><button class="sdr-b${def.id === 's11' ? ' on' : ''}" data-go="s11" aria-label="Notifications">${ic('bell', 23)}<i class="sdr-dot"></i></button></div>
        <div class="dpill sdr-p sdr-t">${NAV.map(([k, i, l, g]) => `<button class="sdr-tab${k === 'clock' ? ' ck-' + ckSt() : ''}${def.nav === k ? ' on' : ''}" data-go="${g}"${def.nav === k ? ' aria-current="page"' : ''}>${ic(i, 23)}<span>${l}</span>${k === 'clock' && ckSt() !== 'out' ? `<i class="lv ${ckSt()}"></i>` : ''}</button>`).join('')}</div></nav></div>`;
  }
  // a sheet or dialog belongs to the screen that opened it: moving to another screen (or picking the same one again) always closes it
  const closeOver = () => document.querySelectorAll('.scrim').forEach(x => x.remove());
  function render(id, anim = true) {
    if (anim) closeOver();
    const def = SC[id] || SC.s02, was = SC[cur]; cur = def.id;
    const keep = !anim && document.getElementById('view')?.scrollTop;
    let body; try { body = def.render(); } catch (e) { console.error(e); body = '<p>Could not draw this screen.</p>'; }
    app.innerHTML = def.layout === 'bare' ? body : shell(def, `<div class="sw2">${body}</div>`);
    const v = document.getElementById('view');
    if (v && anim) v.classList.add(def.split && was && was.split ? 'enter2' : 'enter'); // in the account area only the right side changes
    const hd = app.querySelector('.stop'), sm = app.querySelector('.smain');
    if (v && hd) { // content runs under the header and melts away, as in the customer app
      const fit = () => sm.style.setProperty('--hh', hd.offsetHeight + 'px'), on = () => headScroll(hd, v, sm);
      fit(); new ResizeObserver(fit).observe(hd); v.addEventListener('scroll', on, { passive: true }); requestAnimationFrame(on);
    }
    if (v && keep) v.scrollTop = keep;
    document.title = `${def.n} · BeaHub Staff`;
    try { def.mount && def.mount(app); } catch (e) { console.error(e); }
    try { window.sDuo && sDuo(app); } catch (e) { console.error(e); }
    drawer();
    if (anim) Motion.enter((v && v.classList.contains('enter2') && v.querySelector('.ac-r')) || v || app.firstElementChild);
  }
  const timers = [];
  window.every = (f, ms) => timers.push(setInterval(f, ms));
  window.later = (f, ms) => timers.push(setTimeout(f, ms));
  window.go = (id, push = true) => { if (!SC[id]) return; timers.splice(0).forEach(t => { clearInterval(t); clearTimeout(t); }); closeDlg(); if (push) H.push(id); history.replaceState(null, '', '#' + id); render(id); };
  window.rerender = () => render(cur, false);
  const UP = { s03: 's02', s06: 's05', s08: 's07', s11: 's10', s12: 's10', s13: 's10', s14: 's11', s09: 's07' };
  ACT.back = () => { H.pop(); const p = H.pop(); go(p && p !== cur && p !== 's01' ? p : UP[cur] || 's02'); };
  ACT.filter = a => { const [k, ...v] = a.split(':'); S.filter[k] = v.join(':'); rerender(); };
  ACT.tab = a => { const [k, ...v] = a.split(':'); S.tab[k] = v.join(':'); rerender(); };
  ACT.toast = a => { const [t, d, i] = a.split('|'); toast(t, d, i || 'check'); };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act],[data-go]'); if (!el) return;
    if (el.dataset.set) el.dataset.set.split(',').forEach(p => { const [k, v] = p.split('='); S.cur[k] = v; });
    if (el.dataset.act) { const [n, ...r] = el.dataset.act.split(':'); ACT[n] && ACT[n](r.join(':'), el, e); return; }
    if (el.closest('#drawer')) dr.classList.remove('open');
    go(el.dataset.go);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeDlg(); dr.classList.remove('open'); }
    if (cur === 's01' && /^\d$/.test(e.key) && !e.target.matches('input,textarea')) ACT.pin(e.key);
  });

  // screen directory
  const dr = document.getElementById('drawer');
  function drawer() {
    const groups = [...new Set(ORDER.map(i => SC[i].g))];
    dr.innerHTML = `<div class="between"><div>${ART.logo(26)}<p class="mut xs" style="margin-top:6px">Staff app · ${ORDER.length} screens</p></div>${ibtn('x', { act: 'dr', aria: 'Close' })}</div>` + groups.map(g => `<h4>${g}</h4>` + ORDER.filter(i => SC[i].g === g).map(i => `<button class="s${i === cur ? ' on' : ''}" data-go="${i}"><small>${i.toUpperCase()}</small>${SC[i].n}</button>`).join('')).join('');
  }
  ACT.dr = () => dr.classList.toggle('open');
  const allBtn = document.getElementById('all'); allBtn.textContent = ORDER.length + ' screens'; allBtn.addEventListener('click', () => dr.classList.toggle('open'));
  document.getElementById('lg').innerHTML = ART.logo(30);

  // device frame: iPad or phone, scaled to fit; full screen on a real tablet or phone
  const dev = document.getElementById('device'), holder = document.getElementById('holder'), wrap = document.getElementById('wrap');
  const SZ = { land: [1194, 834], port: [834, 1194], phone: [440, 956] }, B = 18;
  const native = matchMedia('(pointer: coarse)').matches && !/frame=1/.test(location.search) || /frame=0/.test(location.search);
  if (native) document.body.classList.add('native');
  // iPhone Duo open: the iPad landscape page, scaled down, with the menu down the right edge like the customer app (Triet 29 Dec)
  { const dq = matchMedia('(min-width:860px) and (max-width:960px) and (max-height:700px)'), dset = () => { document.documentElement.classList.toggle('sduo', native && innerWidth >= 760 && (/[?&]duo=1/.test(location.search) || dq.matches)); document.documentElement.classList.toggle('sfold', native && !document.documentElement.classList.contains('sduo') && matchMedia('(min-width:440px) and (max-width:520px) and (min-height:640px) and (max-height:720px)').matches); }; dset(); dq.addEventListener?.('change', dset);
    // the viewer folds the Duo in place without reloading, so the duo=1 page must drop the two-column layout when the screen narrows to the outer display, and bring it back on unfold (Triet 30 Dec)
    let was = document.documentElement.classList.contains('sduo') + '' + document.documentElement.classList.contains('sfold'); addEventListener('resize', () => { dset(); const now = document.documentElement.classList.contains('sduo') + '' + document.documentElement.classList.contains('sfold'); if (now !== was && cur) { was = now; render(cur, false); } }); }
  { const m = location.search.match(/[?&]sat=(\d+)/); if (m) document.body.style.setProperty('--sat', m[1] + 'px'); }
  function fit() {
    if (native) return;
    const [w, h] = SZ[ST.orient], W = w + B * 2, Hh = h + B * 2;
    const s = Math.min((wrap.clientWidth - 32) / W, (wrap.clientHeight - 24) / Hh, 1);
    dev.style.width = W + 'px'; dev.style.height = Hh + 'px'; dev.style.transform = `scale(${s})`;
    holder.style.width = W * s + 'px'; holder.style.height = Hh * s + 'px';
  }
  function orient(o) { ST.orient = o; dev.className = o; document.getElementById('o-l').classList.toggle('on', o === 'land'); document.getElementById('o-p').classList.toggle('on', o === 'port'); document.getElementById('o-m').classList.toggle('on', o === 'phone'); fit(); if (cur) rerender(); }
  document.getElementById('o-l').onclick = () => orient('land');
  document.getElementById('o-p').onclick = () => orient('port');
  document.getElementById('o-m').onclick = () => orient('phone');
  new ResizeObserver(fit).observe(wrap);
  fit();

  window.addEventListener('hashchange', () => { closeOver(); const id = location.hash.slice(1); if (id !== cur && SC[id]) { H.push(id); render(id); } });
  const start = location.hash.slice(1);
  H.push(SC[start] ? start : 's01'); render(H[0]);
  { let w = innerWidth >= 820; addEventListener('resize', () => { const n = innerWidth >= 820; if (n !== w) { w = n; rerender(); } }); }
}
