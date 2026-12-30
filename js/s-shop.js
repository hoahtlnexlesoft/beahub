// BOOKINGS & SHOP  C35–C49
const G4 = 'Bookings & shop';
const dateBlock = (d, m, dark) => `<div style="text-align:center;min-width:64px;border-radius:18px;padding:12px 12px;background:${dark ? 'var(--plum)' : 'var(--rsoft)'};color:${dark ? '#fff' : 'var(--rink)'}"><div class="serif" style="font-size:30px;line-height:1">${d}</div><div class="xs b">${m}</div></div>`;

// C35 — Appointment (spec fb2 final): Incoming on top, History below, no tabs; location filter; rows open C31
const AP = {
  inc: [
    { id: 'a1', sk: 'er', dur: 90, d: 4, m: 'Apr', mon: 'April 2026', dow: 'Sat', sv: 'Color Treatment', t: '10:00 – 11:30 AM', who: 'Emily R.', loc: 'Downtown', pz: '$135.60', st: ['Confirmed', 'ok'], in: 'In 4 days' },
    { id: 'a2', sk: 'ps', dur: 60, d: 24, m: 'Apr', mon: 'April 2026', dow: 'Fri', sv: 'Glow Facial', t: '2:00 – 3:00 PM', who: 'Priya S.', loc: 'Midtown', pz: '$95.00', st: ['Awaiting confirmation', 'warn'] },
  ],
  hist: [
    { id: 'h0', sk: 'er', dur: 45, d: 18, m: 'Apr', mon: 'April 2026', sv: 'Haircut & Blowdry', t: 'Was scheduled for Sat, 18 Apr · 1:00 PM', who: 'Emily R.', loc: 'Midtown', pz: '$65.00', st: ['Cancelled', 'mute'], future: true },
    { id: 'h1', ref: 'BH-20377', rc: 'ct', sk: 'er', dur: 90, d: 28, m: 'Mar', mon: 'March 2026', sv: 'Color Treatment', t: '10:00 – 11:30 AM', who: 'Emily R.', loc: 'Downtown', pz: '$132.04', st: ['Completed', 'ok'] },
    { id: 'h2', ref: 'BH-20316', rc: 'gf', sk: 'ps', dur: 60, d: 12, m: 'Feb', mon: 'February 2026', sv: 'Glow Facial', t: '3:00 – 4:00 PM', who: 'Priya S.', loc: 'Downtown', pz: '$107.35', st: ['Completed', 'ok'] },
    { id: 'h3', sk: 'ps', dur: 45, d: 2, m: 'Feb', mon: 'February 2026', sv: 'Gel Manicure', t: '11:00 – 11:45 AM', who: 'Priya S.', loc: 'Midtown', pz: '$42.00', st: ['No-show', 'bad'] },
    { id: 'h4', ref: 'BH-20254', rc: 'hb', sk: 'er', dur: 60, d: 24, m: 'Jan', mon: 'January 2026', sv: 'Haircut & Blowdry', t: '9:30 – 10:30 AM', who: 'Emily R.', loc: 'Downtown', pz: '$73.45', st: ['Completed', 'ok'] },
  ],
};
const apDate = (b, big) => `<span class="ap-dt${big ? ' big' : ''}"><b>${b.d}</b>${b.m}</span>`;
const apRow = b => `<button class="ap-row" data-act="apOpen:${b.id}"><span class="ap-dt"><b>${b.d}</b>${b.m}</span><span class="ap-rt"><b>${b.sv}</b><span>${b.t}${b.future ? '' : ' · ' + b.who} · ${b.loc}</span><span class="ap-st"><i class="ap-b ${b.st[1]}">${b.st[0]}</i></span></span><span class="ap-pz">${b.pz}</span>${ic('right', 16)}</button>`;
const apGroup = list => { let out = '', last = ''; list.forEach(b => { if (b.mon !== last) { if (last) out += '</div>'; out += `<p class="ap-mon">${b.mon}</p><div class="ap-list">`; last = b.mon; } out += apRow(b); }); return out + (last ? '</div>' : ''); };
screen('c35', G4, 'Appointment', {
  nav: 'bookings', back: false, title: 'Appointment', crumb: 'Your visits',
  render: () => {
    const loc = S.apLoc || 'All locations', f = b => loc === 'All locations' || b.loc === loc;
    const inc = S.booked ? AP.inc.filter(f) : [], hist = AP.hist.filter(f), [nx, ...rest] = inc;
    return `<div class="ap">
      <div class="ap-head"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Your visits</span><h1 style="font-size:34px">Appointment</h1></div></div>
      <div class="ap-bar"><div class="ap-locs" role="radiogroup" aria-label="Location">${['All locations', 'Downtown', 'Midtown'].map(l => `<button class="chip${l === loc ? ' on' : ''}" role="radio" aria-checked="${l === loc}" aria-label="${l}" data-act="apLoc:${l}">${l === 'All locations' ? 'All' : l}</button>`).join('')}</div>${ibtn('filter', { act: 'apFilter', aria: 'Filter appointments' })}</div>
      <section class="ap-sec"><h2 class="ap-h">Incoming <span>${inc.length}</span></h2>
        ${nx ? `<button class="ap-next" data-act="apOpen:${nx.id}"><span class="ap-nx-top">${apDate(nx, true)}<span class="ap-nx-t"><small>${nx.dow}, ${nx.d} ${nx.m} · ${nx.in || 'Upcoming'}</small><b>${nx.sv}</b><span>${nx.t} · ${nx.who}</span></span>${ic('right', 18)}</span>
          <span class="ap-nx-bot"><span class="ap-nx-loc">${ic('pin', 15)}${nx.loc}</span><i class="ap-b ${nx.st[1]}">${S.checkedIn ? 'Checked in' : nx.st[0]}</i><b class="ap-nx-pz">${nx.pz}</b></span></button>
          ${rest.length ? apGroup(rest) : ''}
          <p class="ap-note">${ic('clock', 14)}Check-in opens 2 hours before your visit.</p>`
        : `<div class="ap-empty">${ic('cal', 22)}<b>No active appointments</b><span>${loc === 'All locations' ? 'Book your next visit and it will show up here.' : 'Nothing booked at ' + loc + '.'}</span></div>`}
      </section>
      <section class="ap-sec"><h2 class="ap-h">History <span>${hist.length}</span></h2>
        ${hist.length ? apGroup(hist) : `<div class="ap-empty">${ic('clock', 22)}<b>No history yet</b><span>Completed and cancelled visits will appear here.</span></div>`}
      </section>
      ${btn('Book another visit', { k: 'ghost', ic: 'plus', go: 'c21', cls: 'bk-another' })}
    </div>`;
  }
});
// one source of truth for the selected appointment: rows open C31 with their own date, time, staff, place, status and price
const apAll = () => [...AP.inc, ...AP.hist];
const apSel = () => apAll().find(b => b.id === S.apSel) || AP.inc[0];
ACT.apOpen = id => { S.apSel = id; go('c31'); };
ACT.apLoc = l => { S.apLoc = l; rerender(); };
ACT.apFilter = () => { const c = document.querySelector('.ap-locs'); if (c) { c.classList.toggle('pulse'); c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); c.querySelector('.on')?.focus(); } };

// ---------- Shop C36–C49 · Lux kit (references: Aesop-style beauty e-commerce shots on Dribbble/Behance) ----------
function lxProd(p, o = {}) {
  return `<article class="lxp${o.big ? ' big' : ''}" data-go="c38" data-set="prod=${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}">
    <span class="lxp-ph">${ART.product(p.kind)}<span class="lxp-rt">${ic('star', 12)}${p.rate}</span><button class="lxp-add" data-act="add:${p.id}" aria-label="Add ${esc(p.name)} to bag">${ic('plus', 18)}</button></span>
    <span class="lxp-b"><span class="lx-ey">${p.cat} · ${p.size}</span><b>${p.name}</b><span class="lxp-pr">${money(p.price)}</span></span></article>`;
}
function bagAside(cta, act, o = {}) {
  const T = bagTotals();
  return `<aside class="side"><div class="bk-sum"><div class="bk-sb">${o.top || ''}<span class="lx-ey">Order summary</span>
    <div class="bk-tot">${pr('Subtotal', money(T.sub))}${T.disc ? pr(`Voucher ${S.shopVoucher}`, money(-T.disc)) : ''}${pr(o.est ? 'Estimated shipping' : S.mode === 'pickup' ? 'Pickup' : 'Shipping', T.ship ? money(T.ship) : S.mode === 'pickup' || o.est ? 'Free pickup' : 'Free')}${pr('Estimated tax (13%)', money(T.tax))}${pr('Total', money(T.total), 'tot')}</div>
    <div class="lx-earn">${ic('crown', 16)}<span>You'll earn <b>${T.pts} point${T.pts === 1 ? "" : "s"}</b> after payment.</span></div>${o.mid || ''}
    ${btn(cta, { full: true, act, ar: true, dis: !T.count, id: 'cta' })}${o.foot ? `<p class="xs mut" style="margin:0">${o.foot}</p>` : ''}</div></div></aside>`;
}
const orderMini = `<div class="lx-card bk-mini"><span class="bk-svph lxp-tile" style="width:84px;height:84px">${ART.product('shampoo')}</span><div class="lx-rt" style="gap:4px"><span class="lx-ey">Order · ORD-003</span><b style="font-family:var(--serif);font-size:18px;font-weight:500">2 × Silk Repair Shampoo</b><small class="mut" style="font-size:12.5px">Delivered · refund window open until 16 Mar</small><span>1 × Calm Hand Cream · $92.66</span></div></div>`;
// Wallet card, drawn after Triet's reference: plum or champagne silk with sweeping light ribbons, a real gold chip, glass Default pill
const CC_T = {
  plum: { a: '#B4245F', b: '#5E1D3B', c: '#120D12', glow: '#DC3B7F', silk: '#F5A9CA' },
  gold: { a: '#E9D2AE', b: '#C8A273', c: '#8E6A43', glow: '#FFF4DE', silk: '#FFF1D6' }
};
const ccArt = (k, id) => { const t = CC_T[k]; return `<svg class="cc-art" viewBox="0 0 340 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
  <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.a}"/><stop offset=".55" stop-color="${t.b}"/><stop offset="1" stop-color="${t.c}"/></linearGradient>
  <radialGradient id="${id}g" cx=".95" cy="0" r=".8"><stop offset="0" stop-color="${t.glow}" stop-opacity=".55"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}s" x1="0" y1="1" x2="1" y2="0"><stop offset=".15" stop-color="${t.silk}" stop-opacity="0"/><stop offset=".6" stop-color="${t.silk}" stop-opacity=".42"/><stop offset="1" stop-color="${t.silk}" stop-opacity="0"/></linearGradient>
  <filter id="${id}f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="${id}f2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter></defs>
  <rect width="340" height="200" fill="url(#${id}b)"/><rect width="340" height="200" fill="url(#${id}g)"/>
  <g filter="url(#${id}f2)"><path d="M40 230C120 190 170 120 240 90S330 60 380 70L380 140C320 130 270 150 220 190S150 240 110 250Z" fill="#000" fill-opacity="${k === 'gold' ? '.12' : '.28'}"/></g>
  <g filter="url(#${id}f)"><path d="M-10 210C90 180 140 110 210 70S310 20 370 10L370 44C310 52 260 78 220 118S130 210 60 230Z" fill="url(#${id}s)"/>
  <path d="M120 240C180 200 220 150 270 128S340 110 380 112L380 128C340 130 300 144 266 170S210 230 170 250Z" fill="url(#${id}s)" opacity=".7"/></g></svg>`; };
const ccChip = `<svg class="cc-chip" viewBox="0 0 46 34" aria-hidden="true"><defs><linearGradient id="ccg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7E3A6"/><stop offset=".45" stop-color="var(--c-gold)"/><stop offset=".7" stop-color="#F2D58C"/><stop offset="1" stop-color="#B88A3A"/></linearGradient></defs>
  <rect x=".5" y=".5" width="45" height="33" rx="6.5" fill="url(#ccg)" stroke="#9C7430" stroke-opacity=".5"/>
  <g fill="none" stroke="var(--c-gold-ink)" stroke-opacity=".55" stroke-width=".9"><path d="M0 11.5h14M0 22.5h14M32 11.5h14M32 22.5h14M14 0v34M32 0v34"/><rect x="14" y="8" width="18" height="18" rx="4"/></g></svg>`;
const cardVis = (brand, last, exp, theme, def, more = '') => { const id = 'cc' + last; return `<div class="cc2 cc2-${theme}">${ccArt(theme, id)}${ART.globe({ cls: 'cc2-globe', r: 1.7, step: 6.5, tilt: -18 })}
  <div class="cc2-top"><b class="cc2-brand">${brand}</b><span class="cc2-tr">${def ? '<span class="cc2-pill"><i></i>Default</span>' : ''}${more}</span></div>${ccChip}
  <div class="cc2-num"><span>••••</span>${last}</div><div class="cc2-foot"><span>Sarah Johnson</span><span><small>Exp</small>${exp}</span></div></div>`; };
const lxTile = kind => `<span class="bk-svph lxp-tile">${ART.product(kind)}</span>`;

screen('c36', G4, 'Shop', {
  nav: 'home', title: 'Shop', crumb: salonCrumb('Ships from '),
  render: () => {
    const cat = curF('shop', 'All');
    const list = D.products.filter(p => cat === 'All' || p.cat === cat);
    return `<div class="lx">
    ${lxHero({ cls: 'sh-promo', img: ART.scene(), eyebrow: 'Members only', pill: lxPill('Birthday month', 'gold'), title: 'Your birthday, your glow.', sub: 'A free blowdry and 10% off the shop, all month.', actions: `${btn('Shop gifts', { act: 'filter:shop:Gifts', ar: true })}`,
      side: `<div class="lxp-float">${['shampoo', 'oil', 'cream'].map((k, i) => `<span class="art float" style="animation-delay:${i * .6}s">${ART.product(k)}</span>`).join('')}</div>` })}
    <label class="sbox" style="display:flex;width:100%">${ic('search', 18)}<input placeholder="Search products" data-go-focus="c37" aria-label="Search products"></label>
    <div class="between sh-bar">${chips(['All', 'Hair', 'Skin', 'Body', 'Tools', 'Gifts'], 'shop', 'All')}<button class="see" data-go="c37">All products${ic('right', 16)}</button></div>
    <section class="sec${cat === 'All' ? ' shp-best' : ''}">${sech(cat === 'All' ? 'Trending' : cat, 'c37')}<div class="lxp-grid">${list.slice(0, 4).map(p => lxProd(p)).join('') || '<p class="mut">Nothing in this category yet.</p>'}</div></section>
    ${lxFacts([['truck', 'Delivery', '2–4 business days'], ['store', 'Pickup', 'Free at Downtown'], ['crown', 'Points', '1 per $10 spent'], ['refresh', 'Returns', 'Within 30 days']])}
    <section class="sec">${sech('New arrivals', 'c37')}<div class="lxp-grid">${D.products.slice(2, 6).map(p => lxProd(p)).join('')}</div></section>
    <section class="sec">${sech('Offers', 'c19')}<div class="g2">${D.offers.slice(0, 2).map(offerCard).join('')}</div></section>
    ${note('Products ship from the Downtown salon. Points are earned after payment.', 'truck')}</div>`;
  }
});

const PROD_SORTS = [
  ['Popular', 'Most popular', 'best sellers first', null, 'bolt'],
  ['Rating', 'Top rated', 'highest rating first', (a, b) => (b.rate || 0) - (a.rate || 0), 'star'],
  ['PriceLow', 'Price: low to high', 'price, low to high', (a, b) => a.price - b.price, 'tag'],
  ['PriceHigh', 'Price: high to low', 'price, high to low', (a, b) => b.price - a.price, 'tag'],
  ['New', 'Newest', 'newest arrivals first', (a, b) => D.products.indexOf(b) - D.products.indexOf(a), 'spark']
];
screen('c37', G4, 'All products', {
  nav: 'home', title: 'All products',
  render: () => {
    const cat = curF('all', 'All'), sort = curF('psort', 'Popular');
    const so = PROD_SORTS.find(x => x[0] === sort) || PROD_SORTS[0];
    let list = D.products.filter(p => cat === 'All' || p.cat === cat);
    if (so[3]) list = [...list].sort(so[3]);
    return `<div class="lx">
    <div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">The BeaHub shop</span><h1 style="font-size:34px">Salon care, at home.</h1></div>
    ${searchSort('Search products', so[1], sort === 'Popular')}
    <div class="lx-scroll">${chips(['All', 'Hair', 'Skin', 'Body', 'Tools', 'Gifts'], 'all', 'All')}</div>
    <span class="mut sm lx-count">${list.length} products · ${so[1]}</span>
    <div class="lxp-grid">${list.map(p => lxProd(p)).join('')}</div><div id="more" style="display:grid;justify-items:center">${btn('Load more', { k: 'ghost', act: 'more' })}</div></div>
    ${S.sortOpen ? sortSheet(sort, list.length, PROD_SORTS, 'Sort products', 'psort', 'products') : ''}`;
  }
});
ACT.more = () => { const m = document.getElementById('more'); m.innerHTML = `<div class="g4" style="width:100%">${[0, 1, 2, 3].map(() => '<div class="col"><div class="sk" style="aspect-ratio:1"></div><div class="sk" style="height:14px;width:70%"></div><div class="sk" style="height:14px;width:40%"></div></div>').join('')}</div>`; later(() => { m.innerHTML = '<p class="mut sm">You have seen everything in the shop.</p>'; }, 1200); };

screen('c38', G4, 'Product details', {
  nav: 'home', title: 'Product',
  mount: () => lxBarMount(),
  render: () => {
    const p = prd(S.cur.prod) || D.products[0], q = S.cur.q || 1, refill = S.cur.refill, price = refill ? 26 : p.price;
    return `<div class="lx"><div class="lxp-hero">
      <div class="lxp-gal" data-v="0"><div class="lxp-main">${ART.product(p.kind)}<span class="lx-pill ok lxp-stock"><i></i>In stock</span><span class="lxp-count"><b>1</b> / 3</span></div>
        <div class="lxp-thumbs" role="tablist" aria-label="Product views">${['Full view', 'Close-up', 'Detail'].map((l, i) => `<button class="${i ? '' : 'on'}" data-v="${i}" role="tab" aria-selected="${!i}" aria-label="${l}" data-act="galView:${i}">${ART.product(p.kind)}</button>`).join('')}</div></div>
      <div class="lxp-info"><span class="lx-ey">${p.cat} · ${p.size}</span><h1 class="bk-t">${p.name}</h1>
        <div class="row" style="gap:12px;flex-wrap:wrap">${stars(p.rate, p.n + ' reviews')}<span class="mut">${p.size}</span></div>
        <p class="lead" style="margin:0">${p.desc}</p>
        <div class="row" style="align-items:baseline;gap:12px"><span class="lx-big" style="color:var(--ink)">${money(price)}</span><span class="mut sm">CAD · earn ${Math.floor(price / 10)} points</span></div>
        <div class="field"><span class="flabel">Size</span><div class="lxp-sizes"><button class="${!refill ? 'on' : ''}" data-act="refill:0"><b>${p.size}</b><span>${money(p.price)}</span></button>${p.kind === 'shampoo' ? `<button class="${refill ? 'on' : ''}" data-act="refill:1"><b>Refill</b><span>$26.00</span></button>` : ''}</div></div>
        <div class="row" style="gap:12px"><div class="qty"><button data-act="pq:-1" aria-label="Fewer">${ic('minus', 18)}</button><span>${q}</span><button data-act="pq:1" aria-label="More">${ic('plus', 18)}</button></div>${btn('Add to bag', { ic: 'bag', act: `addq:${p.id}`, cls: 'grow' })}${ibtn('heart', { act: 'toast:Saved|We will remind you when it is back on offer|heart', aria: 'Save for later' })}</div>
        ${note('Free pickup at Downtown. Standard delivery estimated 2–4 days.', 'truck')}</div></div>
      ${lxFacts([['leaf', 'Formula', 'Sulfate-free'], ['drop', 'Colour', 'Colour-safe'], ['sun', 'Routine', 'Daily use'], ['store', 'Pickup', 'Free at Downtown']])}
      <div class="lx-g2">${lxCard('How to use', lxSteps([['Massage', 'Into wet hair and scalp.'], ['Leave', 'For one minute.'], ['Rinse', 'Follow with conditioner on the ends.']]))}
        <section class="sec">${sech('Reviews', null)}${lxQuote('My hair feels lighter and still soft on day three. The scent is subtle.', 'Maya T. · verified purchase')}</section></div>
      <section class="sec">${sech('Pairs well with', 'c37')}<div class="lxp-grid">${D.products.filter(x => x.id !== p.id).slice(0, 4).map(x => lxProd(x)).join('')}</div></section>${lxBar(p.name, money(price), `${p.size} · earn ${Math.floor(price / 10)} points`, btn('Add to bag', { ic: 'bag', act: `addq:${p.id}` }))}</div>`;
  }
});
ACT.refill = v => { S.cur.refill = +v; rerender(); };
ACT.pq = d => { S.cur.q = Math.max(1, Math.min(9, (S.cur.q || 1) + +d)); rerender(); };
ACT.addq = id => { S.bag[id] = (S.bag[id] || 0) + (S.cur.q || 1); S.cur.q = 1; toast('Added to your bag', prd(id).name, 'bag'); S.bagBump = true; rerender(); S.bagBump = false; };

function bagAsideOld(cta, act, o = {}) {
  const T = bagTotals();
  return `<aside class="side"><div class="card col">${o.top || ''}${pr('Subtotal', money(T.sub))}${T.disc ? pr(`Voucher ${S.shopVoucher}`, money(-T.disc)) : ''}${pr(o.est ? 'Estimated shipping' : S.mode === 'pickup' ? 'Pickup' : 'Shipping', T.ship ? money(T.ship) : S.mode === 'pickup' || o.est ? 'Free pickup' : 'Free')}${pr('Estimated tax (13%)', money(T.tax))}${pr('Total', money(T.total), 'tot')}
    <div class="banner ok" style="padding:12px 16px;font-size:13px">${ic('crown', 18)}<span>You'll earn ${T.pts} point${T.pts === 1 ? "" : "s"} after payment.</span></div>${o.mid || ''}
    ${btn(cta, { full: true, act, ar: true, dis: !T.count, id: 'cta' })}${o.foot ? `<p class="xs mut">${o.foot}</p>` : ''}</div></aside>`;
}
screen('c39', G4, 'Your bag', {
  nav: 'shop', title: 'Your bag',
  render: () => {
    const T = bagTotals();
    if (!T.count) return lxCard('', empty('bag', 'Your bag is empty', 'Salon-favourite care, ready for pickup or delivery.', btn('Go to the shop', { go: 'c36' })));
    return `<div class="split"><div class="lx"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">${T.count} item${T.count > 1 ? 's' : ''}</span><h1 style="font-size:34px">Your bag</h1></div>
      ${lxCard('', `<div class="lx-list">${T.rows.map(({ p, q }) => lxRow({ cls: 'lxb-row', lead: lxTile(p.kind), t: p.name, d: `${p.size} · In stock · <button class="link sm" data-act="rm:${p.id}">Remove</button>`, r: `<span class="row" style="gap:16px"><div class="qty"><button data-act="bq:${p.id}:-1" aria-label="Fewer">${ic('minus', 18)}</button><span>${q}</span><button data-act="bq:${p.id}:1" aria-label="More">${ic('plus', 18)}</button></div><b style="min-width:72px;text-align:right">${money(p.price * q)}</b></span>` })).join('')}</div>`)}
      ${lxCard('', vcRow('shop'), { cls: 'vc-card' })}
      ${note('Quantity is limited by stock. Shipping and tax are estimates until checkout.')}
    </div>${bagAside('Checkout', 'next:c40', { est: 1 })}</div>${S.vcSheet === 'shop' ? vcSheet('shop') : ''}`;
  }
});
ACT.rm = id => { delete S.bag[id]; rerender(); toast('Removed from bag', prd(id).name, 'trash'); };
ACT.bq = a => { const [id, d] = a.split(':'); S.bag[id] = Math.max(0, Math.min(9, (S.bag[id] || 0) + +d)); if (!S.bag[id]) delete S.bag[id]; rerender(); };
ACT.shopPick = c => { S.shopVoucher = S.shopVoucher === c ? null : c; rerender(); if (S.shopVoucher) toast('Voucher applied', c, 'tag'); };
ACT.shopV = () => { if (S.shopVoucher) { S.shopVoucher = null; rerender(); return; } const v = (document.getElementById('bag-v').value || '').trim().toUpperCase(); const why = vcErr(v, 'shop'); if (!why) { S.shopVoucher = v; rerender(); toast('Voucher applied', v, 'tag'); } else { const i = document.getElementById('bag-v'); i.style.borderColor = 'var(--bad)'; toast("That code didn't work", why, 'alert'); } };

const cardLabel = { visa: 'Visa ending 4242 · default', mc: 'Mastercard ending 1881', gift: 'Gift card GC-8842-0192' };
// C40 Offers (Triet 28 Dec): code field and button share one height; your usable vouchers are listed as choices
// (one per order); the applied one shows as a green row with Remove
const offersCard = () => {
  const mine = D.vouchers.filter(v => !vcErr(v.code, 'shop')).slice(0, 3), on = S.shopVoucher;
  return `<div class="card flat col of4"><div class="of4-h"><span class="eyebrow">Offers</span><small class="mut">One voucher per order</small></div>
    <div class="of4-in"><input class="inp" id="bag-v" placeholder="Promo or voucher" aria-label="Promo or voucher code" autocapitalize="characters">${btn('Apply', { k: 'ghost', act: 'shopV' })}</div>
    ${mine.length ? `<div class="of4-c" role="radiogroup" aria-label="Your vouchers">${mine.map(v => `<button class="chip of4-chip${on === v.code ? ' on' : ''}" role="radio" aria-checked="${on === v.code}" data-act="shopPick:${v.code}" title="${v.title} · ${v.exp}">${ic(on === v.code ? 'check' : 'tag', 16)}${v.code} · ${v.val}</button>`).join('')}</div>` : ''}
    ${on && mine.some(v => v.code === on) ? (v => `<p class="of4-sel">${ic('check', 14)}<span><b>${v.title}</b> · ${v.exp.replace('Valid until', 'Expires')}</span></p>`)(mine.find(v => v.code === on)) : ''}
    ${on && !mine.some(v => v.code === on) ? `<div class="of4-v on"><span class="of4-ic">${ic('check', 18)}</span><span class="of4-t"><b>${on} applied</b></span><button class="link" data-act="shopPick:${on}">Remove</button></div>` : ''}</div>`;
};
screen('c40', G4, 'Checkout', {
  nav: 'shop', title: 'Checkout',
  render: () => (S.mode = curT('mode', 'Delivery') === 'Pickup' ? 'pickup' : 'delivery', '') + `<div class="split"><div class="lx lx-co"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Secure checkout</span><h1 style="font-size:34px">Checkout</h1></div>${seg(['Delivery', 'Pickup'], 'mode', S.mode === 'pickup' ? 'Pickup' : 'Delivery')}
    ${S.mode === 'pickup' ? `<div class="card row"><span class="ico rose">${ic('store')}</span><span style="flex:1;display:grid"><b>Pick up at ${salon().name}</b><span class="mut sm">${salon().addr} · ready in 2 hours</span></span>${tag('Free', 'ok')}</div>`
      : `<div class="card row"><span class="ico rose">${ic('pin')}</span><span style="flex:1;display:grid"><span class="eyebrow">Ship to</span><b>Sarah Johnson · Home</b><span class="mut sm">88 Pacific Blvd, Vancouver, BC V6B 5A3</span></span>${btn('Edit', { k: 'ghost', sm: true, go: 'c47' })}</div>
      <div class="card flat col ship-grp" role="radiogroup" aria-label="Shipping"><span class="eyebrow">Shipping</span><div class="ship-opts">${[['std', 'Standard', '2–4 days', 'Free'], ['exp', 'Express', 'Next day', '$12.00']].map(([k, t, d, p]) => `<button class="ship-t${S.ship === k ? ' on' : ''}" role="radio" aria-checked="${S.ship === k}" data-act="ship:${k}"><span class="rd"></span><span class="ship-tt"><b>${t}</b><small>${d}</small></span><span class="ship-p">${p}</span></button>`).join('')}</div></div>`}
    <button class="card flat hov row" data-go="c40a" style="text-align:left"><span class="ico">${ic('card')}</span><span style="flex:1;display:grid"><span class="eyebrow">Payment</span><b>${S.card === 'gift' ? 'Gift card' : 'Credit or debit card'}</b><span class="mut sm">${cardLabel[S.card || 'visa']}</span></span><span class="link sm">Change</span></button>
    ${offersCard()}
  </div>${bagAside('Place order & pay', 'place', { mid: `<div class="co-terms">${check('terms', true, 'I agree to the <a href="#" data-act="toast:Terms of sale|Opens in your browser|doc">terms of sale</a> and return policy.')}</div>`, foot: 'Charged in CAD. Payment does not advance your order until the salon confirms.' }).replace('<aside class="side">', '<aside class="side" data-duo-right>')}</div>`,
  mount: () => { const t = document.getElementById('terms'), c = document.getElementById('cta'); if (!t || !c) return; const sync = () => { c.disabled = !t.checked; }; t.addEventListener('change', sync); sync(); }
});
ACT.toTerms = () => { const t = document.getElementById('terms'); if (!t) return; const l = t.closest('label') || t; l.scrollIntoView({ behavior: 'smooth', block: 'center' }); l.classList.remove('co-flash'); void l.offsetWidth; l.classList.add('co-flash'); t.focus({ preventScroll: true }); };
ACT.shopQ = c => { S.shopVoucher = c; rerender(); toast('Voucher applied', `${c} · 10% off`, 'tag'); };
ACT.ship = v => { S.ship = v; rerender(); };
ACT.place = (_, el) => { el.innerHTML = '<span class="spin"></span>Placing order…'; el.disabled = true; later(() => { S.lastOrder = bagTotals(); S.bag = {}; go('c41'); }, 1300); };

screen('c40a', G4, 'Choose payment method · shop', {
  nav: 'shop', title: 'Payment method',
  // Payment method v2 (Triet 28 Dec): choices on the left grouped as saved cards / other ways to pay; the right shows the
  // chosen method as a real card with what will be charged and when, and one full-width confirm
  render: () => { const cur = S.card || 'visa', T = bagTotals(), g = GIFTS[0];
    const M = { visa: { t: 'Visa •••• 4242', d: 'Expires 08/28 · Default', art: '<span class="pmx-card plum"><i></i></span>', use: 'Use Visa •••• 4242' },
      mc: { t: 'Mastercard •••• 1881', d: 'Expires 02/27', art: '<span class="pmx-card gold"><i></i></span>', use: 'Use Mastercard •••• 1881' },
      apple: { t: 'Apple Pay', d: 'Pay with Face ID', art: `<span class="pmx-ic dark">${ic('lock', 18)}</span>`, use: 'Use Apple Pay' },
      gift: { t: 'Gift card', d: `${g.code} · ${g.amt} balance`, art: `<span class="pmx-ic">${ic('gift', 18)}</span>`, use: 'Use gift card' } };
    const row = k => `<button class="pmx-row${cur === k ? ' on' : ''}" role="radio" aria-checked="${cur === k}" data-act="card:${k}">${M[k].art}<span class="pmx-t"><b>${M[k].t}</b><small>${M[k].d}</small></span><span class="pmx-rd" aria-hidden="true">${ic('check', 12)}</span></button>`;
    const vis = cur === 'gift' ? giftCard(g) : cur === 'apple' ? `<div class="pm2-apple"><span>${ic('lock', 22)}</span><b>Apple Pay</b><small>Confirm with Face ID at checkout</small></div>`
      : cur === 'mc' ? cardVis('Mastercard', '1881', '02/27', 'gold', false) : cardVis('Visa', '4242', '08/28', 'plum', true);
    return `<div class="split pmx-pg pm2"><div class="lx">
    <section class="pm2-grp"><h2 class="pm2-h">Saved cards</h2><div class="lx-card pmx-list" role="radiogroup" aria-label="Saved cards">${row('visa')}${row('mc')}
      <button class="pmx-row pmx-add" data-go="c48"><span class="pmx-ic add">${ic('plus', 18)}</span><span class="pmx-t"><b>Add a new card</b><small>Visa, Mastercard or Amex</small></span>${ic('right', 16)}</button></div></section>
    <section class="pm2-grp"><h2 class="pm2-h">Other ways to pay</h2><div class="lx-card pmx-list" role="radiogroup" aria-label="Other ways to pay">${row('apple')}${row('gift')}</div></section></div>
    <aside class="side"><div class="lx-card pm2-sum"><div class="pm2-vis">${vis}</div>
      <div class="ps-tot"><span>You'll pay <small>CAD</small></span><b>${money(T.total)}</b></div>
      <ul class="pm2-pts"><li>${ic('clock', 16)}<span>Charged only when the salon confirms your order</span></li><li>${ic('shield', 16)}<span>Secured payment. Your card number is never shared</span></li>${cur === 'gift' ? `<li>${ic('check', 16)}<span>Gift card balance covers this order</span></li>` : ''}</ul>
      ${btn(M[cur].use, { full: true, act: 'back' })}</div></aside></div>`; }
});
ACT.card = v => { S.card = v; rerender(); };

screen('c41', G4, 'Order placed', {
  nav: 'shop', title: 'Order placed', back: false,
  render: () => {
    const items = [['sh', 2], ['hc', 1]], n = items.reduce((t, [, q]) => t + q, 0);
    return `<div class="lx cf op">
    <section class="cf-hero">${succ()}<h1 class="bk-t">Thank you, ${D.user.first}.</h1><p class="lead">Your order is waiting for the salon to confirm.</p>
      <div class="op-acts">${btn('View order', { go: 'c42', ar: true })}${btn('Keep shopping', { k: 'ghost', go: 'c36' })}</div></section>
    <article class="cf-card">
      <button class="cf-head" data-go="c42" aria-label="Open order ORD-003"><span class="cf-ph op-ph">${ART.product(prd('sh').kind)}</span><span class="cf-ht"><span class="tk-ok op-pend"><i></i>Pending</span><b class="cf-n">Order ORD-003</b><small>${n} items · 6 Apr 2026</small></span>${ic('right', 18)}</button>
      <div class="cf-rows">
        ${items.map(([id, q]) => { const x = prd(id); return `<div class="cf-r"><span class="cf-ic op-th">${ART.product(x.kind)}</span><span class="cf-t"><small>${q} × ${money(x.price)} · ${x.size}</small><b>${x.name}</b></span><span class="op-lt">${money(x.price * q)}</span></div>`; }).join('')}
        <div class="cf-r"><span class="cf-ic">${ic('truck', 20)}</span><span class="cf-t"><small>Delivery · 2–4 business days</small><b>88 Pacific Blvd, Vancouver</b></span></div>
        <div class="cf-r"><span class="cf-ic">${ic('card', 20)}</span><span class="cf-t"><small>Payment · charged on confirmation</small><b>Visa •••• 4242</b></span><span class="cf-amt"><b>$92.66</b><small>+8 points</small></span></div>
      </div>
      <div class="cf-foot"><span>${ic('mail', 16)}Receipt sent to ${D.user.email}</span></div>
    </article></div>`;
  },
  mount: () => confetti(document.querySelector('.view .cf-hero'))
});

// Order details follows the chosen order (S.cur.order); links that name no order open the latest one
const ORD = {
  'ORD-003': { d: '6 Apr 2026', it: [['sh', 2], ['hc', 1]] },
  'ORD-001': { d: '14 Feb 2026', it: [['sh', 2]] }
};
const ordCur = () => D.orders.find(o => o.id === S.cur.order) || D.orders[0];
document.addEventListener('click', e => { if (e.target.closest?.('[data-go="c42"]:not([data-set])')) S.cur.order = D.orders[0].id; }, true);
screen('c42', G4, 'Order details', {
  nav: 'shop', title: 'ORD-003', crumb: 'Orders',
  render: () => {
    const o = ordCur(), x = ORD[o.id], done = o.st === 'Completed', off = o.st === 'Cancelled', total = money(o.total), pts = o.id === 'ORD-003' ? 8 : 6;
    const h = done ? ['Delivered', 'Your order arrived. We hope you love it.'] : off ? ['Order cancelled', 'Your refund arrives in 3–5 days.'] : ['Waiting for the salon', "The salon will confirm your order shortly. We'll keep you posted."];
    return `<div class="lx">
    <section class="lx-card od-head"><div class="od-top"><span class="lx-ey">Order · ${x.d}</span>${tag(done ? 'Delivered' : o.st, done ? 'ok' : off ? 'bad' : 'warn')}</div>
      <h1 class="od-t">${h[0]}</h1><p class="od-s">${h[1]}</p>
      ${off ? '' : `<ol class="od-steps" aria-label="Order progress">${['Placed', 'Packed', 'On the way', 'Delivered'].map((t, k) => `<li class="${done ? 'done' : k === 0 ? 'cur' : ''}"><i></i><span>${t}</span></li>`).join('')}</ol>`}
      <div class="od-acts">${btn('Contact salon', { k: 'ghost', ic: 'phone', act: 'toast:Calling Downtown|(604) 555-0101|phone' })}${done ? btn('Request refund', { k: 'quiet', go: 'c45' }) : off ? '' : btn('Cancel order', { k: 'quiet', go: 'c44' })}</div></section>
    <div class="split"><div class="lx">
      ${lxCard('Items', `<div class="lx-list">${x.it.map(([id, q]) => lxRow({ lead: lxTile(prd(id).kind), t: prd(id).name, d: `${q} × ${money(prd(id).price)} · ${prd(id).size}`, r: `<b class="lx-price">${money(prd(id).price * q)}</b>` })).join('')}</div>${pr('Total paid', total, 'tot')}`)}
      <div class="lx-g2">${lxCard('Delivery', `<p class="od-p"><b>Sarah Johnson</b><br>88 Pacific Blvd<br>Vancouver, BC V6B 5A3</p>`)}${lxCard('Payment', `<p class="od-p"><b>Visa •••• 4242</b><br>${total} · ${off ? 'refund on its way' : done ? 'paid' : 'charged on confirmation'}</p>${off ? '' : `<p class="mut sm" style="margin:0">${done ? `You earned ${pts} points.` : `You'll earn ${pts} points after delivery.`}</p>`}`)}</div>
    </div><aside>${lxCard('Need help?', `<div class="lx-list">${done || off ? '' : lxRow({ i: 'x', t: 'Cancel order', d: 'Before the salon ships it', go: 'c44' })}${off ? lxRow({ i: 'bag', t: 'Shop again', d: 'Browse all products', go: 'c37' }) : lxRow({ i: 'refresh', t: 'Request refund', d: 'After delivery', go: 'c45' }) + lxRow({ i: 'star', t: 'Write a product review', d: 'Help others choose', go: 'c46' })}</div>`)}</aside></div></div>`;
  }
});
Object.defineProperty(SC.c42, 'title', { get: () => ordCur().id });

screen('c43', G4, 'Orders', {
  nav: 'shop', back: false, title: 'Orders', crumb: 'Your purchases',
  render: () => {
    const t = curT('ord', 'All');
    const rows = D.orders.filter(o => t === 'All' || (t === 'Active' && o.st === 'Pending') || o.st === t);
    return `<div class="lx"><div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Shop</span><h1 style="font-size:34px">Your orders</h1></div>${seg(['All', 'Active', 'Completed', 'Cancelled'], 'ord', 'All')}</div>
    ${rows.length ? [['APR', 'April 2026'], ['FEB', 'February 2026']].map(([m, ml]) => { const r2 = rows.filter(o => o.date[1] === m); return r2.length ? `<section class="od-month"><span class="lx-ey od-mh">${ml}</span>${r2.map(o => `<button class="od-row" data-go="c42" data-set="order=${o.id}"><span class="od-th">${ART.product(o.id === 'ORD-003' ? 'cream' : 'shampoo')}</span><span class="od-rt"><b>${o.id}</b><small>${o.n} items · ${o.date[0]} ${o.date[1][0] + o.date[1].slice(1).toLowerCase()}</small></span><span class="od-rr"><b class="lx-price">${money(o.total)}</b>${tag(o.st === 'Completed' ? 'Delivered' : o.st, o.st === 'Pending' ? 'warn' : o.st === 'Cancelled' ? 'bad' : 'ok')}</span>${ic('right', 16)}</button>`).join('')}</section>` : ''; }).join('')
      : lxCard('', empty('bag', 'No ' + t.toLowerCase() + ' orders', 'Orders you place in the shop will show here.', btn('Go to the shop', { k: 'soft', go: 'c36' })))}
    ${btn('Shop products', { k: 'ghost', ic: 'bag', go: 'c36', cls: 'bk-another' })}</div>`;
  }
});

const orderMiniOld = `<div class="card row"><span class="art" style="width:64px;height:64px;flex:none">${ART.product('shampoo')}</span><span style="flex:1;display:grid"><span class="eyebrow">Order</span><b>ORD-003</b><span class="mut sm">2 × Silk Repair Shampoo · 1 × Calm Hand Cream · $92.66</span></span></div>`;
screen('c44', G4, 'Cancel order', { keepH1: true,
  nav: 'shop', title: 'Cancel order', crumb: 'Orders',
  render: () => `<div class="split"><div class="lx"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Orders</span><h1 style="font-size:34px">Cancel this order?</h1></div>${orderMini}
    <div class="col"><span class="flabel">Reason</span><div class="g2">${['Changed my mind', 'Ordered by mistake', 'Found better price', 'Other'].map(r => opt(curF('oc', 'Changed my mind') === r, r, '', `filter:oc:${r}`)).join('')}</div></div>
    ${field('Note (optional)', '', { id: 'oc-n', area: true, ph: 'Anything the salon should know?' })}${note("If you've already paid, the salon will process your refund after the order is cancelled.")}</div>
    <aside class="side"><div class="lx-card acts">${btn('Cancel order', { full: true, k: 'danger', act: 'ocDo' })}${btn('Keep order', { full: true, k: 'quiet', act: 'back' })}</div></aside></div>`
});
ACT.ocDo = () => { D.orders[0].st = 'Cancelled'; S.tab.ord = 'Cancelled'; go('c43'); toast('Order cancelled', 'ORD-003 · refund in 3–5 days', 'check'); };

screen('c45', G4, 'Refunds', {
  nav: 'shop', title: 'Request a refund', crumb: 'Orders',
  render: () => `<div class="rp-wrap"><div class="lx"><div class="lx-card bk-mini">${lxTile('shampoo')}<div class="lx-rt" style="gap:4px"><span class="between" style="gap:8px"><span class="lx-ey">ORD-001 · 14 Feb</span>${tag('Eligible', 'ok')}</span><b style="font-family:var(--serif);font-size:22px;font-weight:500">2 × Silk Repair Shampoo</b></div></div><p class="lead">Tell us what went wrong. The salon reviews the request and processes the refund if approved.</p>
    <div class="col"><span class="flabel">Reason</span><div class="g2">${['Product damaged', 'Not as described', 'Wrong item received', 'Other'].map(r => opt(curF('rf', 'Product damaged') === r, r, '', `filter:rf:${r}`)).join('')}</div></div>
    ${field('Tell us more', '', { id: 'rf-t', area: true, ph: 'A short note helps the salon resolve this faster.' })}${photos('Add photos (optional)')}</div>
    <aside class="side"><div class="lx-card">${note('The app creates the request; the salon executes the refund. The method follows the salon\'s policy.')}${btn('Submit request', { full: true, act: 'rfDo' })}</div></aside></div>`
});
ACT.rfDo = () => { go('c43'); toast('Refund requested', 'The salon will reply within 2 business days', 'refresh'); };

screen('c46', G4, 'Review product', {
  nav: 'shop', title: 'Review product', crumb: 'Orders',
  render: () => `<div class="split"><div class="lx"><div class="lx-card bk-mini">${lxTile('shampoo')}<div class="lx-rt" style="gap:4px"><span class="lx-ey">Delivered 14 Feb · ORD-001</span><b style="font-family:var(--serif);font-size:26px;font-weight:500">Silk Repair Shampoo</b></div></div>
    <div class="card col" style="gap:24px">${rateBlock('prod')}<div class="field"><span class="flabel">What stood out?</span>${multi(['Great quality', 'As described', 'Fast delivery', 'Good value', 'Would buy again'], 'pr')}</div>${field('Tell us more (optional)', '', { id: 'pr-t', area: true, ph: 'How does it feel? Would you buy it again?' })}</div>
    <div class="rp-post">${btn('Post review', { full: true, act: 'postP', dis: !S.rating.prod })}</div></div></div>`
});
ACT.postP = () => { addReview({ k: 'Products', t: 'Silk Repair Shampoo', by: '250 ml', n: S.rating.prod || 5, x: document.getElementById('pr-t')?.value || '', tags: S.filter.pr || [], ord: 'ORD-001', kind: 'shampoo', ref: 'ORD-001' }); reviewDone(S.rating.prod || 5, 'this product', 'c43', ['Shop again', { go: 'c36' }]); };

// Addresses are a list; each one opens its own page (C47b). Open Duo and iPad landscape show both side by side (MD in app.js, Triet 28 Dec).
const adIc = n => n === 'Home' ? 'home' : n === 'Work' ? 'store' : 'pin';
S.cur.addr = 0;
screen('c47', G4, 'Shipping addresses', {
  nav: 'profile', title: 'Shipping addresses', crumb: 'Profile',
  render: () => `<div class="lx ad3-wrap">
    <div class="ad3-list">${S.addrs.map(([n, a, c, d], i) => `<button class="ad4" data-go="c47b" data-set="addr=${i}"><span class="ad3-map" aria-hidden="true">${lxMap(n)}<i class="ad3-pin">${ic(adIc(n), 15)}</i></span>
        <span class="ad4-b"><span class="ad3-t"><b>${n}</b>${d ? '<span class="ad3-def"><i></i>Default</span>' : ''}</span><span>${a}</span><small>${c}</small></span>${ic('right', 16)}</button>`).join('')}
    <button class="wl-gift wl-new" data-act="addAddr"><span class="wl-plus" aria-hidden="true">${ic('plus', 18)}</span><span class="bk-in"><b>Add a new address</b><small>Home, work or a gift recipient</small></span>${ic('right', 16)}</button></div></div>`
});
screen('c47b', G4, 'Address details', {
  nav: 'profile', title: 'Address details', crumb: 'Shipping addresses',
  render: () => {
    const i = S.addrs[S.cur.addr] ? S.cur.addr : 0, [n, a, c, d] = S.addrs[i], row = (t, v) => `<div class="pcd-f"><span>${t}</span><b>${v}</b></div>`;
    return `<div class="lx pcd"><div class="ad4-map" role="img" aria-label="Map of ${esc(a)}">${lxMap(n)}<i class="ad3-pin lg">${ic(adIc(n), 20)}</i>${btn('Open in Maps', { k: 'ghost', ic: 'nav', act: `toast:Opening Maps|${a}|nav` })}</div>
      <section class="lx-card pcd-i"><div class="lx-ch"><h3>${n}</h3><button class="ad4-e" data-act="editAddr:${i}">${ic('edit', 15)}Edit</button></div>${row('Address', `${a}<br>${c}`)}${row('Recipient', 'Sarah Johnson')}${row('Phone', '(604) 555-0101')}
        <div class="pcd-d"><span><b>Default address</b><small>${d ? 'Used first for deliveries' : 'Deliver here first from now on'}</small></span>${d ? `<span class="pcd-ok">${ic('check', 16)}In use</span>` : btn('Make default', { k: 'ghost', act: `defAddr:${i}` })}</div></section>
      ${d ? `<p class="ad3-note">${ic('info', 16)}To delete this address, make another one your default first.</p>` : btn('Delete address', { k: 'quiet', cls: 'pcd-rm', act: `delAddr:${i}` })}</div>`;
  }
});
S.addrs = [['Home', '88 Pacific Blvd', 'Vancouver, BC V6B 5A3', 1], ['Work', '1055 West Georgia St', 'Vancouver, BC V6E 3P3', 0]];
ACT.defAddr = i => { S.addrs.forEach((a, k) => a[3] = +(k == i)); rerender(); toast('Default address updated', S.addrs[i][0], 'pin'); };
// deleting asks first (it can't be undone); the dialog names the address so the right one goes
ACT.delAddr = i => { const [n, a, c] = S.addrs[i]; dialog(`<div class="es-dlg">${esArt('home', 'bad')}</div><h2>Delete this address?</h2><p class="mut"><b style="color:var(--ink)">${n}</b> · ${a}, ${c} will be removed from your saved addresses. This can't be undone.</p><div class="row">${btn('Keep it', { k: 'quiet' }).replace('<button', '<button data-close')}${btn('Delete', { k: 'danger', act: `delAddrDo:${i}` })}</div>`); };
ACT.delAddrDo = i => { document.querySelector('.scrim')?.remove(); const n = S.addrs[i][0]; S.addrs.splice(i, 1); S.cur.addr = 0; S.md.c47 = null; if (location.hash.startsWith('#c47b')) go('c47', false); else rerender(); toast('Address deleted', n, 'trash'); };
// one sheet to add or edit: an existing address comes filled in and is saved in place
const addrSheet = (i = '') => { const [n, a, c] = S.addrs[i] || ['', '', 'Vancouver, BC '], [city, pc = ''] = c.split(', BC ');
  sheet('pin', i === '' ? 'Add an address' : 'Edit address', `${sheetField('Label', 'ad-l', esc(n), 'placeholder="Home, Work, Mom…"')}${sheetField('Street', 'ad-s', esc(a), 'autocomplete="street-address"')}<div class="sh-2">${sheetField('City', 'ad-c', esc(city))}${sheetField('Postal code', 'ad-p', esc(pc), 'autocomplete="postal-code"')}</div>${btn('Save address', { full: true, act: `saveAddr:${i}` })}`); };
ACT.addAddr = () => addrSheet();
ACT.editAddr = i => addrSheet(+i);
ACT.saveAddr = i => { const v = k => esc(document.getElementById('ad-' + k).value.trim()), s = v('s'); if (!s) { document.getElementById('ad-s').focus(); return; }
  const k = i ? +i : S.addrs.length; S.addrs[k] = [v('l') || 'Other', s, `${v('c')}, BC ${v('p')}`.trim(), S.addrs[k]?.[3] || 0]; S.cur.addr = k; S.md.c47 = `c47b|addr=${k}`;
  document.querySelector('.scrim').remove(); rerender(); toast(i ? 'Address updated' : 'Address saved', s, 'pin'); };

const cardVisOld = (brand, last, exp, bg, def) => `<div class="gc" style="background:${bg}"><div class="between"><b>${brand}</b>${def ? '<span class="tag" style="background:rgb(255 255 255/.2);color:#fff">Default</span>' : ''}</div><div><div class="serif" style="font-size:24px;letter-spacing:.12em">•••• ${last}</div><div class="between" style="opacity:.85;font-size:13px"><span>Sarah Johnson</span><span>${exp}</span></div></div></div>`;
// Wallet: the cards are a list; each one opens its own page (C48b). Open Duo and iPad landscape show both side by side (MD in app.js).
S.cards = [{ k: 'VISA', n: 'Visa', l: 4242, e: '08/28', bg: 'plum' }, { k: 'Mastercard', n: 'Mastercard', l: 1881, e: '02/27', bg: 'gold' }];
S.cardDef = 4242; S.cur.pcard = 4242;
screen('c48', G4, 'Payment methods', {
  nav: 'profile', title: 'Payment methods', crumb: 'Profile',
  render: () => `<div class="lx"><div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Wallet</span><h1 style="font-size:34px">Payment methods</h1></div></div>
    <div class="pcl">${S.cards.map(c => cardVis(c.k, c.l, c.e, c.bg, c.l === S.cardDef, `<span class="cc2-edit" aria-hidden="true">${ic('right', 16)}</span>`).replace('<div class="cc2', `<div role="button" tabindex="0" data-go="c48b" data-set="pcard=${c.l}" aria-label="${c.n} ending ${c.l}${c.l === S.cardDef ? ', default' : ''}" class="cc2`)).join('')}</div>
    <div class="wl-more">
      <button class="wl-gift wl-new" data-act="addCard"><span class="wl-plus" aria-hidden="true">${ic('plus', 18)}</span><span class="bk-in"><b>Add a new card</b><small>Visa, Mastercard, Amex or Apple Pay</small></span>${ic('right', 16)}</button>
      <button class="wl-gift" data-go="c57"><span class="wl-gc" aria-hidden="true"><i></i>${ic('gift', 16)}</span><span class="bk-in"><b>Gift cards</b><small>Use at checkout · $25.00</small></span><span class="wl-n">2 active</span>${ic('right', 16)}</button></div></div>`
});
screen('c48b', G4, 'Card details', {
  nav: 'profile', title: 'Card details', crumb: 'Payment methods',
  render: () => {
    const c = S.cards.find(x => x.l === S.cur.pcard) || S.cards[0], def = c.l === S.cardDef, a = S.addrs[0] || ['', 'Not added', ''];
    const tx = D.payments.flatMap(g => g.rows).filter(r => r[2].includes('Visa ' + c.l)).slice(0, 4);
    const row = (t, v) => `<div class="pcd-f"><span>${t}</span><b>${v}</b></div>`;
    return `<div class="lx pcd">${cardVis(c.k, c.l, c.e, c.bg, def)}
      <section class="lx-card pcd-i"><div class="lx-ch"><h3>${c.n} ending ${c.l}</h3></div>${row('Name on card', 'Sarah Johnson')}${row('Expires', c.e)}${row('Billing address', a[1])}
        <div class="pcd-d"><span><b>Default card</b><small>${def ? 'Used first for visits and orders' : 'Use this card first from now on'}</small></span>${def ? `<span class="pcd-ok">${ic('check', 16)}In use</span>` : btn('Make default', { k: 'ghost', act: 'cardDefault:' + c.l })}</div></section>
      ${lxCard('Recent payments', tx.length ? `<div class="lx-list">${tx.map(r => payRow(r)).join('')}</div>` : `<p class="pcd-e">${ic('receipt', 20)}No payments with this card yet.</p>`)}
      ${btn('Remove card', { k: 'quiet', cls: 'pcd-rm', act: 'cardRemove:' + c.l })}</div>`;
  }
});
ACT.cardDefault = l => { S.cardDef = +l; const c = S.cards.find(x => x.l === +l); rerender(); toast('Default card changed', `${c.n} ending ${l}`, 'card'); };
ACT.cardRemove = l => {
  const c = S.cards.find(x => x.l === +l), next = S.cards.find(x => x.l !== +l && c.l === S.cardDef);
  dialog(`<div class="es-dlg">${esArt('card', 'bad')}</div><h2>Remove this card?</h2><p class="mut"><b style="color:var(--ink)">${c.n} ending ${l}</b> will be removed from your wallet.${next ? ` ${next.n} ending ${next.l} becomes your default card.` : ''}</p><div class="row">${btn('Keep it', { k: 'quiet' }).replace('<button', '<button data-close')}${btn('Remove', { k: 'danger', act: 'cardRemoveDo:' + l })}</div>`);
};
ACT.cardRemoveDo = l => {
  document.querySelector('.scrim')?.remove(); const c = S.cards.find(x => x.l === +l); S.cards = S.cards.filter(x => x !== c);
  if (S.cardDef === c.l) S.cardDef = S.cards[0]?.l; S.cur.pcard = S.cards[0]?.l; S.md.c48 = null;
  if (location.hash.startsWith('#c48b') || !S.cards.length) go('c48', false); else rerender(); toast('Card removed', `${c.n} ending ${l}`, 'trash');
};
ACT.addCard = () => sheet('card', 'Add a card', `<div class="es-dlg">${esArt('card')}</div><p class="mut">Cards are entered in our payment partner's secure form, so BeaHub never sees your full number. This prototype does not open that form.</p>${btn('Got it', { full: true }).replace('<button', '<button data-close')}`);

// a transaction: its Order ID, what it was and when on the left; how much and its status on the right. It opens the receipt.
const payRow = ([id, what, d, st, v, kind, rc]) => lxRow({ go: 'c33', set: `rc=${rc}`, i: kind === 'Orders' ? 'bag' : kind === 'Gift cards' ? 'gift' : 'cal', t: id, d: `${what} · ${d.split(' · ')[0].split(', ')[1]}`, r: `<span class="py-r"><span class="py-a"><b>${money(v)}</b><small class="${st === 'Paid' ? 'ok' : 'warn'}">${st}</small></span>${ic('right', 16)}</span>` });
screen('c49', G4, 'Transactions', {
  nav: 'profile', title: 'Transactions', crumb: 'Profile',
  render: () => {
    const t = curT('pay', 'All');
    return `<div class="lx"><div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">By order ID</span><h1 style="font-size:34px">Transactions</h1></div>${seg(['All', 'Visits', 'Orders', 'Gift cards'], 'pay', 'All')}</div>
    ${D.payments.map(g => { const rows = g.rows.filter(r => t === 'All' || r[5] === t); return rows.length ? lxCard(g.m, `<div class="lx-list py-l">${rows.map(r => payRow(r)).join('')}</div>`) : ''; }).join('')}</div>`;
  }
});

// product gallery: three views of the same product photo (full, close-up, detail)
ACT.galView = (i, el) => { const g = el.closest('.lxp-gal'); g.dataset.v = i; g.querySelectorAll('.lxp-thumbs button').forEach((b, k) => { b.classList.toggle('on', k == i); b.setAttribute('aria-selected', k == i); }); g.querySelector('.lxp-count b').textContent = +i + 1; };
