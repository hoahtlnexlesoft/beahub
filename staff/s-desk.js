// THE SPECIALIST'S DAY  s01–s06
// Specialists only receive their bookings: clients and managers make them elsewhere (Thảo 29 Dec).
// This app is: my schedule, the visit in front of me, clock in and out, my pay.
const GA = 'Sign in', GD = 'My day', GT = 'Hours';
const range = a => `${hm(a.start)} – ${hm(a.start + a.dur)}`;
const items = a => a.items.map(i => svc(i).name).join(' + ');
const first = n => n.split(' ')[0];
const stPill = s => `<span class="dl-s s-${s}"><i class="dot-${s}"></i>${STATUS[s][0]}</span>`;
const wide = () => document.querySelector('.screen').clientWidth >= 820;
const keep = (l, o = {}) => btn(l, { k: 'quiet', ...o }).replace('<button', '<button data-close');

// ---------- s01 sign-in: the phone belongs to one person, so it asks only for that person's PIN ----------
screen('s01', GA, 'Unlock', {
  // One app, two sign-ins by role (Thảo 29 Dec): staff sign in on the shared sign-in screen (C04, Staff tab).
  // This screen only unlocks the app for the staff member already signed in on this phone: PIN (Triet 29 Dec), Face ID, or the account password.
  layout: 'bare',
  render: () => { const s = stf(ME()); return `<div class="si2"><div class="si2-l">${PH('photo-1626383137804-ff908d2753a2', 1400)}<span class="si2-sh" aria-hidden="true"></span>${ART.logo(30)}
      <div class="si2-t"><p>Downtown · 1188 Robson St</p><h1>Good morning, <br>${first(s.name)}.</h1></div></div>
    <div class="si2-r"><div class="ul">
      <div class="ul-me">${av(s, 84)}<b>${s.name}</b><small>${s.role} · Staff</small></div>
      <p class="ul-h">Enter your PIN</p>
      <div class="pins" id="pins">${[0, 1, 2, 3].map(() => '<i></i>').join('')}</div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-act="pin:${n}" aria-label="${n}">${n}</button>`).join('')}<button data-act="pinFace" aria-label="Face ID" style="font-size:0">${ic('face', 26)}</button><button data-act="pin:0" aria-label="0">0</button><button data-act="pinDel" aria-label="Delete" style="font-size:0">${ic('left', 24)}</button></div>
      ${ST.pw ? `<form class="ul-pw" onsubmit="return false"><div class="field"><label for="ul-p">Password</label><input class="inp" id="ul-p" type="password" autocomplete="current-password" placeholder="Your BeaHub password"></div><p class="ul-e" id="ul-e" role="alert"></p>${btn('Unlock', { full: true, act: 'pwIn' })}</form>`
        : `<p class="xs mut">Demo PIN: 1234 · or tap Face ID</p><button class="link sm" data-act="pwShow">Forgot your PIN? Use your password</button>`}
      <p class="ul-o">Not ${first(s.name)}? <button class="link sm" data-act="other">Sign in with another account</button></p></div></div></div>`; },
  mount: () => { ST.pin = ''; }
});
ACT.pwShow = () => { ST.pw = 1; rerender(); later(() => document.getElementById('ul-p')?.focus(), 50); };
ACT.pwIn = () => { const p = document.getElementById('ul-p'); if (p.value.length < 4) { document.getElementById('ul-e').textContent = p.value ? 'That password is not right. Try again.' : 'Enter your password.'; p.focus(); return; } ST.pw = 0; unlock(); };
// the review page switches app; on its own the staff app opens the customer app
ACT.toCustomer = () => { closeDlg(); try { if (parent !== window && parent.bhGo) return parent.bhGo('c04'); } catch (e) {} location.href = '../app/index.html#c04'; };
ACT.other = () => { try { localStorage.setItem('bh-as', 'staff'); } catch (e) {} ACT.toCustomer(); };
ACT.lockNow = () => { closeDlg(); go('s01'); };
ACT.logout = () => closeDlg() || dialog(`<h2>Log out of the staff app?</h2><p class="mut">${ckSt() === 'out' ? 'Your schedule and hours stay saved.' : 'You are still clocked in. Logging out does not stop your hours.'}</p><div class="row">${keep('Cancel')}${btn('Log out', { act: 'logoutDo' })}</div>`);
ACT.logoutDo = () => { ST.sel = null; ST.filter = 'All'; closeDlg(); ACT.other(); }; // back to the shared sign-in, Staff tab
ACT.pin = n => {
  ST.pin = (ST.pin || '') + n; document.querySelectorAll('#pins i').forEach((el, k) => el.classList.toggle('on', k < ST.pin.length));
  if (ST.pin.length === 4) { if (ST.pin === '1234') later(unlock, 250); else { const p = document.getElementById('pins'); p.classList.add('shake'); later(() => { p.classList.remove('shake'); ST.pin = ''; p.querySelectorAll('i').forEach(i => i.classList.remove('on')); }, 450); } }
};
ACT.pinDel = () => { ST.pin = (ST.pin || '').slice(0, -1); document.querySelectorAll('#pins i').forEach((el, k) => el.classList.toggle('on', k < ST.pin.length)); };
ACT.pinFace = () => { document.querySelectorAll('#pins i').forEach(el => el.classList.add('on')); later(unlock, 400); };
function unlock() { const n = MY().filter(a => !['cancelled', 'noshow'].includes(a.st)); ST.filter = 'All'; ST.sel = (n.find(a => a.st === 'confirmed') || {}).id || null; go('s02'); toast(`Welcome, ${first(ST.user)}`, `${n.length} bookings today`, 'spark'); }

// ---------- shared: the dark shift card ----------
const SW = { in: 'On shift', break: 'On a break', out: 'Not clocked in' };
const clkBtns = () => ({ in: btn('Take a break', { k: 'cka', ic: 'cup', act: 'clk:break' }) + btn('Clock out', { k: 'ckb', ic: 'out', act: 'clkOut' }), break: btn('End break', { k: 'ckb', ic: 'check', act: 'clk:back' }), out: btn(ck().length ? 'Clock in again' : 'Clock in', { ic: 'clock', act: 'clk:in' }) })[ckSt()];
const clkSub = () => { const st = ckSt(), e = ck(), l = e[e.length - 1], s = shiftOf(TK); return st === 'break' ? `Since ${hm(Math.floor(l[1] / 60))}` : st === 'in' ? `Since ${hm(Math.floor(e.filter(x => x[0] === 'in').pop()[1] / 60))}${s ? ` · shift ends ${hm(s[1])}` : ''}` : l ? `Clocked out at ${hm(Math.floor(l[1] / 60))}` : s ? `Today's shift: ${shT(s)}` : 'Day off today'; };
const hms = s => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}`;
const tick = () => { document.querySelectorAll('[data-clk]').forEach(el => { const s = ckSt() === 'break' && el.dataset.clk === 'dial' ? rested() : worked(); el.innerHTML = `${hms(s)}<small>:${String(s % 60).padStart(2, '0')}</small>`; }); };
ACT.clk = w => { ck().push([w, nowS()]); closeDlg(); rerender(); toast({ in: 'Clocked in', break: 'Break started', back: 'Welcome back', out: 'Clocked out' }[w], w === 'out' ? `${hrs(worked() / 60)} worked today` : `${hm(Math.floor(nowS() / 60))} · Downtown`, w === 'break' ? 'cup' : 'clock'); };
ACT.clkOut = () => { const n = MY().filter(a => ['confirmed', 'checked', 'service'].includes(a.st)).length; dialog(`<h2>Clock out now?</h2><div class="ck-sum"><span><small>Worked</small><b>${hrs(worked() / 60)}</b></span><span><small>Breaks</small><b>${hrs(rested() / 60)}</b></span></div>${n ? `<div class="banner" style="font-size:14px">${ic('alert', 18)}<span>You still have ${n} booking${n > 1 ? 's' : ''} today.</span></div>` : '<p class="mut">All of today\'s bookings are done.</p>'}<div class="row">${keep('Stay on shift')}${btn('Clock out', { act: 'clk:out' })}</div>`); };

// ---------- s02 today ----------
function shiftCard() {
  const live = MY().filter(a => !['cancelled', 'noshow'].includes(a.st)), done = live.filter(a => ['completed', 'paid'].includes(a.st)).length;
  return `<section class="shc s-${ckSt()}"><button class="shc-m" data-go="s05" aria-label="Open the time clock"><span class="shc-s"><i></i>${SW[ckSt()]}</span><b class="shc-t" data-clk="day">${hms(worked())}</b><span class="shc-d">${clkSub()}</span></button>
    <dl class="shc-n"><div><dt>Bookings</dt><dd>${live.length}</dd></div><div><dt>Done</dt><dd>${done}</dd></div><div><dt>Booked time</dt><dd>${hrs(live.reduce((s, a) => s + a.dur, 0)).replace(' 00m', '')}</dd></div></dl>
    <div class="shc-b">${clkBtns()}</div>${apprLine()}</section>`;
}
const row = (a, sel) => { const c = cl(a.client); return `<li><button class="dl-r${sel ? ' sel' : ''}" data-act="sel:${a.id}" aria-pressed="${!!sel}">
    <span class="dl-t"><b>${hm(a.start).replace(/ [AP]M/, '')}</b><small>${hm(a.start).slice(-2)}</small></span>${avc(c, 44)}
    <span class="dl-n"><b>${c.name}</b><span>${items(a)} · ${a.dur}&nbsp;min</span></span>${stPill(a.st)}</button></li>`; };
// the signed-in specialist's own appointments, as a list in time order (Thảo 29 Dec: a list, not a calendar)
function dayList() {
  const f = ST.filter, list = MY().filter(a => f === 'All' || f === a.st);
  if (!list.length) return `<div class="card dl"><p class="dl-0">Nothing here right now.</p></div>`;
  const b = f === 'All' && BREAKS.find(x => x[0] === ME()), rows = list.map(a => [a.start, row(a, wide() && ST.sel === a.id)]);
  if (b) rows.push([b[1], `<li class="dl-b"><span class="dl-t"><b>${hm(b[1]).replace(/ [AP]M/, '')}</b><small>${hm(b[1]).slice(-2)}</small></span><span class="dl-c">${ic('cup', 20)}</span><span class="dl-n"><b>Break</b><span>${b[2]} min</span></span></li>`]);
  return `<div class="card dl"><ul>${rows.sort((x, y) => x[0] - y[0]).map(x => x[1]).join('')}</ul></div>`;
}
const steps = a => { const i = FLOW.indexOf(a.st); return i < 0 ? '' : `<ol class="vs" aria-label="Visit progress">${FLOW.map((k, n) => `<li class="${n < i ? 'done' : n === i ? 'on' : ''}"${n === i ? ' aria-current="step"' : ''}><i>${n < i || a.st === 'paid' ? ic('check', 14) : ''}</i><span>${STATUS[k][0]}</span></li>`).join('')}</ol>`; };
const nextAction = { confirmed: ['Check in', 'checked', 'check'], checked: ['Start service', 'service', 'scissors'], service: ['Finish service', 'completed', 'check'] };
const care = c => CARE[c.id] ? `<ul class="cs">${CARE[c.id].map(([i, l, v]) => `<li class="${i === 'alert' ? 'al' : ''}">${ic(i, 18)}<span><small>${l}</small><b>${v}</b></span></li>`).join('')}</ul>` : c.note ? `<div class="cn${/llerg|ensitive/.test(c.note) ? ' al' : ''}">${ic(/llerg|ensitive/.test(c.note) ? 'alert' : 'doc', 20)}<span><b>Care note</b>${c.note}</span></div>` : '';
const act = a => { const n = nextAction[a.st], c = first(cl(a.client).name);
  return a.k !== TK ? `<p class="vm">${ic('cal', 18)}<span>${a.k < TK ? 'This visit is finished.' : `You can check ${c} in on ${dL(a.k)}.`}</span></p>`
    : n ? btn(n[0], { full: true, ic: n[2], act: `apst:${a.id}:${n[1]}` })
      : `<p class="vm">${ic(a.st === 'completed' ? 'card' : 'check', 18)}<span>${{ completed: `${c} pays at the front desk. This changes to Paid by itself.`, paid: 'Paid. This visit is complete.', noshow: `${c} did not come. The salon follows up.`, cancelled: 'Cancelled by the salon.' }[a.st]}</span></p>`; };
const svcs = a => `<ul class="vl">${a.items.map(i => `<li><span class="art">${ART.service(svc(i).cat)}</span><span><b>${svc(i).name}</b><small>${svc(i).min} min</small></span></li>`).join('')}</ul>`;
function apDetail(a) {
  const c = cl(a.client);
  return `<div class="card vd"><div class="vd-h">${avc(c, 56)}<span><b>${c.name}</b><small>${range(a)}</small></span>${c.tag ? tag(c.tag, c.tag === 'VIP' ? 'gold' : 'ok') : ''}</div>
    ${steps(a)}${svcs(a)}${care(c)}${act(a)}<button class="link sm vd-m" data-go="s03">Open full visit</button></div>`;
}
ACT.apst = v => {
  const [id, to] = v.split(':'), x = ap(id), c = first(cl(x.client).name);
  x.st = to; rerender();
  toast({ checked: `${c} is checked in`, service: 'Service started', completed: 'Service finished' }[to], to === 'completed' ? `${c} pays at the front desk` : `${items(x)} · ${hm(x.start)}`, { checked: 'check', service: 'scissors', completed: 'check' }[to]);
};
ACT.sel = id => { ST.sel = id; const a = ap(id); if (wide() && a.k === TK) { if (current() !== 's02') go('s02'); else rerender(); } else go('s03'); };
screen('s02', GD, 'Today', {
  nav: 'today', title: 'Today', crumb: 'Saturday, 4 April · Downtown',
  render: () => {
    const sel = ST.sel && ap(ST.sel), a = sel && sel.staff === ME() && sel.k === TK ? sel : MY().find(x => x.st === 'confirmed') || MY()[0];
    if (a) ST.sel = a.id;
    return `${shiftCard()}
    <div class="chips st-f" role="group" aria-label="Filter by status">${['All', ...FLOW].map(k => { const n = MY().filter(a => k === 'All' ? !['cancelled', 'noshow'].includes(a.st) : a.st === k).length; return `<button class="chip${ST.filter === k ? ' on' : ''}" aria-pressed="${ST.filter === k}" data-act="flt:${k}">${k === 'All' ? 'All' : `<i class="dot-${k}"></i>${STATUS[k][0]}`}<small>${n}</small></button>`; }).join('')}</div>
    <div class="tw"><div>${dayList()}</div><div class="pane2">${a ? apDetail(a) : ''}</div></div>`;
  },
  mount: () => { tick(); every(tick, 1000); }
});
ACT.flt = f => { ST.filter = f; const l = MY().filter(a => f === 'All' || a.st === f); if (l.length && !l.some(a => a.id === ST.sel)) ST.sel = l[0].id; rerender(); };

// ---------- s03 the visit ----------
screen('s03', GD, 'Visit', {
  nav: 'today', title: 'Visit', crumb: 'My schedule', back: true,
  render: () => { const s = ST.sel && ap(ST.sel), a = s && s.staff === ME() ? s : MY().find(x => x.st === 'confirmed') || MY()[0]; ST.sel = a.id; const c = cl(a.client);
    const past = [['28 Mar', 'Color Treatment', 'er'], ['12 Feb', 'Glow Facial', 'ps'], ['24 Jan', 'Haircut & Blowdry', 'er'], ['9 Jan', 'Gel Manicure', 'er']].filter(x => x[2] === ME()).slice(0, c.visits);
    const who = a.id.charCodeAt(a.id.length - 1) % 3 ? `Booked by ${first(c.name)} in the app` : 'Booked by the salon';
    // services as a small receipt: photo, name, its own time slot and price; who booked it and the total in a soft footer (Triet 30 Dec)
      svt = (() => { let t = a.start; return a.items.map(i => { const v = svc(i), r = [t, t + v.min]; t += v.min; return [v, r]; }); })(), tot = svt.reduce((m, [v]) => m + (v.price || 0), 0), mins = svt.reduce((m, [v]) => m + v.min, 0),
      sv = `<div class="card xvc xvs"><div class="xvs-h"><h3>Services</h3><span>${svt.length} ${svt.length > 1 ? 'services' : 'service'} · ${mins} min</span></div><ul class="xvs-l">${svt.map(([v, r]) => `<li><span class="xvs-p">${ART.service(v.cat)}</span><span class="xvs-t"><b>${v.name}</b><small>${hm(r[0])} – ${hm(r[1])} · ${v.min} min</small></span><em>${money(v.price || 0).replace('.00', '')}</em></li>`).join('')}</ul><div class="xvs-f"><span>${ic('cal', 18)}${who}</span>${svt.length > 1 ? `<span class="xvs-tot"><small>Total</small><em>${money(tot).replace('.00', '')}</em></span>` : ''}</div></div>`,
      vi = `<div class="card xvc"><h3>Visits with you</h3>${past.length ? `<ul class="xvp xvh">${past.map(([d, n]) => `<li><span class="xvh-p">${ART.service({ 'Color Treatment': 'Color', 'Haircut & Blowdry': 'Hair', 'Gel Manicure': 'Nails', 'Glow Facial': 'Skin' }[n])}</span><b>${n}</b><span>${d}</span></li>`).join('')}</ul>` : `<p class="mut">${c.visits ? 'First time with you.' : 'First visit to the salon. Give them a warm welcome.'}</p>`}</div>`,
      ca = `<div class="card xvc v2-c"><h3>Care note</h3>${CARE[c.id] || c.note ? care(c).replace('<b>Care note</b>', '') : '<p class="mut">No notes for this client.</p>'}<p class="mut xs">Read-only. Only for clients booked with you.</p></div>`,
      long = (CARE[c.id] || []).length > 2, col = (...x) => `<div class="v2-l">${x.join('')}</div>`,
      // the two columns stay level whatever the client has on file: a long note stands alone, a short one sits under the services
      cols = long ? col(sv, vi) + col(ca) : past.length ? col(sv, ca) + col(vi) : col(sv) + col(ca, vi);
    // the person and the next step in one band; then what to do and what was done on the left, what to know on the right (Triet 29 Dec)
    return `<div class="v2"><section class="vh"><div class="vh-t">${avc(c, 72)}<span><h2>${c.name}${c.tag ? tag(c.tag, c.tag === 'VIP' ? 'gold' : 'ok') : ''}</h2><p>${a.k === TK ? 'Today' : `${dW(a.k)} ${dS(a.k)}`} · ${range(a)}</p></span></div>${steps(a)}</section>
      ${cols}
      <div class="va">${act(a)}</div></div>`; }
});

// ---------- s05 time clock ----------
function dial() {
  const sh = shiftOf(TK), st = ckSt(), len = sh ? sh[1] - sh[0] : 480, p = Math.min(1, worked() / 60 / len), R = 120, C = 2 * Math.PI * R;
  return `<div class="dial"><svg viewBox="0 0 280 280" aria-hidden="true"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DFBD"/><stop offset=".55" stop-color="var(--c-brand-light)"/><stop offset="1" stop-color="#E2588F"/></linearGradient><radialGradient id="dgl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#E2588F" stop-opacity=".22"/><stop offset=".7" stop-color="#E2588F" stop-opacity=".05"/><stop offset="1" stop-color="#E2588F" stop-opacity="0"/></radialGradient><filter id="dgw" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter></defs><circle cx="140" cy="140" r="104" fill="url(#dgl)"/>
    ${Array.from({ length: 60 }, (_, i) => `<line x1="140" y1="${i % 5 ? 36 : 34}" x2="140" y2="${i % 5 ? 41 : 44}" transform="rotate(${i * 6} 140 140)" stroke="#fff" stroke-opacity="${i % 5 ? .16 : .42}" stroke-width="1.5" stroke-linecap="round"/>`).join('')}
    <circle cx="140" cy="140" r="${R}" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="5"/>${p > 0 ? `<circle cx="140" cy="140" r="${R}" fill="none" stroke="url(#dg)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${p * C} ${C}" transform="rotate(-90 140 140)" opacity=".55" filter="url(#dgw)"/><circle cx="140" cy="140" r="${R}" fill="none" stroke="url(#dg)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${p * C} ${C}" transform="rotate(-90 140 140)"/><circle cx="${(140 + R * Math.cos((p * 360 - 90) * Math.PI / 180)).toFixed(1)}" cy="${(140 + R * Math.sin((p * 360 - 90) * Math.PI / 180)).toFixed(1)}" r="7" fill="#fff" stroke="#E2588F" stroke-width="3"/>` : ''}</svg>
    <div><span>${{ in: 'Worked today', break: 'Break', out: ck().length ? 'Worked today' : 'Ready when you are' }[st]}</span><b data-clk="dial">0:00</b><small>${sh ? `of ${hrs(len).replace(' 00m', '')}` : 'No shift today'}</small></div></div>`;
}
const EV = { in: ['Clocked in', 'clock'], break: ['Break started', 'cup'], back: ['Back from break', 'check'], out: ['Clocked out', 'out'] };
screen('s05', GT, 'Time clock', {
  nav: 'clock', title: 'Time clock', crumb: 'Saturday, 4 April',
  render: () => {
    const sh = SHEET(ME()), wk = [0, 1, 2, 3, 4, 5, 6].map(k => k === TK ? worked() / 60 : (sh.find(x => x.k === k) || {}).m || 0), mx = 600, tot = wk.reduce((a, b) => a + b, 0);
    return `<div class="ck2"><section class="ckp s-${ckSt()}"><span class="shc-s"><i></i>${SW[ckSt()]}</span>${dial()}<p class="ckp-d">${clkSub()}</p><div class="shc-b">${clkBtns()}</div>${apprLine()}<p class="ckp-l">${ic('pin', 16)}Downtown · 1188 Robson St</p></section>
      <div class="ck-r"><div class="card xvc"><h3>Today</h3>${ck().length ? `<ul class="ev">${ck().map(([w, t]) => `<li><span>${ic(EV[w][1], 18)}</span><b>${EV[w][0]}</b><time>${hm(Math.floor(t / 60))}</time></li>`).join('')}</ul>` : '<p class="mut">Clock in when you arrive at the salon.</p>'}</div>
      <div class="card xvc"><div class="vc-h"><h3>This week</h3><b>${hrs(tot)}</b></div><div class="wb">${wk.map((m, k) => `<div class="${k === TK ? 'on' : ''}"><small>${m ? (m / 60).toFixed(1) : ''}</small><span><i style="height:${m ? Math.max(6, m / mx * 100) : 0}%"></i></span><em>${dW(k)}</em></div>`).join('')}</div><button class="link sm" data-go="s06">See timesheet</button></div></div></div>`;
  },
  mount: () => { tick(); every(tick, 1000); }
});

// ---------- s04 my schedule ----------
ACT.week = w => { ST.week = +w; ST.day = ST.week === 0 ? TK : ST.week * 7 + [0, 1, 2, 3, 4, 5, 6].find(i => shiftOf(i)); go('s04'); };
ACT.day = k => { ST.day = +k; rerender(); };
screen('s04', GD, 'Schedule', {
  nav: 'schedule', title: 'Schedule', crumb: 'Set by your manager',
  render: () => {
    const w0 = ST.week * 7, k = ST.day, sh = shiftOf(k), l = dayAp(k), days = [0, 1, 2, 3, 4, 5, 6].map(i => w0 + i), tot = days.reduce((s, d) => { const x = shiftOf(d); return s + (x ? x[1] - x[0] : 0); }, 0);
    return `<div class="wk"><div class="wk-h"><button class="ibtn" data-act="week:${ST.week - 1}" aria-label="Previous week"${ST.week <= -1 ? ' disabled' : ''}>${ic('left')}</button><span><b>${dS(w0)} – ${dS(w0 + 6)}</b><small>${days.filter(d => shiftOf(d)).length} shifts · ${hrs(tot).replace(' 00m', '')}</small></span><button class="ibtn" data-act="week:${ST.week + 1}" aria-label="Next week"${ST.week >= 1 ? ' disabled' : ''}>${ic('right')}</button></div>
      <div class="wk-d" role="tablist" aria-label="Day">${days.map(d => { const x = shiftOf(d); return `<button role="tab" aria-selected="${d === k}" aria-label="${dL(d)} ${dS(d)}, ${x ? shT(x) : 'day off'}" class="${d === k ? 'on' : ''}${d === TK ? ' now' : ''}${x ? '' : ' off'}" data-act="day:${d}"><small>${dW(d)}</small><b>${dayD(d).getDate()}</b><span>${x ? `${(x[0] / 60 + 11) % 12 + 1}–${(x[1] / 60 + 11) % 12 + 1}` : 'Off'}</span></button>`; }).join('')}</div></div>
    <div class="sd"><div class="card xvc sd-s"><h3>${k === TK ? 'Today' : dL(k)}, ${dS(k)}</h3>${sh ? `<b class="sd-t">${shT(sh)}</b><ul class="xvp"><li><b>Location</b><span>Downtown</span></li><li><b>Bookings</b><span>${l.filter(a => !['cancelled', 'noshow'].includes(a.st)).length}</span></li><li><b>Break</b><span>${k === TK ? BREAKS.find(x => x[0] === ME())[2] : 30} min</span></li></ul>` : '<b class="sd-t">Day off</b><p class="mut">Enjoy your rest.</p>'}</div>
      <div>${l.length ? `<div class="card dl"><ul>${l.map(a => row(a)).join('')}</ul></div>` : `<div class="card">${empty('sun', sh ? 'No bookings yet' : 'Nothing booked', sh ? 'New bookings show here as soon as they are made.' : 'You are not working this day.')}</div>`}</div></div>`;
  }
});

// ---------- s06 timesheet ----------
screen('s06', GT, 'Timesheet', {
  nav: 'clock', title: 'Timesheet', crumb: 'Pay period 23 Mar – 5 Apr', back: true,
  render: () => {
    const r = SHEET(ME()), tw = worked() / 60, sum = r.reduce((s, x) => s + x.m, 0) + tw, ok = r.filter(x => x.ok).reduce((s, x) => s + x.m, 0);
    const line = (k, i, o, b, m, st) => `<li><span class="ts-d"><b>${dW(k)}</b><small>${dS(k)}</small></span><span class="ts-t"><b>${hm(i)} – ${o ? hm(o) : 'now'}</b><small>${b ? `${b} min break` : 'No break yet'}</small></span><span class="ts-r"><b>${hrs(m)}</b>${tag(...st)}</span></li>`;
    const grp = (t, a) => `<div class="card xvc"><div class="vc-h"><h3>${t[0]}</h3><b>${hrs(t[1])}</b></div><ul class="ts">${a}</ul></div>`;
    const A = r.filter(x => x.k >= 0).reverse(), B = r.filter(x => x.k < 0).reverse(), li2 = x => line(x.k, x.i, x.o, x.b, x.m, x.ok ? ['Approved', 'ok'] : ['Waiting', 'warn']);
    const e = ck(), now = e.length ? line(TK, Math.floor(e[0][1] / 60), ckSt() === 'out' ? Math.floor(e[e.length - 1][1] / 60) : 0, Math.floor(rested() / 60), tw, ckSt() === 'out' ? ['Waiting', 'warn'] : ['Today', 'rose']) : '';
    return `<section class="ts-h" aria-label="Hours this pay period"><div class="ts-top"><span class="ts-ic">${ic('clock', 22)}</span><div><p class="ts-eb">Total hours</p><b class="ts-n">${hrs(sum)}</b></div><span class="ts-pc">${Math.round(ok / sum * 100)}% approved</span></div><div class="ts-bar" aria-hidden="true"><i style="width:${(ok / sum * 100).toFixed(1)}%"></i></div><div class="ts-leg"><span class="ts-k ok"><i>${ic('check', 16)}</i><span><small>Approved</small><b>${hrs(ok)}</b></span></span><span class="ts-k wt"><i>${ic('hourglass', 16)}</i><span><small>Waiting</small><b>${hrs(sum - ok)}</b></span></span></div></section>
      <div class="ts2">${grp(['This week', A.reduce((s, x) => s + x.m, 0) + tw], now + A.map(li2).join(''))}${grp(['Last week', B.reduce((s, x) => s + x.m, 0)], B.map(li2).join(''))}</div>
      <div class="fix"><span>Is a time wrong? Your manager can correct it.</span>${btn('Ask for a correction', { k: 'ghost', sm: true, act: 'fix' })}</div>`;
  }
});
ACT.fix = () => dialog(`<h2>Ask for a correction</h2><p class="mut">Tell your manager which day and what the right time is.</p><textarea class="inp" id="fx" aria-label="Your message" placeholder="Friday 3 April: I left at 6:15 PM"></textarea><div class="row">${keep('Cancel')}${btn('Send', { act: 'fixDo' })}</div>`);
ACT.fixDo = () => { const t = document.getElementById('fx'); if (!t.value.trim()) return t.focus(); closeDlg(); toast('Request sent', 'Your manager will review it', 'check'); };
