// BOOKINGS & SHOP  C35–C49
const G4 = 'Bookings & shop';
const dateBlock = (d, m, dark) => `<div style="text-align:center;min-width:64px;border-radius:18px;padding:10px 12px;background:${dark ? 'var(--plum)' : 'var(--rsoft)'};color:${dark ? '#fff' : 'var(--rink)'}"><div class="serif" style="font-size:30px;line-height:1">${d}</div><div class="xs b">${m}</div></div>`;

screen('c35', G4, 'Bookings', {
  nav: 'bookings', back: false, title: 'Bookings',
  render: () => {
    const t = curT('bk', 'Active');
    const hist = [[28, 'MAR', 'Color Treatment', 'Emily R. · Downtown', '$132.04'], [12, 'FEB', 'Glow Facial', 'Priya S. · Downtown', '$107.35'], [24, 'JAN', 'Haircut & Blowdry', 'Emily R. · Downtown', '$73.45']];
    return `<div class="lx">
    <div class="between" style="flex-wrap:wrap;gap:12px"><div class="col" style="gap:4px"><span class="lx-ey">${t === 'Active' ? 'Upcoming' : 'Past visits'}</span><h1 style="font-size:34px">${t === 'Active' ? (S.booked ? 'Your next glow.' : 'Nothing booked yet.') : 'Your visit history'}</h1></div>
      <div class="row" style="gap:8px">${seg(['Active', 'History'], 'bk', 'Active')}${btn('Book a visit', { ic: 'plus', go: 'c21' })}</div></div>
    ${t === 'Active' ? (S.booked ? `${lxHero({ img: ART.service('Color'), go: 'c31', tall: true, eyebrow: 'April 2026 · In 4 days', pill: lxPill(S.checkedIn ? 'Checked in' : 'Confirmed', 'ok'), title: 'Color Treatment', sub: `Sat, 4 Apr · 10:00 AM – 11:30 AM with Emily R. at ${salon().name}.`,
        meta: `${lxM('wallet', 'Estimated total $135.60 · pay at the salon')}${lxM('shield', 'No charge now')}`,
        actions: `${btn('View', { go: 'c31', ar: true })}${btn('Check in', { k: 'lite', ic: 'qr', go: 'c32' })}` })}
      <div class="row" style="gap:10px;flex-wrap:wrap">${btn('Book another visit', { k: 'ghost', ic: 'plus', go: 'c21' })}</div>
      ${note('Check-in opens 2 hours before your visit.', 'clock')}` : lxCard('', empty('cal', 'No upcoming visits', 'Book your next appointment and it will appear here.', btn('Book now', { go: 'c21' }))))
      : lxCard('', `<div class="lx-list">${hist.map(([d, m, sv, w, pz]) => lxRow({ lead: `<span class="bk-svph" style="width:72px;height:72px">${ART.service(D.services.find(x => x.name === sv).cat)}<span class="bk-dt"><b>${d}</b>${m}</span></span>`, t: sv, d: `${w} · ${pz} · Completed`, r: `<span class="row" style="gap:6px;flex-wrap:wrap;justify-content:flex-end">${btn('Receipt', { k: 'ghost', sm: true, go: 'c33' })}${btn('Review', { k: 'ghost', sm: true, go: 'c34' })}${btn('Book again', { k: 'ink', sm: true, act: `bookSvc:${D.services.find(x => x.name === sv).id}` })}</span>` })).join('')}</div>`)}</div>`;
  }
});

screen('c36', G4, 'Shop', {
  nav: 'shop', back: false, title: 'Shop', crumb: 'Ships from Downtown',
  render: () => {
    const cat = curF('shop', 'All');
    const list = D.products.filter(p => cat === 'All' || p.cat === cat);
    return `<section class="sh-hero">
      <div class="sh-ht">${tag('Members only', 'gold')}<h1>Your birthday, your glow.</h1><p>A complimentary blowdry during your birthday month — plus 10% off the shop.</p>
        <div class="row" style="gap:10px;flex-wrap:wrap">${btn('Shop gifts', { k: 'ink', act: 'filter:shop:Gifts' })}${btn('Orders', { k: 'lite', ic: 'truck', go: 'c43' })}</div></div>
      <div class="sh-trio" aria-hidden="true">${['shampoo', 'oil', 'cream'].map((k, i) => `<span class="art float" style="animation-delay:${i * .6}s">${ART.product(k)}</span>`).join('')}</div></section>
    <label class="sbox" style="display:flex;width:100%">${ic('search', 18)}<input placeholder="Search products" data-go-focus="c37" aria-label="Search products"></label>
    <div class="between sh-bar">${chips(['All', 'Hair', 'Skin', 'Body', 'Tools', 'Gifts'], 'shop', 'All')}<button class="see" data-go="c37">All products${ic('right', 16)}</button></div>
    <section class="sec">${sech(cat === 'All' ? 'Bestsellers' : cat, 'c37')}<div class="g4">${list.slice(0, 4).map(prodCard).join('') || '<p class="mut">Nothing in this category yet.</p>'}</div></section>
    <section class="sec">${sech('New arrivals', 'c37')}<div class="g4">${D.products.slice(2, 6).map(prodCard).join('')}</div></section>
    <section class="sec">${sech('Offers', 'c19')}<div class="g2">${D.offers.slice(0, 2).map(offerCard).join('')}</div></section>
    ${note('Products ship from the Downtown salon. Points are earned after payment.', 'truck')}`;
  }
});

screen('c37', G4, 'All products', {
  nav: 'shop', title: 'All products',
  render: () => {
    const cat = curF('all', 'All'), sort = curF('psort', 'Popular');
    let list = D.products.filter(p => cat === 'All' || p.cat === cat);
    if (sort === 'Price') list = [...list].sort((a, b) => a.price - b.price);
    return `<div class="between"><label class="sbox" style="display:flex;width:min(420px,100%)">${ic('search', 18)}<input placeholder="Search products" aria-label="Search products"></label><div class="row" style="gap:10px"><span class="flabel row" style="gap:6px;margin:0">${ic('sort', 16)}Sort</span>${chips(['Popular', 'Price'], 'psort', 'Popular')}</div></div>
    ${chips(['All', 'Hair', 'Skin', 'Body', 'Tools', 'Gifts'], 'all', 'All')}<p class="mut sm">${list.length} products</p>
    <div class="g4">${list.map(prodCard).join('')}</div><div id="more" style="display:grid;justify-items:center">${btn('Load more', { k: 'ghost', act: 'more' })}</div>`;
  }
});
ACT.more = () => { const m = document.getElementById('more'); m.innerHTML = `<div class="g4" style="width:100%">${[0, 1, 2, 3].map(() => '<div class="col"><div class="sk" style="aspect-ratio:1"></div><div class="sk" style="height:14px;width:70%"></div><div class="sk" style="height:14px;width:40%"></div></div>').join('')}</div>`; later(() => { m.innerHTML = '<p class="mut sm">You have seen everything in the shop.</p>'; }, 1200); };

screen('c38', G4, 'Product', {
  nav: 'shop', title: 'Product',
  render: () => {
    const p = prd(S.cur.prod) || D.products[0], q = S.cur.q || 1, refill = S.cur.refill;
    return `<div class="split"><div class="sec">
      <div class="g2" style="align-items:center"><div class="art ihero sq" style="aspect-ratio:1;border-radius:28px">${ART.product(p.kind)}</div>
      <div class="col" style="gap:12px">${tag('In stock', 'ok')}<h1>${p.name}</h1><div class="row">${stars(p.rate, p.n + ' reviews')}<span class="mut">${p.size}</span></div><p class="lead">${p.desc}</p>
      <div class="field"><span class="flabel">Size</span><div class="chips"><button class="chip${!refill ? ' on' : ''}" data-act="refill:0">${p.size} · ${money(p.price)}</button>${p.kind === 'shampoo' ? `<button class="chip${refill ? ' on' : ''}" data-act="refill:1">Refill · $26.00</button>` : ''}</div></div></div></div>
      <div class="g2"><div class="card flat"><h3 style="margin-bottom:6px">How to use</h3><p class="mut">Massage into wet hair, leave for one minute, rinse. Follow with conditioner on the ends.</p></div>
      <div class="card tint"><div class="between" style="margin-bottom:6px">${stars('5.0')}<span class="mut sm">Maya T. · verified purchase</span></div><p class="serif" style="font-size:18px;line-height:1.35">“My hair feels lighter and still soft on day three. The scent is subtle.”</p></div></div>
      <section class="sec">${sech('Pairs well with', 'c37')}<div class="g4">${D.products.filter(x => x.id !== p.id).slice(0, 4).map(prodCard).join('')}</div></section>
    </div><aside class="side"><div class="card col" style="gap:16px"><span class="big-num" style="font-size:44px">${money(refill ? 26 : p.price)}</span><span class="mut sm">CAD · earn ${Math.floor((refill ? 26 : p.price) / 10)} points</span>
      <div class="between"><span class="flabel">Quantity</span><div class="qty"><button data-act="pq:-1" aria-label="Fewer">${ic('minus', 18)}</button><span>${q}</span><button data-act="pq:1" aria-label="More">${ic('plus', 18)}</button></div></div>
      ${btn('Add to bag', { full: true, ic: 'bag', act: `addq:${p.id}` })}${btn('Save for later', { full: true, k: 'ghost', ic: 'heart', act: 'toast:Saved|We will remind you when it is back on offer|heart' })}
      <hr class="hr">${note('Free pickup at Downtown. Standard delivery estimated 2–4 days.', 'truck')}</div></aside></div>`;
  }
});
ACT.refill = v => { S.cur.refill = +v; rerender(); };
ACT.pq = d => { S.cur.q = Math.max(1, Math.min(9, (S.cur.q || 1) + +d)); rerender(); };
ACT.addq = id => { S.bag[id] = (S.bag[id] || 0) + (S.cur.q || 1); S.cur.q = 1; toast('Added to your bag', prd(id).name, 'bag'); S.bagBump = true; rerender(); S.bagBump = false; };

function bagAside(cta, act, o = {}) {
  const T = bagTotals();
  return `<aside class="side"><div class="card col">${o.top || ''}${pr('Subtotal', money(T.sub))}${T.disc ? pr(`Voucher ${S.shopVoucher}`, money(-T.disc)) : ''}${pr(o.est ? 'Estimated shipping' : S.mode === 'pickup' ? 'Pickup' : 'Shipping', T.ship ? money(T.ship) : S.mode === 'pickup' || o.est ? 'Free pickup' : 'Free')}${pr('Estimated tax (13%)', money(T.tax))}${pr('Total', money(T.total), 'tot')}
    <div class="banner ok" style="padding:10px 14px;font-size:13px">${ic('crown', 18)}<span>You'll earn ${T.pts} points after payment.</span></div>${o.mid || ''}
    ${btn(cta, { full: true, act, ar: true, dis: !T.count, id: 'cta' })}${o.foot ? `<p class="xs mut">${o.foot}</p>` : ''}</div></aside>`;
}
screen('c39', G4, 'Your bag', {
  nav: 'shop', title: 'Your bag',
  render: () => {
    const T = bagTotals();
    if (!T.count) return `<div class="card">${empty('bag', 'Your bag is empty', 'Salon-favourite care, ready for pickup or delivery.', btn('Go to the shop', { go: 'c36' }))}</div>`;
    return `<div class="split"><div class="sec"><h1>Your bag <span class="mut serif" style="font-size:24px">· ${T.count} item${T.count > 1 ? 's' : ''}</span></h1>
      <div class="card" style="padding:6px 20px"><div class="list">${T.rows.map(({ p, q }) => `<div class="li v v3 vq"><span class="art" style="width:88px;height:88px;flex:none">${ART.product(p.kind)}</span><span class="t"><b style="font-size:16px">${p.name}</b><span>${p.size} · In stock</span><button class="link sm" style="justify-self:start" data-act="rm:${p.id}">Remove</button></span><div class="qty"><button data-act="bq:${p.id}:-1" aria-label="Fewer">${ic('minus', 18)}</button><span>${q}</span><button data-act="bq:${p.id}:1" aria-label="More">${ic('plus', 18)}</button></div><b class="vp" style="min-width:80px;text-align:right">${money(p.price * q)}</b></div>`).join('')}</div></div>
      <div class="card flat row"><input class="inp" id="bag-v" placeholder="Promo code" value="${S.shopVoucher || ''}" aria-label="Promo or voucher code">${btn(S.shopVoucher ? 'Remove' : 'Apply', { k: 'ghost', act: 'shopV' })}</div>
      ${note('Quantity is limited by stock. Shipping and tax are estimates until checkout.')}
    </div>${bagAside('Checkout', 'next:c40', { est: 1 })}</div>`;
  }
});
ACT.rm = id => { delete S.bag[id]; rerender(); toast('Removed from bag', prd(id).name, 'trash'); };
ACT.bq = a => { const [id, d] = a.split(':'); S.bag[id] = Math.max(0, Math.min(9, (S.bag[id] || 0) + +d)); if (!S.bag[id]) delete S.bag[id]; rerender(); };
ACT.shopV = () => { if (S.shopVoucher) { S.shopVoucher = null; rerender(); return; } const v = (document.getElementById('bag-v').value || '').trim().toUpperCase(); if (D.vouchers.some(x => x.code === v)) { S.shopVoucher = v; rerender(); toast('Voucher applied', v, 'tag'); } else { const i = document.getElementById('bag-v'); i.style.borderColor = 'var(--bad)'; toast('That code does not work', 'Try WELCOME10', 'alert'); } };

const cardLabel = { visa: 'Visa ending 4242 · default', mc: 'Mastercard ending 1881', gift: 'Gift card GC-8842-0192' };
screen('c40', G4, 'Checkout', {
  nav: 'shop', title: 'Checkout',
  render: () => (S.mode = curT('mode', 'Delivery') === 'Pickup' ? 'pickup' : 'delivery', '') + `<div class="split"><div class="sec"><h1>Checkout</h1>${seg(['Delivery', 'Pickup'], 'mode', S.mode === 'pickup' ? 'Pickup' : 'Delivery')}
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
  render: () => `<div class="split"><div class="sec"><h1>Choose payment method</h1>
    <div class="col">${opt((S.card || 'visa') === 'visa', 'Visa ending 4242', 'Expires 08/28 · default', 'card:visa', `<span class="ico">${ic('card')}</span>`)}${opt(S.card === 'mc', 'Mastercard ending 1881', 'Expires 02/27', 'card:mc', `<span class="ico">${ic('card')}</span>`)}${opt(S.card === 'gift', 'Gift card', 'GC-8842-0192 · $75.00 balance', 'card:gift', `<span class="ico gold">${ic('gift')}</span>`)}</div>
    ${btn('Add a new card', { k: 'ghost', ic: 'plus', go: 'c48' })}</div>
    <aside class="side"><div class="card col">${pr('Total', money(bagTotals().total), 'tot')}${btn('Use this method', { full: true, act: 'back' })}</div></aside></div>`
});
ACT.card = v => { S.card = v; rerender(); };

screen('c41', G4, 'Order placed', {
  nav: 'shop', title: 'Order placed', back: false,
  render: () => `<section class="card" style="position:relative;overflow:hidden;display:grid;justify-items:center;text-align:center;gap:14px;padding:48px 24px">
    ${succ()}
    <h1>Thank you, ${D.user.first}.</h1><p class="lead">Your order is pending salon confirmation.</p>
    <div class="card tint" style="text-align:left;width:min(480px,100%);display:grid;gap:8px"><div class="between"><b>Order ORD-003</b>${tag('Pending', 'warn')}</div><p class="mut">2 × Silk Repair Shampoo · 1 × Calm Hand Cream</p>${pr('Delivery', '<b>$92.66</b>')}</div>
    <div class="row">${btn('View order', { go: 'c42' })}${btn('Continue shopping', { k: 'ghost', go: 'c36' })}</div>
    <p class="xs mut">A confirmation has been sent to ${D.user.email}. Points are earned after payment clears.</p></section>`,
  mount: () => confetti(document.querySelector('.view .card'))
});

screen('c42', G4, 'Order details', {
  nav: 'shop', title: 'ORD-003', crumb: 'Orders',
  render: () => `<div class="split"><div class="sec">
    <div class="card dark row" style="background:var(--plum2)"><span class="ico" style="background:rgb(255 255 255/.1);color:#fff">${ic('clock')}</span><span style="flex:1;display:grid"><b>Waiting for the salon</b><span class="mut sm">The salon will confirm your order shortly. We'll keep you posted.</span></span>${tag('Pending', 'warn')}</div>
    <div class="card"><h3 style="margin-bottom:6px">Items</h3><div class="list">${[['sh', 2], ['hc', 1]].map(([id, q]) => `<div class="li v"><span class="art" style="width:64px;height:64px;flex:none">${ART.product(prd(id).kind)}</span><span class="t"><b>${q} × ${prd(id).name}</b><span>${prd(id).size}</span></span><b class="vp">${money(prd(id).price * q)}</b></div>`).join('')}</div>${pr('Total paid', '$92.66', 'tot')}</div>
    <div class="g2"><div class="card flat"><span class="eyebrow">Delivery</span><p style="margin-top:6px"><b>Sarah Johnson</b><br>88 Pacific Blvd<br>Vancouver, BC V6B 5A3</p>${btn('Track shipment', { k: 'ghost', sm: true, ic: 'truck', act: 'toast:Tracking opens once shipped|You will get a text with the link|truck' })}</div>
    <div class="card flat"><span class="eyebrow">Payment</span><p style="margin-top:6px"><b>Visa ending 4242</b><br>$92.66</p><p class="mut sm" style="margin-top:6px">You'll earn 8 points after delivery.</p></div></div>
    <div class="row" style="flex-wrap:wrap">${btn('Cancel order', { k: 'ghost', go: 'c44' })}${btn('Request refund', { k: 'ghost', go: 'c45' })}${btn('Write a product review', { k: 'soft', go: 'c46' })}</div>
  </div><aside class="side"><div class="card"><h3 style="margin-bottom:14px">Progress</h3><div class="timeline">${[['Pending', 'Order received'], ['Processing', 'Packed by the salon'], ['Delivering', '2–4 business days'], ['Completed', 'Review your products after delivery']].map(([t, d], k) => `<div class="tl ${k === 0 ? 'cur' : ''}"><span class="d"></span><div><b>${t}</b><p class="mut sm">${d}</p></div></div>`).join('')}</div></div></aside></div>`
});

screen('c43', G4, 'Orders', {
  nav: 'shop', title: 'Orders',
  render: () => {
    const t = curT('ord', 'All');
    const rows = D.orders.filter(o => t === 'All' || (t === 'Active' && o.st === 'Pending') || o.st === t);
    return `${seg(['All', 'Active', 'Completed', 'Cancelled'], 'ord', 'All')}
    ${rows.length ? [['APR', 'April 2026'], ['FEB', 'February 2026']].map(([m, ml]) => { const r2 = rows.filter(o => o.date[1] === m); return r2.length ? `<section class="sec"><span class="eyebrow">${ml}</span><div class="card" style="padding:6px 20px"><div class="list">${r2.map(o => `<button class="li v v3" data-go="c42">${dateBlock(o.date[0], o.date[1])}<span class="t"><b style="font-size:16px">${o.id} · ${o.n} items</b><span>Silk Repair Shampoo${o.n > 2 ? ' +1' : ''} · ${o.st === 'Completed' ? 'Delivered' : o.st}</span></span><b class="vp">${money(o.total)}</b>${tag(o.st, o.st === 'Pending' ? 'warn' : o.st === 'Cancelled' ? 'bad' : 'ok')}${ic('right', 18)}</button>`).join('')}</div></div></section>` : ''; }).join('')
        : `<div class="card">${empty('bag', 'No ' + t.toLowerCase() + ' orders', 'Orders you place in the shop will show here.', btn('Go to the shop', { k: 'soft', go: 'c36' }))}</div>`}`;
  }
});

const orderMini = `<div class="card row"><span class="art" style="width:64px;height:64px;flex:none">${ART.product('shampoo')}</span><span style="flex:1;display:grid"><span class="eyebrow">Order</span><b>ORD-003</b><span class="mut sm">2 × Silk Repair Shampoo · 1 × Calm Hand Cream · $92.66</span></span></div>`;
screen('c44', G4, 'Cancel order', {
  nav: 'shop', title: 'Cancel order', crumb: 'Orders',
  render: () => `<div class="split"><div class="sec"><h1>Cancel this order?</h1>${orderMini}
    <div class="col"><span class="flabel">Reason</span><div class="g2">${['Changed my mind', 'Ordered by mistake', 'Found better price', 'Other'].map(r => opt(curF('oc', 'Changed my mind') === r, r, '', `filter:oc:${r}`)).join('')}</div></div>
    ${field('Note (optional)', '', { id: 'oc-n', area: true, ph: 'Anything the salon should know?' })}${note("If you've already paid, the salon will process your refund after the order is cancelled.")}</div>
    <aside class="side"><div class="card col">${btn('Keep order', { full: true, k: 'ghost', act: 'back' })}${btn('Cancel order', { full: true, k: 'danger', act: 'ocDo' })}</div></aside></div>`
});
ACT.ocDo = () => { D.orders[0].st = 'Cancelled'; S.tab.ord = 'Cancelled'; go('c43'); toast('Order cancelled', 'ORD-003 · refund in 3–5 days', 'check'); };

screen('c45', G4, 'Refunds', {
  nav: 'shop', title: 'Request a refund', crumb: 'Orders',
  render: () => `<div class="split"><div class="sec"><div class="row">${tag('Eligible', 'ok')}<span class="mut">ORD-001 · delivered 14 Feb</span></div><h1>Request a refund</h1><p class="lead">Tell us what went wrong. The salon reviews the request and processes the refund if approved.</p>
    <div class="col"><span class="flabel">Reason</span><div class="g2">${['Product damaged', 'Not as described', 'Wrong item received', 'Other'].map(r => opt(curF('rf', 'Product damaged') === r, r, '', `filter:rf:${r}`)).join('')}</div></div>
    ${field('Tell us more', '', { id: 'rf-t', area: true, ph: 'A short note helps the salon resolve this faster.' })}${photos('Add photos (optional)')}</div>
    <aside class="side"><div class="card col">${note('The app creates the request; the salon executes the refund. The method follows the salon\'s policy.')}${btn('Submit request', { full: true, act: 'rfDo' })}</div></aside></div>`
});
ACT.rfDo = () => { go('c43'); toast('Refund requested', 'The salon will reply within 2 business days', 'refresh'); };

screen('c46', G4, 'Review product', {
  nav: 'shop', title: 'Review product', crumb: 'Orders',
  render: () => `<div class="split"><div class="sec"><div class="row"><span class="art" style="width:96px;height:96px;flex:none">${ART.product('shampoo')}</span><div class="col" style="gap:4px"><h1>Silk Repair Shampoo</h1><p class="mut">Delivered 14 Feb · ORD-001</p></div></div>
    <div class="card col" style="gap:20px">${rateBlock('prod')}<div class="field"><span class="flabel">What stood out?</span>${multi(['Great quality', 'As described', 'Fast delivery', 'Good value', 'Would buy again'], 'pr')}</div>${field('Tell us more (optional)', '', { id: 'pr-t', area: true, ph: 'How does it feel? Would you buy it again?' })}</div></div>
    <aside class="side"><div class="card col">${btn('Post review', { full: true, act: 'postP', dis: !S.rating.prod })}</div></aside></div>`
});
ACT.postP = () => { go('c43'); toast('Review posted', 'Thank you for your feedback.', 'star'); };

screen('c47', G4, 'Addresses', {
  nav: 'profile', title: 'Addresses', crumb: 'Profile',
  render: () => `<div class="between"><p class="mut">At least one address is required for delivery checkout.</p>${btn('Add address', { ic: 'plus', act: 'addAddr' })}</div>
    <div class="g2">${(S.addrs || [['Home', '88 Pacific Blvd', 'Vancouver, BC V6B 5A3', 1], ['Work', '1055 West Georgia St', 'Vancouver, BC V6E 3P3']]).map(([n, a, c, d], i) => `<article class="card" style="display:grid;gap:10px"><div class="between"><span class="row"><span class="ico rose">${ic(n === 'Home' ? 'home' : 'store')}</span><h3>${n}</h3></span>${d ? tag('Default', 'ok') : `<button class="link sm" data-act="defAddr:${i}">Make default</button>`}</div><p><b>Sarah Johnson</b><br>${a}<br>${c}</p><div class="row">${btn('Edit', { k: 'ghost', sm: true, ic: 'edit', act: 'addAddr' })}${btn('Delete', { k: 'ghost', sm: true, ic: 'trash', act: d ? 'toast:Choose another default first|Your default address cannot be deleted|alert' : `delAddr:${i}` })}</div></article>`).join('')}</div>`
});
S.addrs = [['Home', '88 Pacific Blvd', 'Vancouver, BC V6B 5A3', 1], ['Work', '1055 West Georgia St', 'Vancouver, BC V6E 3P3', 0]];
ACT.defAddr = i => { S.addrs.forEach((a, k) => a[3] = +(k == i)); rerender(); toast('Default address updated', S.addrs[i][0], 'pin'); };
ACT.delAddr = i => { S.addrs.splice(i, 1); rerender(); toast('Address deleted', '', 'trash'); };
ACT.addAddr = () => { const d = dialog(`<h2>Address</h2>${field('Label', 'Home', { id: 'ad-l' })}${field('Street', '', { id: 'ad-s', ac: 'street-address' })}<div class="g2">${field('City', 'Vancouver', { id: 'ad-c' })}${field('Postal code', '', { id: 'ad-p', ac: 'postal-code' })}</div><div class="row">${btn('Cancel', { k: 'ghost' }).replace('<button', '<button data-close')}${btn('Save address', { act: 'saveAddr' })}</div>`); };
ACT.saveAddr = () => { const s = document.getElementById('ad-s').value.trim(); if (!s) { document.getElementById('ad-s').focus(); return; } S.addrs.push([document.getElementById('ad-l').value || 'Other', s, `${document.getElementById('ad-c').value}, BC ${document.getElementById('ad-p').value}`, 0]); document.querySelector('.scrim').remove(); rerender(); toast('Address saved', s, 'pin'); };

const cardVis = (brand, last, exp, bg, def) => `<div class="gc" style="background:${bg}"><div class="between"><b>${brand}</b>${def ? '<span class="tag" style="background:rgb(255 255 255/.2);color:#fff">Default</span>' : ''}</div><div><div class="serif" style="font-size:24px;letter-spacing:.12em">•••• ${last}</div><div class="between" style="opacity:.85;font-size:13px"><span>Sarah Johnson</span><span>${exp}</span></div></div></div>`;
screen('c48', G4, 'Payment methods', {
  nav: 'profile', title: 'Payment methods', crumb: 'Profile',
  render: () => `<div class="between"><p class="mut">Only one default card. Removing it will ask you to choose another.</p>${btn('Add card', { ic: 'plus', act: 'addCard' })}</div>
    <div class="g3">${[['VISA', '4242', '08/28', 'var(--plum)', 1, 'Visa ending 4242', 'Expires 08/28 · default'], ['Mastercard', '1881', '02/27', '#5A3A57', 0, 'Mastercard ending 1881', 'Expires 02/27']].map(([b, l, e, bg, d, t, x]) => `<div class="col" style="gap:10px">${cardVis(b, l, e, bg, d)}<div class="between"><span style="display:grid"><b class="sm">${t}</b><span class="mut xs">${x}</span></span>${ibtn('edit', { act: 'toast:Card options|Make default or remove|card', aria: 'Card options' })}</div></div>`).join('')}<button class="card flat hov" style="display:grid;place-items:center;gap:8px;border-style:dashed;aspect-ratio:1.6" data-act="addCard"><span class="ico rose">${ic('plus')}</span><b>Add card</b></button></div>
    <div class="card" style="padding:6px 20px">${li('gift', 'Gift cards', 'Use a gift card at checkout · 2 active', ic('right', 18), { go: 'c57', tone: 'gold' })}</div>`
});
ACT.addCard = () => dialog(`<span class="ico rose" style="width:56px;height:56px;border-radius:18px">${ic('lock', 26)}</span><h2>Add a card</h2><p class="mut">Cards are entered in our payment partner's secure form, so BeaHub never sees your full number. This prototype does not open that form.</p><div class="row">${btn('Close', { k: 'ghost' }).replace('<button', '<button data-close')}</div>`);

screen('c49', G4, 'Payments & receipts', {
  nav: 'profile', title: 'Payments & receipts', crumb: 'Profile',
  render: () => {
    const t = curT('pay', 'All');
    return `${seg(['All', 'Appointments', 'Orders'], 'pay', 'All')}
    ${D.payments.map(g => { const rows = g.rows.filter(r => t === 'All' || r[5] === t); return rows.length ? `<section class="sec"><span class="eyebrow">${g.m}</span><div class="card" style="padding:6px 20px"><div class="list">${rows.map(([a, b, s, v, go2]) => `<button class="li v v3" data-go="${go2}"><span class="ico ${s === 'Paid' ? 'leaf' : ''}">${ic(a.includes('ORD') ? 'bag' : a.includes('Gift') ? 'gift' : 'receipt')}</span><span class="t"><b>${a}</b><span>${b}</span></span>${tag(s, s === 'Paid' ? 'ok' : 'warn')}<b class="vp" style="min-width:80px;text-align:right">${money(v)}</b>${ic('right', 18)}</button>`).join('')}</div></div></section>` : ''; }).join('')}
    ${note('Receipts are stored snapshots. Taxes are never recalculated.')}`;
  }
});
