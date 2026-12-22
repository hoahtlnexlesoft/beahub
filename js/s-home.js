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

screen('c12', G2, 'Notifications', {
  nav: 'home', title: 'Notifications',
  render: () => `<div class="between">${seg(['All', 'Unread'], 'notif', 'All')}<div class="row">${btn('Mark all read', { k: 'ghost', sm: true, act: 'readall', ic: 'check' })}${btn('Notification settings', { k: 'ghost', sm: true, go: 'c63', ic: 'sliders' })}</div></div>
    ${['Today', 'Earlier'].map(g => { const rows = D.notifs.filter(n => n.g === g && (curT('notif', 'All') === 'All' || n.unread)); return rows.length ? `<section class="card"><h3 style="margin-bottom:6px">${g}</h3><div class="list">${rows.map(n => `<button class="li vn" data-go="${n.go}">${`<span class="ico ${n.unread ? 'rose' : ''}">${ic(n.ic)}</span>`}<span class="t"><b>${n.t}</b><span>${n.d}</span></span><span class="col" style="justify-items:end;gap:6px"><span class="xs mut">${n.at}</span>${n.unread ? '<i style="width:9px;height:9px;border-radius:50%;background:var(--rose)"></i>' : ''}</span></button>`).join('')}</div></section>` : ''; }).join('') || `<div class="card">${empty('bell', "You're all caught up", 'New reminders, order updates and rewards will show here.')}</div>`}`
});
ACT.readall = () => { D.notifs.forEach(n => n.unread = false); rerender(); toast('All caught up', 'Notifications marked as read', 'check'); };

screen('c13', G2, 'Services', {
  nav: 'home', title: 'Services', crumb: 'Downtown',
  render: () => {
    const t = curT('svc', 'Services'), cat = curF('svc', 'All'), sort = curF('svcsort', 'Recommended');
    let list = D.services.filter(s => cat === 'All' || s.cat === cat);
    if (sort === 'Price') list = [...list].sort((a, b) => a.price - b.price);
    return `<div class="between">${seg(['Services', 'Combos'], 'svc', 'Services')}<div class="row">${chips(['Recommended', 'Price'], 'svcsort', 'Recommended')}</div></div>
    ${t === 'Services' ? `${chips(['All', ...D.cats], 'svc', 'All')}<p class="mut sm">Sorted by ${sort === 'Price' ? 'price, low to high' : 'your visits and rating'} · ${list.length} services</p><div class="g3">${list.map(s => svcCard(s)).join('')}</div>`
        : `<div class="g2">${svcCard(D.combo, { h: 180 })}<div class="card tint" style="display:grid;gap:10px;align-content:center">${ic('spark', 28)}<h3>Why book a combo?</h3><p class="mut">One specialist for the whole appointment, so you never move chairs, and a combo price that is lower than booking each service.</p></div></div>`}
    ${note('All prices in CAD. Pay at the salon. Combos are listed separately.')}`;
  }
});

function detailAside(s, isCombo) {
  const inc = isCombo ? ['Signature Haircut & Blowdry', 'Full Colour', 'Finishing gloss', 'One specialist, one chair'] : ['Consultation before we start', 'Products matched to you', 'Free cancellation up to 24 h'];
  return `<aside class="side"><div class="plan">
    <div class="plan-hd">${KW.sparks(10, 5)}<span>${isCombo ? 'Combo price' : 'Price'}</span></div>
    <div class="plan-bd">
      <div class="col" style="gap:4px"><h3 class="plan-t">${s.name}</h3><p class="mut">${s.min} min · CAD · pay at the salon</p></div>
      <div class="plan-price">
        ${ART.globe({ cls: 'g-plan', dome: 1, r: 2.4 })}<div class="between">${isCombo ? '<span class="plan-pop">Popular</span>' : '<span></span>'}${ic('crown', 26)}</div>
        ${isCombo ? `<s class="plan-was">${money(s.was)}</s>` : ''}
        <div class="row" style="align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:8px"><span><span class="plan-big">${money(s.price)}</span><span class="plan-per">/visit</span></span>${isCombo ? `<span class="plan-off">Save ${money(s.was - s.price)}</span>` : ''}</div>
        <button class="plan-cta" data-act="bookSvc:${s.id}">${isCombo ? 'Book combo' : 'Book now'}${ic('arrow', 18)}</button>
      </div>
      ${isCombo ? '' : btn('Add to an existing booking', { full: true, k: 'ghost', act: `addSvc:${s.id}` })}
      <ul class="plan-list">${inc.map(t => `<li><span class="plan-ck">${ic('check', 13)}</span>${t}</li>`).join('')}</ul>
    </div></div></aside>`;
}
ACT.bookSvc = id => { S.book.items = [id]; if (id === 'combo') S.book.staff = 'er'; go('c22'); };
ACT.addSvc = id => { if (!S.book.items.includes(id)) S.book.items.push(id); toast('Added to your booking', svc(id).name, 'plus'); go('c21'); };
screen('c14', G2, 'Service detail', {
  nav: 'home', title: 'Service',
  render: () => {
    const s = svc(S.cur.svc) || svc('col');
    return `<div class="split"><div class="sec">
      <div class="art ihero" style="height:300px;border-radius:28px">${ART.service(s.cat)}</div>
      <div class="col" style="gap:10px"><span class="eyebrow">${s.cat} · ${s.min} min</span><h1>${s.name}</h1><div class="row">${stars(s.rate, s.n)}${tag(salon().name)}</div><p class="lead">${s.desc}</p></div>
      <div class="g2"><div class="card flat"><h3 style="margin-bottom:10px">What's included</h3>${['Consultation with your specialist', 'Shampoo, treatment and finish', 'Styling advice for home'].map(x => `<p class="row" style="padding:6px 0">${`<span class="ico leaf" style="width:28px;height:28px">${ic('check', 14)}</span>`}${x}</p>`).join('')}</div>
      <div class="card flat"><h3 style="margin-bottom:10px">Good to know</h3>${[['clock', 'Arrive 10 minutes early'], ['alert', s.cat === 'Color' ? 'Patch test required for colour' : 'Tell us about any sensitivities'], ['shield', 'Free cancellation up to 24 hours before']].map(([i, x]) => `<p class="row" style="padding:6px 0"><span class="ico" style="width:28px;height:28px">${ic(i, 14)}</span>${x}</p>`).join('')}</div></div>
      <div class="sec">${sech('Your specialist', 'c16')}<div class="g3">${D.staff.filter(x => x.skills.includes(s.cat) || s.cat === 'Combo').slice(0, 3).map(x => `<button class="card flat hov row" data-go="c17" data-set="staff=${x.id}" style="text-align:left">${av(x, 48)}<span class="t" style="display:grid"><b>${x.name}</b><span class="mut sm">${x.role}</span></span></button>`).join('') || '<p class="mut">Any available specialist.</p>'}</div></div>
      <div class="sec">${sech('Reviews', null)}<blockquote class="card tint" style="margin:0;display:grid;gap:10px">${stars('5.0')}<p class="serif" style="font-size:20px;line-height:1.35">“Always leave feeling amazing. Emily listened to what I wanted and the colour still looks good six weeks later.”</p><span class="mut sm">Sarah J. · verified visit</span></blockquote></div>
      ${note('Pay at the salon. Free cancellation up to 24 hours before. You can add a guest in the next step.', 'shield')}
    </div>${detailAside(s)}</div>`;
  }
});
screen('c15', G2, 'Combo detail', {
  nav: 'home', title: 'Combo',
  render: () => {
    const c = D.combo;
    return `<div class="split"><div class="sec">
      <div class="art ihero" style="height:300px;border-radius:28px">${ART.service('Combo')}</div>
      <div class="col" style="gap:10px"><span class="eyebrow">Combo · 135 min</span><h1>${c.name}</h1><div class="row">${stars(c.rate, c.n)}${tag('Save $10', 'ok')}</div><p class="lead">A haircut, full colour and a finishing gloss with one specialist for the full appointment. Booked as a single visit so you never move chairs.</p></div>
      <div class="card"><h3 style="margin-bottom:8px">Included services</h3><div class="list">${[['cut', 65], ['col', 90]].map(([id, p]) => `<div class="li v"><span class="art" style="width:64px;height:54px;flex:none">${ART.service(svc(id).cat)}</span><span class="t"><b>${svc(id).name}</b><span>${svc(id).min} min</span></span><b class="vp">${money(p)}</b></div>`).join('')}</div>${pr('Combo price', `<b>${money(c.price)}</b>`, 'tot')}</div>
      ${note('Booked with one specialist for the full 135 minutes. Only specialists with both skills are shown.', 'user')}
      ${note('Free cancellation up to 24 hours before. Pay at the salon.', 'shield')}
    </div>${detailAside(c, true)}</div>`;
  }
});

screen('c16', G2, 'Our team', {
  nav: 'home', title: 'Our team', crumb: 'Downtown',
  render: () => {
    const t = curT('team', 'Our team'), cat = curF('team', 'All');
    const list = D.staff.filter(s => (t === 'Our team' || ['er', 'ps'].includes(s.id)) && (cat === 'All' || s.skills.includes(cat)));
    return `<div class="between">${seg(['Your team', 'Our team'], 'team', 'Our team')}<label class="sbox" style="display:flex">${ic('search', 18)}<input placeholder="Search the team" aria-label="Search the team"></label></div>
    <p class="mut">${t === 'Our team' ? 'Everyone at this salon. Choose one, or let us match you with the best available.' : 'People who know you — specialists from your past visits.'}</p>
    ${chips(['All', 'Hair', 'Color', 'Skin', 'Nails', 'Grooming'], 'team', 'All')}
    <div class="g4"><button class="tm-card tm-any" data-act="anyStaff"><span class="tm-ai">${ic('spark', 26)}</span><span class="tm-b"><b>Any staff</b><span>We'll match you with the best available specialist.</span></span></button>${list.map(s => staffCard(s)).join('')}</div>
    ${list.length ? '' : empty('user', 'No one with that skill', 'Try another category, or choose Any staff.')}`;
  }
});
ACT.anyStaff = () => { S.book.staff = 'any'; go('c21'); };

screen('c17', G2, 'Specialist', {
  nav: 'home', title: 'Specialist',
  render: () => {
    const s = stf(S.cur.staff) || stf('er');
    return `<section class="hero" style="grid-template-columns:220px 1fr;align-items:center"><div style="border-radius:28px;overflow:hidden;aspect-ratio:1">${ART.portrait(s.p)}</div>
      <div class="col" style="gap:12px"><span style="color:#E8A3C0;font-weight:700;font-size:13px">${s.role}</span><h1>${s.name}</h1><div class="row" style="flex-wrap:wrap;gap:10px">${stars(s.rate, s.n)}${tag(salon().name)}${tag('Next ' + s.next, 'ok')}<span class="row mut sm" style="gap:6px">${ic('phone', 15)}${D.user.phone}</span></div>
      <div class="row">${btn('Book with ' + s.name.split(' ')[0], { act: `bookStaff:${s.id}`, ar: true })}${btn('Call salon', { k: 'lite', ic: 'phone', go: 'c18' })}</div></div></section>
    <div class="split"><div class="sec">
      <div class="card flat"><h3 style="margin-bottom:8px">About</h3><p class="lead">${s.name.split(' ')[0]} has spent eleven years shaping easy, wearable looks — known for work that grows out gracefully and for keeping appointments calm and unhurried.</p>
      <span class="flabel" style="display:block;margin-top:14px">Specialties</span><div class="row" style="margin-top:8px;flex-wrap:wrap">${s.skills.map(k => tag(k, 'rose')).join('')}<span class="mut sm">Languages: English, French</span></div></div>
      <h3 style="margin-bottom:-8px">Reviews</h3><div class="card tint"><div class="between" style="margin-bottom:8px">${stars('5.0')}<span class="mut sm">Maya T. · verified visit</span></div><p class="serif" style="font-size:20px;line-height:1.35">“${s.name.split(' ')[0]} is calm, quick and genuinely good at what they do. I've been coming back for two years.”</p></div>
    </div><aside class="side"><div class="card"><div class="between"><h3>Next available</h3><button class="see" data-act="bookStaff:${s.id}">See all times</button></div>
      <div class="col" style="margin-top:12px">${[['Today', 4, '2:30 PM'], ['Today', 4, '4:00 PM'], ['Sat', 4, '10:00 AM'], ['Mon', 6, '2:00 PM']].map(([d, n, t]) => `<button class="opt" data-act="pickSlot:${s.id}:${n}:${t}"><span class="ico rose">${ic('clock', 18)}</span><span style="flex:1;display:grid"><b>${t}</b><span class="mut sm">${d}</span></span>${ic('right', 18)}</button>`).join('')}</div></div></aside></div>`;
  }
});
ACT.bookStaff = id => { S.book.staff = id; go('c21'); };
ACT.pickSlot = a => { const [id, d, ...t] = a.split(':'); S.book.staff = id; S.book.day = +d; S.book.time = t.join(':'); go('c23'); };

screen('c18', G2, 'Location', {
  nav: 'home', title: salon().name,
  render: () => {
    const s = salon(), today = 1;
    return `<div class="art ihero" style="height:240px;border-radius:28px">${ART.storefront()}</div>
    <div class="split"><div class="sec">
      <div class="between"><div class="col" style="gap:6px"><h1>${s.name}</h1><p class="lead">${s.addr}</p></div><div class="col" style="gap:6px;justify-items:end">${s.open ? `${tag('Open now', 'ok')}<span class="mut sm">${s.until}</span>` : tag(s.until, 'warn')}</div></div>
      <div class="g3">${[['phone', 'Call the salon', D.user.phone], ['nav', 'Get directions', s.km + ' from you'], ['mail', 'Email', 'hello@beahub.ca']].map(([i, t, d]) => `<button class="card flat hov row" data-act="toast:${t}|${d}|${i}" style="text-align:left"><span class="ico rose">${ic(i)}</span><span style="display:grid"><b>${t}</b><span class="mut sm">${d}</span></span></button>`).join('')}</div>
      <div class="card"><h3 style="margin-bottom:10px">Amenities</h3><div class="g4">${[['parking', 'Parking'], ['access', 'Accessible'], ['wifi', 'Wi-Fi'], ['cup', 'Refreshments']].map(([i, t]) => `<div class="col" style="justify-items:center;gap:8px;padding:10px"><span class="ico leaf">${ic(i)}</span><span class="sm b">${t}</span></div>`).join('')}</div></div>
      <div class="sec">${sech('Services here', 'c13')}<div class="card" style="padding:8px 18px"><div class="list">${[svc('cut'), svc('fac'), svc('col')].map(svcRow).join('')}</div></div></div>
    </div><aside class="side"><div class="card"><h3 style="margin-bottom:8px">Hours</h3>${D.hours.map(([d, h], k) => `<div class="pr" style="padding:10px 0;${k === today ? 'font-weight:800;color:var(--rink)' : ''}"><span>${d}</span><span>${h}</span></div>`).join('')}<hr class="hr" style="margin:10px 0">${btn('Book at this location', { full: true, go: 'c21' })}</div></aside></div>`;
  }
});

screen('c19', G2, 'Offers', {
  nav: 'home', title: 'Offers', crumb: 'Downtown',
  render: () => {
    const t = curT('offers', 'Available');
    return `${seg(['Available', 'Used', 'Expired'], 'offers', 'Available')}
    ${t === 'Available' ? `<div class="g3">${D.offers.map((o, i) => `<article class="card flat" style="padding:0;overflow:hidden;display:grid"><span class="art" style="height:150px;border-radius:0">${ART.service(['Color', 'Hair', 'Combo'][i])}</span><div style="padding:18px;display:grid;gap:8px">${tag(o.badge, o.tone)}<h3>${o.title}</h3><p class="mut sm">${o.desc}</p>${btn(i ? 'Details' : 'View offer', { k: i ? 'ghost' : '', sm: true, go: 'c20', set: `offer=${o.id}` })}</div></article>`).join('')}</div>`
        : t === 'Used' ? `<div class="card" style="padding:8px 18px"><div class="list">${li('ticket', 'REWARD10 · $10 off', 'Used 20 Mar 2026 · Color Treatment', tag('Used'))}</div></div>`
          : `<div class="card">${empty('ticket', 'No expired offers', 'Offers you did not use in time will show here.')}</div>`}
    ${note('One voucher per booking or order.')}`;
  }
});
screen('c20', G2, 'Offer detail', {
  nav: 'home', title: 'Offer',
  render: () => {
    const o = D.offers.find(x => x.id === S.cur.offer) || D.offers[0];
    return `<section class="hero"><div class="col" style="gap:14px;align-content:center">${tag(o.state, o.tone || 'rose')}<h1>${o.title}</h1><p style="color:#D9C6D3;font-size:17px">${o.desc}</p><div>${btn('Use in booking', { act: 'useOffer', ar: true })}</div></div><div class="art" style="margin:-32px -32px -32px 0;border-radius:0">${ART.service('Color')}</div></section>
    <div class="split"><div class="sec">
      <div class="card"><h3 style="margin-bottom:12px">How to use</h3><div class="g3">${[['Book a service', 'Choose an eligible colour service.'], ['Apply the offer', 'Use it at review or show the code at the salon.'], ['Enjoy your visit', 'The discount appears on your receipt.']].map(([t, d], k) => `<div class="col" style="gap:8px"><span class="ico rose serif" style="font-size:18px">${k + 1}</span><b>${t}</b><p class="mut sm">${d}</p></div>`).join('')}</div></div>
      <div class="card flat"><h3 style="margin-bottom:8px">Terms</h3><p class="mut">One voucher per booking. Cannot be combined with another voucher. Valid for colour services over $60. Not exchangeable for cash.</p></div>
    </div><aside class="side"><div class="card">${[['Validity', 'Valid until 30 Apr'], ['Applies to', 'Colour services'], ['Locations', 'All BeaHub salons']].map(([a, b]) => pr(`<span class="mut">${a}</span>`, `<b>${b}</b>`)).join('')}</div></aside></div>`;
  }
});
ACT.useOffer = () => { S.book.items = ['col']; S.book.voucher = 'COLOR20'; toast('Offer added', '20% off any colour will apply at review', 'tag'); go('c21'); };
