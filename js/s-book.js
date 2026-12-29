// BOOKING  C21–C34
const G3 = 'Booking';
const STEPS = ['Services', 'Specialist', 'Time', 'Details', 'Review'];
const bookHead = (n, t, d) => `<div class="bk-head"><ol class="bk-steps" aria-label="Step ${n} of 5">${STEPS.map((x, k) => `<li class="${k < n - 1 ? 'done' : k === n - 1 ? 'cur' : ''}"><span>${k < n - 1 ? ic('check', 13) : k + 1}</span><b>${x}</b></li>`).join('')}</ol>
  <div class="col" style="gap:8px"><span class="lx-ey">Step ${n} of 5</span><h1 class="bk-t">${t}</h1>${d ? `<p class="lead" style="margin:0">${d}</p>` : ''}</div></div>`;
// One booking can hold several services, each with its own specialist, done back to back.
const canDo = id => { const c = svc(id).cat; return D.crew.filter(p => c === 'Combo' ? p.skills.includes('Color') && p.skills.includes('Hair') : p.skills.includes(c)); };
const whoFor = id => { const w = (S.book.by || {})[id] || S.book.staff; return w !== 'any' && canDo(id).some(p => p.id === w) ? w : 'any'; };
const crewName = w => w === 'any' ? 'Any available' : D.crew.find(p => p.id === w).name;
const bkPlan = () => { let at = 0; return S.book.items.map(id => { const s = svc(id), w = whoFor(id), x = { s, w, name: crewName(w), at }; at += s.min; return x; }); };
const staffLabel = () => { const n = [...new Set(bkPlan().map(x => x.name))]; return n.length > 1 ? n.map(x => x.replace(/ [A-Z]\.$/, '')).join(', ') : n[0] || 'Any available'; };
const staffSub = () => { const n = new Set(bkPlan().map(x => x.w)).size; return n > 1 ? 'Back to back' : staffLabel() === 'Any available' ? 'Best match' : 'Your specialist'; };
// Free times for the chosen people: a start counts only when each specialist is free for their part of the visit
const minOf = t => { const [hm, ap] = t.split(' ').length > 1 ? t.split(' ') : [t, 'AM']; let [h, m] = hm.split(':').map(Number); if (ap === 'PM' && h !== 12) h += 12; return h * 60 + m; };
const tOf = x => `${Math.floor(x / 60) % 12 || 12}:${String(x % 60).padStart(2, '0')} ${x < 720 ? 'AM' : 'PM'}`;
const busy = (w, d, x) => { const n = [...w].reduce((a, c) => a + c.charCodeAt(0), 0), k = Math.floor((x - 540) / 60); return (n * 3 + d * 5 + k * 4) % 9 < 2; };
const freeTimes = (d, plan = bkPlan().map(x => ({ w: x.w, at: x.at, min: x.s.min }))) => { if (d === 12 || !plan.length) return []; const len = plan.reduce((a, x) => a + x.min, 0), out = [];
  for (let x = 540; x + len <= 1140; x += 30) if (plan.every(p => { if (p.w === 'any') return true; for (let y = x + p.at; y < x + p.at + p.min; y += 30) if (busy(p.w, d, y)) return false; return true; }) || S.book.pin === d + tOf(x)) out.push(tOf(x));
  return out; };
const timeOk = () => S.book.time && freeTimes(S.book.day).includes(S.book.time);
function bookAside(cta, act, o = {}) {
  const T = bookTotals(), P = bkPlan(), lead = T.items[0];
  return `<aside class="side${o.review ? ' bk-rev' : ' bk-step'}"><div class="bk-sum">
    <div class="bk-sph">${ART.service(lead ? lead.cat : 'Hair')}<span class="bk-sov"><span class="lx-over">Your visit</span><span class="lx-pill">${ic('pin', 13)}${salon().name}</span></span></div>
    <div class="bk-sb">
    <div class="bk-sh"><span class="lx-ey">${T.items.length} service${T.items.length === 1 ? '' : 's'} · ${T.min} min</span>${T.items.length ? `<button class="bk-edit" data-go="c21">Edit</button>` : ''}</div>
    ${T.items.length ? `<ul class="bk-items">${P.map(({ s, name, at }) => `<li><span class="bk-in"><b>${s.name}</b><small>${o.noWho ? s.cat : P.length > 1 && !o.noTime ? `${tOf(minOf(S.book.time || '10:00 AM') + at)} · ${name}` : name} · ${s.min} min</small></span><b class="bk-ip">${money(s.price)}</b></li>`).join('')}</ul>` : `<p class="mut sm" style="margin:0">No services yet.</p>`}
    <div class="bk-who">${o.noWho ? '' : `<div class="bk-wr"><span class="bk-wi">${ic('user', 17)}</span><span class="bk-in"><b>${staffLabel()}</b><small>${staffSub()}</small></span></div>`}
      <div class="bk-wr"><span class="bk-wi">${ic('cal', 17)}</span><span class="bk-in"><b class="${o.noTime ? 'bk-ph' : ''}">${o.noTime ? 'Time not chosen yet' : when()}</b><small>${o.noTime ? o.timeSub || 'You’ll pick it in step 3' : salon().name}</small></span></div></div>
    <div class="bk-tot">${pr('Subtotal', money(T.sub))}${T.disc ? pr('Discounts', money(-T.disc)) : ''}${pr('Estimated tax (13%)', money(T.tax))}${pr('Estimated total', money(T.total), 'tot')}</div>
    <p class="xs mut" style="margin:0">${T.min} min · pay at the salon. Tip and surcharges are added at checkout.</p>
    ${cta ? btn(cta, { full: true, act, ar: true, dis: o.dis, id: 'cta' }) : ''}
  </div></div></aside>`;
}

screen('c21', G3, 'Your services', {
  nav: 'bookings', title: 'Book a visit', crumb: salonCrumb('Booking · '),
  render: () => {
    const has = S.book.items.length;
    return `<div class="split"><div class="sec">${bookHead(1, has ? 'Your services' : 'Choose a service to get started', has ? 'Add or remove services. We book them back to back in one visit.' : 'Pick a service, add it here, then choose your specialist and time.')}
      ${has ? '' : `<div class="card tint">${empty('scissors', 'Nothing added yet', 'Browse services or tap + below to start your booking.', btn('Browse services', { k: 'soft', go: 'c13' }))}</div>`}
      ${chips(['All', ...D.cats], 'bk', 'All')}
      <div class="bk-pick">${D.services.filter(s => curF('bk', 'All') === 'All' || s.cat === curF('bk')).map(s => { const on = S.book.items.includes(s.id); return `<button class="bk-svc${on ? ' on' : ''}" data-act="toggleSvc:${s.id}" aria-pressed="${on}" aria-label="${on ? 'Remove' : 'Add'} ${esc(s.name)}"><span class="bk-svph">${ART.service(s.cat)}</span><span class="lx-rt"><b>${s.name}</b><span><i class="mx">${s.cat} · </i>${s.min} min · ★ ${s.rate}</span></span><b class="bk-pr">${money(s.price)}</b><span class="bk-tg">${ic(on ? 'check' : 'plus', 16)}</span></button>`; }).join('')}</div>
      ${lxHero({ img: ART.service('Combo'), go: 'c15', cls: 'bk-combo', eyebrow: 'Prefer a combo?', pill: lxPill('Save $10', 'gold'), title: 'Cut, colour & glow', sub: '135 min with one specialist · $145.00' })}
    </div>${bookAside('Choose specialist', 'next:c22', { dis: !has, noTime: true, noWho: true })}</div>`;
  }
});
ACT.toggleSvc = id => { const i = S.book.items.indexOf(id); i < 0 ? S.book.items.push(id) : S.book.items.splice(i, 1); rerender(); };
ACT.next = id => go(id);

screen('c22', G3, 'Choose specialist', {
  nav: 'bookings', title: 'Book a visit', crumb: salonCrumb('Booking · '),
  render: () => {
    const P = bkPlan(), many = P.length > 1, open = many ? (P.some(x => x.s.id === S.cur.who) ? S.cur.who : S.cur.who === '' ? '' : P[0].s.id) : P[0] && P[0].s.id;
    const names = x => `<div class="crw-l" role="radiogroup" aria-label="Specialist for ${esc(x.s.name)}">${[{ id: 'any', name: 'Any available' }, ...canDo(x.s.id)].map(p => `<button class="crw-n${x.w === p.id ? ' on' : ''}${p.id === 'any' ? ' any' : ''}" role="radio" aria-checked="${x.w === p.id}" data-act="who:${x.s.id}:${p.id}"><i>${ic('check', 13)}</i><span>${p.name}</span>${p.id === 'any' ? '<small>Most times to choose from</small>' : ''}</button>`).join('')}</div>`;
    return `<div class="split"><div class="sec">${bookHead(2, 'Who would you like?', many ? 'Choose a name for each service, or leave it to us.' : 'Choose a name, or leave it to us.')}
      ${P.length ? P.map(x => many ? `<section class="lx-card crw${open === x.s.id ? ' open' : ''}"><button class="crw-h" data-act="whoOpen:${x.s.id}" aria-expanded="${open === x.s.id}"><span class="bk-in"><b>${x.s.name}</b><small>${x.s.min} min</small></span><span class="crw-v">${x.name}</span>${ic('down', 18)}</button>${open === x.s.id ? names(x) : ''}</section>` : `<section class="lx-card crw open">${names(x)}</section>`).join('')
      : `<div class="card tint">${empty('scissors', 'Nothing added yet', 'Add a service first, then choose who does it.', btn('Choose services', { k: 'soft', go: 'c21' }))}</div>`}
      ${note('Only people with the right skills are listed.', 'user')}
    </div>${bookAside('Pick a time', 'next:c23', { noTime: true, dis: !P.length })}</div>`;
  }
});
ACT.who = a => { const [id, w] = a.split(':'); S.book.by = { ...S.book.by, [id]: w }; S.book.pin = null; if (!timeOk()) S.book.time = null;
  const n = S.book.items.slice(S.book.items.indexOf(id) + 1)[0]; if (S.book.items.length > 1) S.cur.who = n || ''; rerender(); };
ACT.whoOpen = id => { S.cur.who = S.cur.who === id || (S.cur.who === undefined && S.book.items[0] === id) ? '' : id; rerender(); };

function dateStrip(sel, act, free = freeTimes) {
  return `<div class="cal-h"><b>April <span>2026</span></b><div class="cal-nav"><button data-act="toast:Earlier dates|Today is the earliest you can book|cal" aria-label="Previous">${ic('left', 16)}</button><button data-act="toast:More dates|Bookings open 6 weeks ahead|cal" aria-label="Next">${ic('right', 16)}</button></div></div>
  <div class="dates cal-d" role="listbox" aria-label="Date">${Array.from({ length: 14 }, (_, k) => k + 3).map(d => { const n = free(d).length, lvl = !n ? 0 : n > 10 ? 3 : n > 5 ? 2 : 1; return `<button class="date${d === sel ? ' on' : ''}${d === 12 ? ' off' : ''}${d === 3 ? ' today' : ''}" data-act="${act}:${d}" role="option" aria-selected="${d === sel}" aria-label="${dayName(d)} ${d} April${d === 12 ? ', closed' : n ? '' : ', no times left'}"><span>${d === 3 ? 'Today' : dayName(d)}</span><b>${d}</b><i class="av${lvl}" aria-hidden="true"></i></button>`; }).join('')}</div>`;
}
const slotGrid = (list, cur, act) => `<div class="slots tm-all2" role="radiogroup" aria-label="Available times">${list.map(v => `<button class="slot${cur === v ? ' on' : ''}" role="radio" aria-checked="${cur === v}" data-act="${act}:${v}">${v}</button>`).join('')}</div>`;
screen('c23', G3, 'Pick a time', {
  nav: 'bookings', title: 'Book a visit', crumb: 'Booking',
  render: () => {
    const P = bkPlan(), list = freeTimes(S.book.day), ok = timeOk(), nd = Array.from({ length: 14 }, (_, k) => k + 3).find(d => freeTimes(d).length && d >= (S.book.day || 3)) || Array.from({ length: 14 }, (_, k) => k + 3).find(d => freeTimes(d).length);
    return `<div class="split"><div class="sec">${bookHead(3, 'Pick a time', '')}
    <div class="card tm-pick">${dateStrip(S.book.day, 'day')}
      <div class="tm-h"><b>Available times</b><small>${staffLabel() === 'Any available' ? 'With any specialist' : `With ${staffLabel()}`}</small></div>
      ${list.length ? slotGrid(list, ok ? S.book.time : '', 'time') : `<div class="tm-none"><b>No times left on ${dayName(S.book.day)}, ${S.book.day} Apr</b><span class="mut sm">Try another day or another specialist.</span><div class="row">${nd ? btn(`See ${dayName(nd)}, ${nd} Apr`, { k: 'soft', act: `day:${nd}` }) : ''}${btn('Change specialist', { k: 'quiet', go: 'c22' })}</div></div>`}
      ${ok && P.length > 1 ? `<ol class="tm-plan" aria-label="Your visit, step by step">${P.map(x => `<li><time>${tOf(minOf(S.book.time) + x.at)}</time><span class="bk-in"><b>${x.s.name}</b><small>${x.name} · ${x.s.min} min</small></span></li>`).join('')}</ol>` : ''}
    </div>
    ${note('Times shown in America/Vancouver (12-hour). A 5-minute hold starts at review, not when you pick.', 'clock')}
  </div>${bookAside('Continue', 'next:c24', ok ? {} : { noTime: true, dis: true, timeSub: 'Choose one of the times' })}</div>`; }
});
ACT.day = d => { S.book.day = +d; if (!timeOk()) S.book.time = null; rerender(); };
ACT.time = t => { S.book.time = t; rerender(); };

screen('c24', G3, 'A few details', {
  nav: 'bookings', title: 'Book a visit', crumb: 'Booking',
  render: () => `<div class="split"><div class="sec">${bookHead(4, 'A few details', 'So your specialist can prepare.')}
      <div class="card flat col bk-card"><h3>Your contact</h3><div class="g2">${field('Mobile', D.user.phone, { id: 'd-ph', type: 'tel', pre: '+1', hint: 'Your mobile number is your BeaHub ID.' })}${field('Email', D.user.email, { id: 'd-em', type: 'email' })}</div></div>
      <div class="card flat col bk-card"><h3>For your specialist</h3>
        <div class="field"><span class="flabel">Anything we should know?</span>${chips(['None', 'Sensitive scalp', 'Allergies', 'Prefer a quiet visit'], 'sens', 'None')}</div>
        ${field('Notes for your specialist', '', { id: 'd-note', area: true, ph: 'Allergies, preferences, accessibility needs…', hint: 'This is shared with your specialist. Up to 500 characters.' })}
      </div>
    </div>${bookAside('Review booking', 'next:c25')}</div>`
});

// The appointment at a glance (C25 review, C26 confirmed, C31 details): a calendar tile with the time range, then who and where.
// o: { d, mon, dow, range, sub, when: {go|act, label}, st, staff, role, staffGo, sal, whereAct, whereLabel }
const FULL_DAY = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };
const apptParts = o => {
  const tap = x => x ? (x.go ? ` data-go="${x.go}"${x.set ? ` data-set="${x.set}"` : ''}` : ` data-act="${x.act}"`) : '';
  const tag = x => x ? 'button' : 'div';
  return `<${tag(o.when)} class="rv-when"${tap(o.when)}${o.when ? ` aria-label="${o.when.aria || 'Change date and time'}"` : ''}><span class="rv-cal" aria-hidden="true"><small>${o.mon}</small><b>${o.d}</b><small>${o.dow}</small></span>
      <span class="rv-wt"><small>When</small><b>${o.range}</b><span>${o.sub}</span></span>${o.when && o.when.label ? `<span class="rv-chg">${o.when.label}</span>` : ''}</${tag(o.when)}>
    <div class="rv-grid">
      <${tag(o.staffTap)} class="rv-cell"${tap(o.staffTap)}${o.staffTap ? ` aria-label="${o.staffTap.aria || 'Specialist'}"` : ''}>${o.st ? av(o.st, 40) : `<span class="rv-ic">${ic('user', 20)}</span>`}<span class="rv-t"><small>With</small><b>${o.staff}</b><span>${o.role}</span></span></${tag(o.staffTap)}>
      <${tag(o.whereTap)} class="rv-cell"${tap(o.whereTap)}${o.whereTap ? ` aria-label="${o.whereTap.aria || 'Salon'}"` : ''}><span class="rv-ic">${ic('pin', 20)}</span><span class="rv-t"><small>Where</small><b>${o.sal.name}</b><span>${o.whereSub || o.sal.addr.split(',')[0]}</span></span></${tag(o.whereTap)}>
    </div>`;
};
const timeRange = (t0, min) => { const t1 = addMin(t0, min); return `${t0.split(' ')[1] === t1.split(' ')[1] ? t0.split(' ')[0] : t0} – ${t1}`; };
const rvAppt = T => {
  const sal = salon(), d = S.book.day || 4, min = T.min || 90;
  return `<section class="rv-appt" aria-label="Your appointment">
    ${apptParts({ d, mon: 'Apr', dow: dayName(d), range: timeRange(S.book.time || '10:00 AM', min), sub: `${FULL_DAY[dayName(d)]}, ${d} April · ${min} min`, when: { go: 'c23', label: 'Change' },
      staff: staffLabel(), role: staffSub(), staffTap: { go: 'c22', aria: 'Change specialist' }, sal, whereTap: { go: 'c18', aria: 'Change salon' } })}
  </section>`;
};
const payLabel = { card: 'Visa •••• 4242', salon: 'Pay at the salon', link: 'Payment link', gift: 'Gift card + salon' };
screen('c25', G3, 'Review booking', {
  nav: 'bookings', title: 'Book a visit', crumb: 'Booking',
  render: () => {
    const T = bookTotals();
    return `<div class="split wide"><div class="sec">${bookHead(5, 'Review booking', '')}
      <div class="card hold bk-hold"><span class="hold-ring" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" stroke="var(--rsoft)" stroke-width="3.5" fill="none"/><circle id="hold-c" cx="32" cy="32" r="27" stroke="var(--rose)" stroke-width="3.5" fill="none" stroke-dasharray="170" stroke-dashoffset="0" stroke-linecap="round" style="transition:stroke-dashoffset 1s linear"/></svg>${ic('hourglass', 24)}</span>
        <div style="flex:1"><b>Your time is held</b><p class="mut sm">Confirm before it runs out.</p></div><span class="bk-hold-t" id="hold">5:00</span></div>
      ${rvAppt(T)}
      <div class="card op-card"><h3>Offers and points</h3>
        <div class="op-list">${vcRow('book')}
        <div class="col">
        <div class="opt" style="cursor:default"><span class="ico gold">${ic('crown')}</span><span style="flex:1;display:grid"><b>100 points = $10 off</b><span class="mut sm">Balance: 1,240 points</span></span><label class="sw"><input type="checkbox" id="use-pts" ${S.book.usePoints ? 'checked' : ''} aria-label="Use points"><i></i></label></div></div></div>
        <p class="xs mut" style="margin-top:8px">One voucher per booking. Points can be combined with a voucher.</p></div>
      <button class="card flat hov row" data-go="c25a" style="text-align:left"><span class="ico rose">${ic('wallet')}</span><span style="flex:1;display:grid"><span class="mut sm">Payment</span><b>${payLabel[S.book.pay]}</b></span><span class="link sm">Change</span></button>
      ${check('agree', S.book.agree, 'I agree to the <a href="#c67">cancellation policy</a>. Free until 24 hours before; later cancellations may incur a fee.')}
      <p class="ferr" id="agree-hint" ${S.book.agree ? 'hidden' : ''}>${ic('info', 14)}Agree to the cancellation policy before confirming.</p>
    </div>${bookAside(`Confirm · ${money(T.total)}`, 'confirm', { review: true })}</div>${S.vcSheet === 'book' ? vcSheet('book') : ''}`;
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
    return `<div class="split pay-pg"><div class="sec"><h1>Choose payment method</h1>
      <div class="col">${opt(S.book.pay === 'card', 'Visa •••• 4242', 'Credit or debit card', 'pay:card', `${tag('Default')}<span class="ico">${ic('card')}</span>`)}
      ${opt(S.book.pay === 'salon', 'Pay at the salon', 'Pay when you arrive, no charge now', 'pay:salon', `<span class="ico">${ic('store')}</span>`)}
      ${opt(S.book.pay === 'link', 'Payment link', "A secure Stripe link by text or email", 'pay:link', `<span class="ico">${ic('mail')}</span>`)}
      ${opt(S.book.pay === 'gift', 'Gift card', `Balance $25.00 · ${money(Math.max(0, T.total - 25))} due`, 'pay:gift', `<span class="ico gold">${ic('gift')}</span>`)}</div>
      <button class="addnew" data-go="c48"><span class="addnew-i">${ic('plus', 20)}</span><span class="bk-in"><b>Add a new card</b><small>Visa, Mastercard, Amex or Apple Pay</small></span>${ic('right', 16)}</button>
      ${note('You are charged in CAD. Tip and surcharges are added at the salon.', 'info')}
    </div><aside class="side"><div class="card pay-sum">
      <span class="lx-ey">Order summary</span>
      <ul class="ps-items">${bkPlan().map(({ s, name }) => `<li><span class="ps-ic">${ic('spark', 17)}</span><span class="ps-t"><b>${s.name}</b><small>${s.min} min · ${name}</small></span><b class="ps-p">${money(s.price)}</b></li>`).join('')}</ul>
      <div class="ps-meta"><span>${ic('cal', 15)}${when()}</span><span>${ic('pin', 15)}${salon().name}</span></div>
      <dl class="ps-lines"><div><dt>Subtotal</dt><dd>${money(T.sub)}</dd></div>${T.disc ? `<div class="ok"><dt>Savings</dt><dd>−${money(T.disc)}</dd></div>` : ''}<div><dt>Tax</dt><dd>${money(T.tax)}</dd></div></dl>
      <div class="ps-tot"><span>Total <small>CAD</small></span><b>${money(T.total)}</b></div>
      ${btn(S.book.pay === 'salon' ? 'Use this method' : `Pay ${money(T.total)}`, { full: true, act: 'back' })}</div></aside></div>`;
  }
});
ACT.pay = v => { S.book.pay = v; rerender(); };

// time helpers for the confirmation: "10:00 AM" + 90 min -> "11:30 AM"
const addMin = (t, m) => { const [hm, ap] = t.split(' '); let [h, mi] = hm.split(':').map(Number); if (ap === 'PM' && h !== 12) h += 12; if (ap === 'AM' && h === 12) h = 0; const x = h * 60 + mi + m, H = Math.floor(x / 60) % 24, M = x % 60; return `${H % 12 || 12}:${String(M).padStart(2, '0')} ${H < 12 ? 'AM' : 'PM'}`; };
const payDone = { card: 'Visa •••• 4242', salon: 'Pay at the salon', link: `Payment link sent to ${D.user.phone}`, gift: 'Gift card, rest at the salon' };
screen('c26', G3, 'Confirmed', {
  nav: 'bookings', title: 'Booking confirmed', back: false, quiet: true, close: 'c09',
  render: () => {
    const T = bookTotals();
    const t0 = S.book.time || '10:00 AM', t1 = addMin(t0, T.min || 90), saved = Math.round(T.disc * (1 + TAX) * 100) / 100;
    const sal = salon(), ref = 'BH-20418';
    return `<div class="lx cf">
    <section class="cf-hero">${succ()}<h1 class="bk-t">You're booked, ${D.user.first}.</h1><p class="lead">We've texted the details to ${D.user.phone}.</p>
      <div class="cf-acts">${btn('Add to calendar', { ic: 'cal', full: true, act: `toast:Added to calendar|${dayName(S.book.day)}, ${S.book.day} Apr · ${t0}|cal` })}
        <div class="cf-2">${btn('Share', { k: 'ghost', ic: 'share', act: 'toast:Link copied|Share it with a friend|share' })}${btn('Done', { k: 'ghost', go: 'c09' })}</div></div></section>
    <article class="cf-card">
      <button class="cf-head" data-go="c31" aria-label="Open booking ${ref}"><span class="cf-ph">${ART.service(T.items[0] ? T.items[0].cat : 'Color')}</span><span class="cf-ht"><span class="tk-ok"><i></i>Confirmed</span><b class="cf-n">${T.items.map(s => s.name).join(' + ') || 'Color Treatment'}</b><small>Booking #${ref}</small></span>${ic('right', 18)}</button>
      <div class="cf-rows">
        <div class="rv-in">${apptParts({ d: S.book.day, mon: 'Apr', dow: dayName(S.book.day), range: timeRange(t0, T.min || 90), sub: `${FULL_DAY[dayName(S.book.day)]}, ${S.book.day} April · ${T.min || 90} min`, when: { act: `toast:Added to calendar|${dayName(S.book.day)}, ${S.book.day} Apr · ${t0}|cal`, label: '', aria: 'Add to calendar' },
          staff: staffLabel(), role: staffSub(), sal, whereSub: 'Directions', whereTap: { act: `maps:${sal.id}`, aria: `Directions to ${sal.addr}` } })}</div>
        <div class="cf-r"><span class="cf-ic">${ic('card', 20)}</span><span class="cf-t"><small>Payment</small><b>${payDone[S.book.pay] || 'Pay at the salon'}</b></span><span class="cf-amt"><b>${money(T.total)}</b>${saved > 0 ? `<small>You saved ${money(saved)}</small>` : ''}</span></div>
      </div>
      <div class="cf-foot"><span>${ic('shield', 16)}Free cancellation until ${dayName(S.book.day - 1)}, ${S.book.day - 1} Apr · ${t0}</span><span class="cf-fl"><button data-go="c29">Reschedule</button><button data-go="c30">Cancel</button></span></div>
    </article>
    <div class="ok-more"><button class="see" data-act="another">${ic('plus', 16)}Book another visit</button></div></div>`;
  },
  mount: () => confetti(document.querySelector('.view .cf-hero'))
});
ACT.another = () => { S.book.items = []; S.book.voucher = null; S.book.usePoints = false; go('c21'); };

screen('c29', G3, 'Reschedule', {
  nav: 'bookings', title: 'Reschedule', crumb: 'Booking',
  render: () => {
    const er = d => freeTimes(d, [{ w: 'er', at: 0, min: 90 }]), nd = S.cur.rd || 6, list = er(nd), nt = list.includes(S.cur.rt) ? S.cur.rt : list.includes('2:00 PM') ? '2:00 PM' : list[0]; S.cur.rt = nt; // free times of the booked specialist
    // Reschedule v2 (Triet 28 Dec): the current booking as a compact row, one card to pick the new day and time,
    // the policy as a quiet footer; the summary shows from → to with full-width actions
    return `<div class="split rs2"><div class="sec">
      <div class="lx-card rs2-cur"><span class="bk-svph">${ART.service('Color')}</span><div class="rs2-ct"><span class="lx-ey">Current booking</span><b>Sat, 4 Apr · 10:00 AM</b><small>Color Treatment · Emily R. · Downtown</small></div><span class="tk-ok"><i></i>Confirmed</span></div>
      <section class="lx-card rs2-pick" aria-label="Choose a new time">${dateStrip(nd, 'rd', er)}
        <div class="rs2-slots"><span class="flabel">Available times with Emily R.</span>${list.length ? slotGrid(list, nt, 'rt') : `<p class="mut sm">No times left on ${dayName(nd)}, ${nd} Apr. Try another day.</p>`}</div>
        <p class="rs2-f">${ic('clock', 16)}<span>Same service and duration. Times subject to availability.</span></p></section>
      <p class="rs2-pol">${ic('info', 16)}<span>You can reschedule up to 24 hours before your appointment. Choosing a different specialist releases the original one.</span></p>
    </div><aside class="side"><div class="lx-card rs2-sum"><span class="lx-ey">Your new time</span>
      <div class="rs2-ft"><div class="rs2-from"><small>From</small><s>Sat, 4 Apr · 10:00 AM</s></div><span class="rs2-arr">${ic('down', 16)}</span><div class="rs2-to"><small>To</small><b>${dayName(nd)}, ${nd} Apr${nt ? ` · ${nt}` : ''}</b></div></div>
      <p class="rs2-m">Color Treatment · Emily R. · 90 min</p>
      <div class="rs2-acts">${btn('Confirm new time', { full: true, act: 'resched', dis: !nt })}${btn('Keep current time', { full: true, k: 'quiet', act: 'back' })}</div></div></aside></div>`;
  }
});
ACT.rd = d => { S.cur.rd = +d; rerender(); };
ACT.rt = t => { S.cur.rt = t; rerender(); };
ACT.resched = () => { go('c31'); toast('Booking moved', `${dayName(S.cur.rd || 6)}, ${S.cur.rd || 6} Apr · ${S.cur.rt || '2:00 PM'}`, 'cal'); };

screen('c30', G3, 'Cancel appointment', {
  nav: 'bookings', title: 'Cancel appointment', crumb: 'Booking',
  render: () => `<div class="split cx-pg"><div class="sec">
    <div class="lx-card bk-mini cx-mini"><span class="bk-svph">${ART.service('Color')}</span><div class="lx-rt"><span class="lx-ey">Downtown</span><b>Color Treatment</b><span class="cx-mt">${lxM('cal', 'Sat, 4 Apr · 10:00 AM')}${lxM('user', 'Emily R.')}</span></div></div>
    <div class="col"><span class="flabel">Why are you cancelling?</span><div class="cx-r" role="radiogroup">${[['cal', 'Change of plans'], ['clock', 'Found another time'], ['heart', 'Feeling unwell'], ['chat', 'Other']].map(([i, r]) => { const on = curF('cr', 'Change of plans') === r; return `<button class="${on ? 'on' : ''}" role="radio" aria-checked="${on}" data-act="filter:cr:${r}"><span class="pi-ic">${ic(ICONS[i] ? i : 'info', 17)}</span><b>${r}</b><i class="sh-rd">${ic('check', 12)}</i></button>`; }).join('')}</div></div>
    ${field('Anything else? (optional)', '', { id: 'c-note', area: true, ph: 'Tell the salon what happened.' })}
    <p class="cx-note">${ic('info', 16)}<span>Cancelling is final. It's free until 24 hours before; after that the salon may charge a late fee.</span></p>
  </div><aside class="side"><div class="lx-card cx-act"><button class="cx-alt" data-go="c29"><span class="pi-ic">${ic('cal', 18)}</span><span class="bk-in"><b>Reschedule instead</b><small>Keep Emily and your points</small></span>${ic('right', 16)}</button><div class="cx-btns">${btn('Keep booking', { k: 'quiet', act: 'back' })}${btn('Cancel visit', { k: 'danger', act: 'cancelAsk' })}</div></div></aside></div>`
});
function tip(t, d) { return `<div class="col" style="gap:4px"><b>${t}</b><p class="mut sm">${d}</p></div>`; }
ACT.cancelAsk = () => dialog(`<div class="es-dlg">${esArt('cal', 'bad', 'bang')}</div><h2>Cancel this visit?</h2><p class="mut">Color Treatment with Emily R. on Sat, 4 Apr at 10:00 AM will be cancelled.</p><div class="row">${btn('Keep it', { k: 'quiet', cls: 'x' }).replace('<button', '<button data-close')}${btn('Yes, cancel', { k: 'danger', act: 'cancelDo' })}</div>`);
ACT.cancelDo = () => { document.querySelector('.scrim')?.remove(); S.booked = false; go('c35'); toast('Appointment cancelled', 'No fee applies', 'check'); };

// C31 — Booking detail: every field comes from the appointment opened on C35 (default: the next one)
const MO_I = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
screen('c31', G3, 'Booking details', {
  nav: 'bookings', title: 'Booking', crumb: 'Appointment',
  render: () => {
    const b = typeof apSel === 'function' ? apSel() : { d: 4, m: 'Apr', sv: 'Color Treatment', t: '10:00 – 11:30 AM', who: 'Emily R.', sk: 'er', loc: 'Downtown', pz: '$135.60', st: ['Confirmed', 'ok'], dur: 90 };
    const dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(2026, MO_I[b.m], b.d).getDay()], day = `${dow}, ${b.d} ${b.m}`;
    const time = b.future ? b.t.replace(/^Was scheduled for [^·]*· /, '') : b.t;
    const svc = D.services.find(x => x.name === b.sv), cat = svc ? svc.cat : 'Hair', sal = D.salons.find(x => x.name === b.loc) || salon(), who = D.staff.find(x => x.id === b.sk) || stf('er');
    const total = parseFloat(b.pz.replace('$', '')), sub = total / 1.13, tax = total - sub, money2 = n => '$' + n.toFixed(2);
    const status = b.id === 'a1' && S.checkedIn ? ['Checked in', 'ok'] : b.st, s0 = status[0];
    const upcoming = ['Confirmed', 'Awaiting confirmation', 'Checked in'].includes(s0), done = s0 === 'Completed', cancelled = s0 === 'Cancelled', noshow = s0 === 'No-show';
    const toneMap = { ok: 'ok', warn: 'warn', bad: 'bad', mute: '' };
    const actions = upcoming
      ? `${s0 === 'Awaiting confirmation' ? mapA(sal.addr, btn('Directions', { ic: 'nav' })) : btn('Show check-in code', { ic: 'qr', go: 'c32' }) + mapA(sal.addr, btn('Directions', { k: 'lite', ic: 'nav' }))}${btn('Add to calendar', { k: 'lite', ic: 'cal', act: `toast:Added to calendar|${day} · ${time}|cal` })}`
      : `${btn('Book again', { ic: 'plus', act: svc ? `bookSvc:${svc.id}` : '', go: svc ? undefined : 'c21' })}${mapA(sal.addr, btn('Directions', { k: 'lite', ic: 'nav' }))}`;
    // receipt and feedback live inside each finished visit, never on the list (fb2)
    const rev = done && D.reviews.find(x => x.ap === b.id);
    const tiles = upcoming ? [['cal', 'Reschedule', 'Change time', 'c29'], ['x', 'Cancel', 'Free until 24 h', 'c30']]
      : done ? [['receipt', 'View receipt', 'Paid ' + b.pz, 'c33'], rev ? ['user', who.name, 'View profile', 'c17'] : ['star', 'Write review', 'Rate your visit', 'c34']]
      : [['plus', 'Book again', 'Same service', 'c21'], ['user', who.name, 'View profile', 'c17']];
    const steps = cancelled ? [['Booked', 'Request sent to the salon'], ['Cancelled', `Was scheduled for ${day} at ${time.split(' – ')[0]}`]]
      : noshow ? [['Booked', 'Confirmed by the salon'], ['Confirmed', `${day} at ${time.split(' – ')[0]}`], ['No-show', 'You didn’t check in for this visit']]
      : [['Booked', s0 === 'Awaiting confirmation' ? 'Waiting for the salon to confirm' : 'Confirmed by the salon'], ['Confirmed', `${day} at ${time.split(' – ')[0]}`], ['Checked in', 'At reception on the day'], ['Completed', 'Receipt and feedback open here']];
    const reached = cancelled || noshow ? steps.length - 1 : done ? 3 : s0 === 'Checked in' ? 2 : s0 === 'Confirmed' ? 1 : 0;
    const pay = cancelled ? ['No charge', 'This visit was cancelled in time, so nothing was charged.'] : noshow ? [`No-show fee may apply`, 'The salon may charge a late-cancellation or no-show fee under its policy.'] : done ? [`Paid at the salon · ${b.pz}`, 'Visa ·· 4242 · your receipt is ready.'] : [`Pay at the salon · ${b.pz}`, 'No payment has been taken. Your receipt opens here after the visit.'];
    return `${lxHero({ cls: 'bd-hero', img: ART.service(cat), tall: true, eyebrow: `Booking · ${sal.name}`, pill: lxPill(s0, toneMap[status[1]] ?? ''), title: day, sub: `${time} · ${b.sv} with ${who.name}`,
      meta: `${lxM('pin', sal.addr)}${lxM('clock', (b.dur || svc?.min || 60) + ' min')}`, actions })}
    <div class="bd-acts">${tiles.map(([i, t, d, g]) => `<button data-go="${g}"${g === 'c17' ? ` data-set="staff=${who.id}"` : g === 'c33' ? ` data-set="rc=${b.rc || 'ct'}"` : ''}><span class="pi-ic">${ic(ICONS[i] ? i : 'user', 18)}</span><span class="bk-in"><b>${t}</b><small>${d}</small></span></button>`).join('')}</div>
    <div class="split bd-pg"><div class="sec">
      <section class="rv-appt" aria-label="Your appointment">${apptParts({ d: b.d, mon: b.m, dow, range: time, sub: `${FULL_DAY[dow]}, ${b.d} ${({ Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June', Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December' })[b.m] || b.m} · ${b.dur || svc?.min || 60} min`,
        when: upcoming ? { go: 'c29', label: 'Change', aria: 'Reschedule this visit' } : null, st: who, staff: who.name, role: who.role, staffTap: { go: 'c17', set: `staff=${who.id}`, aria: `${who.name}'s profile` }, sal, whereSub: 'Salon details', whereTap: { go: 'c18', aria: `${sal.name} salon details` } })}</section>
      ${rev ? `<section class="card fbk" aria-label="Your feedback"><div class="fbk-h"><h3>Your feedback</h3>${rvStars(rev.n)}</div>${rev.x ? `<p class="fbk-x">“${esc(rev.x)}”</p>` : ''}${rev.tags && rev.tags.length ? `<div class="fbk-t">${rev.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}<small>Posted ${rev.d}</small></section>` : ''}
      <div class="card"><h3>Services</h3>${done && RCPT[b.rc] ? RCPT[b.rc].l.map(x => pr(x[0], x[1])).join('') : pr(`${b.sv} · ${b.dur || svc?.min || 60} min`, money2(sub)) + pr(done || cancelled || noshow ? 'Tax' : 'Estimated tax', money2(tax))}${pr(done ? 'Total paid' : cancelled || noshow ? 'Total (not charged)' : 'Estimated total', b.pz, 'tot')}</div>
      <div class="card flat row">${lxIc('wallet')}<span style="display:grid"><span class="eyebrow">Payment</span><b>${pay[0]}</b><span class="mut sm">${pay[1]}</span></span></div>
      <div class="card flat"><h3>Policy</h3><p class="mut">Free cancellation until 24 hours before your visit. Late cancellations may incur a fee set by the salon.</p></div>
    </div><aside class="side"><div class="card"><h3>Status</h3><div class="timeline">${steps.map(([t, d], k) => `<div class="tl ${k <= reached ? 'done' : k === reached + 1 ? 'cur' : ''}${(cancelled || noshow) && k === steps.length - 1 ? ' end' : ''}"><span class="d">${k <= reached ? ic((cancelled || noshow) && k === steps.length - 1 ? 'x' : 'check') : ''}</span><div><b>${t}</b><p class="mut sm">${d}</p></div></div>`).join('')}</div></div></aside></div>`;
  }
});

// C32 states drawn as the same gold watch dial as the live code, straight on the dark card, no plate behind
const ciDial = k => {
  const g = `ci4${k}`, tick = `<circle cx="80" cy="80" r="75" fill="none" stroke="rgb(240 210 150/.38)" stroke-width="4.5" stroke-dasharray="1.2 6.654" transform="rotate(-90.45 80 80)"/><circle cx="80" cy="80" r="64" fill="none" stroke="rgb(255 255 255/.14)" stroke-width="2.5"/>`;
  const art = k === 'early'
    // the gold arc runs 8:00 to 10:00, the window when check-in is open; the hands show 8:00
    ? `<path d="M24.6 112A64 64 0 0 1 24.6 48" stroke-width="4"/>${[0, 90, 180].map(a => `<path d="M80 27v7" transform="rotate(${a} 80 80)" stroke-width="2.5"/>`).join('')}<path d="M80 80V42" stroke="#fff" stroke-width="3.4"/><path d="M80 80L56.6 93.5" stroke="#fff" stroke-width="3.4"/><circle cx="80" cy="80" r="4.5" fill="url(#${g})" stroke="none"/>`
    : `<path d="M80 16A64 64 0 0 1 86.7 16.35" stroke-width="4"/><path d="M61 50h38M61 110h38" stroke-width="3.4"/><path d="M66 50v8c0 10 14 14 14 22s-14 12-14 22v8M94 50v8c0 10-14 14-14 22s14 12 14 22v8" stroke-width="2.8"/><path d="M71.5 105c1-6 5-9 8.5-11.500 3.500 2.500 7.500 5.500 8.500 11.500z" fill="url(#${g})" stroke-width="1.500"/>`;
  return `<svg class="ci4-dial" viewBox="0 0 160 160" aria-hidden="true"><defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="140" y2="140"><stop offset="0" stop-color="#FBE9B8"/><stop offset=".5" stop-color="#E4BC6C"/><stop offset="1" stop-color="#B98238"/></linearGradient></defs>${tick}<g fill="none" stroke="url(#${g})" stroke-linecap="round" stroke-linejoin="round">${art}</g></svg>`;
};
screen('c32', G3, 'Check-in', {
  nav: 'bookings', title: 'Check in', crumb: 'Booking',
  render: () => {
    const mode = curT('ci', S.checkedIn ? 'Checked in' : 'Ready'), st = stf('er'), sal = salon();
    const code = (S.ciCode || '5708').split('');
    const view = {
      Ready: `<div class="ci4-ring"><svg viewBox="0 0 240 240" aria-hidden="true"><defs><linearGradient id="ci4g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE9B8"/><stop offset=".5" stop-color="#E4BC6C"/><stop offset="1" stop-color="#B98238"/></linearGradient></defs><circle cx="120" cy="120" r="115" fill="none" stroke="rgb(240 210 150/.38)" stroke-width="6" stroke-dasharray="1.4 10.643" transform="rotate(-90.35 120 120)"/><circle cx="120" cy="120" r="100" fill="rgb(255 255 255/.035)" stroke="rgb(255 255 255/.12)" stroke-width="3"/><circle id="ci-r" cx="120" cy="120" r="100" stroke="url(#ci4g)" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="628.4" stroke-dashoffset="0" transform="rotate(-90 120 120)" style="transition:stroke-dashoffset 1s linear"/></svg>
          <div class="ci4-in"><small>Your code</small><b id="ci-code" aria-label="Check-in code">${code.join('')}</b><span id="ci-t">New in 60s</span></div></div>
        <p class="ci4-cap">Show this code at reception, or tap when you arrive.</p>
        <button class="btn full ci4-btn" data-act="checkin">${ic('check', 20)}I'm at reception</button>`,
      'Checked in': `<div class="ci2-state">${succ()}<h2>You're checked in</h2><p>Take a seat. ${st.name} will be with you shortly.</p></div>`,
      Expired: `<div class="ci2-state">${ciDial('expired')}<h2>This code has expired</h2><p>Codes last 60 seconds. Get a fresh one.</p></div><button class="btn full ci4-btn" data-act="ciNew">${ic('refresh', 20)}Get a new code</button>`,
      'Too early': `<div class="ci2-state">${ciDial('early')}<h2>Check-in opens at 8:00 AM</h2><p>Come back on Sat, 4 Apr, two hours before your visit.</p></div>`
    }[mode];
    const chip = { Ready: '<span class="ci2-chip ok"><i></i>Check-in open</span>', 'Checked in': '<span class="ci2-chip ok"><i></i>Checked in</span>', Expired: '<span class="ci2-chip warn"><i></i>Code expired</span>', 'Too early': '<span class="ci2-chip"><i></i>Opens 8:00 AM</span>' }[mode];
    return `<div class="split ci2-wrap"><section class="ci4" aria-label="Check-in pass">
      <div class="ci4-top"><span class="hm7-glow" aria-hidden="true"></span><span class="ci4-mark" aria-hidden="true">${ART.mark(260, '#DC3B7F')}</span>
        <header class="ci4-hd">${ART.logo(22)}${chip}</header>
        <div class="ci4-view">${view}</div></div>
      <dl class="ci4-stub"><div><dt>Guest</dt><dd>${D.user.first} ${D.user.last || 'Johnson'}</dd></div><div><dt>Time</dt><dd>10:00 AM</dd></div><div><dt>With</dt><dd>${st.name}</dd></div></dl></section>
      <aside class="side"><div class="card ci2-info">
        <div class="ci2-r"><span class="pi-ic">${ic('cal', 22)}</span><span><small>Appointment</small><b>Sat, 4 Apr · 10:00 – 11:30 AM</b><em>Color Treatment</em></span></div>
        <div class="ci2-r"><span class="pi-ic">${ic('pin', 22)}</span><span><small>BeaHub ${sal.name}</small><b>${sal.addr}</b></span>${mapA(sal.addr, '<button class="cf-link">Directions</button>')}</div>
        <div class="ci2-tip">${ic('sun', 18)}<span>Turn up your brightness for a faster scan. Each code works once.</span></div></div>
      <div class="card tint col"><span class="flabel">Check-in states (preview)</span>${seg(['Ready', 'Checked in', 'Expired', 'Too early'], 'ci', 'Ready')}</div>${btn('Back to booking', { k: 'ghost', go: 'c31', full: true })}</aside></div>`;
  },
  mount: () => {
    if (!document.getElementById('ci-code')) return;
    let t = 60; const r = document.getElementById('ci-r');
    every(() => { const el = document.getElementById('ci-t'); if (!el) return; t--; if (t <= 0) { t = 60; document.getElementById('ci-code').textContent = ciFresh(); } el.textContent = `New in ${t}s`; r.style.strokeDashoffset = 628.4 * (1 - t / 60); }, 1000);
  }
});
// Expired → a different code, a full 60 seconds, and the live pass again; the button shows it is working meanwhile
const ciFresh = () => { let c; do c = String(1000 + Math.floor(Math.random() * 9000)); while (c === (S.ciCode || '5708')); return (S.ciCode = c); };
ACT.ciNew = () => {
  const b = document.querySelector('.ci4-btn'); if (!b || b.classList.contains('ci4-load')) return;
  b.classList.add('ci4-load'); b.setAttribute('aria-busy', 'true'); b.innerHTML = `${ic('refresh', 20)}Getting your code`;
  setTimeout(() => { ciFresh(); S.tab.ci = 'Ready'; if (b.isConnected) { rerender(); toast('New code ready', 'Show it at reception within 60 seconds', 'check'); } }, 800);
};
ACT.checkin = () => { S.checkedIn = true; S.tab.ci = 'Checked in'; rerender(); toast('Checked in', 'Emily knows you are here', 'check'); };

// one receipt per transaction (S.cur.rc), named by its Order ID: Transactions (C49) shows the chosen one beside its list
const RCPT = {
  ct: { id: 'BH-20377', no: 'RCP-2026-0481', d: 'Sat, 28 Mar', at: '11:34 AM', who: 'Emily R.', ap: 'h1', l: [['Color Treatment · 90 min', '$120.00'], ['Voucher WELCOME10', '–$12.00', 'neg'], ['Tax (13%)', '$14.04'], ['Tip', '$10.00']], tot: '$132.04', pts: '+7 points', by: 'earned on this visit', n: 'Color Treatment' },
  gf: { id: 'BH-20316', no: 'RCP-2026-0212', d: 'Thu, 12 Feb', at: '4:10 PM', who: 'Priya S.', ap: 'h2', l: [['Glow Facial · 60 min', '$95.00'], ['Tax (13%)', '$12.35']], tot: '$107.35', pts: '+9 points', by: 'earned on this visit', n: 'Glow Facial' },
  hb: { id: 'BH-20254', no: 'RCP-2026-0098', d: 'Sat, 24 Jan', at: '10:36 AM', who: 'Emily R.', ap: 'h4', l: [['Haircut & Blowdry · 60 min', '$65.00'], ['Tax (13%)', '$8.45']], tot: '$73.45', pts: '+6 points', by: 'earned on this visit', n: 'Haircut & Blowdry' },
  o3: { id: 'ORD-003', no: 'RCP-2026-0502', d: 'Mon, 6 Apr', at: '9:02 AM', ord: 'ORD-003', wait: true, l: [['2 × Silk Repair Shampoo', '$64.00'], ['1 × Calm Hand Cream', '$18.00'], ['Tax (13%)', '$10.66']], tot: '$92.66', pts: '+8 points', by: 'after delivery', n: 'Shop order' },
  o1: { id: 'ORD-001', no: 'RCP-2026-0225', d: 'Sat, 14 Feb', at: '1:18 PM', ord: 'ORD-001', l: [['2 × Silk Repair Shampoo', '$64.00']], tot: '$64.00', pts: '+6 points', by: 'earned on this order', n: 'Shop order' },
  gc: { id: 'GC-8842-0192', no: 'RCP-2026-0177', d: 'Sun, 1 Feb', at: '9:26 AM', l: [['Gift card', '$75.00']], tot: '$75.00', n: 'Gift card' }
};
S.cur.rc = 'ct';
screen('c33', G3, 'Receipt', {
  nav: 'profile', title: 'Receipt', crumb: 'Transactions',
  render: () => {
    const r = RCPT[S.cur.rc] || RCPT.ct, paid = `<span class="rc-paid${r.wait ? ' wait' : ''}">${ic(r.wait ? 'clock' : 'check', 13)}${r.wait ? 'Pending' : 'Paid'}</span>`, L = (a, b, c = '') => `<div class="rc-l ${c}"><span>${a}</span><i></i><span>${b}</span></div>`;
    return `<div class="split"><div class="rc-wrap"><article class="rc">
    <header class="rc-hd">${ART.logo(30)}<p>${salon().name} · 1188 Robson St, Vancouver<br>(604) 555-0101</p>${paid}</header>
    <div class="rc-no"><small>Order ID</small><b>${r.id}</b><small>${r.d} 2026 · ${r.at}</small></div>
    <div class="rc-sec">${L('Receipt no.', r.no)}${L('Customer', 'Sarah Johnson')}${L('Phone', D.user.phone)}${r.who ? L('Specialist', r.who) : ''}</div>
    <div class="rc-sec">${r.l.map(x => L(...x)).join('')}</div>
    <div class="rc-tot"><span>${r.wait ? 'Total · charged on confirmation' : 'Total paid'}</span><b>${r.tot}</b><small>CAD · Visa •••• 4242</small></div>
    <div class="rc-bc"><div class="lx-bar" aria-hidden="true"></div><small>${r.no}</small></div>
    <p class="rc-ty">Thank you for ${r.who ? 'visiting' : 'choosing'} BeaHub.</p>
    <p class="rc-fine">Stored snapshot · America/Vancouver · tax is never recalculated</p></article></div>
    <aside class="side rc-side">
      <div class="lx-card rc-sum"><div class="rc-sh"><span class="lx-ey">Order ${r.id}</span>${paid}</div><b class="serif rc-amt">${r.tot}</b>
        <span class="rc-meth">${ic('card', 16)}Visa •••• 4242 · ${r.d} · ${r.at}</span>
        ${r.pts ? `<span class="rc-pts">${ic('crown', 16)}<span><b>${r.pts}</b> ${r.by}</span></span>` : ''}</div>
      <div class="rc-acts2">${btn('Download PDF', { ic: 'download', full: true, act: `toast:Receipt downloaded|${r.no}.pdf|check` })}${btn('Email PDF', { k: 'ghost', ic: 'mail', act: 'toast:Receipt sent|sarah@email.com|mail' })}${btn('Share', { k: 'ghost', ic: 'share', act: `toast:Link copied|Receipt ${r.no}|share` })}</div>
      <div class="lx-card rc-links"><div class="lx-list">${r.ap ? lxRow({ i: 'cal', t: 'View booking', d: `${r.n} · ${r.d}`, act: `apOpen:${r.ap}` }) : r.ord ? lxRow({ i: 'bag', t: 'View order', d: `${r.id} · ${r.d}`, go: 'c42', set: `order=${r.ord}` }) : lxRow({ i: 'gift', t: 'My gift cards', d: 'Balances and codes', go: 'c57' })}${lxRow({ i: 'chat', t: 'Something not right?', d: 'Contact the Downtown salon', act: 'toast:Calling Downtown|(604) 555-0101|phone' })}</div></div>
    </aside></div>`;
  }
});

function rateBlock(key) {
  const r = S.rating[key] || 0;
  return `<div class="field"><span class="flabel">Your rating</span><div class="rate" role="radiogroup" aria-label="Rating">${[1, 2, 3, 4, 5].map(k => `<button class="${k <= r ? 'on' : ''}" data-act="rate:${key}:${k}" role="radio" aria-checked="${k === r}" aria-label="${k} star${k > 1 ? 's' : ''}"><svg viewBox="0 0 256 256">${ICONS.starf}</svg></button>`).join('')}<span class="serif" style="font-size:20px;align-self:center;margin-left:8px">${['', 'Not great', 'Okay', 'Good', 'Great', 'Loved it'][r]}</span></div>${r ? '' : '<span class="hint">Choose a rating to post.</span>'}</div>`;
}
ACT.rate = a => { const [k, v] = a.split(':'); S.rating[k] = +v; rerender(); };
function multi(list, key) {
  const sel = S.filter[key] || [];
  return `<div class="chips">${list.map(x => `<button class="chip${sel.includes(x) ? ' on' : ''}" data-act="multi:${key}:${x}" aria-pressed="${sel.includes(x)}">${sel.includes(x) ? ic('check', 16) : ''}${x}</button>`).join('')}</div>`;
}
ACT.multi = a => { const [k, ...v] = a.split(':'), x = v.join(':'); const s = S.filter[k] = Array.isArray(S.filter[k]) ? S.filter[k] : []; s.includes(x) ? s.splice(s.indexOf(x), 1) : s.push(x); rerender(); };
// Photo picker: every chosen photo as a tile, then one Add tile until the limit; pick several at once (Triet 28 Dec)
const PH_MAX = 10;
const photos = (lbl = 'Add photos', n = PH_MAX) => { S.ph = S.ph || {}; const got = S.ph[lbl] || [];
  return `<div class="field"><span class="flabel">${lbl} <small class="mut">· ${got.length ? `${got.length} of ${n}` : `up to ${n}`}</small></span><div class="ph-add">${got.map((u, k) =>
    `<div class="ph-slot has"><img src="${u}" alt="Photo ${k + 1}"><button class="ph-x" data-act="phDel:${lbl}|${k}" aria-label="Remove photo ${k + 1}">${ic('x', 14)}</button></div>`).join('')}${got.length < n
    ? `<label aria-label="Add photos, ${n - got.length} left" data-ph="${lbl}|${n}"><span class="ph-in"><span class="ph-ic">${ic('camera', 26)}</span><small>${got.length ? `Add more` : 'Add photos'}</small></span><input type="file" accept="image/*" multiple hidden></label>` : ''}</div>${got.length >= n ? `<p class="hint">You've added the most photos a review can hold. Remove one to swap it.</p>` : ''}</div>`; };
ACT.phDel = a => { const i = a.lastIndexOf('|'), l = a.slice(0, i), k = +a.slice(i + 1); (S.ph[l] || []).splice(k, 1); rerender(); };
screen('c34', G3, 'Write review', {
  nav: 'bookings', title: 'Write a review', crumb: 'Booking',
  // Balanced for wide layouts (Triet 28 Dec): left = the visit, rating and quick tags; right = words, photos and Post
  render: () => { const b = rvAp(), who = stf(b.sk) || stf('er'), c = D.services.find(x => x.name === b.sv);
    return `<div class="split rv2"><div class="sec">${lxHero({ img: ART.service(c ? c.cat : 'Hair'), eyebrow: `Your visit · ${b.d} ${b.m} 2026`, title: 'How was your visit?', sub: `${b.sv} with ${b.who} · ${b.loc}` })}
    <div class="card col rv-card">${rateBlock('visit')}<div class="field"><span class="flabel">What stood out?</span>${multi(['Great service', 'On time', 'Friendly', 'Clean', 'Good value'], 'rv')}</div></div>
    <div class="card rv-who2"><div class="rv-who">${av(who, 44)}<span><small>Your review for</small><b>${who.name} · ${who.role}</b></span></div><p class="rv-pub">${ic('info', 15)}<span>Reviews show your first name and last initial.</span></p></div></div>
    <aside class="side"><div class="card col rv-card">${field('Tell us more (optional)', '', { id: 'rv-t', area: true, ph: 'What did you love? What could be better?', hint: 'Up to 500 characters.' })}${photos()}</div>
    <div class="card rv-post">${btn('Post review', { full: true, act: 'post', dis: !S.rating.visit })}${S.rating.visit ? '<p class="rv-hint">Posts as Sarah J.</p>' : `<p class="rv-hint">${ic('star', 13)}Tap a star rating to post</p>`}</div></aside></div>`; }
});
// the finished visit being reviewed: the one opened from the Appointment list, else the latest one without feedback
const rvAp = () => { const b = apSel(); return b.st[0] === 'Completed' ? b : AP.hist.find(x => x.st[0] === 'Completed' && !D.reviews.some(r => r.ap === x.id)) || AP.hist[1]; };
const rvStars = n => `<span class="rvs" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(k => `<span class="${k <= n ? 'on' : ''}">${ic('starf', 16)}</span>`).join('')}</span>`;
const addReview = r => { D.reviews = D.reviews.filter(x => x.ref !== r.ref); D.reviews.unshift({ d: 'Just now', ...r, x: (r.x || '').trim() }); };

// C34A — every review this customer has posted, newest first, read only (fb2: Profile > Reviews)
screen('c34a', G3, 'My reviews', {
  nav: 'profile', title: 'My reviews', crumb: 'Profile',
  render: () => {
    const f = curT('mrv', 'All'), all = D.reviews, rows = all.filter(r => f === 'All' || r.k === f), avg = all.length ? (all.reduce((t, r) => t + r.n, 0) / all.length).toFixed(1) : '0';
    const pic = r => r.k === 'Products' ? `<span class="mrv-ph prod">${ART.product(r.kind)}</span>` : `<span class="mrv-ph">${ART.service((D.services.find(x => x.name === r.t) || {}).cat || 'Hair')}</span>`;
    return `<div class="lx mrv">
      <section class="lx-card mrv-sum"><b class="serif">${avg}</b><span class="mrv-st">${rvStars(Math.round(avg))}<span>${all.length} past review${all.length === 1 ? '' : 's'}</span></span><p>All the reviews you’ve shared after your visits and orders.</p></section>
      ${seg(['All', 'Services', 'Products'], 'mrv', 'All')}
      ${rows.length ? `<div class="mrv-list">${rows.map(r => `<article class="lx-card mrv-c"><header>${pic(r)}<span class="mrv-t"><b>${r.t}</b><small>${r.by}</small></span><span class="mrv-pb"><i></i>Published</span></header>
        <div class="mrv-r">${rvStars(r.n)}<small>${r.d}</small></div>${r.x ? `<p>${esc(r.x)}</p>` : ''}
        <footer><span>${r.ap ? 'Booking' : 'Order'} ${r.ref}</span>${r.ap ? `<button class="link" data-act="apOpen:${r.ap}">View booking</button>` : `<button class="link" data-go="c42" data-set="order=${r.ord}">View order</button>`}</footer></article>`).join('')}</div>`
        : `<div class="lx-card">${empty('star', 'No reviews yet', 'After a completed visit or order, your reviews will appear here.')}</div>`}</div>`;
  }
});
// After posting a review: a success sheet with Bea, the stars given and one clear next step (Triet 28 Dec)
const reviewDone = (n, what, home, again) => {
  const stars = Array.from({ length: 5 }, (_, k) => `<span class="${k < n ? 'on' : ''}">${ic('star', 22)}</span>`).join('');
  const s = dialog(`<div class="sh-grab"></div><div class="rvok">${succ()}<h2>Thanks, ${D.user.first}!</h2><div class="rvok-st" role="img" aria-label="${n} out of 5 stars">${stars}</div>
    <p class="mut">Your review for ${what} is posted. Find it any time in Profile, under Reviews.</p>
    <div class="rvok-acts">${btn('Done', { full: true, go: home }).replace('<button', '<button data-close')}${again ? btn(again[0], { k: 'ghost', full: true, ...again[1] }).replace('<button', '<button data-close') : ''}</div></div>`);
  s.classList.add('sheet', 'rvok-sheet');
  S.ph = {}; // the photos went with the review
};
ACT.post = () => { const b = rvAp(), st = stf(b.sk) || stf('er'); addReview({ k: 'Services', t: b.sv, by: `${b.who} · ${b.loc}`, n: S.rating.visit || 5, x: document.getElementById('rv-t')?.value || '', tags: S.filter.rv || [], ap: b.id, ref: b.ref || 'BH-20254' }); S.filter.rv = []; reviewDone(S.rating.visit || 5, st.name, 'c35', ['Book again', { act: 'another' }]); };
document.addEventListener('change', e => { const f = e.target; if (f.type !== 'file' || !f.files[0]) return; const lab = f.closest('label'); if (!lab) return;
  const key = lab.dataset.ph, u = key ? '' : URL.createObjectURL(f.files[0]);
  if (key) { const i = key.lastIndexOf('|'), l = key.slice(0, i), max = +key.slice(i + 1) || PH_MAX; S.ph = S.ph || {}; const arr = S.ph[l] = S.ph[l] || [];
    const files = [...f.files], room = max - arr.length; files.slice(0, room).forEach(x => arr.push(URL.createObjectURL(x)));
    if (files.length > room) toast(`Added ${room} of ${files.length} photos`, `A review holds up to ${max} photos`, 'alert');
    rerender(); return; }
  lab.style.setProperty('background', `center/cover no-repeat url(${u})`, 'important'); lab.firstElementChild.style.display = 'none'; });
