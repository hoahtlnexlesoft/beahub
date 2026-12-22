// BOOKING  C21–C34
const G3 = 'Booking';
const STEPS = ['Services', 'Specialist', 'Time', 'Details', 'Review'];
const bookHead = (n, t, d) => `<div class="col" style="gap:14px"><div class="steps" aria-label="Step ${n} of 5">${STEPS.map((_, k) => `<i class="${k < n ? 'on' : ''}"></i>`).join('')}</div>
  <div class="row xs mut" style="justify-content:space-between">${STEPS.map((s, k) => `<span style="${k === n - 1 ? 'color:var(--rink);font-weight:800' : ''}">${s}</span>`).join('')}</div>
  <div class="col" style="gap:6px;margin-top:6px"><h1>${t}</h1>${d ? `<p class="lead">${d}</p>` : ''}</div></div>`;
const staffLabel = () => S.book.staff === 'any' ? 'Any staff' : stf(S.book.staff)?.name || 'Any staff';
function bookAside(cta, act, o = {}) {
  const T = bookTotals(), st = S.book.staff === 'any' ? null : stf(S.book.staff);
  return `<aside class="side"><div class="card" style="display:grid;gap:14px">
    <div class="between"><span class="eyebrow">Your visit</span>${tag(salon().name)}</div>
    ${T.items.length ? `<div class="list">${T.items.map(s => `<div class="li" style="padding:10px 0"><span class="art" style="width:52px;height:46px;flex:none">${ART.service(s.cat)}</span><span class="t"><b>${s.name}</b><span>${s.min} min</span></span><b>${money(s.price)}</b></div>`).join('')}</div>` : `<p class="mut sm">No services yet.</p>`}
    <div class="col" style="gap:10px">
      <div class="row">${st ? av(st, 36) : `<span class="ico rose" style="width:36px;height:36px;border-radius:50%">${ic('spark', 16)}</span>`}<span class="t" style="display:grid"><b class="sm">${staffLabel()}</b><span class="xs mut">${st ? st.role : 'Best available match'}</span></span></div>
      <div class="row sm">${`<span class="ico" style="width:36px;height:36px">${ic('cal', 16)}</span>`}<b>${o.noTime ? 'Pick a time' : when()}</b></div>
    </div>
    <hr class="hr">
    ${pr('Subtotal', money(T.sub))}${T.disc ? pr('Discounts', money(-T.disc)) : ''}${pr('Estimated tax (13%)', money(T.tax))}${pr('Estimated total', money(T.total), 'tot')}
    <p class="xs mut">${T.min} min · pay at the salon. Tip and surcharges are added at checkout.</p>
    ${cta ? btn(cta, { full: true, act, ar: true, dis: o.dis, id: 'cta' }) : ''}
  </div></aside>`;
}

screen('c21', G3, 'Your services', {
  nav: 'bookings', title: 'Book a visit', crumb: 'Booking · ' + 'Downtown',
  render: () => {
    const has = S.book.items.length;
    return `<div class="split"><div class="sec">${bookHead(1, has ? 'Your services' : 'Choose a service to get started', has ? 'Add or remove services. One specialist can do them back to back.' : 'Pick a service, add it here, then choose your specialist and time.')}
      ${has ? '' : `<div class="card tint">${empty('scissors', 'Nothing added yet', 'Browse services or tap + below to start your booking.', btn('Browse services', { k: 'soft', go: 'c13' }))}</div>`}
      ${chips(['All', ...D.cats], 'bk', 'All')}
      <div class="card" style="padding:6px 18px"><div class="list">${D.services.filter(s => curF('bk', 'All') === 'All' || s.cat === curF('bk')).map(s => { const on = S.book.items.includes(s.id); return `<div class="li v vb"><span class="art" style="width:76px;height:64px;flex:none">${ART.service(s.cat)}</span><span class="t"><b style="font-size:16px">${s.name}</b><span><i class="mx">${s.cat} · </i>${s.min} min · ★ ${s.rate}</span></span><b class="vp">${money(s.price)}</b><button class="ibtn" style="${on ? 'background:var(--rose);color:#fff;border-color:var(--rose)' : ''}" data-act="toggleSvc:${s.id}" aria-pressed="${on}" aria-label="${on ? 'Remove' : 'Add'} ${esc(s.name)}">${ic(on ? 'check' : 'plus')}</button></div>`; }).join('')}</div></div>
      <button class="card flat hov row" data-go="c15" style="text-align:left"><span class="art" style="width:76px;height:64px;flex:none">${ART.service('Combo')}</span><span class="t" style="flex:1;display:grid"><b>Prefer a combo?</b><span class="mut sm">Cut, colour & glow · 135 min · save $10</span></span>${ic('right')}</button>
    </div>${bookAside('Choose specialist', 'next:c22', { dis: !has, noTime: true })}</div>`;
  }
});
ACT.toggleSvc = id => { const i = S.book.items.indexOf(id); i < 0 ? S.book.items.push(id) : S.book.items.splice(i, 1); rerender(); };
ACT.next = id => go(id);

screen('c22', G3, 'Choose specialist', {
  nav: 'bookings', title: 'Book a visit', crumb: 'Booking',
  render: () => {
    const cats = S.book.items.map(i => svc(i).cat);
    const list = D.staff.filter(s => cats.some(c => c === 'Combo' ? s.skills.includes('Color') && s.skills.includes('Hair') : s.skills.includes(c)));
    return `<div class="split"><div class="sec">${bookHead(2, 'Who would you like?', 'Any staff is the easiest choice. We\'ll match you with the best available specialist.')}
      ${opt(S.book.staff === 'any', 'Any staff', "We'll match you with the best available specialist.", 'staff:any', `<span class="ico rose">${ic('spark')}</span>`)}
      <span class="flabel">Available specialists</span>
      <div class="col">${list.map(s => opt(S.book.staff === s.id, `${s.name} · ${s.role}`, `★ ${s.rate} (${s.n}) · Next ${s.next}`, `staff:${s.id}`, av(s, 52))).join('') || '<p class="mut">No specialist covers every service you picked — choose Any staff.</p>'}</div>
      ${note('Only specialists with the right skills and availability for the full duration are shown.', 'user')}
    </div>${bookAside('Pick a time', 'next:c23', { noTime: true })}</div>`;
  }
});
ACT.staff = id => { S.book.staff = id; rerender(); };

const SLOTS = { Morning: ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30'], Afternoon: ['12:00', '12:30', '1:00', '1:30', '2:00', '2:30', '3:00', '3:30'], Evening: ['5:00', '5:30', '6:00', '6:30'] };
const ampm = (g, t) => `${t} ${g === 'Morning' ? 'AM' : 'PM'}`;
function dateStrip(sel, act) {
  return `<div class="between"><h3>April 2026</h3><div class="row">${ibtn('left', { act: 'toast:Earlier dates|Today is the earliest you can book|cal', aria: 'Previous' })}${ibtn('right', { act: 'toast:More dates|Bookings open 6 weeks ahead|cal', aria: 'Next' })}</div></div>
  <div class="dates" role="listbox" aria-label="Date">${Array.from({ length: 12 }, (_, k) => k + 3).map(d => `<button class="date${d === sel ? ' on' : ''}${d === 12 ? ' off' : ''}" data-act="${act}:${d}" role="option" aria-selected="${d === sel}"><span>${dayName(d)}</span><b>${d}</b></button>`).join('')}</div>`;
}
const taken = (d, t) => (d * 7 + t.length * 3 + parseInt(t)) % 5 === 0;
screen('c23', G3, 'Pick a time', {
  nav: 'bookings', title: 'Book a visit', crumb: 'Booking',
  render: () => `<div class="split"><div class="sec">${bookHead(3, 'Pick a time', '')}
    <div class="card" style="display:grid;gap:18px">${dateStrip(S.book.day, 'day')}
      <div class="banner ok" style="font-weight:600">${ic('bolt')}<span>Next available · Sat 4 Apr, 10:00 AM</span><button class="link" style="margin-left:auto" data-act="slotq:4:10:00 AM">Take it</button></div>
      ${Object.entries(SLOTS).map(([g, ts]) => `<div class="col"><span class="flabel row" style="gap:8px">${ic(g === 'Evening' ? 'moon' : 'sun', 16)}${g}</span><div class="slots">${ts.map(t => { const v = ampm(g, t); return `<button class="slot${S.book.time === v ? ' on' : ''}${taken(S.book.day, t) ? ' off' : ''}" data-act="time:${v}" aria-pressed="${S.book.time === v}">${t}</button>`; }).join('')}</div></div>`).join('')}
    </div>
    ${note('Times shown in America/Vancouver (12-hour). A 5-minute hold starts at review, not when you pick.', 'clock')}
  </div>${bookAside('Continue', 'next:c24')}</div>`
});
ACT.day = d => { S.book.day = +d; rerender(); };
ACT.time = t => { S.book.time = t; rerender(); };
ACT.slotq = a => { const [d, ...t] = a.split(':'); S.book.day = +d; S.book.time = t.join(':'); rerender(); };

screen('c24', G3, 'A few details', {
  nav: 'bookings', title: 'Book a visit', crumb: 'Booking',
  render: () => {
    const me = S.book.forWho === 'me';
    return `<div class="split"><div class="sec">${bookHead(4, 'Who is this appointment for?', 'So your specialist can prepare. Everything here is optional unless marked.')}
      <div class="col">${opt(me, `Me — ${D.user.first} ${D.user.last} (customer)`, `${D.user.phone} · Account holder · earns points`, 'forWho:me', '<span class="av" style="width:44px;height:44px;background:var(--surf2);color:var(--ink);display:grid;place-items:center;font-weight:800;font-size:15px">SJ</span>')}${opt(!me, 'Someone else (guest)', 'One guest per booking. No account needed; does not earn points.', 'forWho:other', `<span class="ico">${ic('user')}</span>`)}</div>
      <p class="xs mut" style="margin-top:-4px"><b>Customer</b> — the signed-in account holder who owns this booking. <b>Guest</b> — the person attending with you; they don't need a BeaHub account.</p>
      <div class="card flat col"><h3>Customer contact</h3>${me ? `<div class="g2">${field('Mobile', D.user.phone, { id: 'd-ph', type: 'tel', pre: '+1', hint: 'Your mobile number is your BeaHub ID.' })}${field('Email', D.user.email, { id: 'd-em', type: 'email' })}</div>`
        : `<div class="g2">${field('Guest name *', '', { id: 'd-gn', ph: 'Full name' })}${field('Guest mobile *', '', { id: 'd-gp', type: 'tel', pre: '+1', hint: 'We text reminders to this number.' })}</div><p class="xs mut">Booking stays under ${D.user.first}'s account · ${D.user.phone}</p>`}</div>
      <div class="card flat col">
        <div class="field"><span class="flabel">Anything we should know?</span>${chips(['None', 'Sensitive scalp', 'Allergies', 'Prefer a quiet visit'], 'sens', 'None')}</div>
        ${field('Notes for your specialist', '', { id: 'd-note', area: true, ph: 'Allergies, preferences, accessibility needs…', hint: 'This is shared with your specialist. Up to 500 characters.' })}
        <div class="between"><span><b>First visit for this service?</b><br><span class="mut sm">We'll add 10 minutes for a consultation.</span></span>${sw('d-first', false, 'First visit')}</div>
      </div>
      <div class="card flat col"><h3>Reminders</h3>
        <div class="between"><span><b>SMS</b> ${tag('Primary', 'ok')}<br><span class="mut sm">Sent 2 hours before your visit</span></span>${sw('d-sms', true, 'SMS reminder')}</div>
        <div class="between"><span><b>Email</b> ${tag('Backup')}<br><span class="mut sm">Sent 24 hours before your visit</span></span>${sw('d-mail', true, 'Email reminder')}</div>
        <p class="xs mut">Precedence: SMS is the primary reminder. If SMS is off, the 24-hour email becomes the reminder. With both off, no reminder is sent.</p>
      </div>
    </div>${bookAside('Review booking', 'next:c25')}</div>`;
  }
});
ACT.forWho = v => { S.book.forWho = v; rerender(); };

const payLabel = { card: 'Visa •••• 4242', salon: 'Pay at the salon', link: 'Payment link', gift: 'Gift card + salon' };
screen('c25', G3, 'Review booking', {
  nav: 'bookings', title: 'Book a visit', crumb: 'Booking',
  render: () => {
    const T = bookTotals();
    return `<div class="split wide"><div class="sec">${bookHead(5, 'Review booking', '')}
      <div class="card dark hold" style="background:var(--plum2)"><svg class="ring" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" stroke="rgb(255 255 255/.12)"/><circle id="hold-c" cx="32" cy="32" r="27" stroke="#EC5C97" stroke-dasharray="170" stroke-dashoffset="0" stroke-linecap="round" style="transition:stroke-dashoffset 1s linear"/></svg>
        <div style="flex:1"><b>Slot held for you</b><p class="mut sm">This time is reserved while you review. It releases when the timer ends.</p></div><span class="serif" style="font-size:34px" id="hold">5:00</span></div>
      <div class="card"><div class="between"><div class="col" style="gap:4px"><span class="eyebrow">${salon().name}</span><h2>${when()}</h2><p class="mut">${staffLabel()} · For ${S.book.forWho === 'me' ? D.user.first + ' ' + D.user.last + ' (customer)' : 'your guest'}</p></div><div class="row">${btn('Change time', { k: 'ghost', sm: true, go: 'c23' })}${btn('Change specialist', { k: 'ghost', sm: true, go: 'c22' })}</div></div></div>
      <div class="card"><h3 style="margin-bottom:12px">Offers and points</h3>
        <div class="row" style="gap:10px;margin-bottom:12px"><label class="sbox" style="flex:1;display:flex">${ic('tag', 18)}<input id="vcode" placeholder="Apply a voucher · e.g. WELCOME10" aria-label="Voucher code" style="text-transform:uppercase"></label>${btn('Apply', { k: 'ghost', act: 'vcode' })}</div>
        <div class="col">${D.vouchers.filter(v => !v.offer || v.code === S.book.voucher).map(v => opt(S.book.voucher === v.code, `${v.code} · ${v.val}`, v.exp, `voucher:${v.code}`, S.book.voucher === v.code ? tag('Applied', 'ok') : '')).join('')}
        <div class="opt" style="cursor:default"><span class="ico gold">${ic('crown')}</span><span style="flex:1;display:grid"><b>Use 100 points for $10 off</b><span class="mut sm">Balance: 1,240 points</span></span><label class="sw"><input type="checkbox" id="use-pts" ${S.book.usePoints ? 'checked' : ''} aria-label="Use points"><i></i></label></div></div>
        <p class="xs mut" style="margin-top:8px">One voucher per booking. Points can be combined with a voucher.</p></div>
      <button class="card flat hov row" data-go="c25a" style="text-align:left"><span class="ico rose">${ic('wallet')}</span><span style="flex:1;display:grid"><span class="mut sm">Payment</span><b>${payLabel[S.book.pay]}</b></span><span class="link sm">Change</span></button>
      ${check('agree', S.book.agree, 'I agree to the <a href="#c67">cancellation policy</a>. Free until 24 hours before; later cancellations may incur a fee.')}
      <p class="ferr" id="agree-hint" ${S.book.agree ? 'hidden' : ''}>${ic('info', 14)}Agree to the cancellation policy before confirming.</p>
    </div>${bookAside(`Confirm · ${money(T.total)}`, 'confirm')}</div>`;
  },
  mount: () => {
    let left = S.holdLeft ?? 300; const tick = () => { const h = document.getElementById('hold'); if (!h) return; h.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; document.getElementById('hold-c').style.strokeDashoffset = 170 * (1 - left / 300); S.holdLeft = left; if (left-- <= 0) { S.holdLeft = 300; toast('Your hold ended', 'Pick the time again to continue', 'clock'); go('c23'); } };
    tick(); every(tick, 1000);
    document.getElementById('use-pts').addEventListener('change', e => { S.book.usePoints = e.target.checked; rerender(); });
    document.getElementById('agree').addEventListener('change', e => { S.book.agree = e.target.checked; document.getElementById('cta').disabled = !e.target.checked; document.getElementById('agree-hint').hidden = e.target.checked; });
    document.getElementById('cta').disabled = !S.book.agree;
  }
});
ACT.voucher = c => { S.book.voucher = S.book.voucher === c ? null : c; rerender(); if (S.book.voucher) toast('Voucher applied', c, 'tag'); };
ACT.vcode = () => { const i = document.getElementById('vcode'), c = i.value.trim().toUpperCase(), v = D.vouchers.find(x => x.code === c);
  if (!v) { validate([['vcode', false, "That code isn't valid for this booking."]]); return; } S.book.voucher = c; rerender(); toast('Voucher applied', `${c} · ${v.val}`, 'tag'); };
ACT.confirm = (_, el) => { el.innerHTML = '<span class="spin"></span>Booking…'; el.disabled = true; later(() => { S.booked = true; S.holdLeft = null; go('c26'); }, 1200); };

screen('c25a', G3, 'Choose payment method', {
  nav: 'bookings', title: 'Payment method', crumb: 'Booking',
  render: () => {
    const T = bookTotals();
    return `<div class="split"><div class="sec"><h1>Choose payment method</h1>
      <div class="col">${opt(S.book.pay === 'card', 'Visa •••• 4242', 'Credit or debit card', 'pay:card', `${tag('Default')}<span class="ico">${ic('card')}</span>`)}
      ${opt(S.book.pay === 'salon', 'Pay at the salon', 'Pay when you arrive. No charge now.', 'pay:salon', `<span class="ico">${ic('store')}</span>`)}
      ${opt(S.book.pay === 'link', 'Payment link', "We'll text or email a secure Stripe link.", 'pay:link', `<span class="ico">${ic('mail')}</span>`)}
      ${opt(S.book.pay === 'gift', 'Gift card', `Balance $25.00 · ${money(Math.max(0, T.total - 25))} due at the salon`, 'pay:gift', `<span class="ico gold">${ic('gift')}</span>`)}</div>
      ${btn('Add a new card', { k: 'ghost', ic: 'plus', go: 'c48' })}
      ${note('You are charged in CAD. Tip and surcharges are added at the salon.', 'info')}
    </div><aside class="side"><div class="card col"><span class="mut sm">Total</span><span class="big-num" style="font-size:44px">CA${money(T.total)}</span><div class="list">${T.items.map(s => `<div class="li" style="padding:8px 0"><span class="t"><b>${s.name}</b><span>${s.min} min · ${staffLabel()}</span></span></div>`).join('')}</div><p class="mut sm">${salon().name} · ${when()}</p>${btn(S.book.pay === 'salon' ? 'Use this method' : `Pay CA${money(T.total)}`, { full: true, act: 'back' })}</div></aside></div>`;
  }
});
ACT.pay = v => { S.book.pay = v; rerender(); };

screen('c26', G3, 'Confirmed', {
  nav: 'bookings', title: 'Booking confirmed', back: false,
  render: () => {
    const T = bookTotals();
    return `<section class="card" style="position:relative;overflow:hidden;display:grid;justify-items:center;text-align:center;gap:14px;padding:48px 24px">
      ${succ()}
      <h1>You're booked, ${D.user.first}.</h1><p class="lead">Your appointment is confirmed. We've texted the details to ${D.user.phone}.</p>
      <div class="card tint" style="text-align:left;width:min(520px,100%);display:grid;gap:10px;margin-top:8px">
        <div class="between"><b style="font-size:18px">${T.items.map(s => s.name).join(' + ')}</b>${tag('Confirmed', 'ok')}</div>
        <p>${when()}</p><p class="mut">${staffLabel()} · ${salon().name} · ${T.min} min · ${money(T.total)}</p>
        <div class="row">${tag(payLabel[S.book.pay])}${tag('Free cancellation', 'rose')}</div></div>
      <div class="row" style="flex-wrap:wrap;justify-content:center;margin-top:6px">${btn('View booking', { go: 'c31' })}${btn('Add to calendar', { k: 'ghost', ic: 'cal', act: 'toast:Added to calendar|Sat, 4 Apr · 10:00 AM|cal' })}${btn('Share', { k: 'ghost', ic: 'share', act: 'toast:Link copied|Share it with a friend|share' })}${btn('Book another', { k: 'soft', act: 'another' })}</div>
      <p class="xs mut" style="max-width:52ch">Pay at the salon. Free cancellation up to 24 hours before. We'll text you 2 hours before; the 24-hour email is a backup.</p>
    </section>`;
  },
  mount: () => confetti(document.querySelector('.view .card'))
});
ACT.another = () => { S.book.items = []; S.book.voucher = null; S.book.usePoints = false; go('c21'); };

screen('c29', G3, 'Reschedule', {
  nav: 'bookings', title: 'Reschedule', crumb: 'Booking',
  render: () => {
    const nd = S.cur.rd || 6, nt = S.cur.rt || '2:00 PM';
    return `<div class="split"><div class="sec">
      <div class="card tint row"><span class="ico rose">${ic('cal')}</span><span style="flex:1;display:grid"><span class="eyebrow">Current booking</span><b>Sat, 4 Apr · 10:00 AM</b><span class="mut sm">Color Treatment · Emily R. · Downtown</span></span></div>
      ${note('You can reschedule up to 24 hours before your appointment. The original specialist will be released if you choose a different one.')}
      <div class="card" style="display:grid;gap:18px">${dateStrip(nd, 'rd')}
        <div class="col"><span class="flabel">Afternoon</span><div class="slots">${['1:00', '1:30', '2:00', '2:30', '3:00', '3:30'].map(t => `<button class="slot${nt === t + ' PM' ? ' on' : ''}${taken(nd, t) ? ' off' : ''}" data-act="rt:${t} PM">${t}</button>`).join('')}</div></div></div>
      ${note('Same service, same duration. Times subject to availability.', 'clock')}
    </div><aside class="side"><div class="card col"><span class="mut sm">New time</span><h2>${dayName(nd)}, ${nd} Apr · ${nt}</h2><p class="mut sm">Color Treatment · Emily R. · 90 min</p>${btn('Confirm new time', { full: true, act: 'resched' })}${btn('Keep current time', { full: true, k: 'ghost', act: 'back' })}</div></aside></div>`;
  }
});
ACT.rd = d => { S.cur.rd = +d; rerender(); };
ACT.rt = t => { S.cur.rt = t; rerender(); };
ACT.resched = () => { go('c31'); toast('Booking moved', `${dayName(S.cur.rd || 6)}, ${S.cur.rd || 6} Apr · ${S.cur.rt || '2:00 PM'}`, 'cal'); };

screen('c30', G3, 'Cancel appointment', {
  nav: 'bookings', title: 'Cancel appointment', crumb: 'Booking',
  render: () => `<div class="split"><div class="sec"><div class="col" style="gap:6px"><h1>Cancel appointment?</h1><p class="lead">This is final and can't be undone.</p></div>
    <div class="card">${pr('<span class="mut">Service</span>', '<b>Color Treatment</b>')}${pr('<span class="mut">When</span>', '<b>Sat, 4 Apr · 10:00 AM</b>')}${pr('<span class="mut">Specialist</span>', '<b>Emily R.</b>')}</div>
    <div class="col"><span class="flabel">Reason</span><div class="g2">${['Change of plans', 'Found another time', 'Feeling unwell', 'Other'].map(r => opt(curF('cr', 'Change of plans') === r, r, '', `filter:cr:${r}`)).join('')}</div></div>
    ${field('Anything else? (optional)', '', { id: 'c-note', area: true, ph: 'Tell the salon what happened.' })}
    <div class="banner">${ic('alert')}<span>Free cancellation until 24 hours before. A late cancellation fee may apply — the salon will confirm any fee.</span></div>
  </div><aside class="side"><div class="card col">${tip('Want a different time instead?', 'Rescheduling keeps your specialist and your points.')}${btn('Reschedule instead', { full: true, k: 'soft', go: 'c29' })}${btn('Keep booking', { full: true, k: 'ghost', act: 'back' })}${btn('Cancel appointment', { full: true, k: 'danger', act: 'cancelAsk' })}</div></aside></div>`
});
function tip(t, d) { return `<div class="col" style="gap:4px"><b>${t}</b><p class="mut sm">${d}</p></div>`; }
ACT.cancelAsk = () => dialog(`<div class="es-dlg">${esArt('cal', 'bad', 'bang')}</div><h2>Cancel this visit?</h2><p class="mut">Color Treatment with Emily R. on Sat, 4 Apr at 10:00 AM will be cancelled.</p><div class="row">${btn('Keep it', { k: 'ghost', cls: 'x' }).replace('<button', '<button data-close')}${btn('Yes, cancel', { k: 'danger', act: 'cancelDo' })}</div>`);
ACT.cancelDo = () => { document.querySelector('.scrim')?.remove(); S.booked = false; go('c35'); toast('Appointment cancelled', 'No fee applies', 'check'); };

screen('c31', G3, 'Booking detail', {
  nav: 'bookings', title: 'Booking', crumb: 'Bookings',
  render: () => {
    const st = S.checkedIn ? 2 : 1;
    return `<section class="hero" style="grid-template-columns:1fr auto;align-items:center"><div class="col" style="gap:10px">${tag(S.checkedIn ? 'Checked in' : 'Confirmed', 'ok')}<h1>Sat, 4 Apr</h1><p style="color:#D9C6D3;font-size:18px">10:00 AM – 11:30 AM · Color Treatment · ${salon().name}</p>
      <div class="row" style="flex-wrap:wrap">${btn('Show check-in code', { ic: 'qr', go: 'c32' })}${btn('Directions', { k: 'lite', ic: 'nav', go: 'c18' })}${btn('Add to calendar', { k: 'lite', ic: 'cal', act: 'toast:Added to calendar|Sat, 4 Apr · 10:00 AM|cal' })}</div></div>
      <div style="width:150px;border-radius:24px;overflow:hidden">${ART.portrait(stf('er').p)}</div></section>
    <div class="split"><div class="sec">
      <div class="card"><h3 style="margin-bottom:10px">Services</h3>${pr('Color Treatment · 90 min', '$120.00')}${pr('Estimated tax', '$15.60')}${pr('Estimated total', '$135.60', 'tot')}</div>
      <div class="g2"><button class="card flat hov row" data-go="c17" data-set="staff=er" style="text-align:left">${av(stf('er'), 56)}<span style="display:grid"><span class="eyebrow">Specialist</span><b>Emily R.</b><span class="mut sm">Senior Stylist · Downtown</span></span></button>
      <div class="card flat row"><span class="ico rose">${ic('wallet')}</span><span style="display:grid"><span class="eyebrow">Payment</span><b>Pay at the salon · $135.60</b><span class="mut sm">No payment has been taken. Your receipt will be available after the visit.</span></span></div></div>
      <div class="card flat"><h3 style="margin-bottom:6px">Policy</h3><p class="mut">Free cancellation until 24 hours before your visit. Late cancellations may incur a fee set by the salon.</p></div>
      <div class="row" style="flex-wrap:wrap">${btn('Reschedule', { k: 'ghost', ic: 'cal', go: 'c29' })}${btn('Cancel', { k: 'ghost', ic: 'x', go: 'c30' })}${btn('Receipt', { k: 'ghost', ic: 'receipt', go: 'c33' })}${btn('Write review', { k: 'ghost', ic: 'star', go: 'c34' })}</div>
    </div><aside class="side"><div class="card"><h3 style="margin-bottom:14px">Status</h3><div class="timeline">${[['Booked', 'Confirmed by the salon'], ['Confirmed', 'Sat, 4 Apr at 10:00 AM'], ['Checked in', 'At reception on the day'], ['Completed', 'Receipt and review follow']].map(([t, d], k) => `<div class="tl ${k <= st ? 'done' : k === st + 1 ? 'cur' : ''}"><span class="d">${k <= st ? ic('check') : ''}</span><div><b>${t}</b><p class="mut sm">${d}</p></div></div>`).join('')}</div></div></aside></div>`;
  }
});

screen('c32', G3, 'Check-in', {
  nav: 'bookings', title: 'Check in', crumb: 'Booking',
  render: () => {
    const mode = curT('ci', S.checkedIn ? 'Checked in' : 'Ready');
    const view = {
      Ready: `<div style="position:relative;width:220px;height:220px;display:grid;place-items:center"><svg class="ring" width="220" height="220" viewBox="0 0 220 220" style="position:absolute;inset:0"><circle cx="110" cy="110" r="100" stroke="var(--line)"/><circle id="ci-r" cx="110" cy="110" r="100" stroke="var(--rose)" stroke-dasharray="628" stroke-linecap="round" style="transition:stroke-dashoffset 1s linear"/></svg><div class="col" style="justify-items:center;gap:4px"><span class="code" id="ci-code">5708</span><span class="xs mut" id="ci-t">refreshes in 60s</span></div></div>
        <p class="mut sm">One-time code · refreshes every 60 seconds</p>${btn("I'm at reception", { act: 'checkin', ic: 'check' })}`,
      'Checked in': `${succ()}<h2>You're checked in</h2><p class="mut">Take a seat — Emily will be with you shortly.</p>`,
      Expired: `<div class="es-dlg">${esArt('qr')}</div><h2>This code has expired</h2><p class="mut">Codes last 60 seconds. Get a fresh one.</p>${btn('Get a new code', { act: 'tab:ci:Ready', ic: 'refresh' })}`,
      'Too early': `<div class="es-dlg">${esArt('sun')}</div><h2>Check-in opens 2 hours before</h2><p class="mut">Come back on Sat, 4 Apr from 8:00 AM.</p>`
    }[mode];
    return `<div class="split"><section class="card" style="display:grid;justify-items:center;text-align:center;gap:16px;padding:40px 24px">
      <div class="col" style="gap:6px"><h1>Check in at reception</h1><p class="lead">Show this screen at the front desk. Check-in is open.</p></div>${view}</section>
      <aside class="side"><div class="card">${pr('<span class="mut">Customer</span>', '<b>Sarah Johnson</b>')}${pr('<span class="mut">Appointment</span>', '<b>Sat, 4 Apr · 10:00 AM</b>')}${pr('<span class="mut">Location</span>', '<b>Downtown</b>')}<hr class="hr" style="margin:10px 0">${note('Turn up your brightness for a faster scan. Your code is single-use.', 'sun')}</div>
      <div class="card tint col"><span class="flabel">Check-in states (preview)</span>${seg(['Ready', 'Checked in', 'Expired', 'Too early'], 'ci', 'Ready')}</div>${btn('Back to booking', { k: 'ghost', go: 'c31', full: true })}</aside></div>`;
  },
  mount: () => {
    if (!document.getElementById('ci-code')) return;
    let t = 60; const r = document.getElementById('ci-r');
    every(() => { t--; if (t <= 0) { t = 60; document.getElementById('ci-code').textContent = String(1000 + Math.floor(Math.random() * 9000)); } document.getElementById('ci-t').textContent = `refreshes in ${t}s`; r.style.strokeDashoffset = 628 * (1 - t / 60); }, 1000);
  }
});
ACT.checkin = () => { S.checkedIn = true; S.tab.ci = 'Checked in'; rerender(); toast('Checked in', 'Emily knows you are here', 'check'); };

screen('c33', G3, 'Receipt', {
  nav: 'bookings', title: 'Receipt', crumb: 'Payments',
  render: () => `<div class="split"><article class="card" style="max-width:560px;width:100%;justify-self:center;padding:36px;display:grid;gap:14px;border-radius:24px 24px 6px 6px;position:relative">
    <div class="between">${ART.logo(30)}${tag('Paid', 'ok')}</div><p class="mut sm">1188 Robson St, Vancouver · ${D.user.phone}</p>
    <div class="col" style="gap:2px;padding:14px 0;border-top:1px dashed var(--line);border-bottom:1px dashed var(--line)"><span class="eyebrow">Receipt</span><h2>RCP-2026-0481</h2></div>
    ${[['Date', 'Sat, 4 Apr 2026 · 11:34 AM'], ['Customer', 'Sarah Johnson · ' + D.user.phone], ['Specialist', 'Emily R.'], ['Timezone', 'America/Vancouver'], ['Currency', 'CAD']].map(([a, b]) => pr(`<span class="mut">${a}</span>`, b)).join('')}
    <hr class="hr">${pr('Color Treatment · 90 min', '$120.00')}${pr('Voucher WELCOME10', '–$12.00')}${pr('Tax (13%)', '$14.04')}${pr('Tip', '$10.00')}${pr('Total', '$132.04', 'tot')}
    <p class="row sm">${ic('card', 18)}Credit or debit card · 4242</p>
    <p class="serif" style="font-size:20px;text-align:center;margin-top:8px">Thank you for visiting BeaHub.</p>
    <p class="xs mut" style="text-align:center">This is a stored snapshot. Historical tax is never recalculated.</p></article>
    <aside class="side"><div class="card col">${btn('Download PDF', { full: true, ic: 'download', act: 'toast:Receipt downloaded|RCP-2026-0481.pdf|check' })}${btn('Email me a PDF', { full: true, k: 'ghost', ic: 'mail', act: 'toast:Receipt sent|sarah@email.com|mail' })}${btn('Write a review', { full: true, k: 'soft', ic: 'star', go: 'c34' })}${btn('All payments', { full: true, k: 'ghost', go: 'c49' })}</div></aside></div>`
});

function rateBlock(key) {
  const r = S.rating[key] || 0;
  return `<div class="field"><span class="flabel">Your rating</span><div class="rate" role="radiogroup" aria-label="Rating">${[1, 2, 3, 4, 5].map(k => `<button class="${k <= r ? 'on' : ''}" data-act="rate:${key}:${k}" role="radio" aria-checked="${k === r}" aria-label="${k} star${k > 1 ? 's' : ''}"><svg viewBox="0 0 24 24">${ICONS.star}</svg></button>`).join('')}<span class="serif" style="font-size:20px;align-self:center;margin-left:8px">${['', 'Not great', 'Okay', 'Good', 'Great', 'Loved it'][r]}</span></div>${r ? '' : '<span class="hint">Choose a rating to post.</span>'}</div>`;
}
ACT.rate = a => { const [k, v] = a.split(':'); S.rating[k] = +v; rerender(); };
function multi(list, key) {
  const sel = S.filter[key] || [];
  return `<div class="chips">${list.map(x => `<button class="chip${sel.includes(x) ? ' on' : ''}" data-act="multi:${key}:${x}" aria-pressed="${sel.includes(x)}">${sel.includes(x) ? ic('check', 16) : ''}${x}</button>`).join('')}</div>`;
}
ACT.multi = a => { const [k, ...v] = a.split(':'), x = v.join(':'); const s = S.filter[k] = Array.isArray(S.filter[k]) ? S.filter[k] : []; s.includes(x) ? s.splice(s.indexOf(x), 1) : s.push(x); rerender(); };
const photos = (lbl = 'Add a photo (up to 3)') => `<div class="field"><span class="flabel">${lbl}</span><div class="row">${[0, 1, 2].map(k => `<label class="card flat hov" style="width:96px;height:96px;padding:0;display:grid;place-items:center;cursor:pointer;color:var(--mut)" aria-label="Add photo">${ic('camera', 24)}<input type="file" accept="image/*" hidden></label>`).join('')}</div></div>`;
screen('c34', G3, 'Write review', {
  nav: 'bookings', title: 'Write a review', crumb: 'Booking',
  render: () => `<div class="split"><div class="sec"><div class="col" style="gap:6px"><h1>How was your visit?</h1><p class="lead">Color Treatment with Emily R. · Downtown · 4 Apr 2026</p></div>
    <div class="card col" style="gap:20px">${rateBlock('visit')}<div class="field"><span class="flabel">What stood out?</span>${multi(['Great service', 'On time', 'Friendly', 'Clean', 'Good value'], 'rv')}</div>
    ${field('Tell us more (optional)', '', { id: 'rv-t', area: true, ph: 'What did you love? What could be better?', hint: 'Up to 500 characters. Reviews are public with your first name and last initial.' })}${photos()}</div>
    ${note('You can edit or delete your review within 24 hours of posting.')}</div>
    <aside class="side"><div class="card col"><div class="row">${av(stf('er'), 56)}<span style="display:grid"><b>Emily R.</b><span class="mut sm">Senior Stylist</span></span></div>${btn('Post review', { full: true, act: 'post', dis: !S.rating.visit })}</div></aside></div>`
});
ACT.post = () => { go('c35'); toast('Review posted', 'Thank you for your feedback.', 'star'); };
document.addEventListener('change', e => { const f = e.target; if (f.type === 'file' && f.files[0]) { const lab = f.closest('label'); const u = URL.createObjectURL(f.files[0]); lab.style.background = `center/cover url(${u})`; lab.firstElementChild.style.display = 'none'; } });
