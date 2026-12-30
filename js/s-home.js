// HOME & DISCOVERY  C09–C20
const G2 = 'Home & discovery';
// Offer card: text on the left (status chip, serif title, outline pill), photo on the right fading into the blush card
const OFX = [
  { img: 'offer-colour', icon: '', cta: 'Book now' },
  { img: 'offer-birthday', icon: 'gift', cta: 'Book now' },
  { img: 'offer-friend', icon: 'user', cta: 'Learn more' }
];
const offerCard = (o, i) => { const x = OFX[i % 3]; return `<article class="ofx hov ofx-${o.tone || 'n'}" data-go="c20" data-set="offer=${o.id}" role="button" tabindex="0" aria-label="${o.title}, ${o.badge}">
  <span class="ofx-ph" aria-hidden="true"><img src="/assets/${x.img}.jpg" alt="" loading="lazy" decoding="async"></span>
  <div class="ofx-b"><span class="ofx-tag">${x.icon ? ic(x.icon, 14) : '<i class="ofx-dot"></i>'}${o.badge}</span><h3>${o.title}</h3><span class="ofx-cta">${x.cta}${ic('arrow', 14)}</span></div></article>`; };

// C09 Home — final fb2 order: greeting > search > next appointment > promotions > gift cards > services > products > trending
const hmGreeting = () => { const h = 9; return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
screen('c09', G2, 'Home', {
  // fb2 (Triet 29 Dec): no salon chip, no team, no quick actions; Home shows every salon.
  // Order: next appointment > promotions > gift cards > services > products (only if the salon sells any) > trending
  nav: 'home', back: false,
  // iPad shows the greeting as the page title; every other size keeps "Home" with the greeting below
  get title() { return `<span class="ht-a">Home</span><span class="ht-b">${hmGreeting()}, ${D.user.first}</span>`; },
  crumb: 'BeaHub',
  // iPhone Duo open and iPad landscape: the same list in the same order, cut once at Services (data-duo-right)
  // Home v7 — "Splash DNA": one dark, glowing focal block, then a calm light page with fewer, larger pieces
  render: () => {
    const st = stf('er'), off = D.offers[0];
    const trend = ['sh', 'oil', 'hc'].map(prd).filter(Boolean), shop = D.products.filter(p => !trend.includes(p)).slice(0, 3);
    const hero = S.booked ? `
      <p class="hm7-hi">${hmGreeting()}, ${D.user.first}</p>
      <h1 class="hm7-h">Your next glow <br>is on Saturday.</h1>
      <button class="hm7-appt" data-go="c31" aria-label="Next appointment: Color Treatment with ${st.name}, Saturday 4 April, 10:00 to 11:30 AM">
        <span class="hm7-date"><small>Sat</small><b>4</b><small>Apr</small></span>
        <span class="hm7-at"><em class="hm7-ok">Confirmed · in 4 days</em><b>10:00 – 11:30 AM</b><span>Color Treatment</span><span class="hm7-meta">${st.name}<i></i>${ic('pin', 13)}${salon().name}</span></span>
        ${ic('right', 18)}</button>
      <div class="hm7-acts">${btn('View booking', { go: 'c31', ar: true })}${mapA(salon().addr, `<button class="hm7-link">${ic('nav', 16)}Directions</button>`)}</div>`
      : `<p class="hm7-hi">${hmGreeting()}, ${D.user.first}</p>
      <h1 class="hm7-h">Treat yourself <br>this week.</h1>
      <p class="hm7-sub">Your favourite specialists have times open from today.</p>
      <div class="hm7-acts">${btn('Book a visit', { go: 'c21', ar: true })}<button class="hm7-link" data-go="c13">Browse services</button></div>`;
    return `<div class="hm7">
    <section class="hm7-hero">
      <span class="hm7-glow" aria-hidden="true"></span><span class="hm7-mark" aria-hidden="true">${ART.mark(260, '#DC3B7F')}</span>
      <div class="hm7-in">${hero}</div>
    </section>

    <label class="hm7-search">${ic('search', 20)}<input placeholder="Search services, specialists, products" data-go-focus="c11" aria-label="Search services, specialists, products"></label>

    <section class="hm7-sec hm7-a-off"><div class="hm7-sh"><h2>Promotions</h2><button class="see" data-go="c19" aria-label="See all promotions">See all ${ic('right', 14)}</button></div>
      <div class="g3 hm3-row hm7-offers">${D.offers.slice(0, 3).map(offerCard).join('')}</div></section>

    <section class="hm7-sec hm7-a-gift"><div class="hm7-sh"><h2>Gift cards</h2><button class="see" data-go="c57" aria-label="See all gift cards">See all ${ic('right', 14)}</button></div>
      <article class="hgc" data-go="c59" role="button" tabindex="0" aria-label="Buy a gift card"><div class="hgc-b"><h3>Give a little glow.</h3><p>From $25, sent by email.</p><span class="btn hgc-go">${ic('gift', 18)}Buy gift card</span></div>
        <span class="hgc-v" aria-hidden="true">${[['salon', '$50', `<i class="hgv-ph">${ART.storefront()}</i>`], ['plum', '$100', ''], ['blush', '$25', '<i class="hgv-gift"><img src="/assets/offer-gift.jpg" alt="" data-brand></i>']].map(([d, a, art]) => `<span class="hgv hgv-${d}">${art}${ART.logo(14, '', d === 'blush' ? '#7BB441' : '#fff')}<b>${a}</b></span>`).join('')}</span></article></section>

    <section class="hm7-sec hm7-a-pick" data-duo-right><div class="hm7-sh"><h2>Services</h2><button class="see" data-go="c13" aria-label="See all services">See all ${ic('right', 14)}</button></div>
      <div class="hm7-row">${['col', 'fac', 'cut'].map(svc).filter(Boolean).map(x => `<button class="hm7-svc" data-go="c14" data-set="svc=${x.id}"><span class="hm7-ph">${ART.service(x.cat)}</span><span class="hm7-st"><b>${x.name}</b><span>${x.min} min · from $${x.price}</span></span></button>`).join('')}</div></section>

    ${shop.length ? `<section class="hm7-sec hm7-a-best"><div class="hm7-sh"><h2>Products</h2><button class="see" data-go="c36" aria-label="See all products">See all ${ic('right', 14)}</button></div>
      <div class="hm7-row hm7-shop">${shop.map(p => lxProd(p)).join('')}</div></section>` : ''}

    <section class="hm7-sec hm7-a-best"><div class="hm7-sh"><h2>Trending</h2><button class="see" data-go="c37" aria-label="See trending products">See all ${ic('right', 14)}</button></div>
      <div class="hm7-row hm7-shop">${trend.map(p => lxProd(p)).join('')}</div></section>
    </div>`;
  }
});

screen('c10', G2, 'Choose salon', {
  // Each salon is a photo card: its own interior photo on the right, serif name, address, distance and hours,
  // a ring that fills when chosen; then a quiet permission note and "Set as my salon".
  // iPhone Duo open works like Mail: the list on the left, the chosen salon on the right (.lc3-i shows only there)
  nav: 'home', title: 'Choose your salon', crumb: 'Location',
  render: () => {
    const pick = S.pickSalon || S.salon, p = D.salons.find(x => x.id === pick), today = D.hours[todayRow()];
    return `<label class="sbox lc-search">${ic('search', 18)}<input placeholder="Search salons" aria-label="Search salons"></label>
    <section class="sec"><div class="between"><span class="eyebrow">Near you</span><span class="mut sm">${D.salons.length} salons in Vancouver</span></div>
      <div class="lc2-list" role="radiogroup" aria-label="Salons">${D.salons.map(x => `<button class="lc2${pick === x.id ? ' on' : ''}" role="radio" aria-checked="${pick === x.id}" data-act="pickSalon:${x.id}">
        <span class="lc2-b">
          <span class="lc2-h"><span class="lc2-ring" aria-hidden="true">${ic('check', 12)}</span><b>${x.name}</b>${S.salon === x.id ? '<span class="lc2-cur">Current</span>' : ''}</span>
          <span class="lc2-addr">${x.addr}</span>
          <span class="lc2-meta"><span class="row" style="gap:4px">${ic('nav', 13)}${x.km}</span><span class="lc2-st ${x.open ? 'ok' : 'off'}"><i></i>${x.open ? 'Open now' : x.until.replace(/^Closed · opens/, 'Opens')}</span></span>
        </span>
        <span class="lc2-ph" aria-hidden="true">${PH(x.img || 'photo-1695527081827-fdbc4e77be9b', 600, '&h=600')}</span></button>`).join('')}</div></section>
    <div class="lc2-note">${ic('pin', 16)}<span>Location is off — showing every BeaHub salon.</span><button class="link" data-go="c72">Turn on</button></div>
    <aside class="lc3" data-duo-right><section class="lx-card lc3-i" aria-label="${p.name} salon">
      <div class="lc3-ph">${PH(p.img, 900, '&h=600')}<span class="lc3-pill ${p.open ? 'ok' : 'off'}"><i></i>${p.open ? 'Open now' : 'Closed'}</span></div>
      <div class="lc3-t"><h2>${p.name}</h2><p>${p.addr}</p></div>
      <dl class="lc3-f"><div><dt>${ic('clock', 16)}Today</dt><dd>${today[1]}</dd></div><div><dt>${ic('nav', 16)}Distance</dt><dd>${p.km}</dd></div><div><dt>${ic('phone', 16)}Phone</dt><dd>(604) 555-0188</dd></div></dl>
      <div class="lc3-a">${mapA(p.addr, `<button class="ct-act">${ic('nav', 14)}Directions</button>`)}<button class="ct-act" data-act="toast:Calling ${p.name}|(604) 555-0188|phone">${ic('phone', 14)}Call</button></div></section>
    <div class="lc-cta">${btn('Set as my salon', { act: 'setSalon', ic: 'check' })}</div></aside>`;
  }
});
ACT.pickSalon = id => { S.pickSalon = id; rerender(); };
ACT.setSalon = () => { const id = S.pickSalon || S.salon; S.salon = id; S.pickSalon = null; toast(`${salon().name} is now your salon.`, '', 'store'); go('c09'); };


// Search · no results: Bea with the magnifier, what to try instead, popular picks, and a human way out
const srHelp = (t, d) => `<div class="srn-help"><span class="srn-hi">${ic('chat', 20)}</span><span class="srn-ht"><b>${t}</b><small>${d}</small></span><button class="srn-hb" data-act="toast:Calling the salon|(604) 555-0101|phone">Call</button></div>`;
const srNone = v => `<section class="srn" aria-live="polite"><div class="srn-l">
  <div class="srn-hero">${bea('search')}<h2>No results for “${esc(v.trim())}”</h2><p>We couldn’t find a service, specialist or product with that name. Check the spelling, or try one of these.</p></div>
  <div class="srn-sec"><span class="srn-lb">Try instead</span><div class="srn-chips">${[['spark', 'Colour'], ['drop', 'Facial'], ['hand', 'Nails'], ['leaf', 'Massage'], ['user', 'Emily']].map(([i, t]) => `<button class="srn-chip" data-act="q:${t}">${ic(i, 16)}${t}</button>`).join('')}</div></div></div>
  <div class="srn-r"><div class="card sr-trend srn-pop"><h3>Popular at ${salon().name}</h3><div class="list">${['col', 'fac', 'cut'].map(svc).filter(Boolean).map(svcRow).join('')}</div></div>
  ${srHelp('Still can’t find it?', 'The salon will help you book.')}</div>
</section>`;
screen('c11', G2, 'Search', {
  nav: 'home', title: 'Search',
  render: () => `<label class="sbox sr-pg" style="width:100%;display:flex;border-color:var(--rose);box-shadow:0 0 0 4px var(--rsoft)">${ic('search')}<input id="q" placeholder="Services, specialists, products" aria-label="Search" style="font-size:16px"></label>
    <div id="res"></div>`,
  mount: () => {
    const q = document.getElementById('q'), res = document.getElementById('res');
    // Search is one ordered list: field, then left part, then right part. Folded and on phones they stack; open Duo puts the right part beside them (css: .sr-pg)
    const prow = p => `<button class="li" data-go="c38" data-set="prod=${p.id}"><span class="art" style="width:52px;height:52px;flex:none">${ART.product(p.kind)}</span><span class="t"><b>${p.name}</b><span>${money(p.price)}</span></span>${ic('right', 18)}</button>`;
    const trend = (seen = []) => `<div class="card sr-trend"><h3>Trending at ${salon().name}</h3><div class="list">${['col', 'fac', 'cut', 'mas'].map(svc).filter(x => x && !seen.includes(x)).slice(0, 3).map(svcRow).join('')}<button class="li" data-go="c17" data-set="staff=er">${av(stf('er'), 52)}<span class="t"><b>Emily R.</b><span><i class="mo">Senior Stylist · </i><i class="mx">4.9 ★ · Next </i>Today, 2:30 PM</span></span>${ic('right', 18)}</button></div></div>`;
    const idle = () => `<div class="split"><div class="sec">
      <div class="col"><span class="flabel">Recent searches</span><div class="chips">${['Balayage', 'Gel nails', 'Emily', 'Facial'].map(x => `<button class="chip" data-act="q:${x}">${ic('history', 16)}${x}</button>`).join('')}</div></div>
      <div class="col"><span class="flabel">Popular categories</span><div class="cats">${D.cats.map(c => `<button class="cat" data-act="q:${c}">${catIc(c)}<b>${c}</b><span>From ${money(Math.min(...D.services.filter(s => s.cat === c).map(s => s.price))).replace('.00', '')}</span></button>`).join('')}</div></div>
      ${srHelp('Not sure what to book?', 'The salon will suggest a service.')}</div>
      ${trend()}</div>`;
    const run = () => {
      const t = q.value.trim().toLowerCase();
      if (!t) { res.innerHTML = idle(); return; }
      const sv = D.services.filter(s => (s.name + s.cat).toLowerCase().includes(t)), st = D.staff.filter(s => (s.name + s.role + s.skills).toLowerCase().includes(t)), pd = D.products.filter(p => (p.name + p.cat).toLowerCase().includes(t));
      // only groups that found something; a single group gets the trending list beside it
      const G = [['Services', sv.map(svcRow)], ['Team', st.map(s => `<button class="li" data-go="c17" data-set="staff=${s.id}">${av(s, 52)}<span class="t"><b>${s.name}</b><span>${s.role}</span></span>${ic('right', 18)}</button>`)], ['Products', pd.map(prow)]].filter(g => g[1].length)
        .map(([n, r]) => `<div class="card sr-trend"><h3>${n} <span class="mut sm">${r.length}</span></h3><div class="list">${r.join('')}</div></div>`);
      if (G.length === 1) G.push(trend(sv));
      res.innerHTML = G.length ? `<div class="${G.length === 3 ? 'g3' : 'g2'} sr-res" style="align-items:start"><div class="sr-l">${G[0]}</div><div class="sr-r">${G.slice(1).join('')}</div></div>`
        : srNone(q.value);
    };
    q.addEventListener('input', run); ACT.q = v => { q.value = v; run(); q.focus(); };
    q.focus(); run();
  }
});

screen('c11b', G2, 'Search · no results', {
  nav: 'home', title: 'Search', crumb: 'Home & discovery',
  render: () => SC.c11.render(),
  mount: a => { SC.c11.mount(a); const q = document.getElementById('q'); if (q) { q.value = 'lash lift'; q.dispatchEvent(new Event('input')); } }
});

// ---------- C12–C20 · rebuilt with the Lux kit (references: Dribbble/Behance salon & spa apps) ----------
screen('c12', G2, 'Notifications', {
  nav: 'home', title: 'Notifications',
  render: () => {
    const f = curT('notif', 'All'), unread = D.notifs.filter(n => n.unread).length;
    const lead = n => n.ic === 'cal' ? `<span class="nt-av">${ART.portrait(stf('er').p)}<i>${ic('cal', 11)}</i></span>`
      : n.ic === 'truck' ? `<span class="nt-av sq">${ART.product('shampoo')}<i>${ic('truck', 11)}</i></span>`
      : `<span class="nt-ic${n.ic === 'spark' ? ' gold' : ''}">${ic(n.ic === 'spark' ? 'crown' : n.ic, 20)}</span>`;
    const acts = n => n.ic === 'cal' ? `<span class="nt-acts">${btn('View booking', { sm: true, k: 'ink', go: 'c31' })}${btn('Add to calendar', { sm: true, k: 'ghost', act: 'toast:Added to calendar|Sat, 4 Apr · 10:00 AM|cal' })}</span>` : '';
    const row = n => `<div class="nt${n.unread ? ' un' : ''}" data-go="${n.go}" role="button" tabindex="0">${lead(n)}<div class="nt-b"><div class="nt-top"><b>${n.t}</b><time>${n.at}</time></div><p>${n.d}</p>${acts(n)}</div>${n.unread ? '<span class="nt-dot" aria-label="Unread"></span>' : ''}</div>`;
    const groups = ['Today', 'Earlier'].map(g => [g, D.notifs.filter(n => n.g === g && (f === 'All' || n.unread))]).filter(([, r]) => r.length);
    return `<div class="nt-wrap" data-duo-grid>
      <div class="nt-tabs" role="tablist">${['All', 'Unread'].map(t => `<button role="tab" aria-selected="${f === t}" class="${f === t ? 'on' : ''}" data-act="tab:notif:${t}">${t}${t === 'Unread' && unread ? `<span class="nt-n">${unread}</span>` : ''}</button>`).join('')}<div class="nt-tr">${unread ? `<button class="link sm" data-act="readall">${ic('check', 15)}Mark all read</button>` : '<span class="mut sm">All caught up</span>'}</div></div>
      ${groups.length ? groups.map(([g, r]) => `<section class="nt-sec"><h2>${g}</h2><div class="nt-list">${r.map(row).join('')}</div></section>`).join('')
        : `<div class="lx-card">${empty('bell', "You're all caught up", 'New reminders, order updates and rewards will show here.')}</div>`}
      <button class="nt-foot" data-go="c63">${ic('sliders', 16)}Notification settings</button></div>`;
  },
  // opening a notification marks it read (the dot and tint go, the Unread count drops)
  mount: app => app.querySelectorAll('.nt.un').forEach(el => el.addEventListener('click', () => { const n = D.notifs.find(x => x.t === el.querySelector('b').textContent); if (n) n.unread = false; }, true))

});
ACT.readall = () => { D.notifs.forEach(n => n.unread = false); rerender(); toast('All caught up', 'Notifications marked as read', 'check'); };

screen('c13', G2, 'Services', {
  nav: 'home', title: 'Services', crumb: salonCrumb(),
  render: () => {
    const t = curT('svc', 'Services'), cat = curF('svc', 'All'), sort = curF('svcsort', 'Recommended');
    let list = D.services.filter(s => cat === 'All' || s.cat === cat);
    const so = SVC_SORTS.find(x => x[0] === sort) || SVC_SORTS[0];
    if (so[3]) list = [...list].sort(so[3]);
    const [first, ...rest] = list;
    return `<div class="lx">
    <div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Downtown · ${D.services.length} services</span><h1 style="font-size:34px">Treatments, made calm.</h1></div>
      <div class="row" style="gap:8px">${seg(['Services', 'Combos'], 'svc', 'Services')}</div></div>
    ${t === 'Services' ? `${searchSort('Search services', so[1], sort === 'Recommended', ' data-go-focus="c11"')}
      <div class="lx-scroll">${chips(['All', ...D.cats], 'svc', 'All')}</div>
      <span class="mut sm lx-count">${list.length} ${list.length===1?"service":"services"} · ${so[1]}</span>
      ${first ? `<div class="lx-grid">${lxSvc(first, { wide: true })}${rest.map((s, i) => lxSvc(s, { right: !i })).join('')}</div>` : empty('spark', 'Nothing here yet', 'Try another category.')}`
      : `<div class="lx-grid">${lxSvc(D.combo, { wide: true })}${lxCard('Why book a combo?', lxChecks(['One specialist for the whole appointment', 'You never move chairs', 'A combo price lower than booking each service']))}</div>`}
    ${note('All prices in CAD. Pay at the salon. Combos are listed separately.')}</div>
    ${S.sortOpen ? sortSheet(sort, list.length) : ''}`;
  }
});
// Sort options for the services list: [key, button label, sentence, compare, icon]
const SVC_SORTS = [
  ['Recommended', 'Recommended', 'your visits and rating', null, 'spark'],
  ['Popular', 'Most popular', 'most booked first', (a, b) => b.n - a.n, 'bolt'],
  ['Rating', 'Top rated', 'highest rating first', (a, b) => b.rate - a.rate || b.n - a.n, 'star'],
  ['PriceLow', 'Price: low to high', 'price, low to high', (a, b) => a.price - b.price, 'tag'],
  ['PriceHigh', 'Price: high to low', 'price, high to low', (a, b) => b.price - a.price, 'tag'],
  ['Shortest', 'Shortest first', 'shortest appointment first', (a, b) => a.min - b.min, 'clock'],
  ['Longest', 'Longest first', 'longest appointment first', (a, b) => b.min - a.min, 'clock']
];
// Generic sort bottom sheet: opts = [key, label, sentence, compare, icon]; key = filter key it writes; noun = "services"/"products"
const sortSheet = (cur, n, opts = SVC_SORTS, title = 'Sort services', key = 'svcsort', noun = 'services') => `<div class="sh-ov" data-act="sortClose" aria-hidden="true"></div>
  <div class="sh-sheet" role="dialog" aria-modal="true" aria-labelledby="sort-t">
    <span class="sh-grab" aria-hidden="true"></span>
    <div class="between"><h2 id="sort-t" class="sh-t">${title}</h2><button class="sh-x" data-act="sortClose" aria-label="Close">${ic('x', 18)}</button></div>
    <div class="sh-opts" role="radiogroup">${opts.map(([k, l, d, , i]) => `<button class="sh-opt${k === cur ? ' on' : ''}" role="radio" aria-checked="${k === cur}" data-act="sortPick:${key}:${k}">
      <span class="sh-oi">${ic(i, 18)}</span><span class="sh-ot"><b>${l}</b><small>Sorted by ${d}</small></span><span class="sh-rd" aria-hidden="true">${ic('check', 12)}</span></button>`).join('')}</div>
    <button class="btn full" data-act="sortClose">Show ${n} ${noun}</button>
  </div>`;
// Search field with a sort button beside it (opens the sort sheet)
const searchSort = (ph, label, isDefault, extra = '') => `<div class="ss-row"><label class="sbox">${ic('search', 18)}<input placeholder="${ph}" aria-label="${ph}"${extra}></label><button class="ss-sort${isDefault ? '' : ' on'}" data-act="sortOpen" aria-haspopup="dialog" aria-label="Sort, now ${label}">${ic('sort', 18)}</button></div>`;
ACT.sortOpen = () => { S.sortOpen = true; rerender(); };
ACT.sortClose = () => { S.sortOpen = false; rerender(); };
ACT.sortPick = a => { S.sortOpen = false; ACT.filter(a.includes(':') ? a : `svcsort:${a}`); };
D.combo.desc = 'A haircut, full colour and a finishing gloss with one specialist for the full appointment.';

ACT.bookSvc = id => { S.book.items = [id]; if (id === 'combo') S.book.staff = 'er'; S.book.by = {}; go('c22'); };
ACT.addSvc = id => { if (!S.book.items.includes(id)) S.book.items.push(id); toast('Added to your booking', svc(id).name, 'plus'); go('c21'); };
const specialistsFor = s => D.staff.filter(x => x.skills.includes(s.cat) || s.cat === 'Combo').slice(0, 3);

screen('c14', G2, 'Service details', {
  nav: 'home', title: 'Service',
  mount: () => lxBarMount(),
  render: () => {
    const s = svc(S.cur.svc) || svc('col');
    return `<div class="lx">
    ${lxHero({ img: ART.service(s.cat), tall: true, eyebrow: `${s.cat} · ${s.min} min`, pill: lxPill(salon().name), title: s.name, sub: s.desc,
      meta: `${lxM('star', `${s.rate} · ${s.n} reviews`)}${lxM('clock', s.min + ' min')}${lxM('shield', 'Free cancellation 24 h')}`,
      actions: `${btn('Book now', { act: `bookSvc:${s.id}`, ar: true })}${btn('Add to a booking', { k: 'lite', ic: 'plus', act: `addSvc:${s.id}` })}`,
      side: `<div class="lx-glassbox"><span class="lx-over">From<br><span style="text-transform:none;letter-spacing:0;font-weight:500;font-size:12px">CAD · pay at the salon</span></span><span class="lx-big">${money(s.price)}</span></div>` })}
    ${lxFacts([['clock', 'Duration', s.min + ' min'], ['star', 'Rating', `${s.rate} (${s.n})`], ['user', 'Specialists', specialistsFor(s).length + ' available'], ['shield', 'Cancel', 'Free until 24 h']])}
    <div class="lx-g2">${lxCard("What's included", lxChecks(['Consultation with your specialist', 'Shampoo, treatment and finish', 'Styling advice for home']))}
      ${lxCard('Good to know', `<div class="lx-list">${lxRow({ i: 'clock', t: 'Arrive 10 minutes early', d: 'Time for a calm consultation' })}${lxRow({ i: 'alert', t: s.cat === 'Color' ? 'Patch test required for colour' : 'Tell us about any sensitivities', d: 'We check before we start' })}${lxRow({ i: 'shield', t: 'Free cancellation until 24 h', d: 'Later changes may incur a fee' })}</div>`)}</div>
    ${(() => { const all = D.staff.filter(x => x.skills.includes(s.cat) || s.cat === 'Combo'), shown = all.slice(0, 3);
      if (!shown.length) return `<section class="sec">${sech('Your specialist', null)}<button class="lx-anysp" data-act="bookSvc:${s.id}">
        <span class="lx-anyav">${D.staff.slice(0, 3).map(x => `<span>${ART.portrait(x.p)}</span>`).join('')}<i>${ic('spark', 16)}</i></span>
        <span class="lx-rt"><span class="lx-ey" style="color:var(--c-grey)">Any available specialist</span><b>We'll match you with the right hands</b><span>Your ${s.cat.toLowerCase()} specialist is confirmed with your booking, based on who's free at your time.</span></span>
        <span class="lx-anygo">${ic('arrow', 18)}</span></button></section>`;
      return `<section class="sec">${sech(shown.length > 1 ? 'Your specialists' : 'Your specialist', all.length > shown.length ? 'c16' : null)}<div class="${shown.length <= 2 ? 'lx-sp2' : 'g4 hm3-row'}">${shown.map(x => staffCard(x)).join('')}</div></section>`; })()}
    <section class="sec">${sech('Reviews', null)}${quote2(lxQuote(s.cat === 'Color' ? 'Always leave feeling amazing. Emily listened to what I wanted and the colour still looks good six weeks later.' : `Always leave feeling amazing. They listened to exactly what I wanted for my ${s.name.toLowerCase()} — calm, careful and on time.`, 'Sarah J. · verified visit'), lxQuote('Easy to book, seated on time, and nobody rushed me. I left with a plan for my next visit.', 'Hannah K. · verified visit'))}</section>
    ${note('Pay at the salon. Free cancellation up to 24 hours before. You can add a guest in the next step.', 'shield')}${lxBar('Price', money(s.price), `${s.min} min · pay at the salon`, btn('Book now', { act: `bookSvc:${s.id}`, ar: true }))}</div>`;
  }
});

screen('c15', G2, 'Combo details', {
  nav: 'home', title: 'Combo',
  mount: () => lxBarMount(),
  render: () => {
    const c = D.combo;
    return `<div class="lx">
    ${lxHero({ img: ART.service('Combo'), tall: true, eyebrow: 'Combo · 135 min', pill: lxPill('Save $10', 'gold'), title: c.name, sub: 'A haircut, full colour and a finishing gloss with one specialist for the full appointment. Booked as a single visit so you never move chairs.',
      meta: `${lxM('star', `${c.rate} · ${c.n} reviews`)}${lxM('user', 'One specialist')}${lxM('clock', '135 min')}`,
      actions: `${btn('Book combo', { act: 'bookSvc:combo', ar: true })}`,
      side: `<div class="lx-glassbox"><span class="lx-over">Combo price<br><span style="text-transform:none;letter-spacing:0;font-weight:500;font-size:12px">CAD · pay at the salon</span></span><s>${money(c.was)}</s><span class="lx-big">${money(c.price)}</span></div>` })}
    <div class="lx-split"><div class="lx">
      ${lxCard('Included services', `<div class="lx-list">${[['cut', 65], ['col', 90]].map(([id, p], k) => lxRow({ lead: `<span class="art" style="width:72px;height:60px;flex:none;border-radius:14px;overflow:hidden">${ART.service(svc(id).cat)}</span>`, t: `${String(k + 1).padStart(2, '0')} · ${svc(id).name}`, d: `${svc(id).min} min · ${k ? 'to finish' : 'then the next step'}`, r: `<b>${money(p)}</b>` })).join('')}</div>${pr('Combo price', `<b>${money(c.price)}</b>`, 'tot')}`)}
      ${note('Booked with one specialist for the full 135 minutes. Only specialists with both skills are shown.', 'user')}
    </div><aside data-duo-right>${lxCard('Why a combo', lxChecks(['Signature haircut & blowdry', 'Full colour and finishing gloss', 'One specialist, one chair', 'Free cancellation up to 24 hours before. Pay at the salon.']))}</aside></div>${lxBar('Combo price', money(c.price), `<s>${money(c.was)}</s> · 135 min`, btn('Book combo', { act: 'bookSvc:combo', ar: true }))}</div>`;
  }
});

screen('c16', G2, 'Our team', {
  nav: 'home', title: 'Our team', crumb: salonCrumb(),
  render: () => {
    const t = curT('team', 'Our team'), cat = curF('team', 'All');
    const list = D.staff.filter(s => (t === 'Our team' || ['er', 'ps'].includes(s.id)) && (cat === 'All' || s.skills.includes(cat)));
    return `<div class="lx">
    <div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">${t === 'Our team' ? 'Everyone at Downtown' : 'People who know you'}</span><h1 style="font-size:34px">${t === 'Our team' ? 'The hands you trust.' : 'Your team'}</h1></div>${seg(['Your team', 'Our team'], 'team', 'Our team')}</div>
    <p class="mut" style="margin:-8px 0 0">${t === 'Our team' ? 'Everyone at this salon. Choose one, or let us match you with the best available.' : 'People who know you — specialists from your past visits.'}</p>
    <div class="between" style="flex-wrap:wrap;gap:12px">${chips(['All', 'Hair', 'Color', 'Skin', 'Nails', 'Grooming'], 'team', 'All')}<label class="sbox" style="display:flex">${ic('search', 18)}<input placeholder="Search the team" aria-label="Search the team"></label></div>
    <button class="lx-anysp" data-act="anyStaff"><span class="lx-anyav">${D.staff.slice(0, 3).map(x => `<span>${ART.portrait(x.p)}</span>`).join('')}<i>${ic('spark', 16)}</i></span><span class="lx-rt"><span class="lx-ey" style="color:var(--c-grey)">Easiest</span><b>Any available specialist</b><span>We'll match you with the best person free at your time.</span></span><span class="lx-anygo">${ic('arrow', 18)}</span></button>
    <div class="tm-all">${list.map((s, i) => i ? staffCard(s) : staffCard(s).replace(/^(\s*<\w+)/, '$1 data-duo-right')).join('')}</div>
    ${list.length ? '' : empty('user', 'No one with that skill', 'Try another category, or choose Any staff.')}</div>`;
  }
});
ACT.anyStaff = () => { S.book.staff = 'any'; S.book.by = {}; go('c21'); };

// what each skill covers, so Specialties says more than one word
const SK_MORE = { Hair: ['Precision cuts', 'Blowdry'], Color: ['Balayage', 'Gloss & toner'], Skin: ['Glow facial', 'Gentle peels'], Massage: ['Swedish', 'Warm oil'], Grooming: ['Beard shaping', 'Hot towel'], Nails: ['Gel', 'Nail care'] };
// iPad portrait shows two reviews side by side; other sizes keep the first one
const quote2 = (a, b) => `<div class="lxq2">${a}${b}</div>`;
screen('c17', G2, 'Specialist details', {
  nav: 'home', title: 'Specialist',
  mount: () => lxBarMount(),
  render: () => {
    const s = stf(S.cur.staff) || stf('er'), first = s.name.split(' ')[0];
    return `<div class="lx">
    ${lxHero({ img: ART.portrait(s.p), cls: 'lx-person', tall: true, eyebrow: s.role, pill: lxPill('Next: ' + s.next, 'ok'), title: s.name, sub: `${first} has spent eleven years shaping easy, wearable looks — known for colour that grows out gracefully and for keeping appointments calm and unhurried.`,
      meta: `${lxM('star', `${s.rate} · ${s.n} reviews`)}${lxM('pin', salon().name)}${lxM('phone', D.user.phone)}`,
      actions: `${btn('Book with ' + first, { act: `bookStaff:${s.id}`, ar: true })}${btn('Call salon', { k: 'lite', ic: 'phone', act: `toast:Calling Downtown|${D.user.phone}|phone` })}` })}
    ${lxFacts([['star', 'Rating', `${s.rate} / 5`], ['chat', 'Reviews', s.n], ['spark', 'Experience', '11 years'], ['globe', 'Languages', 'English, French']])}
    <div class="lx-split"><div class="lx">
      ${lxCard('Specialties', `<div class="row" style="flex-wrap:wrap;gap:8px">${s.skills.flatMap(k => [k, ...(SK_MORE[k] || [])]).map(k => `<span class="lx-glass lx-chip">${k}</span>`).join('')}</div>`)}
      <section class="sec">${sech('Recent work', null)}<div class="lx-strip">${[...new Set([...s.skills, 'Combo'])].slice(0, 3).map(c => `<span>${ART.service(c)}</span>`).join('')}</div></section>
      <section class="sec">${sech('Reviews', null)}${quote2(lxQuote(`${first} is calm, quick and genuinely good at what they do. I've been coming back for two years.`, 'Maya T. · verified visit'), lxQuote(`Listened first, then suggested something I would never have tried. ${first} was right.`, 'Hannah K. · verified visit'))}</section>
    </div><aside>${lxCard('Next available', `<div class="lx-days">${[['Today', 'Thu 2 Apr', 4, ['2:30 PM', '4:00 PM', '4:30 PM', '5:15 PM', '6:00 PM']], ['Saturday', 'Sat 4 Apr', 4, ['10:00 AM', '1:30 PM', '3:00 PM']], ['Monday', 'Mon 6 Apr', 6, ['2:00 PM']]].map(([d, dt, n, ts]) => `<div class="lx-day"><span class="lx-dl"><b>${d}</b><small>${dt}</small></span><span class="lx-dt">${ts.slice(0, 2).map(tm => `<button data-act="pickSlot:${s.id}:${n}:${tm}">${tm}</button>`).join('')}${ts.length > 2 ? `<button class="lx-plus" data-act="bookStaff:${s.id}" aria-label="${ts.length - 2} more times on ${d}">+${ts.length - 2}</button>` : ''}</span></div>`).join('')}</div><button class="lx-more" data-act="bookStaff:${s.id}">See all times${ic('right', 16)}</button>`, { right: `<span class="lx-live"><i></i>Live</span>` })}</aside></div>${lxBar('With ' + first, 'Next ' + s.next, s.role + ' · ' + salon().name, btn('Book with ' + first, { act: `bookStaff:${s.id}`, ar: true }))}</div>`;
  }
});
ACT.bookStaff = id => { S.book.staff = id; S.book.by = {}; go('c21'); };
ACT.pickSlot = a => { const [id, d, ...t] = a.split(':'); S.book.staff = id; S.book.by = {}; S.book.day = +d; S.book.time = t.join(':'); S.book.pin = d + S.book.time; go('c23'); };

screen('c18', G2, 'Location details', { keepH1: true,
  nav: 'home', title: salon().name,
  mount: () => lxBarMount(),
  render: () => {
    const s = salon(), today = todayRow();
    return `<div class="lx">
    ${lxHero({ img: ART.storefront(), tall: true, eyebrow: 'BeaHub salon', pill: s.open ? lxPill('Open now', 'ok') : lxPill(s.until), title: s.name, sub: s.addr,
      meta: `${lxM('clock', s.until)}${lxM('nav', s.km + ' from you')}`,
      actions: `${mapA(s.addr, btn('Get directions', { ic: 'nav' }))}${btn('Call the salon', { k: 'lite', ic: 'phone', act: `toast:Calling ${s.name}|(604) 555-0188|phone` })}` })}
    <section class="fu-card" aria-label="Where to find ${s.name}">
      <div class="fu-map">${lxMap(s.name)}</div>
      <div class="fu-row">${lxIc('pin')}<span class="lx-rt"><b>${s.addr.split(',')[0]}</b><span>${s.addr.split(',').slice(1).join(',').trim()} · ${s.km} from you</span></span>
        <span class="fu-acts"><button class="ct-act" data-act="toast:Address copied|${s.addr}|copy">${ic('copy', 14)}Copy</button>${mapA(s.addr, `<button class="ct-act dark">${ic('nav', 14)}Directions</button>`)}</span></div>
    </section>
    <div class="fu-two">
    ${lxCard('Opening hours', `<div class="lx-hours">${D.hours.map(([d, h], k) => `<div class="${k === today ? 'today' : ''}"><span>${d}</span><span>${h}</span></div>`).join('')}</div>`)}
    ${lxCard('Contact the salon', `<div class="lx-list">
      ${lxRow({ i: 'phone', t: '(604) 555-0188', d: 'Reception · 9 AM – 8 PM', act: `toast:Calling ${s.name}|(604) 555-0188|phone`, r: '<span class="ct-act">Call</span>' })}
      ${lxRow({ i: 'mail', t: `${s.id === 'dt' ? 'downtown' : s.id === 'mt' ? 'midtown' : 'waterfront'}@beahub.ca`, d: 'Replies within a day', act: `toast:Opening Mail|${s.name}|mail`, r: '<span class="ct-act">Email</span>' })}
    </div>`)}
    </div>
      ${lxCard('Amenities', `<div class="am-grid">${[['parking', 'Parking', '2 hours free'], ['access', 'Accessible', 'Step-free'], ['wifi', 'Wi-Fi', 'Free for guests'], ['cup', 'Drinks', 'Tea & coffee']].map(([i, t, d]) => `<div class="am-it">${lxIc(i)}<span><b>${t}</b><small>${d}</small></span></div>`).join('')}</div>`)}
      <section class="sec">${sech('Services here', 'c13')}<div class="lx-grid">${['cut', 'fac', 'col'].map(id => lxSvc(svc(id))).join('')}</div></section>
    <div class="lx-endcta">${btn('Book at this location', { full: true, go: 'c21', ar: true })}</div></div>${lxBar('Book at', s.name, s.open ? `Open now · ${s.until.replace('Open ', '')}` : s.until, btn('Book here', { go: 'c21', ar: true }))}`;
  }
});

// Directions — the maps app over the whole screen (see mapEmbed in ui.js); MAPS is the drawn stand-in for claude.ai
const MAPS = {
  dt: { at: [350, 430], r: 45, h: [['W Georgia St', -230], ['Alberni St', -110], ['Robson St', 0, 1, 330], ['Haro St', 110], ['Barclay St', 220], ['Nelson St', 330]], v: [['Jervis St', -390], ['Bute St', -190], ['Thurlow St', 10], ['Burrard St', 210, 1], ['Hornby St', 410]], lx: -70, ly: 275,
    park: [[-370, 240, 160, 70]], route: [[210, -110], [210, 0], [-150, 0]],
    steps: [['Head southwest on Burrard St', '100 m', 0], ['Turn right onto Robson St', '300 m', 90]] },
  mt: { at: [350, 480], r: 0, h: [['W 7th Ave', -240], ['W 8th Ave', -120], ['W Broadway', 0, 1, 285], ['W 10th Ave', 120], ['W 11th Ave', 240]], v: [['Trafalgar St', -390], ['Larch St', -190], ['Balsam St', 10], ['Vine St', 210], ['Yew St', 410]], lx: -90, ly: 180,
    park: [[-170, 140, 160, 80]], route: [[300, -120], [210, -120], [210, 0], [-90, 0]],
    steps: [['Head west on W 8th Ave', '1.8 km', 0], ['Turn left onto Vine St', '100 m', -90], ['Turn right onto W Broadway', '200 m', 90]] },
  wf: { at: [410, 500], r: 45, h: [['Canada Place', -200, 1], ['W Cordova St', -100], ['W Hastings St', 0, 1], ['W Pender St', 110], ['Dunsmuir St', 220]], v: [['Burrard St', -200], ['Hornby St', -60], ['Howe St', 90], ['Granville St', 240, 1]], lx: 165, ly: 55, water: -255,
    park: [[-180, -80, 100, 60]], route: [[-230, 0], [90, 0], [90, -200], [10, -200]],
    steps: [['Head southeast on W Hastings St', '3.3 km', 0], ['Turn left onto Howe St', '250 m', -90], ['Turn left onto Canada Place', '50 m', -90]] }
};
const MODES = { Walk: [12, 0], Bike: [4, 0], Drive: [3, 2] };
const mpMin = (km, m) => Math.max(1, Math.round(km * MODES[m][0] + MODES[m][1]));
const mpSvg = (m, name) => {
  const pts = m.route, d = 'M' + pts.map(p => p.join(' ')).join('L'), end = pts[pts.length - 1], up = -m.r;
  const lab = (t, x, y, a, on) => `<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})" class="mp-l${on ? ' on' : ''}" dy=".34em">${t}</text>`;
  return `<svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map with the route to BeaHub ${name}"><g transform="translate(${m.at}) rotate(${m.r})">
    ${m.water ? `<rect x="-1200" y="${m.water - 1200}" width="2400" height="1200" class="mp-w"/>` : ''}
    ${m.park.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="mp-pk"/>`).join('')}
    ${m.h.map(([, y, on]) => `<path d="M-1200 ${y}H1200" class="mp-st${on ? ' on' : ''}"/>`).join('')}${m.v.map(([, x, on]) => `<path d="M${x} ${m.water ? m.water + 55 : -1200}V1200" class="mp-st${on ? ' on' : ''}"/>`).join('')}
    ${m.h.map(([t, y, on, x]) => lab(t, x || m.lx, y, 0, on)).join('')}${m.v.map(([t, x, on]) => lab(t, x, m.ly, -90, on)).join('')}
    <path d="${d}" class="mp-rc"/><path d="${d}" class="mp-r"/><path d="${d}" class="mp-rd" id="mp-rd" pathLength="100"/>
    <g transform="translate(${end}) rotate(${up})"><ellipse cy="2" rx="12" ry="4" fill="rgb(30 20 26/.22)"/><path d="M0 0C-8-14-24-24-24-42a24 24 0 0 1 48 0C24-24 8-14 0 0Z" class="mp-pin"/><circle cy="-42" r="9" fill="#fff"/></g>
    <g id="mp-me" transform="translate(${pts[0]})"><circle r="26" class="mp-hal"/><circle r="13" fill="#fff"/><circle r="9" class="mp-dot"/></g></g></svg>`;
};
const ART_UP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5.500 11.500 12 5l6.500 6.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// place the dot at a share (0–1) of the route; returns the step it is on
const mpAt = (box, m, f) => {
  const P = m.route, L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), T = L.reduce((a, b) => a + b, 0);
  let x = f * T, i = 0; while (i < L.length - 1 && x > L[i]) x -= L[i++];
  const k = Math.min(1, x / L[i]);
  box.querySelector('#mp-me').setAttribute('transform', `translate(${P[i][0] + (P[i + 1][0] - P[i][0]) * k} ${P[i][1] + (P[i + 1][1] - P[i][1]) * k})`);
  box.querySelector('#mp-rd').style.strokeDasharray = `${f * 100} 200`;
  return i;
};
ACT.maps = (id, from) => {
  document.querySelector('.mapo')?.remove();
  const s = D.salons.find(x => x.id === id) || salon(), m = MAPS[s.id], km = parseFloat(s.km), st = document.querySelector('.drail>.dstat');
  let mode = 'Walk', run = 0;
  const el = document.createElement('div');
  el.className = 'mapo' + (MAP_LIVE ? ' live' : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', `Directions to BeaHub ${s.name}`);
  el.innerHTML = `<header class="mo-top"><button class="mo-back">${ic('left', 18)}BeaHub</button><div class="mo-m" role="radiogroup" aria-label="How you are travelling">${Object.keys(MODES).map(k => `<button role="radio" data-m="${k}">${k}</button>`).join('')}</div>${st && st.offsetWidth ? `<span class="mo-st" aria-hidden="true">${st.innerHTML}</span>` : ''}</header>
    <div class="mo-map">${MAP_LIVE ? '' : mpSvg(m, s.name) + `<div class="mo-ft"><p><i class="a"></i>Your location</p><p><i class="b"></i>${s.addr}</p></div><div class="mo-card"></div>`}</div>`;
  const close = () => { run++; removeEventListener('hashchange', close); el.classList.add('out'); setTimeout(() => el.remove(), 260); from && from.isConnected && from.focus({ preventScroll: true }); };
  const card = on => { // stand-in only: time and distance, then the step being walked
    const c = el.querySelector('.mo-card'), ft = el.querySelector('.mo-ft'), min = `${mpMin(km, mode)} min <em>(${s.km})</em>`;
    ft.classList.toggle('go', on !== undefined);
    if (on === undefined) { ft.innerHTML = `<p><i class="a"></i>Your location</p><p><i class="b"></i>${s.addr}</p>`; mpAt(el, m, 0); }
    else ft.innerHTML = on === 'done' ? `<span class="mp-ar">${ic('check', 22)}</span><span><b>You've arrived</b><small>BeaHub ${s.name}</small></span>` : `<span class="mp-ar"><i style="transform:rotate(${m.steps[on][2]}deg)">${ART_UP}</i></span><span><b>${m.steps[on][0]}</b><small>${m.steps[on][1]}</small></span>`;
    c.innerHTML = `<h2>${min}</h2><p>${on === 'done' ? s.addr : m.steps[on || 0][0].replace(/^.* (on|onto) /, 'via ')}</p><button class="btn full mo-go">${on === undefined ? ic('nav', 18) + 'Start' : on === 'done' ? 'Back to BeaHub' : 'End'}</button>`;
    c.querySelector('.mo-go').onclick = () => { if (on === 'done') return close(); if (on !== undefined) { run++; return card(); } go(); };
  };
  const go = () => {
    const me = ++run, t0 = performance.now(), ms = 3200 * m.steps.length; let was = 0; card(0);
    const tick = t => { if (me !== run) return; const f = Math.min(1, Math.max(0, (t - t0) / ms)), i = mpAt(el, m, f); if (f >= 1) return card('done'); if (i !== was) card(was = i); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const pick = k => {
    mode = k; run++;
    el.querySelectorAll('[data-m]').forEach(b => { b.classList.toggle('on', b.dataset.m === k); b.setAttribute('aria-checked', b.dataset.m === k); });
    if (MAP_LIVE) el.querySelector('.mo-map').innerHTML = `<iframe title="Google Maps: route to BeaHub ${s.name}" src="${mapEmbed(s.addr, k)}" allow="fullscreen" referrerpolicy="no-referrer-when-downgrade"></iframe>`; else card();
  };
  el.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) pick(b.dataset.m); });
  el.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.body.appendChild(el); pick(mode);
  if (!MAP_LIVE) new ResizeObserver(([e]) => { const r = e.contentRect; el.querySelector('.mo-map>svg').setAttribute('viewBox', r.width > r.height * 1.1 ? '-150 -60 1400 1020' : '0 0 800 900'); }).observe(el.querySelector('.mo-map')); // wide screens see more streets, not bigger ones
  const back = el.querySelector('.mo-back'); back.onclick = close; back.focus({ preventScroll: true }); addEventListener('hashchange', close);
};

const GIFT3D = `<svg viewBox="0 0 260 240" width="100%" height="100%"><defs>
<linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-white)"/><stop offset="1" stop-color="var(--c-brand-soft)"/></linearGradient>
<linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--c-brand-soft)"/><stop offset="1" stop-color="#E8C2D3"/></linearGradient>
<linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-white)"/><stop offset="1" stop-color="var(--c-brand-soft)"/></linearGradient>
<linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F08DB6"/><stop offset=".6" stop-color="var(--c-brand)"/><stop offset="1" stop-color="var(--c-brand-ink)"/></linearGradient>
<radialGradient id="gsh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="var(--c-brand-ink)" stop-opacity=".25"/><stop offset="1" stop-color="var(--c-brand-ink)" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="140" cy="218" rx="88" ry="14" fill="url(#gsh)"/>
<path d="M30 150c30-10 50 10 70-6" fill="none" stroke="var(--c-brand-light)" stroke-width="7" stroke-linecap="round" opacity=".7"/>
<path d="M200 196c24 4 34-14 52-6" fill="none" stroke="#B9DC92" stroke-width="6" stroke-linecap="round" opacity=".7"/>
<g transform="rotate(-8 140 140)">
<path d="M70 108 L200 108 L196 206 Q195 214 186 214 L84 214 Q75 214 74 206 Z" fill="url(#gb)"/>
<path d="M200 108 L196 206 Q195 214 186 214 L170 214 L176 108 Z" fill="url(#gs)" opacity=".8"/>
<rect x="60" y="88" width="150" height="30" rx="8" fill="url(#gl)"/>
<rect x="125" y="88" width="22" height="126" rx="4" fill="url(#gr)"/>
<path d="M136 88c-30-34-62-30-58-10 3 14 34 14 58 10z" fill="url(#gr)"/>
<path d="M136 88c30-34 62-30 58-10-3 14-34 14-58 10z" fill="url(#gr)"/>
<path d="M136 88c-14 22-30 36-44 42" fill="none" stroke="url(#gr)" stroke-width="10" stroke-linecap="round"/>
<path d="M136 88c14 22 30 36 44 42" fill="none" stroke="url(#gr)" stroke-width="10" stroke-linecap="round"/>
<circle cx="136" cy="88" r="10" fill="#C7366F"/>
<path d="M92 82c-6-6-4-10 4-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
</g>
<path d="M60 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff" opacity=".9"/>
<path d="M226 60l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" opacity=".8"/>
</svg>`;
const offerImg = i => `<img class="ph" src="/assets/${OFX[i % 3].img}.jpg" alt="" decoding="async">`; // the same three photos as the Home offer cards
const offerBig = ['20%', 'Free', '$15'];
screen('c19', G2, 'Offers', {
  nav: 'home', title: 'Offers', crumb: salonCrumb(),
  render: () => {
    const t = curT('offers', 'Available'), md = t === 'Available' && window.mdOn && mdOn(); // open Duo: the list on the left, the chosen offer on the right
    const cur = D.offers.find(x => x.id === S.cur.offer) || D.offers[0], ci = Math.max(0, D.offers.indexOf(cur));
    return `${md ? `<div class="lx of-md" data-duo-grid><div class="lx of-md-l">` : ''}<div class="lx">
    <div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Members · Downtown</span><h1 style="font-size:34px">Little luxuries, on us.</h1></div>${seg(['Available', 'Used', 'Expired'], 'offers', 'Available')}</div>
    ${t === 'Available' ? `<div class="of3">${D.offers.map((o, i) => { const bi = ['', 'gift', 'lock'][i], bl = ['Exclusive', o.badge, o.badge][i];
      return `<article class="ofx of3-c ofx-${['ok', 'gold', 'n'][i]}${md && o.id === cur.id ? ' on' : ''}" ${md ? ` data-act="pickOffer:${o.id}" aria-pressed="${o.id === cur.id}"` : ` data-go="c20" data-set="offer=${o.id}"`} tabindex="0" role="button" aria-label="${esc(o.title)}">
        <span class="ofx-ph" aria-hidden="true">${offerImg(i)}</span>
        <div class="ofx-b"><span class="ofx-tag">${bi ? ic(bi, 14) : '<i class="ofx-dot"></i>'}${bl}</span><span class="of3-big">${offerBig[i]}</span><h3>${o.title}</h3><p class="of3-d">${o.desc}</p></div><span class="of3-go" aria-hidden="true">${ic('arrow', 18)}</span></article>`; }).join('')}</div>`
      : t === 'Used' ? (() => { const used = [['$10', 'REWARD10', 'Colour reward', 'Color Treatment', '20 Mar', '$10.00'], ['15%', 'WELCOME15', 'Welcome offer', 'Glow Facial', '2 Feb', '$14.25']];
        return `<p class="ofu2-sum">You have saved <b>$24.25</b> with ${used.length} offers.</p><div class="ofw">${used.map(([v, code, title, what, d, saved]) => `<article class="lx-vch ofw-c" aria-label="${title}, redeemed ${d}"><span class="lx-vl"><b>${v}</b><small>off</small></span><span class="lx-vr"><span class="lx-ey">${code}</span><b>${title}</b><span class="ofw-m">${ic('check', 12)}Redeemed ${d}</span></span><span class="ofw-s"><small>Saved</small><b>${saved}</b></span></article>`).join('')}</div>`; })()
        : lxCard('', empty('hourglass', 'No expired offers', 'Offers you did not use in time will show here.'))}
    ${note('One voucher per booking or order.')}</div>${md ? `</div><div class="lx of-md-r" aria-live="polite">${offerDetail(cur, ci, true)}</div></div>` : ''}`;
  }
});
ACT.pickOffer = id => { S.cur.offer = id; rerender(); };
// Offer detail body: the C20 page, and the right pane of Offers on open Duo (pane: a shorter hero, no second button)
const offerDetail = (o, i, pane) => `${lxHero({ img: offerImg(i), tall: !pane, eyebrow: 'Member offer', pill: lxPill(o.state, o.tone === 'ok' ? 'ok' : 'gold'), title: o.title, sub: o.desc,
      meta: `${lxM('cal', 'Valid until 30 Apr')}${lxM('pin', 'All BeaHub salons')}`, actions: btn('Use in booking', { act: 'useOffer', ar: true }),
      side: `<div class="lx-glassbox"><span class="lx-over">You save<br><span style="text-transform:none;letter-spacing:0;font-weight:500;font-size:12px">${i === 0 ? 'off the full service' : i === 1 ? 'blowdry in your birthday month' : 'off your next service'}</span></span><span class="lx-big">${offerBig[i]}</span></div>` })}
    ${pane ? '' : lxFacts([['cal', 'Valid until', '30 Apr 2026'], ['spark', 'Applies to', 'Colour services'], ['pin', 'Where', 'All salons']])}
    <div class="lx-split"><div class="lx">
      ${lxCard('How to use', lxSteps([['Book a service', 'Choose an eligible colour service.'], ['Apply the offer', 'Use it at review or show the code at the salon.'], ['Enjoy your visit', 'The discount appears on your receipt.']])).replace('<section', pane ? '<section' : '<section data-duo-right')}
      ${lxCard('Terms', '<p class="mut" style="margin:0">One voucher per booking. Cannot be combined with another voucher. Valid for colour services over $60. Not exchangeable for cash.</p>')}
    </div><aside><div class="lx-ticket">${lxIc('ticket', { tone: 'dark' })}<span style="flex:1;display:grid"><span class="lx-ey">Offer code</span><span class="lx-code">COLOR20</span></span>${btn('Copy', { k: 'ghost', sm: true, ic: 'copy', act: 'copy:COLOR20' })}</div>${pane ? '' : btn('Use in booking', { full: true, act: 'useOffer', ar: true })}</aside></div>`;
screen('c20', G2, 'Offer details', {
  nav: 'home', title: 'Offer',
  render: () => {
    const o = D.offers.find(x => x.id === S.cur.offer) || D.offers[0], i = Math.max(0, D.offers.indexOf(o));
    return `<div class="lx">
    ${offerDetail(o, i)}</div>`;
  }
});
ACT.useOffer = () => { S.book.items = ['col']; S.book.voucher = 'COLOR20'; toast('Offer added', '20% off any colour will apply at review', 'tag'); go('c21'); };
