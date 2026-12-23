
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
  const NAV = [['home', 'Home', 'c09', 'home'], ['cal', 'Bookings', 'c35', 'bookings'], ['bag', 'Shop', 'c36', 'shop'], ['gift', 'Rewards', 'c50', 'rewards'], ['user', 'Profile', 'c60', 'profile']];

  const DUO = /[?&]duo=1/.test(location.search);
  { const m = location.search.match(/[?&]sat=(\d+)/); if (m) document.documentElement.style.setProperty('--sat', m[1] + 'px'); }
  if (DUO) document.body.classList.add('duo');
  // iPhone Duo open: the viewport is wide but the right-hand pane is phone-sized, so every phone rule
  // (@media max-width) is mirrored for content inside that pane. :where() keeps specificity and cascade order.
  if (DUO) {
    const PANE = '.dshell.open .detail', splitSel = t => { const o = []; let d = 0, c = ''; for (const ch of t) { if (/[(\[]/.test(ch)) d++; if (/[)\]]/.test(ch)) d--; if (ch === ',' && !d) { o.push(c.trim()); c = ''; } else c += ch; } return o.concat(c.trim()); };
    const scope = x => /^(:root|html|body)$/.test(x) ? `:where(${PANE})` : x.replace(/(::[\w-]+(\([^)]*\))?)?$/, `:where(${PANE} *)$1`);
    const mirror = () => { for (const sh of document.styleSheets) {
      if (!sh.href || !sh.href.includes('/css/app.css')) continue;
      for (let i = sh.cssRules.length - 1; i >= 0; i--) {
        const r = sh.cssRules[i];
        if (!r.media || !/^\(max-width:\s*\d+px\)$/.test(r.conditionText)) continue;
        const css = [...r.cssRules].filter(x => x.selectorText).map(x => `${splitSel(x.selectorText).map(scope).join(',')}{${x.style.cssText}}`).join('');
        if (css) try { sh.insertRule(`@media all{${css}}`, i + 1); } catch (e) { console.warn('pane rules', e); }
      }
    } };
    mirror();
  }
  const setCmp = () => document.body.classList.toggle('cmp', DUO || innerWidth <= 560); setCmp(); addEventListener('resize', setCmp); // narrow list rows
  // iPhone Duo: status bar, toolbar and tab bar sit in a vertical column on the trailing edge (Apple HIG, Designing for iPhone Duo)
  // iPhone Duo inner display (open, landscape): two panes split at the hinge, like Mail/Notes on Duo
  const isDuoOpen = () => DUO && innerWidth >= 700;
  // Duo open = Mail-style list + detail: the leading page lists the section (with its own title, controls and search),
  // the trailing page shows the selected screen; controls stay on the trailing edge.
  const FLOW = ['c21', 'c22', 'c23', 'c24', 'c25', 'c25a'];
  const tabOf = def => def.nav || ({ 'Home & discovery': 'home', Booking: 'bookings', Bookings: 'bookings', 'Shop & orders': 'shop', Rewards: 'rewards', Profile: 'profile' })[def.g] || 'home';
  const MASTER = {
    home: () => ({ t: 'Discover', s: `${salon().name} · open until 8 PM`, chips: [['spark', 'Services', 'c13'], ['tag', 'Offers', 'c19'], ['user', 'Team', 'c16']], rows: [
      ['home', 'Today', `Good morning, ${D.user.first}`, 'c09', '9:41'], ['spark', 'Services', 'Hair, colour, skin, nails', 'c13'], ['spark', 'Cut, colour & glow', 'Combo · save $10', 'c15', 'New'],
      ['tag', 'Offers', 'Member prices this month', 'c19', '3'], ['user', 'Our team', 'Specialists at ' + salon().name, 'c16'], ['pin', 'Location', 'Hours, parking, directions', 'c18'],
      ['store', 'Choose salon', 'Switch location', 'c10'], ['bell', 'Notifications', '2 unread', 'c12', '2']] }),
    bookings: () => ({ t: 'Bookings', s: '1 upcoming · 3 past', chips: [['cal', 'Upcoming', 'c35'], ['history', 'Past', 'c35'], ['plus', 'Book', 'c21']], rows: [
      ['cal', 'Color Treatment', 'Sat 4 Apr · 10:00 AM · Emily R.', 'c31', 'In 4 days'], ['qr', 'Check-in', 'Show this at reception', 'c32'], ['refresh', 'Reschedule', 'Move to another time', 'c29'],
      ['receipt', 'Haircut & Blowdry', 'Mar 12 · receipt', 'c33', 'Paid'], ['star', 'Write a review', 'How was your last visit?', 'c34'], ['plus', 'Book a visit', 'Pick a service and a time', 'c21']] }),
    shop: () => ({ t: 'Shop', s: 'Ships from ' + salon().name, chips: [['bag', 'Bag', 'c39'], ['truck', 'Orders', 'c43'], ['heart', 'Saved', 'c37']], rows: [
      ['store', 'Shop home', 'Bestsellers and new in', 'c36'], ['grid', 'All products', 'Hair, skin, body, tools', 'c37'], ['bag', 'Your bag', '1 item', 'c39', '1'],
      ['truck', 'Orders', 'Track and manage', 'c43'], ['refresh', 'Refunds', 'Returns and refunds', 'c45'], ['pin', 'Addresses', 'Delivery addresses', 'c47'], ['card', 'Payment methods', 'Visa ending 4242', 'c48']] }),
    rewards: () => ({ t: 'Rewards', s: D.user.points.toLocaleString('en-US') + ' points · Gold', chips: [['crown', 'Catalog', 'c51'], ['ticket', 'Vouchers', 'c54'], ['gift', 'Gift cards', 'c57']], rows: [
      ['crown', 'Rewards', 'Your tier and progress', 'c50'], ['spark', 'Rewards catalog', 'Spend your points', 'c51'], ['ticket', 'My vouchers', '3 ready to use', 'c54', '3'],
      ['history', 'Points history', 'Earned and spent', 'c56'], ['gift', 'Gift cards', '2 active cards', 'c57'], ['plus', 'Buy a gift card', 'Send a little glow', 'c59']] }),
    profile: () => ({ t: D.user.first + ' ' + D.user.last, s: 'Member since ' + D.user.since, chips: [['user', 'Info', 'c61'], ['bell', 'Alerts', 'c63'], ['shield', 'Security', 'c64']], rows: [
      ['user', 'Profile', 'Code, points and activity', 'c60'], ['user', 'Personal info', 'Name, email, phone', 'c61'], ['bell', 'Notifications', 'Reminders and offers', 'c63'],
      ['shield', 'Security', 'Password, devices', 'c64'], ['globe', 'Language & region', 'English · CAD', 'c65'], ['help', 'Help & support', 'FAQs and contact', 'c66'], ['doc', 'About & legal', 'Terms, privacy', 'c67']] })
  };
  // Collections on Duo open behave like Mail: the leading page lists the items, the trailing page shows the selected one
  const ITEMS = {
    svc: { ids: ['c13', 'c14', 'c15'], list: 'c13', key: 'svc', t: 'Services', s: () => `${D.services.length + 1} at ${salon().name}`,
      rows: () => [D.combo, ...D.services].map(x => ({ id: x.id, th: ART.service(x.cat), t: x.name, sub: `${x.cat} · ${x.min} min`, meta: money(x.price), go: x.id === 'combo' ? 'c15' : 'c14' })),
      sel: id => id === 'c15' ? 'combo' : id === 'c14' ? (S.cur.svc || 'col') : null },
    staff: { ids: ['c16', 'c17'], list: 'c16', key: 'staff', t: 'Our team', s: () => `${D.staff.length} specialists · ${salon().name}`,
      rows: () => D.staff.map(x => ({ id: x.id, th: ART.portrait(x.p), t: x.name, sub: x.role, meta: 'Next ' + x.next, go: 'c17' })), sel: id => id === 'c17' ? (S.cur.staff || D.staff[0].id) : null },
    offer: { ids: ['c19', 'c20'], list: 'c19', key: 'offer', t: 'Offers', s: () => `${D.offers.length} for you this month`,
      rows: () => D.offers.map(x => ({ id: x.id, ic: 'tag', t: x.title, sub: x.badge, go: 'c20' })), sel: id => id === 'c20' ? (S.cur.offer || D.offers[0].id) : null },
    prod: { ids: ['c37', 'c38'], list: 'c37', key: 'prod', t: 'All products', s: () => `${D.products.length} products · ships free over $60`,
      rows: () => D.products.map(x => ({ id: x.id, th: ART.product(x.kind), t: x.name, sub: `${x.size} · ★ ${x.rate}`, meta: money(x.price), go: 'c38' })), sel: id => id === 'c38' ? (S.cur.prod || D.products[0].id) : null }
  };
  const itemsFor = id => Object.values(ITEMS).find(c => c.ids.includes(id));
  // opening a list on Duo open shows its first item, like Mail opens the top message
  function duoAutoOpen(id) {
    const c = itemsFor(id); if (!isDuoOpen() || !c || c.list !== id) return id;
    const first = c.rows()[0]; S.cur[c.key] = first.id; return first.go;
  }
  function masterPane(def) {
    const col = itemsFor(def.id);
    if (col) {
      const sel = col.sel(def.id);
      return `<div class="mp-top"><button class="mp-b" data-act="back" aria-label="Back">${ic('left', 20)}</button><span class="mp-pill"><button class="mp-b" data-go="c11" aria-label="Search">${ic('search', 18)}</button><button class="mp-b" data-go="c39" aria-label="Bag">${ic('bag', 18)}${bagBadge()}</button></span></div>
        <div class="mp-h"><h2>${col.t}</h2><p>${col.s()}</p></div>
        <div class="mp-list">${col.rows().map(r => `<button class="mp-row${r.id === sel ? ' on' : ''}" data-go="${r.go}" data-set="${col.key}=${r.id}"><span class="mp-ic${r.th ? ' th' : ''}">${r.th || ic(r.ic, 19)}</span><span class="mp-t"><b>${r.t}</b><span>${r.sub}</span></span>${r.meta ? `<em>${r.meta}</em>` : ic('right', 16)}</button>`).join('')}</div>
        <label class="mp-search">${ic('search', 17)}<input placeholder="Search ${col.t.toLowerCase()}" data-go-focus="c11" aria-label="Search"></label>`;
    }
    if (FLOW.includes(def.id)) {
      const steps = [['c21', 'Services', 'Color Treatment'], ['c22', 'Specialist', 'Emily R.'], ['c23', 'Time', 'Sat 4 Apr · 10:00 AM'], ['c24', 'Details', 'For me · reminders on'], ['c25', 'Review', 'Total $135.60']];
      const at = Math.max(0, steps.findIndex(x => x[0] === (def.id === 'c25a' ? 'c25' : def.id)));
      return `<div class="mp-top"><button class="mp-b" data-act="back" aria-label="Back">${ic('left', 20)}</button><span></span></div>
        <div class="mp-h"><h2>Book a visit</h2><p>${salon().name} · step ${at + 1} of 5</p></div>
        <div class="mp-list">${steps.map(([g, t, sub], k) => `<button class="mp-row${k === at ? ' on' : ''}${k > at ? ' todo' : ''}" data-go="${g}"><span class="mp-ic">${k < at ? ic('check', 18) : `<b>${k + 1}</b>`}</span><span class="mp-t"><b>${t}</b><span>${k <= at ? sub : 'Next'}</span></span>${ic('right', 16)}</button>`).join('')}</div>`;
    }
    const m = MASTER[tabOf(def)]();
    const sel = (m.rows.find(r => r[3] === def.id) || (def.id === NAV.find(n => n[3] === tabOf(def))[2] ? m.rows[0] : null) || [])[3];
    return `<div class="mp-top"><button class="mp-b" data-go="c09" aria-label="Home">${ic('grid', 19)}</button><span class="mp-pill"><button class="mp-b" data-go="c12" aria-label="Notifications">${ic('bell', 18)}</button><button class="mp-b" data-go="c39" aria-label="Bag">${ic('bag', 18)}${bagBadge()}</button></span></div>
      <div class="mp-h"><h2>${m.t}</h2><p>${m.s}</p></div>
      <div class="mp-chips">${m.chips.map(([i, l, g], k) => `<button class="mp-chip${k === 0 ? ' on' : ''}" data-go="${g}">${ic(i, 16)}${k === 0 ? l : ''}</button>`).join('')}</div>
      <div class="mp-list">${m.rows.map(([i, t, sub, g, meta]) => `<button class="mp-row${g === sel ? ' on' : ''}" data-go="${g}"><span class="mp-ic">${ic(i, 19)}</span><span class="mp-t"><b>${t}</b><span>${sub}</span></span>${meta ? `<em>${meta}</em>` : ic('right', 16)}</button>`).join('')}</div>
      <label class="mp-search">${ic('search', 17)}<input placeholder="Search" data-go-focus="c11" aria-label="Search"></label>`;
  }
  let lastOpen = isDuoOpen();
  addEventListener('resize', () => { const o = isDuoOpen(); if (DUO && o !== lastOpen) { lastOpen = o; render(current, false); } });
  function duoShell(def, body) {
    const bag = bagTotals().count, back = def.back !== false && (def.back || H.length > 1 || !TAB_ROOTS.includes(def.id));
    const open = isDuoOpen();
    return `<div class="dshell${open ? ' open' : ''}">${open ? `<aside class="pane master" aria-label="${def.g}">${masterPane(def)}</aside>` : ''}<div class="main${open ? ' pane detail' : ''}"><header class="top dtop">${back ? ibtn('left', { act: 'back', aria: 'Back' }) : ''}<div class="ttl"><div><div class="crumb">${(typeof def.crumb === 'function' ? def.crumb() : def.crumb) || def.g}</div><span>${def.title || def.n}</span></div></div></header><div class="view" id="view">${body}</div></div>
      <nav class="drail" aria-label="Main"><div class="dstat"><b>9:41</b><span><svg viewBox="0 0 18 12" width="15" height="10"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor"/><rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg viewBox="0 0 26 12" width="22" height="10"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="18" height="8" rx="2" fill="currentColor"/></svg></span></div>
      <div class="dpill">${[['search', 'c11', 'Search', 0], ['bell', 'c12', 'Notifications', 1], ['bag', 'c39', 'Bag', 0]].map(([i, g, l, d]) => `<button class="dbtn" data-go="${g}" aria-label="${l}">${ic(i)}${d ? '<i class="dot"></i>' : ''}${i === 'bag' ? bagBadge() : ''}</button>`).join('')}</div>
      <div class="dpill dtabs">${NAV.map(([i, l, go, k]) => `<button class="dtab${def.nav === k ? ' on' : ''}" data-go="${go}" aria-current="${def.nav === k ? 'page' : 'false'}">${tabIc(k)}<span>${l}</span></button>`).join('')}</div></nav></div>`;
  }
  const bagBadge = () => { const n = bagTotals().count; return n ? `<i class="bcnt${S.bagBump ? ' bump' : ''}">${n > 9 ? '9+' : n}</i>` : ''; };
  window.bagBadge = bagBadge;
  function shell(def, body) {
    if (DUO) return duoShell(def, body);
    const u = D.user, bag = bagTotals().count;
    const rail = `<nav class="rail" aria-label="Main">
      <div class="logo">${ART.logo(34)}</div>
      ${NAV.map(([i, l, go, k]) => `<button class="nav${def.nav === k ? ' on' : ''}" data-go="${go}" aria-current="${def.nav === k ? 'page' : 'false'}">${tabIc(k)}${l}${k === 'shop' && bag ? `<span class="badge">${bag}</span>` : ''}</button>`).join('')}
      ${btn('Book a visit', { ic: 'plus', go: 'c21', cls: 'cta', full: true })}
      ${S.booked ? `<button class="mini" data-go="c31" style="text-align:left"><span class="lbl">Next visit</span><b>Color Treatment</b><span>Sat, 4 Apr · 10:00 AM</span><span class="row" style="gap:8px">${av(stf('er'), 24)}Emily R. · ${salon().name}</span></button>` : `<div class="mini"><span class="lbl">No visit booked</span><b>Treat yourself</b><span>Find a time that suits you.</span></div>`}
      <button class="me" data-go="c60" style="text-align:left"><span class="av me-av" style="width:40px;height:40px;display:grid;place-items:center;font-weight:800;overflow:hidden;position:relative;${avToneStyle(u.first + u.last)}">${S.userImg ? (S.userImg.startsWith('photo-') ? PH(S.userImg, 120, '&h=120&crop=faces') : `<img class="ph" src="${S.userImg}" alt="">`) : 'SJ'}</span><span>${u.first} ${u.last}<small>${u.points.toLocaleString('en-US')} points</small></span></button>
    </nav>`;
    const back = def.back !== false && (def.back || H.length > 1 || !TAB_ROOTS.includes(def.id));
    const top = `<header class="top">
      <div class="ttl">${back ? ibtn('left', { act: 'back', aria: 'Back' }) : ''}<div><div class="crumb">${(typeof def.crumb === 'function' ? def.crumb() : def.crumb) || def.g}</div><span>${def.title || def.n}</span></div></div>
      ${def.noSearch ? '' : `<label class="sbox">${ic('search', 18)}<input placeholder="Search services, team, products" data-go-focus="c11" aria-label="Search"></label>`}
      ${ibtn('bell', { go: 'c12', dot: true, aria: 'Notifications' })}
      <button class="ibtn" data-go="c39" aria-label="Your bag, ${bag} item${bag === 1 ? '' : 's'}">${ic('bag')}${bagBadge()}</button>
    </header>`;
    const tabs = `<nav class="tabs" aria-label="Main">${NAV.map(([i, l, go, k]) => `<button class="${k === 'shop' ? 'mid' : ''}${def.nav === k ? ' on' : ''}" data-go="${go}"${def.nav === k ? ' aria-current="page"' : ''}><span class="tb-i">${tabIc(k)}</span>${l}</button>`).join('')}</nav>`;
    return `<div class="shell${body.includes('ihero') ? ' imm' : ''}">${rail}<div class="main">${top}<div class="view" id="view">${body}</div>${tabs}</div></div>`;
  }

  const TAB_ROOTS = ['c09', 'c35', 'c36', 'c50', 'c60'];
  function render(id, anim = true) {
    { const o = duoAutoOpen(id); if (o !== id) { id = o; history.replaceState(null, '', hashFor(id)); } }
    const def = SC[id] || SC.c09;
    const keepScroll = !anim && document.getElementById('view')?.scrollTop;
    current = def.id;
    let body;
    try { body = def.render(); } catch (e) { console.error(e); body = '<p>Could not draw this screen.</p>'; }
    const html = def.layout === 'shell' ? shell(def, `<div class="wrap">${body}</div>`) : body;
    // Same screen re-drawn after a tap (radio, chip, tab): patch the DOM in place so nothing jumps,
    // scroll, images and typed text stay put and entrance animations don't replay. Screens with a mount hook redraw fully.
    if (!anim && !def.mount && app.firstElementChild && app.dataset.sc === def.id) { const t = document.createElement('div'); t.innerHTML = html; morph(app, t); }
    else app.innerHTML = html;
    app.dataset.sc = def.id;
    const v = document.getElementById('view') || app.firstElementChild;
    if (anim && v) { v.classList.add('enter'); if (v.id === 'view') v.scrollTop = 0; }
    if (!anim && keepScroll) document.getElementById('view').scrollTop = keepScroll;
    { const on = document.querySelector('.mp-row.on'); if (on) on.scrollIntoView({ block: 'center' }); }
    document.title = `${def.n} · BeaHub`;
    document.querySelectorAll('.seg').forEach(g => { const on = g.querySelector('.on'); if (on && g.scrollWidth > g.clientWidth) g.scrollLeft = on.offsetLeft - g.offsetLeft - 16; }); // keep the current tab in view
    // Duo open: the left page (or the page's own headline) already names the screen, so don't print the title twice
    { const d = document.querySelector('.dshell.open .detail'); if (d) {
      const n = e => (e ? e.textContent : '').trim().toLowerCase().replace(/[^a-z ]/g, ''), t = n(d.querySelector('.dtop .ttl span'));
      const h = n(d.querySelector('.view h1')).replace(' this ', ' '), m = n(document.querySelector('.dshell.open .mp-h h2'));
      d.classList.toggle('nohd', id === 'c09' || id === 'c69' || t === m || (!!h && (h.startsWith(t) || h.endsWith(t))));
    } }
    try { def.mount && def.mount(app); } catch (e) { console.error(e); }
    try { typeof ctaDock === 'function' && ctaDock(); } catch (e) { console.error(e); }
    try { const sh = document.querySelector('.shell.imx'), v = document.getElementById('view'), tp = sh && sh.querySelector('.top'); if (tp && v) { const f = () => tp.classList.toggle('sc', v.scrollTop > 40); v.addEventListener('scroll', f, { passive: true }); f(); } } catch (e) { console.error(e); }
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

  // After a reload the history is empty: go up to the screen's tab root instead of leaving the user without a way back
  ACT.back = () => { H.pop(); const p = H[H.length - 1] || ({ c14: 'c13', c15: 'c13', c17: 'c16', c20: 'c19', c38: 'c37', c42: 'c43', c44: 'c42', c45: 'c42', c46: 'c43', c52: 'c51', c53: 'c52', c55: 'c54', c58: 'c57', c31: 'c35', c32: 'c31', c33: 'c31', c34: 'c31', c29: 'c31', c30: 'c31' }[current]) || ({ home: 'c09', bookings: 'c35', shop: 'c36', rewards: 'c50', profile: 'c60' }[(SC[current] || {}).nav] || 'c09'); go(p === current ? 'c09' : p, false); };
  ACT.filter = (a) => { const [k, ...v] = a.split(':'); S.filter[k] = v.join(':'); rerender(); };
  ACT.tab = (a) => { const [k, ...v] = a.split(':'); S.tab[k] = v.join(':'); rerender(); };
  ACT.add = (id) => { S.bag[id] = (S.bag[id] || 0) + 1; toast('Added to your bag', prd(id).name, 'bag'); S.bagBump = true; rerender(); S.bagBump = false; };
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
