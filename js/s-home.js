// HOME & DISCOVERY  C09–C20
const G2 = 'Home & discovery';
const offerCard = (o, i) => `<article class="card flat hov ofc" data-go="c20" data-set="offer=${o.id}" role="button" tabindex="0">
  <span class="art">${ART.service(['Color', 'Hair', 'Combo'][i % 3])}</span>
  <div class="ofc-b">${tag(o.badge, o.tone || '')}<h3>${o.title}</h3><p class="mut sm">${o.desc}</p></div></article>`;
const quick = [['spark', 'Services', 'c13'], ['tag', 'Offers', 'c19'], ['user', 'Our team', 'c16'], ['pin', 'Location', 'c18'], ['gift', 'Gift cards', 'c57']];

// C09 Home — final fb2 order: greeting > search > next appointment > promotions > gift cards > services > products > trendings
const hmGreeting = () => { const h = 9; return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
screen('c09', G2, 'Home', {
  // Follows the Nexle Studio prototype order: location + greeting > search > next appointment >
  // quick actions > categories > picked from your visits > offers > our team > points > shop bestsellers
  nav: 'home', back: false, title: 'Home', noSearch: true,
  // the salon switcher lives in the header eyebrow, so it takes no row of its own
  crumb: () => `<button class="crumb-loc" data-go="c10" aria-label="Change salon, current ${salon().name}">${ic('pin', 13)}${salon().name}<span class="hm3-chev">${ic('right', 12)}</span></button>`,
  render: () => {
    const st = stf('er');
    const cat = curF('hmcat', 'All');
    const picked = cat === 'All' ? ['col', 'fac'].map(svc) : D.services.filter(x => x.cat === cat).slice(0, 4);
    const best = ['shampoo', 'oil', 'mask'].map(k => D.products.find(p => p.id === k || p.kind === k)).filter(Boolean);
    const sellers = best.length === 3 ? best : D.products.slice(0, 3);
    return `
    <header class="hm2-head">
      <div class="col" style="gap:8px">
        
        <h1 class="hm2-hi">${hmGreeting()}, ${D.user.first}</h1>
        <p class="lead" style="margin:0">Ready for your next glow?</p></div>
      <label class="hm2-search">${ic('search', 20)}<input placeholder="Search services, staff, or products" data-go-focus="c11" aria-label="Search services, staff, or products"><button class="hm3-flt" data-go="c11" aria-label="Filters">${ic('sliders', 18)}</button></label>
    </header>

    ${S.booked ? `<section class="hm4-next" data-go="c31" role="button" tabindex="0" aria-label="Next appointment: Color Treatment with ${st.name}, Saturday 4 April, 10:00 to 11:30 AM">
      <div class="hm4-ph" aria-hidden="true">${ART.service('Color')}</div>
      <div class="hm4-in">
        <div class="hm4-top"><span class="hm4-over">Next appointment</span><span class="hm4-pill ok"><i></i>Confirmed</span></div>
        <div class="hm4-main">
          <div class="hm4-date"><span>SAT</span><b>4</b><span>APR</span></div>
          <div class="hm4-when"><span class="hm4-cd">In 4 days</span><b>10:00 – 11:30 AM</b><span class="hm4-svc">Color Treatment</span></div>
        </div>
        <div class="hm4-who"><span class="row" style="gap:8px">${av(st, 28)}<span>${st.name} · ${st.role}</span></span><span class="row" style="gap:6px">${ic('pin', 15)}${salon().name}</span></div>
        <div class="hm4-act">${btn('View booking', { k: 'hm4-pri', go: 'c31', ar: true })}${btn('Directions', { k: 'lite', ic: 'nav', go: 'c18' })}</div>
      </div>
    </section>` : `<section class="hm2-next empty"><div class="hm2-nb"><span class="hm2-over">No upcoming visits</span><h2>Treat yourself this week</h2><p class="mut">Book a service and your next appointment will show here.</p><div>${btn('Book a visit', { go: 'c21', ar: true })}</div></div></section>`}

    <nav class="hm3-qa" aria-label="Quick actions">${[['refresh', 'Book again', 'c21'], ['grid', 'Services', 'c13'], ['tag', 'Offers', 'c19'], ['user', 'Our team', 'c16']].map(([i, l, g]) =>
      `<button data-go="${g}"><span class="hm3-qi">${ic(i, 22)}</span><span>${l}</span></button>`).join('')}</nav>

    <div class="hm3-cats">${chips(['All', 'Hair', 'Color', 'Skin', 'Nails', 'Grooming', 'Massage'], 'hmcat', 'All')}</div>

    <section class="sec">${sech('Picked from your visits', 'c13')}
      <p class="mut sm" style="margin:-6px 0 2px">${cat === 'All' ? `Across your last two visits at ${salon().name} — not a paid placement.` : `${cat} services at ${salon().name}.`}</p>
      ${picked.length ? `<div class="${picked.length > 2 ? 'g4' : 'g2'} hm3-picked">${picked.map(x => svcCard(x, { h: 150 })).join('')}</div>` : empty('spark', `No ${cat.toLowerCase()} services here yet`, 'Try another category.')}</section>

    <section class="sec">${sech('Offers for you', 'c19')}<div class="g3 hm3-row">${D.offers.slice(0, 3).map(offerCard).join('')}</div></section>

    <section class="sec">${sech('Our team', 'c16')}
      <p class="mut sm" style="margin:-6px 0 2px">Everyone at ${salon().name}. “Your team” is the specialists you've visited.</p>
      <div class="g4 hm3-row">${D.staff.slice(0, 4).map(x => staffCard(x)).join('')}</div></section>

    <section class="hm5-pts" data-go="c50" role="button" tabindex="0" aria-label="${D.user.points.toLocaleString('en-US')} points. Open rewards">
      <svg class="hm5-silk" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><defs>
        <filter id="hm5bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
        <filter id="hm5bm" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
        <filter id="hm5bs" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter>
        <linearGradient id="hm5base" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="#F3E7D8"/><stop offset=".45" stop-color="#EDDDC8"/><stop offset="1" stop-color="#DCC09C"/></linearGradient>
        <linearGradient id="hm5cres" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".45" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#FFF4E4" stop-opacity=".5"/></linearGradient>
        <linearGradient id="hm5shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B98C58" stop-opacity="0"/><stop offset=".5" stop-color="#B98C58" stop-opacity=".55"/><stop offset="1" stop-color="#A87A45" stop-opacity=".35"/></linearGradient></defs>
        <rect width="400" height="200" fill="url(#hm5base)"/>
        <!-- soft top sheen over the eyebrow -->
        <ellipse cx="150" cy="-6" rx="210" ry="34" fill="#fff" opacity=".55" filter="url(#hm5bl)"/>
        <!-- golden fold in the top-right corner -->
        <path d="M300 -10C340 15 380 40 410 70V-10Z" fill="#C29560" opacity=".55" filter="url(#hm5bl)"/>
        <!-- main glossy crescent: shade under it, bright body, crisp rim -->
        <path d="M222 -10C290 25 350 70 410 150L410 175C345 100 285 55 205 -10Z" fill="url(#hm5shade)" filter="url(#hm5bm)" transform="translate(4 12)" opacity="1.0"/>
        <path d="M238 -10C300 22 360 62 410 120L410 150C350 88 292 48 218 -10Z" fill="url(#hm5cres)" filter="url(#hm5bm)"/>
        <path d="M232 -10C296 22 356 64 410 132" fill="none" stroke="#fff" stroke-width="2.4" stroke-opacity=".95" filter="url(#hm5bs)"/>
        <!-- lower-right satin fold -->
        <path d="M410 150C360 155 300 175 250 215H410Z" fill="#C79E6C" opacity=".38" filter="url(#hm5bl)"/>
        <path d="M410 140C350 148 290 168 238 215" fill="none" stroke="#fff" stroke-width="7" stroke-opacity=".55" filter="url(#hm5bm)"/>
        <path d="M410 142C352 150 293 170 242 215" fill="none" stroke="#fff" stroke-width="1.6" stroke-opacity=".85" filter="url(#hm5bs)"/>
        <path d="M410 88C380 100 350 125 330 160" fill="none" stroke="#fff" stroke-width="5" stroke-opacity=".35" filter="url(#hm5bm)"/></svg>
      <div class="hm5-top"><span class="hm5-ey">${ic('crown', 16)}BeaHub Rewards</span><span class="hm5-gift" aria-hidden="true">${ic('gift', 20)}</span></div>
      <div class="hm5-num"><b>${D.user.points.toLocaleString('en-US')}</b><span>Points</span></div>
      <p class="hm5-msg">Enough for a <b>Free Glow Facial</b> – 2 rewards ready to redeem.</p>
      <div class="hm5-foot"><span class="hm5-id">${D.user.first} ${D.user.last[0]}. · ${D.user.code}</span><span class="hm5-go">Redeem ${ic('arrow', 16)}</span></div>
    </section>

    <section class="sec">${sech('Shop bestsellers', 'c36')}<div class="g3 hm3-row hm3-shop">${sellers.map(prodCard).join('')}</div></section>`;
  }
});

screen('c10', G2, 'Choose salon', {
  // Matches the prototype: search, "Near you" list of radio rows, permission note, then "Set as my salon"
  nav: 'home', title: 'Choose your salon', crumb: 'Location',
  render: () => {
    const pick = S.pickSalon || S.salon;
    return `<label class="sbox lc-search">${ic('search', 18)}<input placeholder="Search salons" aria-label="Search salons"></label>
    <section class="sec"><span class="eyebrow">Near you</span>
      <div class="lc-list" role="radiogroup" aria-label="Salons">${D.salons.map(x => `<button class="lc-row${pick === x.id ? ' on' : ''}" role="radio" aria-checked="${pick === x.id}" data-act="pickSalon:${x.id}">
        <span class="lc-radio" aria-hidden="true"></span>
        <span class="lc-t"><span class="row" style="gap:8px"><b>${x.name}</b>${S.salon === x.id ? tag('Current') : ''}</span><span class="mut sm">${x.addr}</span>
          <span class="row" style="gap:8px;flex-wrap:wrap"><span class="mut sm">${x.km}</span>${x.open ? tag('Open now', 'ok') : tag(x.until, 'warn')}</span></span>
        <span class="art lc-ph" aria-hidden="true">${ART.storefront()}</span></button>`).join('')}</div></section>
    <div class="banner">${ic('pin')}<span>Location permission is off. Showing all BeaHub salons instead.</span><button class="link" style="margin-left:auto" data-go="c72">Turn on</button></div>
    <div class="lc-cta">${btn('Set as my salon', { act: 'setSalon', ic: 'check' })}</div>`;
  }
});
ACT.pickSalon = id => { S.pickSalon = id; rerender(); };
ACT.setSalon = () => { const id = S.pickSalon || S.salon; S.salon = id; S.pickSalon = null; toast(`${salon().name} is now your salon.`, '', 'store'); go('c09'); };


screen('c11', G2, 'Search', {
  nav: 'home', title: 'Search',
  render: () => `<label class="sbox" style="width:100%;height:60px;display:flex;font-size:18px;border-color:var(--rose);box-shadow:0 0 0 4px var(--rsoft)">${ic('search')}<input id="q" placeholder="Search services, staff, or products" aria-label="Search" style="font-size:18px"></label>
    <div id="res"></div>`,
  mount: () => {
    const q = document.getElementById('q'), res = document.getElementById('res');
    const idle = () => `<div class="split"><div class="sec">
      <div class="col"><span class="flabel">Recent searches</span><div class="chips">${['Balayage', 'Gel nails', 'Emily', 'Facial'].map(x => `<button class="chip" data-act="q:${x}">${ic('history', 16)}${x}</button>`).join('')}</div></div>
      <div class="col"><span class="flabel">Popular categories</span><div class="cats">${D.cats.map(c => `<button class="cat" data-act="q:${c}">${catIc(c)}<b>${c}</b><span>From ${money(Math.min(...D.services.filter(s => s.cat === c).map(s => s.price))).replace('.00', '')}</span></button>`).join('')}</div></div></div>
      <div class="card"><h3 style="margin-bottom:8px">Trending at Downtown</h3><div class="list">${[svc('col'), svc('fac')].map(svcRow).join('')}<button class="li" data-go="c17" data-set="staff=er">${av(stf('er'), 52)}<span class="t"><b>Emily R.</b><span><i class="mo">Senior Stylist · </i><i class="mx">4.9 ★ · Next </i>Today, 2:30 PM</span></span>${ic('right', 18)}</button></div></div></div>`;
    const run = () => {
      const t = q.value.trim().toLowerCase();
      if (!t) { res.innerHTML = idle(); return; }
      const sv = D.services.filter(s => (s.name + s.cat).toLowerCase().includes(t)), st = D.staff.filter(s => (s.name + s.role + s.skills).toLowerCase().includes(t)), pd = D.products.filter(p => (p.name + p.cat).toLowerCase().includes(t));
      res.innerHTML = sv.length + st.length + pd.length ? `<div class="g3" style="align-items:start">
        <div class="card"><h3>Services <span class="mut sm">${sv.length}</span></h3><div class="list">${sv.map(svcRow).join('') || '<p class="mut sm" style="padding:12px 0">No services</p>'}</div></div>
        <div class="card"><h3>Team <span class="mut sm">${st.length}</span></h3><div class="list">${st.map(s => `<button class="li" data-go="c17" data-set="staff=${s.id}">${av(s, 44)}<span class="t"><b>${s.name}</b><span>${s.role}</span></span></button>`).join('') || '<p class="mut sm" style="padding:12px 0">No one matches</p>'}</div></div>
        <div class="card"><h3>Products <span class="mut sm">${pd.length}</span></h3><div class="list">${pd.map(p => `<button class="li" data-go="c38" data-set="prod=${p.id}"><span class="art" style="width:52px;height:52px;flex:none">${ART.product(p.kind)}</span><span class="t"><b>${p.name}</b><span>${money(p.price)}</span></span></button>`).join('') || '<p class="mut sm" style="padding:12px 0">No products</p>'}</div></div></div>`
        : empty('search', `No results for “${esc(q.value)}”`, 'Try a service like “colour”, a name like “Emily”, or a product.', btn('Browse services', { k: 'soft', go: 'c13' }));
    };
    q.addEventListener('input', run); ACT.q = v => { q.value = v; run(); q.focus(); };
    q.focus(); run();
  }
});

// ---------- C12–C20 · rebuilt with the Lux kit (references: Dribbble/Behance salon & spa apps) ----------
screen('c12', G2, 'Notifications', {
  nav: 'home', title: 'Notifications',
  render: () => {
    const f = curT('notif', 'All'), unread = D.notifs.filter(n => n.unread).length;
    const rows = g => D.notifs.filter(n => n.g === g && (f === 'All' || n.unread));
    const feat = D.notifs[0];
    return `<div class="lx">
    <div class="between" style="flex-wrap:wrap;gap:12px"><div class="col" style="gap:4px"><span class="lx-ey">Inbox</span><h1 style="font-size:34px">${unread ? `${unread} new update${unread > 1 ? 's' : ''}` : "You're all caught up"}</h1></div>
      <div class="row" style="gap:8px">${seg(['All', 'Unread'], 'notif', 'All')}${btn('Mark all read', { k: 'ghost', sm: true, act: 'readall', ic: 'check' })}</div></div>
    ${feat.unread && f !== 'Unread' || feat.unread ? lxHero({ img: ART.service('Color'), eyebrow: 'Reminder · ' + feat.at, pill: lxPill('Tomorrow', 'ok'), title: 'See you tomorrow, Sarah', sub: 'Color Treatment with Emily R. at 10:00 AM, Downtown. Arrive 10 minutes early for your patch test.', meta: `${lxM('cal', 'Sat, 4 Apr · 10:00 AM')}${lxM('pin', 'Downtown')}`, actions: `${btn('View booking', { go: 'c31', ar: true })}${btn('Add to calendar', { k: 'lite', ic: 'cal', act: 'toast:Added to calendar|Sat, 4 Apr · 10:00 AM|cal' })}` }) : ''}
    <div class="lx-split"><div class="lx">
      ${['Today', 'Earlier'].map(g => { const r = rows(g).filter(n => !(g === 'Today' && n === feat && feat.unread)); return r.length ? lxCard(g, `<div class="lx-list">${r.map(n => lxRow({ i: n.ic, dot: n.unread, t: n.t, d: n.d, go: n.go, r: `<span class="lx-time">${n.at}</span>` })).join('')}</div>`) : ''; }).join('') || lxCard('', empty('bell', "You're all caught up", 'New reminders, order updates and rewards will show here.'))}
    </div><aside>
      ${lxCard('What we send', `<div class="lx-list">${lxRow({ i: 'cal', t: 'Appointment reminders', d: '24 hours and 2 hours before' })}${lxRow({ i: 'truck', t: 'Order updates', d: 'Processing and delivery' })}${lxRow({ i: 'crown', t: 'Rewards', d: 'Points and vouchers' })}</div>${btn('Notification settings', { k: 'ghost', full: true, ic: 'sliders', go: 'c63' })}`)}
    </aside></div></div>`;
  }
});
ACT.readall = () => { D.notifs.forEach(n => n.unread = false); rerender(); toast('All caught up', 'Notifications marked as read', 'check'); };

screen('c13', G2, 'Services', {
  nav: 'home', title: 'Services', crumb: 'Downtown',
  render: () => {
    const t = curT('svc', 'Services'), cat = curF('svc', 'All'), sort = curF('svcsort', 'Recommended');
    let list = D.services.filter(s => cat === 'All' || s.cat === cat);
    if (sort === 'Price') list = [...list].sort((a, b) => a.price - b.price);
    const [first, ...rest] = list;
    return `<div class="lx">
    <div class="between" style="flex-wrap:wrap;gap:12px"><div class="col" style="gap:4px"><span class="lx-ey">Downtown · ${D.services.length} services</span><h1 style="font-size:34px">Treatments, made calm.</h1></div>
      <div class="row" style="gap:8px">${seg(['Services', 'Combos'], 'svc', 'Services')}</div></div>
    ${t === 'Services' ? `<label class="sbox" style="display:flex;width:100%">${ic('search', 18)}<input placeholder="Search services" data-go-focus="c11" aria-label="Search services"></label>
      <div class="between" style="flex-wrap:wrap;gap:10px">${chips(['All', ...D.cats], 'svc', 'All')}${chips(['Recommended', 'Price'], 'svcsort', 'Recommended')}</div>
      <p class="mut sm" style="margin:-8px 0 0">Sorted by ${sort === 'Price' ? 'price, low to high' : 'your visits and rating'} · ${list.length} services</p>
      ${first ? `<div class="lx-grid">${lxSvc(first, { wide: true })}${rest.map(s => lxSvc(s)).join('')}</div>` : empty('spark', 'Nothing here yet', 'Try another category.')}`
      : `<div class="lx-grid">${lxSvc(D.combo, { wide: true })}${lxCard('Why book a combo?', lxChecks(['One specialist for the whole appointment', 'You never move chairs', 'A combo price lower than booking each service']))}</div>`}
    ${note('All prices in CAD. Pay at the salon. Combos are listed separately.')}</div>`;
  }
});
D.combo.desc = 'A haircut, full colour and a finishing gloss with one specialist for the full appointment.';

ACT.bookSvc = id => { S.book.items = [id]; if (id === 'combo') S.book.staff = 'er'; go('c22'); };
ACT.addSvc = id => { if (!S.book.items.includes(id)) S.book.items.push(id); toast('Added to your booking', svc(id).name, 'plus'); go('c21'); };
const specialistsFor = s => D.staff.filter(x => x.skills.includes(s.cat) || s.cat === 'Combo').slice(0, 3);

screen('c14', G2, 'Service detail', {
  nav: 'home', title: 'Service',
  render: () => {
    const s = svc(S.cur.svc) || svc('col');
    return `<div class="lx">
    ${lxHero({ img: ART.service(s.cat), tall: true, eyebrow: `${s.cat} · ${s.min} min`, pill: lxPill(salon().name), title: s.name, sub: s.desc,
      meta: `${lxM('star', `${s.rate} · ${s.n} reviews`)}${lxM('clock', s.min + ' min')}${lxM('shield', 'Free cancellation 24 h')}`,
      actions: `${btn('Book now', { act: `bookSvc:${s.id}`, ar: true })}${btn('Add to a booking', { k: 'lite', ic: 'plus', act: `addSvc:${s.id}` })}`,
      side: `<div class="lx-glassbox"><span class="lx-over">From</span><span class="lx-big">${money(s.price)}</span><span class="xs" style="color:#D8C4D2">CAD · pay at the salon</span></div>` })}
    ${lxFacts([['clock', 'Duration', s.min + ' min'], ['star', 'Rating', `${s.rate} (${s.n})`], ['wallet', 'Price', money(s.price)], ['shield', 'Cancel', 'Free until 24 h']])}
    <div class="lx-g2">${lxCard("What's included", lxChecks(['Consultation with your specialist', 'Shampoo, treatment and finish', 'Styling advice for home']))}
      ${lxCard('Good to know', `<div class="lx-list">${lxRow({ i: 'clock', t: 'Arrive 10 minutes early', d: 'Time for a calm consultation' })}${lxRow({ i: 'alert', t: s.cat === 'Color' ? 'Patch test required for colour' : 'Tell us about any sensitivities', d: 'We check before we start' })}${lxRow({ i: 'shield', t: 'Free cancellation up to 24 hours before', d: 'Later changes may incur a fee' })}</div>`)}</div>
    <section class="sec">${sech('Your specialist', 'c16')}<div class="g4 hm3-row">${specialistsFor(s).map(x => staffCard(x)).join('') || '<p class="mut">Any available specialist.</p>'}</div></section>
    <section class="sec">${sech('Reviews', null)}${lxQuote('Always leave feeling amazing. Emily listened to what I wanted and the colour still looks good six weeks later.', 'Sarah J. · verified visit')}</section>
    ${note('Pay at the salon. Free cancellation up to 24 hours before. You can add a guest in the next step.', 'shield')}</div>`;
  }
});

screen('c15', G2, 'Combo detail', {
  nav: 'home', title: 'Combo',
  render: () => {
    const c = D.combo;
    return `<div class="lx">
    ${lxHero({ img: ART.service('Combo'), tall: true, eyebrow: 'Combo · 135 min', pill: lxPill('Save $10', 'gold'), title: c.name, sub: 'A haircut, full colour and a finishing gloss with one specialist for the full appointment. Booked as a single visit so you never move chairs.',
      meta: `${lxM('star', `${c.rate} · ${c.n} reviews`)}${lxM('user', 'One specialist')}${lxM('clock', '135 min')}`,
      actions: `${btn('Book combo', { act: 'bookSvc:combo', ar: true })}`,
      side: `<div class="lx-glassbox"><span class="lx-over">Combo price</span><s>${money(c.was)}</s><span class="lx-big">${money(c.price)}</span><span class="xs" style="color:#D8C4D2">CAD · pay at the salon</span></div>` })}
    <div class="lx-split"><div class="lx">
      ${lxCard('Included services', `<div class="lx-list">${[['cut', 65], ['col', 90]].map(([id, p], k) => lxRow({ lead: `<span class="art" style="width:72px;height:60px;flex:none;border-radius:14px;overflow:hidden">${ART.service(svc(id).cat)}</span>`, t: `${String(k + 1).padStart(2, '0')} · ${svc(id).name}`, d: `${svc(id).min} min · then straight into the next step`, r: `<b>${money(p)}</b>` })).join('')}</div>${pr('Combo price', `<b>${money(c.price)}</b>`, 'tot')}`)}
      ${note('Booked with one specialist for the full 135 minutes. Only specialists with both skills are shown.', 'user')}
    </div><aside>${lxCard('Why a combo', lxChecks(['Signature haircut & blowdry', 'Full colour and finishing gloss', 'One specialist, one chair', 'Free cancellation up to 24 hours before. Pay at the salon.']))}</aside></div></div>`;
  }
});

screen('c16', G2, 'Our team', {
  nav: 'home', title: 'Our team', crumb: 'Downtown',
  render: () => {
    const t = curT('team', 'Our team'), cat = curF('team', 'All');
    const list = D.staff.filter(s => (t === 'Our team' || ['er', 'ps'].includes(s.id)) && (cat === 'All' || s.skills.includes(cat)));
    return `<div class="lx">
    <div class="between" style="flex-wrap:wrap;gap:12px"><div class="col" style="gap:4px"><span class="lx-ey">${t === 'Our team' ? 'Everyone at Downtown' : 'People who know you'}</span><h1 style="font-size:34px">${t === 'Our team' ? 'The hands you trust.' : 'Your team'}</h1></div>${seg(['Your team', 'Our team'], 'team', 'Our team')}</div>
    <p class="mut" style="margin:-8px 0 0">${t === 'Our team' ? 'Everyone at this salon. Choose one, or let us match you with the best available.' : 'People who know you — specialists from your past visits.'}</p>
    <div class="between" style="flex-wrap:wrap;gap:10px">${chips(['All', 'Hair', 'Color', 'Skin', 'Nails', 'Grooming'], 'team', 'All')}<label class="sbox" style="display:flex">${ic('search', 18)}<input placeholder="Search the team" aria-label="Search the team"></label></div>
    <div class="g4 hm3-row tm-grid"><button class="tm-card tm-any" data-act="anyStaff"><span class="tm-ai">${ic('spark', 26)}</span><span class="tm-b"><b>Any staff</b><span>We'll match you with the best available specialist.</span></span></button>${list.map(s => staffCard(s)).join('')}</div>
    ${list.length ? '' : empty('user', 'No one with that skill', 'Try another category, or choose Any staff.')}</div>`;
  }
});
ACT.anyStaff = () => { S.book.staff = 'any'; go('c21'); };

screen('c17', G2, 'Specialist', {
  nav: 'home', title: 'Specialist',
  render: () => {
    const s = stf(S.cur.staff) || stf('er'), first = s.name.split(' ')[0];
    return `<div class="lx">
    ${lxHero({ img: ART.portrait(s.p), cls: 'lx-person', tall: true, eyebrow: s.role, pill: lxPill('Next ' + s.next, 'ok'), title: s.name, sub: `${first} has spent eleven years shaping easy, wearable looks — known for colour that grows out gracefully and for keeping appointments calm and unhurried.`,
      meta: `${lxM('star', `${s.rate} · ${s.n} reviews`)}${lxM('pin', salon().name)}${lxM('phone', D.user.phone)}`,
      actions: `${btn('Book with ' + first, { act: `bookStaff:${s.id}`, ar: true })}${btn('Call salon', { k: 'lite', ic: 'phone', act: `toast:Calling Downtown|${D.user.phone}|phone` })}` })}
    ${lxFacts([['star', 'Rating', `${s.rate} / 5`], ['chat', 'Reviews', s.n], ['spark', 'Experience', '11 years'], ['globe', 'Languages', 'English, French']])}
    <div class="lx-split"><div class="lx">
      ${lxCard('Specialties', `<div class="row" style="flex-wrap:wrap;gap:8px">${s.skills.map(k => `<span class="lx-glass lx-chip">${k}</span>`).join('')}</div><p class="mut sm" style="margin:0">Languages: English, French</p>`)}
      <section class="sec">${sech('Recent work', null)}<div class="lx-strip">${[...s.skills, 'Combo', s.skills[0]].slice(0, 4).map(c => `<span>${ART.service(c)}</span>`).join('')}</div></section>
      <section class="sec">${sech('Reviews', null)}${lxQuote(`${first} is calm, quick and genuinely good at what they do. I've been coming back for two years.`, 'Maya T. · verified visit')}</section>
    </div><aside>${lxCard('Next available', `<div class="lx-slots">${[['Today', 4, '2:30 PM'], ['Today', 4, '4:00 PM'], ['Sat', 4, '10:00 AM'], ['Mon', 6, '2:00 PM']].map(([d, n, tm]) => `<button class="lx-slot" data-act="pickSlot:${s.id}:${n}:${tm}"><small>${d}</small><b>${tm}</b></button>`).join('')}</div>${btn('See all times', { k: 'ghost', full: true, act: `bookStaff:${s.id}` })}`)}</aside></div></div>`;
  }
});
ACT.bookStaff = id => { S.book.staff = id; go('c21'); };
ACT.pickSlot = a => { const [id, d, ...t] = a.split(':'); S.book.staff = id; S.book.day = +d; S.book.time = t.join(':'); go('c23'); };

screen('c18', G2, 'Location', {
  nav: 'home', title: salon().name,
  render: () => {
    const s = salon(), today = 1;
    return `<div class="lx">
    ${lxHero({ img: ART.storefront(), tall: true, eyebrow: 'BeaHub salon', pill: s.open ? lxPill('Open now', 'ok') : lxPill(s.until), title: s.name, sub: s.addr,
      meta: `${lxM('clock', s.until)}${lxM('nav', s.km + ' from you')}`,
      actions: `${btn('Get directions', { ic: 'nav', act: `toast:Opening Maps|${s.addr}|nav` })}${btn('Call the salon', { k: 'lite', ic: 'phone', act: `toast:Calling ${s.name}|${D.user.phone}|phone` })}` })}
    ${lxFacts([['nav', 'Distance', s.km], ['clock', 'Today', s.open ? 'Until 8:00 PM' : 'Opens 9:00 AM'], ['phone', 'Phone', D.user.phone], ['mail', 'Email', 'hello@beahub.ca']])}
    <div class="lx-split"><div class="lx">
      ${lxMap(s.name)}
      ${lxCard('Amenities', `<div class="lx-g2" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[['parking', 'Parking'], ['access', 'Accessible'], ['wifi', 'Wi-Fi'], ['cup', 'Refreshments']].map(([i, t]) => `<div class="col" style="justify-items:center;gap:8px">${lxIc(i)}<span class="sm b">${t}</span></div>`).join('')}</div>`)}
      <section class="sec">${sech('Services here', 'c13')}<div class="lx-grid">${['cut', 'fac', 'col'].map(id => lxSvc(svc(id))).join('')}</div></section>
    </div><aside>${lxCard('Hours', `<div class="lx-hours">${D.hours.map(([d, h], k) => `<div class="${k === today ? 'today' : ''}"><span>${d}</span><span>${h}</span></div>`).join('')}</div>${btn('Book at this location', { full: true, go: 'c21', ar: true })}`)}</aside></div></div>`;
  }
});

const offerArt = ['Color', 'Hair', 'Combo'];
const offerBig = ['20%', 'Free', '$15'];
screen('c19', G2, 'Offers', {
  nav: 'home', title: 'Offers', crumb: 'Downtown',
  render: () => {
    const t = curT('offers', 'Available');
    return `<div class="lx">
    <div class="between" style="flex-wrap:wrap;gap:12px"><div class="col" style="gap:4px"><span class="lx-ey">Members · Downtown</span><h1 style="font-size:34px">Little luxuries, on us.</h1></div>${seg(['Available', 'Used', 'Expired'], 'offers', 'Available')}</div>
    ${t === 'Available' ? `<div class="lx-grid lx-off">${D.offers.map((o, i) => `<article class="lx-svc${i === 0 ? ' wide' : ''}" data-go="c20" data-set="offer=${o.id}" tabindex="0" role="button" aria-label="${esc(o.title)}">
        <span class="lx-sph" aria-hidden="true">${ART.service(offerArt[i])}</span>
        <span class="lx-stop"><span class="lx-glass">${o.badge}</span></span>
        <span class="lx-sb"><span class="lx-offbig">${offerBig[i]}</span><b>${o.title}</b><span class="lx-sdesc">${o.desc}</span><span class="lx-smeta"><span>${i ? 'Details' : 'View offer'}</span><span class="lx-price">${ic('right', 16)}</span></span></span></article>`).join('')}</div>`
      : t === 'Used' ? lxCard('', `<div class="lx-list">${lxRow({ i: 'ticket', t: 'REWARD10 · $10 off', d: 'Used 20 Mar 2026 · Color Treatment', r: tag('Used') })}</div>`)
        : lxCard('', empty('ticket', 'No expired offers', 'Offers you did not use in time will show here.'))}
    ${note('One voucher per booking or order.')}</div>`;
  }
});
screen('c20', G2, 'Offer detail', {
  nav: 'home', title: 'Offer',
  render: () => {
    const o = D.offers.find(x => x.id === S.cur.offer) || D.offers[0], i = Math.max(0, D.offers.indexOf(o));
    return `<div class="lx">
    ${lxHero({ img: ART.service(offerArt[i]), tall: true, eyebrow: 'Member offer', pill: lxPill(o.state, o.tone === 'ok' ? 'ok' : 'gold'), title: o.title, sub: o.desc,
      meta: `${lxM('cal', 'Valid until 30 Apr')}${lxM('pin', 'All BeaHub salons')}`, actions: btn('Use in booking', { act: 'useOffer', ar: true }),
      side: `<div class="lx-glassbox"><span class="lx-over">You save</span><span class="lx-big">${offerBig[i]}</span><span class="xs" style="color:#D8C4D2">${i === 0 ? 'off the full service' : i === 1 ? 'blowdry in your birthday month' : 'off your next service'}</span></div>` })}
    ${lxFacts([['cal', 'Validity', 'Valid until 30 Apr'], ['spark', 'Applies to', 'Colour services'], ['pin', 'Locations', 'All BeaHub salons']])}
    <div class="lx-split"><div class="lx">
      ${lxCard('How to use', lxSteps([['Book a service', 'Choose an eligible colour service.'], ['Apply the offer', 'Use it at review or show the code at the salon.'], ['Enjoy your visit', 'The discount appears on your receipt.']]))}
      ${lxCard('Terms', '<p class="mut" style="margin:0">One voucher per booking. Cannot be combined with another voucher. Valid for colour services over $60. Not exchangeable for cash.</p>')}
    </div><aside><div class="lx-ticket">${lxIc('ticket', { tone: 'dark' })}<span style="flex:1;display:grid"><span class="lx-ey">Offer code</span><span class="lx-code">COLOR20</span></span>${btn('Copy', { k: 'ghost', sm: true, ic: 'copy', act: 'copy:COLOR20' })}</div>${btn('Use in booking', { full: true, act: 'useOffer', ar: true })}</aside></div></div>`;
  }
});
ACT.useOffer = () => { S.book.items = ['col']; S.book.voucher = 'COLOR20'; toast('Offer added', '20% off any colour will apply at review', 'tag'); go('c21'); };
