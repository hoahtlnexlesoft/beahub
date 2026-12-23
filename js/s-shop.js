// BOOKINGS & SHOP  C35–C49
const G4 = 'Bookings & shop';
const dateBlock = (d, m, dark) => `<div style="text-align:center;min-width:64px;border-radius:18px;padding:10px 12px;background:${dark ? 'var(--plum)' : 'var(--rsoft)'};color:${dark ? '#fff' : 'var(--rink)'}"><div class="serif" style="font-size:30px;line-height:1">${d}</div><div class="xs b">${m}</div></div>`;

screen('c35', G4, 'Bookings', {
  nav: 'bookings', back: false, title: 'Bookings',
  render: () => {
    const t = curT('bk', 'Active');
    const hist = [[28, 'MAR', 'Color Treatment', 'Emily R. · Downtown', '$132.04'], [12, 'FEB', 'Glow Facial', 'Priya S. · Downtown', '$107.35'], [24, 'JAN', 'Haircut & Blowdry', 'Emily R. · Downtown', '$73.45']];
    return `<div class="lx">
    <div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">${t === 'Active' ? 'Upcoming' : 'Past visits'}</span><h1 style="font-size:34px">${t === 'Active' ? (S.booked ? 'Your next glow.' : 'Nothing booked yet.') : 'Your visit history'}</h1></div>
      <div class="row" style="gap:8px">${seg(['Active', 'History'], 'bk', 'Active')}${btn('Book a visit', { ic: 'plus', go: 'c21' })}</div></div>
    ${t === 'Active' ? (S.booked ? `${lxHero({ img: ART.service('Color'), go: 'c31', tall: true, eyebrow: 'April 2026 · In 4 days', pill: lxPill(S.checkedIn ? 'Checked in' : 'Confirmed', 'ok'), title: 'Color Treatment', sub: `Sat, 4 Apr · 10:00 AM – 11:30 AM with Emily R. at ${salon().name}.`,
        meta: `${lxM('wallet', 'Estimated total $135.60 · pay at the salon')}${lxM('shield', 'No charge now')}`,
        actions: `${btn('View', { go: 'c31', ar: true })}${btn('Check in', { k: 'lite', ic: 'qr', go: 'c32' })}` })}
      <div class="row" style="gap:10px;flex-wrap:wrap">${btn('Book another visit', { k: 'ghost', ic: 'plus', go: 'c21' })}</div>
      ${note('Check-in opens 2 hours before your visit.', 'clock')}` : lxCard('', empty('cal', 'No upcoming visits', 'Book your next appointment and it will appear here.', btn('Book now', { go: 'c21' }))))
      : lxCard('', `<div class="lx-list">${hist.map(([d, m, sv, w, pz]) => lxRow({ lead: `<span class="bk-svph" style="width:72px;height:72px">${ART.service(D.services.find(x => x.name === sv).cat)}<span class="bk-dt"><b>${d}</b>${m}</span></span>`, t: sv, d: `${w} · ${pz} · Completed`, r: `<span class="row" style="gap:6px;flex-wrap:wrap;justify-content:flex-end">${btn('Receipt', { k: 'ghost', sm: true, go: 'c33' })}${btn('Review', { k: 'ghost', sm: true, go: 'c34' })}${btn('Book again', { k: 'ink', sm: true, act: `bookSvc:${D.services.find(x => x.name === sv).id}` })}</span>` })).join('')}</div>`)}</div>`;
  }
});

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
    <div class="lx-earn">${ic('crown', 16)}<span>You'll earn <b>${T.pts} points</b> after payment.</span></div>${o.mid || ''}
    ${btn(cta, { full: true, act, ar: true, dis: !T.count, id: 'cta' })}${o.foot ? `<p class="xs mut" style="margin:0">${o.foot}</p>` : ''}</div></div></aside>`;
}
const orderMini = `<div class="lx-card bk-mini"><span class="bk-svph lxp-tile" style="width:84px;height:84px">${ART.product('shampoo')}</span><div class="lx-rt" style="gap:4px"><span class="lx-ey">Order · ORD-003</span><b style="font-family:var(--serif);font-size:22px;font-weight:500">2 × Silk Repair Shampoo</b><span>1 × Calm Hand Cream · $92.66</span></div></div>`;
const cardVis = (brand, last, exp, bg, def) => `<div class="gc lx-cc" style="background:${bg}"><div class="between"><b>${brand}</b>${def ? '<span class="lx-pill ok"><i></i>Default</span>' : ''}</div><span class="lx-chip-ic" aria-hidden="true"></span><div><div class="serif" style="font-size:24px;letter-spacing:.12em">•••• ${last}</div><div class="between" style="opacity:.85;font-size:13px"><span>Sarah Johnson</span><span>${exp}</span></div></div></div>`;
const lxTile = kind => `<span class="bk-svph lxp-tile">${ART.product(kind)}</span>`;

screen('c36', G4, 'Shop', {
  nav: 'shop', back: false, title: 'Shop', crumb: salonCrumb('Ships from '),
  render: () => {
    const cat = curF('shop', 'All');
    const list = D.products.filter(p => cat === 'All' || p.cat === cat);
    return `<div class="lx">
    ${lxHero({ cls: 'sh-promo', img: ART.scene(), eyebrow: 'Members only', pill: lxPill('Birthday month', 'gold'), title: 'Your birthday, your glow.', sub: 'A free blowdry and 10% off the shop, all month.', actions: `${btn('Shop gifts', { act: 'filter:shop:Gifts', ar: true })}${btn('Orders', { k: 'lite', ic: 'truck', go: 'c43' })}`,
      side: `<div class="lxp-float">${['shampoo', 'oil', 'cream'].map((k, i) => `<span class="art float" style="animation-delay:${i * .6}s">${ART.product(k)}</span>`).join('')}</div>` })}
    <label class="sbox" style="display:flex;width:100%">${ic('search', 18)}<input placeholder="Search products" data-go-focus="c37" aria-label="Search products"></label>
    <div class="between sh-bar">${chips(['All', 'Hair', 'Skin', 'Body', 'Tools', 'Gifts'], 'shop', 'All')}<button class="see" data-go="c37">All products${ic('right', 16)}</button></div>
    <section class="sec">${sech(cat === 'All' ? 'Bestsellers' : cat, 'c37')}<div class="lxp-grid">${list.slice(0, 4).map(p => lxProd(p)).join('') || '<p class="mut">Nothing in this category yet.</p>'}</div></section>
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
  nav: 'shop', title: 'All products',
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

screen('c38', G4, 'Product', {
  nav: 'shop', title: 'Product',
  mount: () => lxBarMount(),
  render: () => {
    const p = prd(S.cur.prod) || D.products[0], q = S.cur.q || 1, refill = S.cur.refill, price = refill ? 26 : p.price;
    return `<div class="lx"><div class="lxp-hero">
      <div class="lxp-gal" data-v="0"><div class="lxp-main">${ART.product(p.kind)}<span class="lx-pill ok lxp-stock"><i></i>In stock</span><span class="lxp-count"><b>1</b> / 3</span></div>
        <div class="lxp-thumbs" role="tablist" aria-label="Product views">${['Full view', 'Close-up', 'Detail'].map((l, i) => `<button class="${i ? '' : 'on'}" data-v="${i}" role="tab" aria-selected="${!i}" aria-label="${l}" data-act="galView:${i}">${ART.product(p.kind)}</button>`).join('')}</div></div>
      <div class="lxp-info"><span class="lx-ey">${p.cat} · ${p.size}</span><h1 class="bk-t">${p.name}</h1>
        <div class="row" style="gap:12px;flex-wrap:wrap">${stars(p.rate, p.n + ' reviews')}<span class="mut">${p.size}</span></div>
        <p class="lead" style="margin:0">${p.desc}</p>
        <div class="row" style="align-items:baseline;gap:10px"><span class="lx-big" style="color:var(--ink)">${money(price)}</span><span class="mut sm">CAD · earn ${Math.floor(price / 10)} points</span></div>
        <div class="field"><span class="flabel">Size</span><div class="lxp-sizes"><button class="${!refill ? 'on' : ''}" data-act="refill:0"><b>${p.size}</b><span>${money(p.price)}</span></button>${p.kind === 'shampoo' ? `<button class="${refill ? 'on' : ''}" data-act="refill:1"><b>Refill</b><span>$26.00</span></button>` : ''}</div></div>
        <div class="row" style="gap:10px"><div class="qty"><button data-act="pq:-1" aria-label="Fewer">${ic('minus', 18)}</button><span>${q}</span><button data-act="pq:1" aria-label="More">${ic('plus', 18)}</button></div>${btn('Add to bag', { ic: 'bag', act: `addq:${p.id}`, cls: 'grow' })}${ibtn('heart', { act: 'toast:Saved|We will remind you when it is back on offer|heart', aria: 'Save for later' })}</div>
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
    <div class="banner ok" style="padding:10px 14px;font-size:13px">${ic('crown', 18)}<span>You'll earn ${T.pts} points after payment.</span></div>${o.mid || ''}
    ${btn(cta, { full: true, act, ar: true, dis: !T.count, id: 'cta' })}${o.foot ? `<p class="xs mut">${o.foot}</p>` : ''}</div></aside>`;
}
screen('c39', G4, 'Your bag', {
  nav: 'shop', title: 'Your bag',
  render: () => {
    const T = bagTotals();
    if (!T.count) return lxCard('', empty('bag', 'Your bag is empty', 'Salon-favourite care, ready for pickup or delivery.', btn('Go to the shop', { go: 'c36' })));
    return `<div class="split"><div class="lx"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">${T.count} item${T.count > 1 ? 's' : ''}</span><h1 style="font-size:34px">Your bag</h1></div>
      ${lxCard('', `<div class="lx-list">${T.rows.map(({ p, q }) => lxRow({ cls: 'lxb-row', lead: lxTile(p.kind), t: p.name, d: `${p.size} · In stock · <button class="link sm" data-act="rm:${p.id}">Remove</button>`, r: `<span class="row" style="gap:14px"><div class="qty"><button data-act="bq:${p.id}:-1" aria-label="Fewer">${ic('minus', 18)}</button><span>${q}</span><button data-act="bq:${p.id}:1" aria-label="More">${ic('plus', 18)}</button></div><b style="min-width:72px;text-align:right">${money(p.price * q)}</b></span>` })).join('')}</div>`)}
      ${(() => { const vs = D.vouchers.filter(v => ['SHOP5', 'WELCOME10', 'BDAY15'].includes(v.code)), on = S.shopVoucher;
        return lxCard('Vouchers', `<div class="vc-list">${vs.filter(v => !on || v.code === on).map(v => { const sel = v.code === on, big = v.pct ? v.pct + '%' : '$' + v.amt; return `<button class="vc${sel ? ' on' : ''}" data-act="shopPick:${v.code}" aria-pressed="${sel}"><span class="vc-v"><b>${big}</b><small>off</small></span><span class="vc-b"><b>${v.title}</b><span class="vc-code">${v.code}</span><small>${sel ? 'Applied · saves ' + money(T.disc) : v.exp}</small></span><span class="vc-ck">${sel ? ic('check', 14) : ''}</span></button>`; }).join('')}</div>
        ${on ? `<button class="vc-more" data-act="shopPick:${on}">Remove voucher</button>` : `<label class="vc-in">${ic('tag', 18)}<input id="bag-v" placeholder="Have a code? Enter it here" aria-label="Voucher code" autocapitalize="characters" autocomplete="off"><button type="button" data-act="shopV">Apply</button></label>`}`, { right: on ? '' : `<span class="vc-n">${vs.length} available</span>` }); })()}
      ${note('Quantity is limited by stock. Shipping and tax are estimates until checkout.')}
    </div>${bagAside('Checkout', 'next:c40', { est: 1 })}</div>`;
  }
});
ACT.rm = id => { delete S.bag[id]; rerender(); toast('Removed from bag', prd(id).name, 'trash'); };
ACT.bq = a => { const [id, d] = a.split(':'); S.bag[id] = Math.max(0, Math.min(9, (S.bag[id] || 0) + +d)); if (!S.bag[id]) delete S.bag[id]; rerender(); };
ACT.shopPick = c => { S.shopVoucher = S.shopVoucher === c ? null : c; rerender(); if (S.shopVoucher) toast('Voucher applied', c, 'tag'); };
ACT.shopV = () => { if (S.shopVoucher) { S.shopVoucher = null; rerender(); return; } const v = (document.getElementById('bag-v').value || '').trim().toUpperCase(); if (D.vouchers.some(x => x.code === v)) { S.shopVoucher = v; rerender(); toast('Voucher applied', v, 'tag'); } else { const i = document.getElementById('bag-v'); i.style.borderColor = 'var(--bad)'; toast('That code does not work', 'Try WELCOME10', 'alert'); } };

const cardLabel = { visa: 'Visa ending 4242 · default', mc: 'Mastercard ending 1881', gift: 'Gift card GC-8842-0192' };
screen('c40', G4, 'Checkout', {
  nav: 'shop', title: 'Checkout',
  render: () => (S.mode = curT('mode', 'Delivery') === 'Pickup' ? 'pickup' : 'delivery', '') + `<div class="split"><div class="lx lx-co"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Secure checkout</span><h1 style="font-size:34px">Checkout</h1></div>${seg(['Delivery', 'Pickup'], 'mode', S.mode === 'pickup' ? 'Pickup' : 'Delivery')}
    ${S.mode === 'pickup' ? `<div class="card row"><span class="ico rose">${ic('store')}</span><span style="flex:1;display:grid"><b>Pick up at ${salon().name}</b><span class="mut sm">${salon().addr} · ready in 2 hours</span></span>${tag('Free', 'ok')}</div>`
      : `<div class="card row"><span class="ico rose">${ic('pin')}</span><span style="flex:1;display:grid"><span class="eyebrow">Ship to</span><b>Sarah Johnson · Home</b><span class="mut sm">88 Pacific Blvd, Vancouver, BC V6B 5A3</span></span>${btn('Edit', { k: 'ghost', sm: true, go: 'c47' })}</div>
      <div class="col"><span class="flabel">Shipping</span><div class="g2">${opt(S.ship === 'std', 'Standard', '2–4 business days · Free', 'ship:std')}${opt(S.ship === 'exp', 'Express', 'Next business day · $12.00', 'ship:exp')}</div></div>`}
    <button class="card flat hov row" data-go="c40a" style="text-align:left"><span class="ico">${ic('card')}</span><span style="flex:1;display:grid"><span class="eyebrow">Payment</span><b>${S.card === 'gift' ? 'Gift card' : 'Credit or debit card'}</b><span class="mut sm">${cardLabel[S.card || 'visa']}</span></span><span class="link sm">Change</span></button>
    <div class="card flat col" style="gap:12px"><span class="eyebrow">Offers</span><div class="row" style="gap:10px"><input class="inp" id="bag-v" placeholder="Promo or voucher" value="${S.shopVoucher || ''}" aria-label="Promo or voucher" style="flex:1">${btn(S.shopVoucher ? 'Remove' : 'Apply', { k: 'ghost', act: 'shopV' })}</div>${S.shopVoucher ? '' : `<button class="chip" data-act="shopQ:WELCOME10" style="justify-self:start">${ic('tag', 16)}WELCOME10 · 10% off</button>`}</div>
    ${check('terms', true, 'I agree to the terms of sale and return policy.')}
    ${note('Charged in CAD. Payment does not advance your order. It stays pending until the salon confirms.')}
  </div>${bagAside('Place order & pay', 'place', { foot: 'Payment does not advance your order. It stays pending until the salon confirms.' })}</div>`,
  mount: () => document.getElementById('terms').addEventListener('change', e => document.getElementById('cta').disabled = !e.target.checked)
});
ACT.shopQ = c => { S.shopVoucher = c; rerender(); toast('Voucher applied', `${c} · 10% off`, 'tag'); };
ACT.ship = v => { S.ship = v; rerender(); };
ACT.place = (_, el) => { el.innerHTML = '<span class="spin"></span>Placing order…'; el.disabled = true; later(() => { S.lastOrder = bagTotals(); S.bag = {}; go('c41'); }, 1300); };

screen('c40a', G4, 'Choose payment method · shop', {
  nav: 'shop', title: 'Payment method',
  render: () => `<div class="split"><div class="lx"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Payment</span><h1 style="font-size:34px">Choose payment method</h1></div>
    <div class="lx-g2">${[['visa', 'VISA', '4242', '08/28', 'linear-gradient(135deg,#3A2338,#1E121F)', 1], ['mc', 'Mastercard', '1881', '02/27', 'linear-gradient(135deg,#B89A6E,#7A5E3A)', 0]].map(([k, b, l, e, bg, d]) => `<button class="lx-ccpick${(S.card || 'visa') === k ? ' on' : ''}" data-act="card:${k}">${cardVis(b, l, e, bg, d)}<span class="row" style="gap:10px"><span class="rd"></span><b class="sm">${b === 'VISA' ? 'Visa' : b} ending ${l}</b><span class="mut xs">Expires ${e}</span></span></button>`).join('')}</div>
    <div class="col">${opt(S.card === 'gift', 'Gift card', 'GC-8842-0192 · $75.00 balance', 'card:gift', lxIc('gift'))}</div>
    <button class="addnew" data-go="c48"><span class="addnew-i">${ic('plus', 20)}</span><span class="bk-in"><b>Add a new card</b><small>Visa, Mastercard, Amex or Apple Pay</small></span>${ic('right', 16)}</button></div>
    <aside class="side"><div class="lx-card">${pr('Total', money(bagTotals().total), 'tot')}${btn('Use this method', { full: true, act: 'back' })}</div></aside></div>`
});
ACT.card = v => { S.card = v; rerender(); };

screen('c41', G4, 'Order placed', {
  nav: 'shop', title: 'Order placed', back: false,
  render: () => `<div class="lx"><section class="bk-done">
    <div class="bk-dl">${succ()}<span class="lx-ey">Order placed</span><h1 class="bk-t">Thank you, ${D.user.first}.</h1><p class="lead" style="margin:0">Your order is pending salon confirmation.</p>
      <div class="row" style="gap:10px;flex-wrap:wrap;justify-content:center">${btn('View order', { go: 'c42', ar: true })}${btn('Continue shopping', { k: 'ghost', go: 'c36' })}</div></div>
    <div class="bk-tk"><div class="bk-tkph lxp-tkph">${['shampoo', 'cream'].map(k => `<span>${ART.product(k)}</span>`).join('')}<span class="lx-pill" style="position:absolute;top:14px;right:14px;background:rgb(30 18 30/.5)"><i style="background:#E9CD7E"></i>Pending</span></div>
      <div class="bk-tkb"><span class="lx-ey">Order ORD-003</span><h2>2 × Silk Repair Shampoo<br>1 × Calm Hand Cream</h2>
        <div class="bk-tkg"><span><small>Delivery</small><b>2–4 business days</b></span><span><small>Total</small><b>$92.66</b></span></div>
        <p class="xs mut" style="margin:0">A confirmation has been sent to ${D.user.email}. Points are earned after payment clears.</p></div></div>
  </section></div>`,
  mount: () => confetti(document.querySelector('.view .bk-done'))
});

screen('c42', G4, 'Order details', {
  nav: 'shop', title: 'ORD-003', crumb: 'Orders',
  render: () => `<div class="lx">
    ${lxHero({ img: ART.scene(), eyebrow: 'Order ORD-003 · 6 Apr', pill: lxPill('Pending', 'gold'), title: 'Waiting for the salon', sub: "The salon will confirm your order shortly. We'll keep you posted.",
      actions: `${btn('Track shipment', { ic: 'truck', act: 'toast:Tracking opens once shipped|You will get a text with the link|truck' })}${btn('Cancel order', { k: 'lite', go: 'c44' })}` })}
    <ol class="lx-track">${[['Pending', 'Order received'], ['Processing', 'Packed by the salon'], ['Delivering', '2–4 business days'], ['Completed', 'Review your products after delivery']].map(([t, d], k) => `<li class="${k === 0 ? 'cur' : ''}"><span>${k === 0 ? ic('clock', 14) : ''}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
    <div class="split"><div class="lx">
      ${lxCard('Items', `<div class="lx-list">${[['sh', 2], ['hc', 1]].map(([id, q]) => lxRow({ lead: lxTile(prd(id).kind), t: `${q} × ${prd(id).name}`, d: prd(id).size, r: `<b>${money(prd(id).price * q)}</b>` })).join('')}</div>${pr('Total paid', '$92.66', 'tot')}`)}
      <div class="lx-g2">${lxCard('Delivery', `<p style="margin:0"><b>Sarah Johnson</b><br>88 Pacific Blvd<br>Vancouver, BC V6B 5A3</p>`)}${lxCard('Payment', `<p style="margin:0"><b>Visa ending 4242</b><br>$92.66</p><p class="mut sm" style="margin:0">You'll earn 8 points after delivery.</p>`)}</div>
    </div><aside>${lxCard('Need help?', `<div class="lx-list">${lxRow({ i: 'x', t: 'Cancel order', d: 'Before the salon ships it', go: 'c44' })}${lxRow({ i: 'refresh', t: 'Request refund', d: 'After delivery', go: 'c45' })}${lxRow({ i: 'star', t: 'Write a product review', d: 'Help others choose', go: 'c46' })}</div>`)}</aside></div></div>`
});

screen('c43', G4, 'Orders', {
  nav: 'shop', title: 'Orders',
  render: () => {
    const t = curT('ord', 'All');
    const rows = D.orders.filter(o => t === 'All' || (t === 'Active' && o.st === 'Pending') || o.st === t);
    return `<div class="lx"><div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Shop</span><h1 style="font-size:34px">Your orders</h1></div>${seg(['All', 'Active', 'Completed', 'Cancelled'], 'ord', 'All')}</div>
    ${rows.length ? [['APR', 'April 2026'], ['FEB', 'February 2026']].map(([m, ml]) => { const r2 = rows.filter(o => o.date[1] === m); return r2.length ? lxCard(ml, `<div class="lx-list">${r2.map(o => lxRow({ go: 'c42', lead: `<span class="bk-svph lxp-tile" style="width:72px;height:72px">${ART.product('shampoo')}<span class="bk-dt"><b>${o.date[0]}</b>${o.date[1]}</span></span>`, t: `${o.id} · ${o.n} items`, d: `Silk Repair Shampoo${o.n > 2 ? ' +1' : ''} · ${o.st === 'Completed' ? 'Delivered' : o.st}`, r: `<span class="row" style="gap:12px"><b>${money(o.total)}</b>${tag(o.st, o.st === 'Pending' ? 'warn' : o.st === 'Cancelled' ? 'bad' : 'ok')}<span class="lx-chev">${ic('right', 16)}</span></span>` })).join('')}</div>`) : ''; }).join('')
      : lxCard('', empty('bag', 'No ' + t.toLowerCase() + ' orders', 'Orders you place in the shop will show here.', btn('Go to the shop', { k: 'soft', go: 'c36' })))}</div>`;
  }
});

const orderMiniOld = `<div class="card row"><span class="art" style="width:64px;height:64px;flex:none">${ART.product('shampoo')}</span><span style="flex:1;display:grid"><span class="eyebrow">Order</span><b>ORD-003</b><span class="mut sm">2 × Silk Repair Shampoo · 1 × Calm Hand Cream · $92.66</span></span></div>`;
screen('c44', G4, 'Cancel order', {
  nav: 'shop', title: 'Cancel order', crumb: 'Orders',
  render: () => `<div class="split"><div class="lx"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Orders</span><h1 style="font-size:34px">Cancel this order?</h1></div>${orderMini}
    <div class="col"><span class="flabel">Reason</span><div class="g2">${['Changed my mind', 'Ordered by mistake', 'Found better price', 'Other'].map(r => opt(curF('oc', 'Changed my mind') === r, r, '', `filter:oc:${r}`)).join('')}</div></div>
    ${field('Note (optional)', '', { id: 'oc-n', area: true, ph: 'Anything the salon should know?' })}${note("If you've already paid, the salon will process your refund after the order is cancelled.")}</div>
    <aside class="side"><div class="lx-card">${btn('Keep order', { full: true, k: 'ghost', act: 'back' })}${btn('Cancel order', { full: true, k: 'danger', act: 'ocDo' })}</div></aside></div>`
});
ACT.ocDo = () => { D.orders[0].st = 'Cancelled'; S.tab.ord = 'Cancelled'; go('c43'); toast('Order cancelled', 'ORD-003 · refund in 3–5 days', 'check'); };

screen('c45', G4, 'Refunds', {
  nav: 'shop', title: 'Request a refund', crumb: 'Orders',
  render: () => `<div class="split"><div class="lx"><div class="lx-card bk-mini">${lxTile('shampoo')}<div class="lx-rt" style="gap:4px"><span class="row" style="gap:8px">${tag('Eligible', 'ok')}<span class="lx-ey">ORD-001 · delivered 14 Feb</span></span><b style="font-family:var(--serif);font-size:22px;font-weight:500">2 × Silk Repair Shampoo</b></div></div><h1 style="font-size:34px">Request a refund</h1><p class="lead">Tell us what went wrong. The salon reviews the request and processes the refund if approved.</p>
    <div class="col"><span class="flabel">Reason</span><div class="g2">${['Product damaged', 'Not as described', 'Wrong item received', 'Other'].map(r => opt(curF('rf', 'Product damaged') === r, r, '', `filter:rf:${r}`)).join('')}</div></div>
    ${field('Tell us more', '', { id: 'rf-t', area: true, ph: 'A short note helps the salon resolve this faster.' })}${photos('Add photos (optional)')}</div>
    <aside class="side"><div class="lx-card">${note('The app creates the request; the salon executes the refund. The method follows the salon\'s policy.')}${btn('Submit request', { full: true, act: 'rfDo' })}</div></aside></div>`
});
ACT.rfDo = () => { go('c43'); toast('Refund requested', 'The salon will reply within 2 business days', 'refresh'); };

screen('c46', G4, 'Review product', {
  nav: 'shop', title: 'Review product', crumb: 'Orders',
  render: () => `<div class="split"><div class="lx"><div class="lx-card bk-mini">${lxTile('shampoo')}<div class="lx-rt" style="gap:4px"><span class="lx-ey">Delivered 14 Feb · ORD-001</span><b style="font-family:var(--serif);font-size:26px;font-weight:500">Silk Repair Shampoo</b></div></div>
    <div class="card col" style="gap:20px">${rateBlock('prod')}<div class="field"><span class="flabel">What stood out?</span>${multi(['Great quality', 'As described', 'Fast delivery', 'Good value', 'Would buy again'], 'pr')}</div>${field('Tell us more (optional)', '', { id: 'pr-t', area: true, ph: 'How does it feel? Would you buy it again?' })}</div></div>
    <aside class="side"><div class="lx-card">${btn('Post review', { full: true, act: 'postP', dis: !S.rating.prod })}</div></aside></div>`
});
ACT.postP = () => { go('c43'); toast('Review posted', 'Thank you for your feedback.', 'star'); };

screen('c47', G4, 'Addresses', {
  nav: 'profile', title: 'Addresses', crumb: 'Profile',
  render: () => `<div class="lx"><div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Delivery</span><h1 style="font-size:34px">Addresses</h1></div>${btn('Add address', { ic: 'plus', act: 'addAddr' })}</div>
    <p class="mut" style="margin:-8px 0 0">At least one address is required for delivery checkout.</p>
    <div class="lx-g2">${S.addrs.map(([n, a, c, d], i) => `<article class="lx-card lx-addr"><div class="lx-addrmap">${lxMap(n)}</div><div class="between">${lxRow({ i: n === 'Home' ? 'home' : 'store', t: n, d: 'Sarah Johnson', r: '' })}${d ? lxPill('Default', 'ok').replace('lx-pill', 'lx-pill lt') : `<button class="link sm" data-act="defAddr:${i}">Make default</button>`}</div><p style="margin:0">${a}<br>${c}</p><div class="row">${btn('Edit', { k: 'ghost', sm: true, ic: 'edit', act: 'addAddr' })}${btn('Delete', { k: 'ghost', sm: true, ic: 'trash', act: d ? 'toast:Choose another default first|Your default address cannot be deleted|alert' : `delAddr:${i}` })}</div></article>`).join('')}</div></div>`
});
S.addrs = [['Home', '88 Pacific Blvd', 'Vancouver, BC V6B 5A3', 1], ['Work', '1055 West Georgia St', 'Vancouver, BC V6E 3P3', 0]];
ACT.defAddr = i => { S.addrs.forEach((a, k) => a[3] = +(k == i)); rerender(); toast('Default address updated', S.addrs[i][0], 'pin'); };
ACT.delAddr = i => { S.addrs.splice(i, 1); rerender(); toast('Address deleted', '', 'trash'); };
ACT.addAddr = () => { const d = dialog(`<h2>Address</h2>${field('Label', 'Home', { id: 'ad-l' })}${field('Street', '', { id: 'ad-s', ac: 'street-address' })}<div class="g2">${field('City', 'Vancouver', { id: 'ad-c' })}${field('Postal code', '', { id: 'ad-p', ac: 'postal-code' })}</div><div class="row">${btn('Cancel', { k: 'ghost' }).replace('<button', '<button data-close')}${btn('Save address', { act: 'saveAddr' })}</div>`); };
ACT.saveAddr = () => { const s = document.getElementById('ad-s').value.trim(); if (!s) { document.getElementById('ad-s').focus(); return; } S.addrs.push([document.getElementById('ad-l').value || 'Other', s, `${document.getElementById('ad-c').value}, BC ${document.getElementById('ad-p').value}`, 0]); document.querySelector('.scrim').remove(); rerender(); toast('Address saved', s, 'pin'); };

const cardVisOld = (brand, last, exp, bg, def) => `<div class="gc" style="background:${bg}"><div class="between"><b>${brand}</b>${def ? '<span class="tag" style="background:rgb(255 255 255/.2);color:#fff">Default</span>' : ''}</div><div><div class="serif" style="font-size:24px;letter-spacing:.12em">•••• ${last}</div><div class="between" style="opacity:.85;font-size:13px"><span>Sarah Johnson</span><span>${exp}</span></div></div></div>`;
screen('c48', G4, 'Payment methods', {
  nav: 'profile', title: 'Payment methods', crumb: 'Profile',
  render: () => `<div class="lx"><div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Wallet</span><h1 style="font-size:34px">Payment methods</h1></div>${btn('Add card', { ic: 'plus', act: 'addCard' })}</div>
    <p class="mut" style="margin:-8px 0 0">Only one default card. Removing it will ask you to choose another.</p>
    <div class="lx-g3">${[['VISA', '4242', '08/28', 'linear-gradient(135deg,#3A2338,#1E121F)', 1, 'Visa ending 4242', 'Expires 08/28 · default'], ['Mastercard', '1881', '02/27', 'linear-gradient(135deg,#B89A6E,#7A5E3A)', 0, 'Mastercard ending 1881', 'Expires 02/27']].map(([b, l, e, bg, d, t, x]) => `<div class="col" style="gap:10px">${cardVis(b, l, e, bg, d)}<div class="between"><span style="display:grid"><b class="sm">${t}</b><span class="mut xs">${x}</span></span>${ibtn('edit', { act: 'toast:Card options|Make default or remove|card', aria: 'Card options' })}</div></div>`).join('')}<button class="lx-addcard" data-act="addCard">${lxIc('plus')}<b>Add card</b><span class="mut xs">Secure form by our payment partner</span></button></div>
    ${lxCard('', lxRow({ i: 'gift', t: 'Gift cards', d: 'Use a gift card at checkout · 2 active', go: 'c57' }))}</div>`
});
ACT.addCard = () => dialog(`<span class="ico rose" style="width:56px;height:56px;border-radius:18px">${ic('lock', 26)}</span><h2>Add a card</h2><p class="mut">Cards are entered in our payment partner's secure form, so BeaHub never sees your full number. This prototype does not open that form.</p><div class="row">${btn('Close', { k: 'ghost' }).replace('<button', '<button data-close')}</div>`);

screen('c49', G4, 'Payments & receipts', {
  nav: 'profile', title: 'Payments & receipts', crumb: 'Profile',
  render: () => {
    const t = curT('pay', 'All');
    return `<div class="lx"><div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">All transactions</span><h1 style="font-size:34px">Payments & receipts</h1></div>${seg(['All', 'Appointments', 'Orders'], 'pay', 'All')}</div>
    ${lxFacts([['wallet', 'Spent this year', '$392.00'], ['receipt', 'Receipts', '4 stored'], ['crown', 'Points earned', '+22']])}
    ${D.payments.map(g => { const rows = g.rows.filter(r => t === 'All' || r[5] === t); return rows.length ? lxCard(g.m, `<div class="lx-list">${rows.map(([a, b, st, v, go2]) => lxRow({ go: go2, i: a.includes('ORD') ? 'bag' : a.includes('Gift') ? 'gift' : 'receipt', t: a, d: b, r: `<span class="row" style="gap:12px">${tag(st, st === 'Paid' ? 'ok' : 'warn')}<b style="min-width:76px;text-align:right">${money(v)}</b><span class="lx-chev">${ic('right', 16)}</span></span>` })).join('')}</div>`) : ''; }).join('')}
    ${note('Receipts are stored snapshots. Taxes are never recalculated.')}</div>`;
  }
});

// product gallery: three views of the same product photo (full, close-up, detail)
ACT.galView = (i, el) => { const g = el.closest('.lxp-gal'); g.dataset.v = i; g.querySelectorAll('.lxp-thumbs button').forEach((b, k) => { b.classList.toggle('on', k == i); b.setAttribute('aria-selected', k == i); }); g.querySelector('.lxp-count b').textContent = +i + 1; };
