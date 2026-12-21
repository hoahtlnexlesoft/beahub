// Router, shell and event wiring
{
  const app = document.getElementById('app');
  const devLink = () => { const d = document.getElementById('devices'); if (d) d.href = '/showcase#' + (location.hash.slice(1) || 'c09'); };
  window.addEventListener('hashchange', devLink); setInterval(devLink, 600);
  if (window.top !== window) document.body.classList.add('embed');
  const H = [];
  let current = null;
  const NAV = [['home', 'Home', 'c09', 'home'], ['cal', 'Bookings', 'c35', 'bookings'], ['bag', 'Shop', 'c36', 'shop'], ['gift', 'Rewards', 'c50', 'rewards'], ['user', 'Profile', 'c60', 'profile']];

  const DUO = /[?&]duo=1/.test(location.search);
  { const m = location.search.match(/[?&]sat=(\d+)/); if (m) document.documentElement.style.setProperty('--sat', m[1] + 'px'); }
  if (DUO) document.body.classList.add('duo');
  // iPhone Duo: status bar, toolbar and tab bar sit in a vertical column on the trailing edge (Apple HIG, Designing for iPhone Duo)
  // iPhone Duo inner display (open, landscape): two panes split at the hinge, like Mail/Notes on Duo
  const isDuoOpen = () => DUO && innerWidth >= 700;
  function splitPanes() {
    const view = document.getElementById('view'), trail = document.querySelector('#trail .wrap'); if (!view || !trail) return;
    let host = view.querySelector('.wrap') || view, kids = [...host.children];
    while (kids.length === 1 && kids[0].children.length > 1 && !kids[0].matches('section,.card,.hero,.hm-aur,.pf-hero,form')) { host = kids[0]; kids = [...host.children]; }
    if (kids.length < 2) { document.querySelector('.dshell').classList.add('solo'); return; }
    let move = kids.findIndex(k => k.matches('aside,.side'));
    if (move < 1) {
      const room = view.clientHeight * .92; let h = 0; move = kids.length - 1;
      for (let i = 0; i < kids.length; i++) { h += kids[i].offsetHeight + 20; if (h > room && i > 0) { move = i; break; } }
      if (move === kids.length - 1 && kids.length > 2 && h < room) move = Math.ceil(kids.length / 2); // short page: balance the two pages
    }
    kids.slice(move).forEach(k => trail.appendChild(k));
  }
  let lastOpen = isDuoOpen();
  addEventListener('resize', () => { const o = isDuoOpen(); if (DUO && o !== lastOpen) { lastOpen = o; render(current, false); } });
  function duoShell(def, body) {
    const bag = bagTotals().count, back = def.back !== false && (def.back || H.length > 1);
    const open = isDuoOpen();
    return `<div class="dshell${open ? ' open' : ''}"><div class="main${open ? ' pane lead' : ''}"><header class="top dtop">${back ? ibtn('left', { act: 'back', aria: 'Back' }) : ''}<div class="ttl"><div><div class="crumb">${def.crumb || def.g}</div><span>${def.title || def.n}</span></div></div></header><div class="view" id="view">${body}</div></div>${open ? '<div class="pane trail"><div class="view" id="trail"><div class="wrap"></div></div></div>' : ''}
      <nav class="drail" aria-label="Main"><div class="dstat"><b>9:41</b><span><svg viewBox="0 0 18 12" width="15" height="10"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor"/><rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg viewBox="0 0 26 12" width="22" height="10"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="18" height="8" rx="2" fill="currentColor"/></svg></span></div>
      <div class="dpill">${[['search', 'c11', 'Search', 0], ['bell', 'c12', 'Notifications', 1], ['bag', 'c39', 'Bag', bag]].map(([i, g, l, d]) => `<button class="dbtn" data-go="${g}" aria-label="${l}">${ic(i)}${d ? '<i class="dot"></i>' : ''}</button>`).join('')}</div>
      <div class="dpill dtabs">${NAV.map(([i, l, go, k]) => `<button class="dtab${def.nav === k ? ' on' : ''}" data-go="${go}" aria-current="${def.nav === k ? 'page' : 'false'}">${ic(i)}<span>${l}</span></button>`).join('')}</div></nav></div>`;
  }
  function shell(def, body) {
    if (DUO) return duoShell(def, body);
    const u = D.user, bag = bagTotals().count;
    const rail = `<nav class="rail" aria-label="Main">
      <div class="logo">${ART.logo(34)}</div>
      ${NAV.map(([i, l, go, k]) => `<button class="nav${def.nav === k ? ' on' : ''}" data-go="${go}" aria-current="${def.nav === k ? 'page' : 'false'}">${ic(i)}${l}${k === 'shop' && bag ? `<span class="badge">${bag}</span>` : ''}</button>`).join('')}
      ${btn('Book a visit', { ic: 'plus', go: 'c21', cls: 'cta', full: true })}
      ${S.booked ? `<button class="mini" data-go="c31" style="text-align:left"><span class="lbl">Next visit</span><b>Color Treatment</b><span>Sat, 4 Apr · 10:00 AM</span><span class="row" style="gap:8px">${av(stf('er'), 24)}Emily R. · ${salon().name}</span></button>` : `<div class="mini"><span class="lbl">No visit booked</span><b>Treat yourself</b><span>Find a time that suits you.</span></div>`}
      <button class="me" data-go="c60" style="text-align:left"><span class="av" style="width:40px;height:40px;background:var(--rose);display:grid;place-items:center;font-weight:800">SJ</span><span>${u.first} ${u.last}<small>${u.points.toLocaleString('en-US')} points</small></span></button>
    </nav>`;
    const back = def.back !== false && (def.back || H.length > 1);
    const top = `<header class="top">
      <div class="ttl">${back ? ibtn('left', { act: 'back', aria: 'Back' }) : ''}<div><div class="crumb">${def.crumb || def.g}</div><span>${def.title || def.n}</span></div></div>
      <label class="sbox">${ic('search', 18)}<input placeholder="Search services, team, products" data-go-focus="c11" aria-label="Search"></label>
      ${ibtn('bell', { go: 'c12', dot: true, aria: 'Notifications' })}
      <button class="ibtn" data-go="c39" aria-label="Your bag">${ic('bag')}${bag ? '<i class="dot"></i>' : ''}</button>
    </header>`;
    const tabs = `<nav class="tabs" aria-label="Main">${NAV.map(([i, l, go, k]) => `<button class="${def.nav === k ? 'on' : ''}" data-go="${go}">${ic(i)}${l}</button>`).join('')}</nav>`;
    return `<div class="shell">${rail}<div class="main">${top}<div class="view" id="view">${body}</div>${tabs}</div></div>`;
  }

  function render(id, anim = true) {
    const def = SC[id] || SC.c09;
    const keepScroll = !anim && document.getElementById('view')?.scrollTop;
    current = def.id;
    let body;
    try { body = def.render(); } catch (e) { console.error(e); body = '<p>Could not draw this screen.</p>'; }
    app.innerHTML = def.layout === 'shell' ? shell(def, `<div class="wrap">${body}</div>`) : body;
    const v = document.getElementById('view') || app.firstElementChild;
    if (anim && v) { v.classList.add('enter'); if (v.id === 'view') v.scrollTop = 0; }
    if (!anim && keepScroll) document.getElementById('view').scrollTop = keepScroll;
    if (def.layout === 'shell' && isDuoOpen()) splitPanes();
    document.title = `${def.n} · BeaHub`;
    try { def.mount && def.mount(app); } catch (e) { console.error(e); }
    drawDrawer();
  }
  const idOf = h => { const m = String(h || '').match(/^([cs]\d+[a-z]?)/i); return m ? m[1].toLowerCase() : ''; };
  const hashFor = id => '#' + id + '-' + SC[id].n.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function go(id, push = true) {
    if (!SC[id]) return;
    clearTimers();
    if (push) H.push(id);
    if (location.hash !== hashFor(id)) history.replaceState(null, '', hashFor(id));
    render(id);
  }
  window.go = go;
  window.rerender = () => render(current, false);
  const timers = [];
  window.every = (fn, ms) => timers.push(setInterval(fn, ms));
  window.later = (fn, ms) => timers.push(setTimeout(fn, ms));
  function clearTimers() { timers.splice(0).forEach(t => { clearInterval(t); clearTimeout(t); }); }

  ACT.back = () => { H.pop(); const p = H[H.length - 1] || 'c09'; go(p, false); };
  ACT.filter = (a) => { const [k, ...v] = a.split(':'); S.filter[k] = v.join(':'); rerender(); };
  ACT.tab = (a) => { const [k, ...v] = a.split(':'); S.tab[k] = v.join(':'); rerender(); };
  ACT.add = (id) => { S.bag[id] = (S.bag[id] || 0) + 1; toast('Added to your bag', prd(id).name, 'bag'); rerender(); };
  ACT.toast = (a) => { const [t, d, i] = a.split('|'); toast(t, d, i || 'check'); };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act],[data-go]');
    if (!el) return;
    if (el.dataset.set) el.dataset.set.split(',').forEach(p => { const [k, v] = p.split('='); S.cur[k] = isNaN(v) ? v : +v; });
    if (el.dataset.act) { const [n, ...r] = el.dataset.act.split(':'); ACT[n] && ACT[n](r.join(':'), el, e); return; }
    if (el.dataset.go) { if (el.closest('#drawer')) document.getElementById('drawer').classList.remove('open'); H.length = 0; H.push(current); go(el.dataset.go); }
  });
  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]:not(button)')) { e.preventDefault(); e.target.click(); }
    if (e.key === 'Escape') { document.querySelector('.scrim')?.remove(); document.getElementById('drawer').classList.remove('open'); }
  });
  document.addEventListener('focusin', e => { const g = e.target.dataset?.goFocus; if (g && current !== g) { H.push(current); go(g); } });

  // screen directory (for reviewers)
  const drawer = document.getElementById('drawer');
  function drawDrawer() {
    const groups = [...new Set(ORDER.map(i => SC[i].g))];
    drawer.innerHTML = `<div class="between"><div>${ART.logo(26)}<p class="mut xs" style="margin-top:6px">${ORDER.length} screens · tap to jump</p></div>${ibtn('x', { act: 'drawer', aria: 'Close' })}</div>` +
      groups.map(g => `<h4>${g}</h4>` + ORDER.filter(i => SC[i].g === g).map(i => `<button class="s${i === current ? ' on' : ''}" data-go="${i}"><small>${i.toUpperCase()}</small>${SC[i].n}</button>`).join('')).join('');
    document.querySelector('#dev span').textContent = ORDER.length + ' screens';
  }
  ACT.drawer = () => drawer.classList.toggle('open');
  document.getElementById('dev').addEventListener('click', () => drawer.classList.toggle('open'));

  window.addEventListener('hashchange', () => { const id = idOf(location.hash.slice(1)); if (SC[id] && location.hash !== hashFor(id)) history.replaceState(null, '', hashFor(id)); if (id !== current && SC[id]) { H.push(id); render(id); } });
  const start = idOf(location.hash.slice(1));
  H.push(SC[start] ? start : 'c01');
  history.replaceState(null, '', hashFor(H[0]));
  render(H[0]);
}
