
function morph(a, b) {
  const an = [...a.childNodes], bn = [...b.childNodes];
  bn.forEach((y, i) => { const x = an[i]; if (!x) a.appendChild(y); else patchNode(x, y); });
  for (let i = bn.length; i < an.length; i++) an[i].remove();
}
function patchNode(x, y) {
  if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) { x.replaceWith(y); return; }
  if (x.nodeType === 3 || x.nodeType === 8) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; return; }
  if (x.nodeType !== 1) return;
  for (const { name } of [...x.attributes]) if (!y.hasAttribute(name)) x.removeAttribute(name);
  for (const { name, value } of [...y.attributes]) if (x.getAttribute(name) !== value) x.setAttribute(name, value);
  if (/^(CANVAS|IFRAME|VIDEO)$/.test(x.nodeName)) return;
  if ((x.nodeName === 'INPUT' || x.nodeName === 'TEXTAREA') && x.type !== 'checkbox' && x.type !== 'radio') return;
  if (x.nodeName === 'INPUT') x.checked = y.hasAttribute('checked');
  morph(x, y);
}
// Router, shell and event wiring
{
  const app = document.getElementById('app');
  const devLink = () => { const d = document.getElementById('devices'); if (d) d.href = '/#' + (location.hash.slice(1) || 'c09'); };
  window.addEventListener('hashchange', devLink); setInterval(devLink, 600);
  if (window.top !== window) document.body.classList.add('embed');
  const H = [];
  let current = null;
  const NAV = [['home', 'Home', 'c09', 'home'], ['cal', 'Appointment', 'c35', 'bookings'], ['bag', 'Orders', 'c43', 'shop'], ['gift', 'Rewards', 'c50', 'rewards'], ['user', 'Profile', 'c60', 'profile']];

  // theme: Default = the logo's pink + green, Plum red = wine buttons (?brand=0, or the viewer's Theme switch, shared through localStorage)
  const thSet = () => { const q = new URLSearchParams(location.search).get('brand'); let v = q !== '0'; try { if (q === null) v = localStorage.getItem('bh-theme') !== 'wine'; } catch (e) {} document.documentElement.classList.toggle('th-brand', v); };
  thSet(); addEventListener('storage', e => { if (e.key === 'bh-theme') thSet(); });
  function fitHeroes(root) {
    if (innerWidth > 760 && !document.querySelector('.dtwo')) return;
    root.querySelectorAll('.lx-hero.tall:not(.bd-hero) .lx-hin').forEach(h => {
      const hero = h.closest('.lx-hero'), person = hero.classList.contains('lx-person');
      if (getComputedStyle(hero).getPropertyValue('--hero-auto').trim()) { h.style.removeProperty('padding-top'); return; } // the page sizes this hero itself
      h.style.removeProperty('padding-top');
      const pt = parseFloat(getComputedStyle(h).paddingTop) || 0, content = hero.getBoundingClientRect().height - pt;
      const target = person ? 300 : 272, pad = Math.max(person ? 88 : 20, Math.round(target - content));
      h.style.setProperty('padding-top', pad + 'px', 'important');
    });
  }
  addEventListener('resize', () => { const v = document.getElementById('app'); v && fitHeroes(v); });
  // iPad works like the iPhone Duo open (Triet 28 Dec): the folded page's own blocks dealt into two equal halves, controls on the trailing edge.
  // Landscape at the iPad's own scale; portrait at the Duo's compact scale, and a page with one main block stays one column (Duo folded).
  // The desktop website (1400 and wider) keeps its sidebar layout; phones keep theirs.
  const tabMode = () => /[?&]duo=1/.test(location.search) ? '' : innerWidth >= 1000 && innerWidth < 1400 && innerWidth > innerHeight ? 'land' : innerWidth >= 700 && innerWidth < 1000 && innerHeight > innerWidth ? 'port' : '';
  const TAB = tabMode(), TLAND = TAB === 'land';
  const DUO = /[?&]duo=1/.test(location.search) || !!TAB;
  if (TAB) document.body.classList.add('tab', 't' + TAB);
  // rotating the iPad swaps the whole layout model, so start fresh
  addEventListener('resize', () => { if (tabMode() !== TAB) location.reload(); });
  { const m = location.search.match(/[?&]sat=(\d+)/); if (m) document.documentElement.style.setProperty('--sat', m[1] + 'px'); }
  if (DUO) document.body.classList.add('duo');
  const setCmp = () => (document.body.classList.toggle('dfold', DUO && innerWidth < 700), document.body.classList.toggle('cmp', DUO ? innerWidth < 700 || !!SC[current] && SC[current].layout === 'shell' : innerWidth <= 560)); setCmp(); addEventListener('resize', setCmp); // narrow list rows
  // iPhone Duo: status bar, toolbar and tab bar sit in a vertical column on the trailing edge (Apple HIG, Designing for iPhone Duo)
  // iPhone Duo inner display (open): the folded page's own blocks in two columns, one each side of the hinge (js/duo.js); controls stay on the trailing edge
  const hdM = def => { const c = typeof def.crumb === 'function' ? def.crumb() : ''; return hdTitle(def.id === 'c09' ? 'Home' : def.title || def.n, c, !!c); }; // only the salon picker is a function
  // iPad portrait fills the screen edge to edge (Triet 29 Dec: "sao content lại nằm gọn bên trong"): browsing pages run full width with three or four cards
  // a row (.tpw); forms, bookings, checkout and details stand in two halves like landscape (PORT2). .tpc (one centred column) is left for sign-in, one-message states and Search (Triet asked for that one, 28 Dec).
  const PORT2 = ['c20', 'c10', 'c12', 'c21', 'c22', 'c23', 'c24', 'c25', 'c25a', 'c26', 'c29', 'c30', 'c31', 'c32', 'c33', 'c34', 'c39', 'c40', 'c40a', 'c41', 'c42', 'c44', 'c45', 'c46', 'c47b', 'c48b', 'c53', 'c55', 'c56', 'c58', 'c59', 'c61', 'c63', 'c64', 'c65', 'c66', 'c67', 'c69', 'c35', 'c43', 'c47', 'c48', 'c49', 'c54', 'c57', 'c38'], PORTW = ['c73', 'c74', 'c75', 'c09', 'c13', 'c14', 'c15', 'c16', 'c17', 'c18', 'c19', 'c36', 'c37', 'c50', 'c51', 'c52', 'c60', 'c34a'];
  const isDuoOpen = (id = current) => DUO && innerWidth >= 700 && (TAB !== 'port' || PORT2.includes(id));
  const setPort = id => { if (TAB !== 'port') return; const c = document.body.classList; c.toggle('tpw', PORTW.includes(id)); c.toggle('tpc', !PORTW.includes(id) && !PORT2.includes(id)); };
  let lastOpen = isDuoOpen();
  addEventListener('resize', () => { const o = isDuoOpen(); if (DUO && o !== lastOpen) { lastOpen = o; refold(); } });
  // folding or unfolding redraws the page from scratch (the columns must be measured at the new size) and keeps what was typed or ticked
  const FIELDS = '#app :is(input,textarea,select)';
  function refold() {
    if (document.querySelector('#app .spv')) return; // the splash is centred by CSS alone: redrawing it would play the logo animation again
    const v = [...document.querySelectorAll(FIELDS)].map(e => [e.value, e.checked]);
    app.dataset.sc = ''; render(current, false);
    const n = [...document.querySelectorAll(FIELDS)]; if (n.length === v.length) n.forEach((e, i) => { if (e.type === 'checkbox' || e.type === 'radio') e.checked = v[i][1]; else if (e.type !== 'file' && e.value !== v[i][0]) { e.value = v[i][0]; e.dispatchEvent(new Event('input', { bubbles: true })); } });
  }
  // the two floating pills (search / alerts / bag, then the main menu): Duo and iPad landscape share them
  const navPills = def => `<div class="dpill">${[['search', 'c11', 'Search', 0], ['bell', 'c12', 'Notifications', 1], ['bag', 'c39', 'Bag', 0]].map(([i, g, l, d]) => `<button class="dbtn" data-go="${g}" aria-label="${l}">${ic(i)}${d ? '<i class="dot"></i>' : ''}${i === 'bag' ? bagBadge() : ''}</button>`).join('')}</div>
      <div class="dpill dtabs">${NAV.map(([i, l, go, k]) => `<button class="dtab${def.nav === k ? ' on' : ''}" data-go="${go}" aria-current="${def.nav === k ? 'page' : 'false'}">${tabIc(k)}<span>${l}</span></button>`).join('')}</div>`;
  // the header's shortcuts share one glass capsule, so they take less room than separate circles (Triet 29 Dec); alone, a button is the usual circle
  const hdrIcons = (bag, find) => `<div class="hd-ac">${find ? `<button class="ibtn" data-go="c11" aria-label="Search">${ic('search')}</button>` : ''}${ibtn('bell', { go: 'c12', dot: true, aria: 'Notifications' })}<button class="ibtn" data-go="c39" aria-label="Your bag, ${bag} item${bag === 1 ? '' : 's'}">${ic('bag')}${bagBadge()}</button></div>`;
  // the phone's tab bar: iPhone and iPad portrait share it
  const tabBar = def => `<nav class="tabs" aria-label="Main">${TLAND && document.documentElement.classList.contains('mb') ? `<span class="rl-mk" aria-hidden="true">${ART.mark(38)}</span>` : ''}${NAV.map(([i, l, go, k]) => `<button class="${k === 'shop' ? 'mid' : ''}${def.nav === k ? ' on' : ''}" data-go="${go}"${def.nav === k ? ' aria-current="page"' : ''}><span class="tb-i">${tabIc(k)}</span>${l}</button>`).join('')}</nav>`;
  function duoShell(def, body) {
    const bag = bagTotals().count, back = def.back !== false && (def.back || H.length > 1 || !TAB_ROOTS.includes(def.id));
    const open = isDuoOpen(def.id), port = TAB === 'port', land = TLAND; // iPad, both ways up: the menu of the iPhone, tabs along the bottom, bell and bag in the header; landscape adds search there (Triet 28 Dec)
    return `<div class="dshell${open ? ' dtwo' : ''}"><div class="main">${def.quiet ? `<header class="top dtop tq"><div class="ttl"></div>${ibtn('x', { go: def.close || 'c09', aria: 'Close' })}</header>` : `<header class="top dtop">${back ? ibtn('left', { act: 'back', aria: 'Back' }) : hdLogo()}<div class="ttl">${hdM(def)}</div>${port || land ? hdrIcons(bag, land) : ''}</header>`}<div class="view" id="view">${body}</div>${port || land ? `<div class="shell tshell">${tabBar(def)}</div></div></div>` : `</div>
      <nav class="drail" aria-label="Main"><div class="dstat"><b>9:41</b><span><svg viewBox="0 0 18 12" width="15" height="10"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor"/><rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg viewBox="0 0 26 12" width="22" height="10"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="18" height="8" rx="2" fill="currentColor"/></svg></span></div>
      ${navPills(def)}</nav></div>`}`;
  }
  const bagBadge = () => { const n = bagTotals().count; return n ? `<i class="bcnt${S.bagBump ? ' bump' : ''}">${n > 9 ? '9+' : n}</i>` : ''; };
  window.bagBadge = bagBadge;
  function shell(def, body) {
    if (DUO) return duoShell(def, body);
    const u = D.user, bag = bagTotals().count;
    const rail = `<nav class="rail" aria-label="Main">
      <div class="logo">${ART.logo(34)}</div>
      ${NAV.map(([i, l, go, k]) => `<button class="nav${def.nav === k ? ' on' : ''}" data-go="${go}" aria-current="${def.nav === k ? 'page' : 'false'}">${tabIc(k)}${l}</button>`).join('')}
      ${btn('Book a visit', { ic: 'plus', go: 'c21', cls: 'cta', full: true })}
      ${S.booked ? `<button class="mini" data-go="c31" style="text-align:left"><span class="lbl">Next visit</span><b>Color Treatment</b><span>Sat, 4 Apr · 10:00 AM</span><span class="row" style="gap:8px">${av(stf('er'), 24)}Emily R. · ${salon().name}</span></button>` : `<div class="mini"><span class="lbl">No visit booked</span><b>Treat yourself</b><span>Find a time that suits you.</span></div>`}
      <button class="me" data-go="c60" style="text-align:left"><span class="av me-av" style="width:40px;height:40px;display:grid;place-items:center;font-weight:800;overflow:hidden;position:relative;${avToneStyle(u.first + u.last)}">${S.userImg ? (S.userImg.startsWith('photo-') ? PH(S.userImg, 120, '&h=120&crop=faces') : `<img class="ph" src="${S.userImg}" alt="">`) : 'SJ'}</span><span>${u.first} ${u.last}<small>${u.points.toLocaleString('en-US')} points</small></span></button>
    </nav>`;
    const back = def.back !== false && (def.back || H.length > 1 || !TAB_ROOTS.includes(def.id));
    const top = def.quiet ? `<header class="top tq"><div class="ttl"></div>${ibtn('x', { go: def.close || 'c09', aria: 'Close' })}</header>` : `<header class="top">
      <div class="ttl">${back ? ibtn('left', { act: 'back', aria: 'Back' }) : hdLogo()}${hdM(def)}</div>
      ${def.noSearch ? '' : `<label class="sbox">${ic('search', 18)}<input placeholder="Search services, team, products" data-go-focus="c11" aria-label="Search"></label>`}
      ${hdrIcons(bag)}
    </header>`;
    return `<div class="shell${body.includes('ihero') ? ' imm' : ''}">${rail}<div class="main">${top}<div class="view" id="view">${body}</div>${tabBar(def)}</div><nav class="drail prail" aria-label="Main">${navPills(def)}</nav></div>`;
  }

  const TAB_ROOTS = ['c09', 'c35', 'c43', 'c50', 'c60'];
  // a sheet or dialog belongs to the screen that opened it: moving to another screen (or picking the same one again) always closes it
  const closeOver = () => document.querySelectorAll('.scrim').forEach(x => x.remove());
  // List + detail side by side on wide layouts (Duo open, iPad landscape): the list stays on the left, the chosen item's
  // detail page is drawn on the right; tapping another item swaps the right side instead of leaving the page (Triet 25 Dec)
  const MD = { c57: ['c58'], c47: ['c47b'], c48: ['c48b'], c49: ['c33'], c13: ['c14', 'c15'], c16: ['c17'], c37: ['c38'], c54: ['c55'], c51: ['c52'], c43: ['c42'], c35: ['c31'] };
  const mdOn = (id = current) => DUO ? isDuoOpen(id) : innerWidth >= 1100 && innerWidth > innerHeight;
  window.mdOn = mdOn; S.md = S.md || {};
  const mdKey = e => (e.dataset.go || '') + '|' + (e.dataset.set || e.dataset.act || '');
  function mdApply(e) {
    if (e.dataset.set) e.dataset.set.split(',').forEach(p => { const [k, v] = p.split('='); S.cur[k] = isNaN(v) ? v : +v; });
    if (/^apOpen:/.test(e.dataset.act || '')) S.apSel = e.dataset.act.slice(7);
  }
  function mdWrap(id, body) {
    const t = document.createElement('div'); t.innerHTML = body;
    const sel = MD[id].map(d => `[data-go="${d}"]`).join(',') + (id === 'c35' ? ',[data-act^="apOpen:"]' : '');
    const items = [...t.querySelectorAll(sel)].filter(e => !e.closest('.lx-bar2,.cta-dock,.lx-hact'));
    if (!items.length) return body;
    const el = items.find(e => mdKey(e) === S.md[id]) || items[0];
    mdApply(el);
    items.forEach(e => { e.dataset.md = mdKey(e); e.classList.toggle('md-on', e === el); if (e === el) e.setAttribute('aria-current', 'true'); });
    const d = SC[el.dataset.go || 'c31']; let det = '';
    try { det = d.render(); } catch (err) { console.error(err); }
    // a section in the detail whose "See all" opens this very list repeats what the left side already shows: drop it (Triet 28 Dec)
    if (det.includes(`data-go="${id}"`)) { const k = document.createElement('div'); k.innerHTML = det; k.querySelectorAll(`.sech .see[data-go="${id}"]`).forEach(b => (b.closest('.sec') || b.closest('section'))?.remove()); det = k.innerHTML; }
    return `<div class="lx of-md md2" data-duo-grid><div class="of-md-l md2-l">${t.innerHTML}</div><div class="of-md-r md2-r" aria-live="polite" data-md-of="${d.id}">${det}</div></div>`;
  }
  // each side scrolls on its own: the list stays where it was, and a newly chosen item always opens at the top of its detail
  const mdPane = s => document.querySelector('.md2>.md2-' + s);
  const mdSel = () => document.querySelector('.md2-l .md-on')?.dataset.md;
  function mdShow(behavior = 'auto') { // bring the chosen item into view on the list side
    const l = mdPane('l'), e = l && l.querySelector('.md-on'); if (!e) return;
    const z = l.getBoundingClientRect().height / l.offsetHeight || 1, L = l.getBoundingClientRect(), E = e.getBoundingClientRect(), pt = parseFloat(getComputedStyle(l).paddingTop) || 0;
    const up = (E.top - L.top) / z - pt, dn = (E.bottom - L.bottom) / z + 24;
    if (up < 0) l.scrollBy({ top: up, behavior }); else if (dn > 0) l.scrollBy({ top: Math.min(dn, up), behavior });
  }
  function render(id, anim = true) {
    const md0 = !anim && current === id && mdPane('l') ? { k: mdSel(), l: mdPane('l').scrollTop, r: mdPane('r').scrollTop } : null;
    if (anim) closeOver();
    if (!['c31', 'c29', 'c30', 'c32', 'c33', 'c34'].includes(id) && !(MD[id] && mdOn(id))) S.apSel = null; // the appointment opened from C35 lasts only inside its detail flow
    const def = SC[id] || SC.c09;
    const keepScroll = !anim && document.getElementById('view')?.scrollTop;
    current = def.id;
    let body;
    try { body = def.render(); if (def.layout === 'shell' && MD[def.id] && mdOn(def.id)) body = mdWrap(def.id, body); window.__lastBody = body; } catch (e) { console.error(e); body = '<p>Could not draw this screen.</p>'; }
    setPort(def.id); const two = isDuoOpen(def.id) && def.layout === 'shell'; if (DUO) { setCmp(); Duo.fit(two); }
    const html = def.layout === 'shell' ? shell(def, `<div class="wrap">${body}</div>`) : body;
    // the frame of the page (header state, measured offsets) lives through a redraw; losing it for a moment made the header's edge flash on every tap
    const hold = anim ? null : (() => { const m = app.querySelector('.main'), v = document.getElementById('view'), tp = m && m.querySelector(':scope>.top');
      return m && v && app.dataset.sc === def.id ? { m: m.className, ms: m.getAttribute('style'), vs: v.getAttribute('style'), pt: v.dataset.pt, tp: tp && tp.className } : null; })();
    const keepFrame = root => { const m = root.querySelector('.main'), v = root.querySelector('#view'), tp = m && m.querySelector(':scope>.top'); if (!m || !v || !tp) return; m.classList.add('gh'); if (!hold) return;
      m.className = hold.m; if (hold.ms) m.setAttribute('style', hold.ms); if (hold.vs) v.setAttribute('style', hold.vs); if (hold.pt) v.dataset.pt = hold.pt; if (hold.tp && hold.tp.split(' ').includes('sc')) tp.classList.add('sc'); };
    // Same screen re-drawn after a tap (radio, chip, tab): patch the DOM in place so nothing jumps,
    // scroll, images and typed text stay put and entrance animations don't replay. Screens with a mount hook redraw fully.
    if (!anim && !def.mount && app.firstElementChild && app.dataset.sc === def.id && (!two || Duo.known(def.id))) { const t = document.createElement('div'); t.innerHTML = html; keepFrame(t); if (two) Duo.pair(t, def.id); if (DUO) Duo.sheets(false); morph(app, t); if (DUO) Duo.sheets(two); }
    else { const t = document.createElement('template'); t.innerHTML = html; keepFrame(t.content); app.replaceChildren(t.content); if (two) Duo.pair(app, def.id, true); if (DUO) Duo.sheets(); }
    app.dataset.sc = def.id;
    const v = document.getElementById('view') || app.firstElementChild;
    if (anim && v) { v.classList.add('enter'); if (v.id === 'view') v.scrollTop = 0; }
    if (!anim && keepScroll) document.getElementById('view')?.scrollTo({ top: keepScroll, behavior: 'instant' }); // the page's smooth scrolling would replay the way down from the top
    if (md0 && mdPane('l')) { mdPane('l').scrollTo({ top: md0.l, behavior: 'instant' }); mdPane('r').scrollTo({ top: mdSel() === md0.k ? md0.r : 0, behavior: 'instant' }); }
    { const on = document.querySelector('.mp-row.on'); if (on) on.scrollIntoView({ block: 'center' }); }
    document.title = `${def.n} · BeaHub`;
    document.querySelectorAll('.seg').forEach(g => { const on = g.querySelector('.on'); if (on && g.scrollWidth > g.clientWidth) g.scrollLeft = on.offsetLeft - g.offsetLeft - 16; }); // keep the current tab in view
    try { def.mount && def.mount(app); } catch (e) { console.error(e); }
    try { typeof ctaDock === 'function' && ctaDock(); } catch (e) { console.error(e); }
    try { typeof glassHeader === 'function' && glassHeader(); } catch (e) { console.error(e); }
    if (!md0) mdShow();
    // photo heroes share one height on phone (the Location page's, ~272px): the empty photo band above the text shrinks or grows to fit
    try { fitHeroes(app); } catch (e) {}
    // One title per screen (iOS/HIG): when the page's own h1 only repeats the header title, it is kept for screen readers but not shown
    try { const t = app.querySelector('.top .ttl span'), h = app.querySelector('#view h1, .view h1');
      if (t && h && !def.keepH1) { const w = x => x.toLowerCase().replace(/[^a-z& ]/g, ' ').split(/\s+/).filter(z => z && !['the', 'a', 'your', 'my', 'this', 'choose'].includes(z));
        const tw = w(t.textContent), hw = w(h.textContent); h.classList.toggle('h1-dup', tw.length > 0 && hw.length <= tw.length + 1 && tw.every(z => hw.includes(z) || hw.includes(z.replace(/s$/, '')))); } } catch (e) {}
    try { const sh = document.querySelector('.shell.imx'), v = document.getElementById('view'), tp = sh && sh.querySelector('.top'); if (tp && v) { const f = () => tp.classList.toggle('sc', v.scrollTop > 40); v.addEventListener('scroll', f, { passive: true }); f(); } } catch (e) { console.error(e); }
    drawDrawer();
    if (anim) Motion.enter(def.id === 'c01' || def.sheet ? null : v); // the splash is a loading screen itself; a sheet opens over its page
  }
  const idOf = h => { const m = String(h || '').match(/^([cs]\d+[a-z]?)/i); return m ? m[1].toLowerCase() : ''; };
  const hashFor = id => '#' + id + '-' + SC[id].n.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function go(id, push = true) {
    if (!SC[id]) return;
    clearTimers();
    if (push) H.push(id);
    if (location.hash !== hashFor(id)) history.replaceState(null, '', hashFor(id));
    { const t = document.querySelector('#dev span'); if (t) { t.textContent = id.toUpperCase() + ' · ' + SC[id].n; t.parentElement.title = 'Screen ' + id.toUpperCase() + ' — tap to browse all ' + ORDER.length + ' screens'; } } // the demo pill always shows which screen this is
    render(id);
  }
  window.go = go;
  window.rerender = () => render(current, false);
  const timers = [];
  window.every = (fn, ms) => timers.push(setInterval(fn, ms));
  window.later = (fn, ms) => timers.push(setTimeout(fn, ms));
  function clearTimers() { timers.splice(0).forEach(t => { clearInterval(t); clearTimeout(t); }); }

  // After a reload the history is empty: go up to the screen's tab root instead of leaving the user without a way back
  ACT.back = () => { H.pop(); const p = H[H.length - 1] || ({ c14: 'c13', c15: 'c13', c17: 'c16', c20: 'c19', c36: 'c09', c37: 'c36', c38: 'c37', c34a: 'c60', c63: 'c60', c64: 'c63', c65: 'c63', c49: 'c60', c42: 'c43', c44: 'c42', c45: 'c42', c46: 'c43', c52: 'c51', c53: 'c52', c55: 'c54', c58: 'c57', c47b: 'c47', c48b: 'c48', c31: 'c35', c32: 'c31', c33: 'c31', c34: 'c31', c29: 'c31', c30: 'c31' }[current]) || ({ home: 'c09', bookings: 'c35', shop: 'c43', rewards: 'c50', profile: 'c60' }[(SC[current] || {}).nav] || 'c09'); go(p === current ? 'c09' : p, false); };
  // Chip / segment taps: when only the selected state changes (nothing else on the screen depends on it),
  // flip the classes in place — no redraw, so forms keep typed text, scroll and nothing jumps.
  const selOnly = (store, k, val, el, sel) => {
    try {
      const strip = h => String(h).replace(/ class="(chip)?( on)?"/g, '').replace(/ aria-(selected|current)="[^"]*"/g, '');
      const nb = SC[current].render();
      if (el && strip(nb) === strip(window.__lastBody)) {
        const g = el.closest(sel); g && g.querySelectorAll('button').forEach(b => { const on = b === el; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
        window.__lastBody = nb; return true;
      }
    } catch (e) {}
    return false;
  };
  ACT.filter = (a, el) => { const [k, ...v] = a.split(':'); S.filter[k] = v.join(':'); if (!selOnly(S.filter, k, v, el, '.chips')) rerender(); };
  ACT.tab = (a, el) => { const [k, ...v] = a.split(':'); S.tab[k] = v.join(':'); if (!selOnly(S.tab, k, v, el, '.seg')) rerender(); };
  ACT.add = (id) => { S.bag[id] = (S.bag[id] || 0) + 1; toast('Added to your bag', prd(id).name, 'bag'); S.bagBump = true; rerender(); S.bagBump = false; };
  ACT.toast = (a) => { const [t, d, i] = a.split('|'); toast(t, d, i || 'check'); };

  // links to other sites: inside the device preview the app sits in a frame of its own, so the page around it opens the link
  document.addEventListener('click', e => {
    const a = e.target.closest('a[target="_blank"][href^="http"]'); if (!a || window.parent === window) return;
    try {
      const d = window.parent.document, x = d.createElement('a');
      x.href = a.href; x.target = '_blank'; x.rel = 'noopener'; x.style.display = 'none';
      d.body.appendChild(x); e.preventDefault(); x.click(); x.remove();
    } catch (err) {}
  });
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act],[data-go]');
    if (!el) return;
    { const tw = MD[current] && mdOn() && el.closest('.md2-r') && [...document.querySelectorAll('.md2-l [data-md]')].find(e => e.dataset.md === mdKey(el)); // "Pairs well with" picks an item that is also in the list: select it there
      if (tw) { S.md[current] = tw.dataset.md; mdApply(tw); rerender(); mdShow('smooth'); Motion.enter(mdPane('r')); return; } }
    if (el.dataset.go === 'c33' && !el.dataset.set) S.cur.rc = 'ct'; // a receipt opened from a booking or a notice, not from the payments list
    if (el.dataset.md && MD[current] && mdOn()) { const nw = S.md[current] !== el.dataset.md; S.md[current] = el.dataset.md; mdApply(el); rerender(); if (nw) Motion.enter(mdPane('r')); return; }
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
    drawer.innerHTML = `<div class="between"><div>${ART.logo(26)}<p class="mut xs" style="margin-top:8px">${ORDER.length} screens · tap to jump</p></div>${ibtn('x', { act: 'drawer', aria: 'Close' })}</div>` +
      groups.map(g => `<h4>${g}</h4>` + ORDER.filter(i => SC[i].g === g).map(i => `<button class="s${i === current ? ' on' : ''}" data-go="${i}"><small>${i.toUpperCase()}</small>${SC[i].n}</button>`).join('')).join('');
    document.querySelector('#dev span').textContent = current && SC[current] ? current.toUpperCase() + ' · ' + SC[current].n : ORDER.length + ' screens'; // pill names the screen you are on
  }
  ACT.drawer = () => drawer.classList.toggle('open');
  document.getElementById('dev').addEventListener('click', () => drawer.classList.toggle('open'));

  window.addEventListener('hashchange', () => { const id = idOf(location.hash.slice(1)); if (!(id === current && SC[id]?.sheet)) closeOver(); if (SC[id] && location.hash !== hashFor(id)) history.replaceState(null, '', hashFor(id)); if (id !== current && SC[id]) { H.push(id); render(id); } });
  const start = idOf(location.hash.slice(1));
  H.push(SC[start] ? start : 'c01');
  history.replaceState(null, '', hashFor(H[0]));
  render(H[0]);
}
