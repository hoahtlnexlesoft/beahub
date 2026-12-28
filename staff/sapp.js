// theme, same rule as the customer app (js/app.js)
{ const thSet = () => { const q = new URLSearchParams(location.search).get('brand'); let v = q !== '0'; try { if (q === null) v = localStorage.getItem('bh-theme') !== 'wine'; } catch (e) {} document.documentElement.classList.toggle('th-brand', v); }; thSet(); addEventListener('storage', e => { if (e.key === 'bh-theme') thSet(); }); }
// Staff app: shell, router, iPad frame
{
  const app = document.getElementById('app'), screenEl = document.querySelector('.screen');
  const H = []; let cur = null;
  const NAV = [['today', 'cal', 'Today', 's02'], ['checkin', 'qr', 'Check-in', 's04'], ['clients', 'user', 'Clients', 's08'], ['orders', 'bag', 'Orders', 's10'], ['team', 'grid', 'Team', 's12'], ['reports', 'sliders', 'Reports', 's13'], ['inventory', 'tag', 'Stock', 's14'], ['settings', 'store', 'Salon', 's15']];
  window.current = () => cur;
  // dialogs + toasts live inside the iPad screen
  window.dialog = html => { const s = document.createElement('div'); s.className = 'scrim sheet'; s.innerHTML = `<div class="dlg" role="dialog" aria-modal="true"><div class="sh-grab"></div>${html}</div>`; s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-close]')) s.remove(); }); screenEl.appendChild(s); const d = s.firstElementChild; d.tabIndex = -1; (d.querySelector('input:not([type=checkbox])') || d).focus({ preventScroll: true }); return s; };
  window.closeDlg = () => screenEl.querySelector('.scrim')?.remove();

  function shell(def, body) {
    const pend = SO.filter(o => o.st === 'Pending').length + RF.filter(r => r.st === 'Open').length, toPay = AP.filter(a => a.st === 'completed').length;
    const who = ST.user || 'Anna B.';
    return `<div class="ss"><nav class="srail" aria-label="Main"><span class="mk">${ART.mark(40)}</span>
      ${NAV.map(([k, i, l, g]) => `<button class="sn${def.nav === k ? ' on' : ''}" data-go="${g}" aria-current="${def.nav === k ? 'page' : 'false'}">${ic(i, 22)}${l}${k === 'orders' && pend ? `<span class="bd">${pend}</span>` : k === 'today' && toPay ? `<span class="bd">${toPay}</span>` : ''}</button>`).join('')}
      <button class="me" data-go="s01" aria-label="Lock">${who === 'Anna B.' ? '<span class="ini" style="width:42px;height:42px;background:var(--rose);color:#fff">AB</span>' : av(D.staff.find(s => s.name === who), 42)}${ic('lock', 14)}</button></nav>
      <div class="smain"><header class="stop">${(def.back ?? !NAV.some(n => n[3] === def.id)) && H.length > 1 ? ibtn('left', { act: 'back', aria: 'Back' }) : ''}<div class="ttl"><span class="crumb">${def.crumb || def.g}</span><h1>${def.title || def.n}</h1></div>
        ${btn('Walk-in', { k: 'ghost', sm: true, ic: 'user', act: 'walkin' })}${btn('New booking', { sm: true, ic: 'plus', act: 'newB' })}${ibtn('bell', { go: 's16', dot: true, aria: 'Activity' })}</header>
        <div class="sview" id="view">${body}</div></div></div>`;
  }
  // a sheet or dialog belongs to the screen that opened it: moving to another screen (or picking the same one again) always closes it
  const closeOver = () => document.querySelectorAll('.scrim').forEach(x => x.remove());
  function render(id, anim = true) {
    if (anim) closeOver();
    const def = SC[id] || SC.s02; cur = def.id;
    const keep = !anim && document.getElementById('view')?.scrollTop;
    let body; try { body = def.render(); } catch (e) { console.error(e); body = '<p>Could not draw this screen.</p>'; }
    app.innerHTML = def.layout === 'bare' ? body : shell(def, `<div class="sw2">${body}</div>`);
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
  window.go = (id, push = true) => { if (!SC[id]) return; timers.splice(0).forEach(t => { clearInterval(t); clearTimeout(t); }); closeDlg(); if (push) H.push(id); history.replaceState(null, '', '#' + id); render(id); };
  window.rerender = () => render(cur, false);
  ACT.back = () => { H.pop(); go(H[H.length - 1] || 's02', false); };
  ACT.filter = a => { const [k, ...v] = a.split(':'); S.filter[k] = v.join(':'); rerender(); };
  ACT.tab = a => { const [k, ...v] = a.split(':'); S.tab[k] = v.join(':'); rerender(); };
  ACT.toast = a => { const [t, d, i] = a.split('|'); toast(t, d, i || 'check'); };
  ACT.newB = () => { ST.newb = { client: null, items: ['cut'], staff: 'er', time: null }; S.tab.nbk = 'Booking'; go('s05'); };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act],[data-go]'); if (!el) return;
    if (el.dataset.set) el.dataset.set.split(',').forEach(p => { const [k, v] = p.split('='); S.cur[k] = v; });
    if (el.dataset.act) { const [n, ...r] = el.dataset.act.split(':'); ACT[n] && ACT[n](r.join(':'), el, e); return; }
    if (el.closest('#drawer')) dr.classList.remove('open');
    H.length = 0; H.push(cur); go(el.dataset.go);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeDlg(); dr.classList.remove('open'); }
    if (cur === 's01' && /^\d$/.test(e.key)) ACT.pin(e.key);
    if (cur === 's04' && /^\d$/.test(e.key) && !e.target.matches('input,textarea')) ACT.cd(e.key);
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

  // iPad frame: scale to fit, rotate, or go full-screen on a real tablet
  const dev = document.getElementById('device'), holder = document.getElementById('holder'), wrap = document.getElementById('wrap');
  const SZ = { land: [1194, 834], port: [834, 1194] }, B = 18;
  const native = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) >= 700 && !/frame=1/.test(location.search) || /frame=0/.test(location.search);
  if (native) document.body.classList.add('native');
  { const m = location.search.match(/[?&]sat=(\d+)/); if (m) document.body.style.setProperty('--sat', m[1] + 'px'); }
  function fit() {
    if (native) return;
    const [w, h] = SZ[ST.orient], W = w + B * 2, Hh = h + B * 2;
    const s = Math.min((wrap.clientWidth - 32) / W, (wrap.clientHeight - 24) / Hh, 1);
    dev.style.width = W + 'px'; dev.style.height = Hh + 'px'; dev.style.transform = `scale(${s})`;
    holder.style.width = W * s + 'px'; holder.style.height = Hh * s + 'px';
  }
  function orient(o) { ST.orient = o; dev.className = o; document.getElementById('o-l').classList.toggle('on', o === 'land'); document.getElementById('o-p').classList.toggle('on', o === 'port'); fit(); }
  document.getElementById('o-l').onclick = () => orient('land');
  document.getElementById('o-p').onclick = () => orient('port');
  new ResizeObserver(fit).observe(wrap);
  fit();

  window.addEventListener('hashchange', () => { closeOver(); const id = location.hash.slice(1); if (id !== cur && SC[id]) { H.push(id); render(id); } });
  const start = location.hash.slice(1);
  H.push(SC[start] ? start : 's01'); render(H[0]);
}
