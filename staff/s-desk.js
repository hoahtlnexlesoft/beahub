// FRONT DESK  s01–s07
const GD = 'Front desk';
const H0 = T(8), H1 = T(18), PX = 1.6;
const nextAction = {
  confirmed: [['Check in', 'checked', 'check']],
  checked: [['Start service', 'service', 'scissors']],
  service: [['Finish service', 'completed', 'check']],
  completed: [['Take payment', 'pay', 'card']],
  paid: [['View receipt', 'receipt', 'receipt']],
  noshow: [['Rebook', 'rebook', 'refresh']], cancelled: [['Rebook', 'rebook', 'refresh']]
};
const stTag = s => tag(STATUS[s][0], STATUS[s][1]);
const range = a => `${hm(a.start)} – ${hm(a.start + a.dur)}`;

function apDetail(a) {
  const c = cl(a.client), s = stf(a.staff), tot = apTotal(a);
  const acts = nextAction[a.st];
  return `<div class="card col" style="gap:14px">
    <div class="between">${stTag(a.st)}<span class="mut sm b">${range(a)}</span></div>
    <button class="row" style="text-align:left" data-act="openClient:${c.id}">${avc(c, 52)}<span style="display:grid;flex:1"><b style="font-size:18px">${c.name}</b><span class="mut sm">${c.phone}</span></span>${c.tag ? tag(c.tag, c.tag === 'VIP' ? 'gold' : 'ok') : ''}</button>
    <div class="list">${a.items.map(i => `<div class="li" style="padding:8px 0"><span class="art" style="width:44px;height:40px;flex:none">${ART.service(svc(i).cat)}</span><span class="t"><b>${svc(i).name}</b><span>${svc(i).min} min</span></span><b>${money(svc(i).price)}</b></div>`).join('')}</div>
    ${c.note ? `<div class="banner" style="padding:12px 14px;font-size:13px;font-weight:600;${/llerg|ensitive/.test(c.note) ? '' : 'background:var(--surf2);color:var(--ink)'}">${ic(/llerg|ensitive/.test(c.note) ? 'alert' : 'doc', 18)}<span>${c.note}</span></div>` : ''}
    <div class="between sm"><span class="mut">${c.pts.toLocaleString('en-US')} points · ${c.visits} visits</span><b>${money(tot)}</b></div>
    <div class="col" style="gap:8px">${acts.map(([l, to, i], k) => btn(l, { full: true, k: k ? 'ghost' : '', ic: i, act: `apst:${a.id}:${to}` })).join('')}
      ${['confirmed', 'checked'].includes(a.st) ? `<div class="row" style="gap:8px">${btn('Reschedule', { sm: true, k: 'ghost', act: `resch:${a.id}` })}${btn('No-show', { sm: true, k: 'ghost', act: `apst:${a.id}:noshow` })}${btn('Cancel', { sm: true, k: 'quiet', act: `cancelAp:${a.id}` })}</div>` : ''}</div></div>`;
}
ACT.apst = a => {
  const [id, to] = a.split(':'), x = ap(id), c = cl(x.client);
  if (to === 'pay') { ST.checkout = id; go('s06'); return; }
  if (to === 'receipt') { ST.checkout = id; go('s07'); return; }
  if (to === 'rebook') { S.tab.nbk = 'Booking'; ST.newb = { client: x.client, items: [...x.items], staff: x.staff, time: T(14, 30) }; go('s05'); return; }
  x.st = to; rerender();
  toast({ checked: `${c.name.split(' ')[0]} is checked in`, service: 'Service started', completed: 'Ready for payment', noshow: 'Marked as no-show', confirmed: 'Confirmation sent' }[to] || 'Updated', `${svc(x.items[0]).name} · ${hm(x.start)}`, { checked: 'check', service: 'scissors', completed: 'card', noshow: 'x', confirmed: 'chat' }[to]);
};
ACT.cancelAp = id => dialog(`<h2>Cancel this appointment?</h2><p class="mut">${cl(ap(id).client).name} · ${svc(ap(id).items[0]).name} at ${hm(ap(id).start)}. The client gets a text and the slot opens up.</p><div class="row">${btn('Keep', { k: 'quiet' }).replace('<button', '<button data-close')}${btn('Cancel appointment', { k: 'danger', act: `cancelDo:${id}` })}</div>`);
ACT.cancelDo = id => { closeDlg(); ap(id).st = 'cancelled'; rerender(); toast('Appointment cancelled', 'Client notified by text', 'x'); };
ACT.resch = id => { const a = ap(id); dialog(`<h2>Move ${cl(a.client).name.split(' ')[0]}'s appointment</h2><p class="mut sm">Same specialist · ${a.dur} min</p><div class="slots">${[T(14, 30), T(15), T(15, 30), T(16), T(16, 30), T(17)].map(t => `<button class="slot${conflict(a.staff, t, a.dur, a.id) ? ' off' : ''}" data-act="reschDo:${id}:${t}">${hm(t).replace(' PM', '')}</button>`).join('')}</div><div class="row">${btn('Close', { k: 'quiet' }).replace('<button', '<button data-close')}</div>`); };
ACT.reschDo = v => { const [id, t] = v.split(':'); ap(id).start = +t; closeDlg(); ST.sel = id; rerender(); toast('Appointment moved', `${cl(ap(id).client).name} · ${hm(+t)}`, 'cal'); };
const conflict = (staff, t, dur, skip) => t < NOW || t + dur > H1 || AP.some(a => a.staff === staff && a.id !== skip && !['cancelled', 'noshow'].includes(a.st) && t < a.start + a.dur && a.start < t + dur) || BREAKS.some(([s, b, d]) => s === staff && t < b + d && b < t + dur);
ACT.openClient = id => { ST.client = id; go('s09'); };

// s01 lock / sign in. Staff and customers have separate accounts: the switch at the top goes to the customer sign-in (C04)
screen('s01', GD, 'Staff sign-in', {
  layout: 'bare',
  render: () => `<div class="si2"><div class="si2-l">${PH('photo-1626383137804-ff908d2753a2', 1400)}<span class="si2-sh" aria-hidden="true"></span>${ART.logo(30)}
      <div class="si2-t"><p>Downtown · 1188 Robson St</p><h1>Good morning,<br>team.</h1></div></div>
    <div class="si2-r">
      <div class="seg si2-seg" role="tablist" aria-label="Sign in as"><button role="tab" aria-selected="false" data-act="toCustomer">Customer</button><button role="tab" class="on" aria-selected="true">Staff</button></div>
      <div class="si2-w">${D.staff.map((s, k) => `<button class="${k === (ST.who || 0) ? 'on' : ''}" data-act="who:${k}" aria-pressed="${k === (ST.who || 0)}">${av(s, 60)}<span>${s.name}</span></button>`).join('')}</div>
      <h2>Enter your PIN</h2>
      <div class="pins" id="pins">${[0, 1, 2, 3].map(() => '<i></i>').join('')}</div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-act="pin:${n}" aria-label="${n}">${n}</button>`).join('')}<button data-act="pinFace" aria-label="Face ID" style="font-size:0">${ic('face', 28)}</button><button data-act="pin:0">0</button><button data-act="pinDel" aria-label="Delete" style="font-size:0">${ic('left', 26)}</button></div>
      <p class="xs mut">Demo PIN: 1234 · or tap Face ID</p></div></div>`,
  mount: () => { ST.pin = ''; }
});
// the review page switches app; on its own the staff app opens the customer app
ACT.toCustomer = () => { closeDlg(); try { if (parent !== window && parent.bhGo) return parent.bhGo('c04'); } catch (e) {} location.href = '../app/index.html#c04'; };
ACT.account = () => { const s = stf(ME()); dialog(`<div class="row">${av(s, 52)}<span style="display:grid"><b style="font-size:18px">${s.name}</b><span class="mut sm">${s.role} · Downtown</span></span></div>
  <div class="list">${li('lock', 'Lock screen', 'Stay signed in, unlock with your PIN', ic('right', 18), { act: 'lockNow' })}${li('user', 'Switch to customer app', 'Opens the customer sign-in', ic('right', 18), { act: 'toCustomer' })}</div>
  ${btn('Log out', { full: true, ic: 'out', act: 'logout' })}`); };
ACT.lockNow = () => { closeDlg(); go('s01'); };
ACT.logout = () => closeDlg() || dialog(`<h2>Log out of the staff app?</h2><p class="mut">${ST.user.split(' ')[0]}, your bookings stay saved. The next person signs in with their own PIN.</p><div class="row">${btn('Cancel', { k: 'quiet' }).replace('<button', '<button data-close')}${btn('Log out', { act: 'logoutDo' })}</div>`);
ACT.logoutDo = () => { ST.who = 0; ST.sel = null; ST.filter = 'All'; go('s01'); toast('Logged out', 'See you soon', 'check'); };
ACT.who = k => { ST.who = +k; rerender(); };
ACT.pin = n => {
  ST.pin = (ST.pin || '') + n; document.querySelectorAll('#pins i').forEach((el, k) => el.classList.toggle('on', k < ST.pin.length));
  if (ST.pin.length === 4) { if (ST.pin === '1234') later(unlock, 250); else { const p = document.getElementById('pins'); p.classList.add('shake'); later(() => { p.classList.remove('shake'); ST.pin = ''; p.querySelectorAll('i').forEach(i => i.classList.remove('on')); }, 450); } }
};
ACT.pinDel = () => { ST.pin = (ST.pin || '').slice(0, -1); document.querySelectorAll('#pins i').forEach((el, k) => el.classList.toggle('on', k < ST.pin.length)); };
ACT.pinFace = () => { document.querySelectorAll('#pins i').forEach(el => el.classList.add('on')); later(unlock, 400); };
function unlock() { ST.user = D.staff[ST.who || 0].name; const n = MY().filter(a => !['cancelled', 'noshow'].includes(a.st)); ST.filter = 'All'; ST.sel = (n.find(a => a.st === 'confirmed') || {}).id || null; go('s02'); toast(`Welcome, ${ST.user.split(' ')[0]}`, `${n.length} bookings today`, 'spark'); }

// s02 today
function kpis() {
  const live = MY().filter(a => !['cancelled', 'noshow'].includes(a.st)), n = (...k) => live.filter(a => k.includes(a.st));
  const names = l => l.map(a => cl(a.client).name.split(' ')[0]).join(', ');
  return `<div class="kpis">
    <div class="kpi"><span>My bookings</span><b>${live.length}</b><em>${n('paid').length} paid · ${n('confirmed').length} to come</em></div>
    <div class="kpi"><span>With me now</span><b>${n('checked', 'service').length}</b><em>${names(n('checked', 'service')) || 'No one waiting'}</em></div>
    <div class="kpi"><span>My services today</span><b>$${live.reduce((s, a) => s + apTotal(a), 0).toLocaleString('en-US')}</b><em>${Math.round(live.reduce((s, a) => s + a.dur, 0) / 6) / 10} hours booked</em></div>
    <div class="kpi"><span>To pay</span><b>${n('completed').length}</b><em${n('completed').length ? ' style="color:var(--warn)"' : ''}>${names(n('completed')) || 'All settled'}</em></div></div>`;
}
// one column: the signed-in specialist's own day
function calendar() {
  const me = ME(), list = MY(), match = a => ST.filter === 'All' || ST.filter === a.st;
  const hrs = []; for (let m = H0; m <= H1; m += 60) hrs.push(m);
  return `<div class="cal mine" style="--hh:${60 * PX}px">
    <div class="tcol" style="height:${(H1 - H0) * PX}px">${hrs.map((m, i) => `<span style="top:${(m - H0) * PX}px${i ? '' : ';transform:none'}">${hm(m).replace(':00', '')}</span>`).join('')}</div>
    <div class="col" style="height:${(H1 - H0) * PX}px">
      ${BREAKS.filter(b => b[0] === me).map(([, b, d]) => `<div class="ap st-break" style="top:${(b - H0) * PX + 2}px;height:${d * PX - 4}px"><b>Break</b></div>`).join('')}
      ${list.map(a => { const c = cl(a.client), h = a.dur * PX - 4; return `<button class="ap st-${a.st}${h > 100 ? ' tall' : ''}${ST.sel === a.id ? ' sel' : ''}" style="top:${(a.start - H0) * PX + 2}px;height:${h}px;${match(a) ? '' : 'opacity:.25'}" data-act="sel:${a.id}" aria-label="${esc(c.name)}, ${range(a)}, ${STATUS[a.st][0]}">${avc(c, 36)}<span class="ap-t"><b>${c.name}</b><span>${hm(a.start)} · ${a.items.map(i => svc(i).name).join(' + ')}</span></span><span class="ap-s">${STATUS[a.st][0]}</span></button>`; }).join('')}
      ${NOW > H0 ? `<div class="now" style="top:${(NOW - H0) * PX}px"></div>` : ''}</div></div>`;
}
function upNext() {
  const soon = MY().filter(a => a.st === 'confirmed' && a.start >= NOW).sort((a, b) => a.start - b.start).slice(0, 4);
  return `<div class="card"><div class="between" style="margin-bottom:6px"><h3>Up next</h3>${btn('Check in', { sm: true, k: 'soft', go: 's04', ic: 'qr' })}</div><div class="list">${soon.map(a => `<button class="li" data-act="sel:${a.id}">${avc(cl(a.client), 40)}<span class="t"><b>${cl(a.client).name}</b><span>${hm(a.start)} · ${svc(a.items[0]).name}</span></span>${stTag(a.st)}</button>`).join('') || '<p class="mut sm">No more bookings today.</p>'}</div></div>`;
}
ACT.sel = id => { ST.sel = ST.sel === id ? null : id; if (current() !== 's02') go('s02'); else rerender(); };
screen('s02', GD, 'Today', {
  nav: 'today', title: 'Today', crumb: 'Saturday, 4 April · Downtown',
  render: () => {
    const sel = ST.sel && ap(ST.sel), a = sel && sel.staff === ME() ? sel : null;
    return `${kpis()}
    <div class="chips st-f" role="group" aria-label="Filter by status">${['All', ...FLOW].map(k => { const n = MY().filter(a => k === 'All' ? !['cancelled', 'noshow'].includes(a.st) : a.st === k).length; return `<button class="chip${ST.filter === k ? ' on' : ''}" aria-pressed="${ST.filter === k}" data-act="flt:${k}">${k === 'All' ? '' : `<i class="dot-${k}"></i>`}${k === 'All' ? 'All' : STATUS[k][0]}<small>${n}</small></button>`; }).join('')}</div>
    <div class="tw"><div id="calw">${calendar()}</div><div class="pane2">${a ? apDetail(a) : upNext()}
      <button class="card flat hov row" data-go="s10" style="text-align:left"><span class="ico rose">${ic('bag')}</span><span style="flex:1;display:grid"><b>${SO.filter(o => o.st === 'Pending').length} shop orders to confirm</b><span class="mut sm">Oldest: ORD-003 · Sarah Johnson</span></span>${ic('right', 18)}</button>
      <button class="card flat hov row" data-go="s11" style="text-align:left"><span class="ico gold">${ic('refresh')}</span><span style="flex:1;display:grid"><b>${RF.filter(r => r.st === 'Open').length} refund request</b><span class="mut sm">ORD-001 · $36.16</span></span>${ic('right', 18)}</button></div></div>`;
  },
  mount: () => { const v = document.querySelector('.sview'); if (v && !ST.scrolled) { ST.scrolled = 1; v.scrollTop = 0; } }
});
ACT.flt = f => { ST.filter = f; rerender(); };

screen('s03', GD, 'Appointment', {
  nav: 'today', title: 'Appointment', crumb: 'Today',
  render: () => { const sel = ap(ST.sel), a = sel && sel.staff === ME() ? sel : MY().find(x => x.st === 'confirmed') || MY()[0]; ST.sel = a.id; const c = cl(a.client);
    return `<div class="split"><div class="sec"><section class="hero" style="grid-template-columns:1fr auto;align-items:center;min-height:0"><div class="col" style="gap:8px">${stTag(a.st)}<h1>${c.name}</h1><p style="color:#D9C6D3">${range(a)} · ${a.items.map(i => svc(i).name).join(' + ')}</p></div>${avc(c, 88)}</section>
      <div class="card"><h3 style="margin-bottom:10px">History with us</h3><div class="list">${[['28 Mar', 'Color Treatment', 'Emily R.', 132.04], ['12 Feb', 'Glow Facial', 'Priya S.', 107.35], ['24 Jan', 'Haircut & Blowdry', 'Emily R.', 73.45]].slice(0, Math.min(3, c.visits)).map(([d, s, w, p]) => li('cal', s, `${d} · ${w}`, `<b>${money(p)}</b>`)).join('') || '<p class="mut">First visit — welcome them in.</p>'}</div></div>
      <div class="card col"><h3>Note for the team</h3><textarea class="inp" id="ap-note" placeholder="Add a note the next specialist will see">${esc(c.note)}</textarea>${btn('Save note', { k: 'ghost', sm: true, act: 'toast:Note saved|Visible to the team|doc' })}</div></div>
      <aside class="side">${apDetail(a)}${btn('Message client', { full: true, k: 'ghost', ic: 'chat', act: `msg:${c.id}` })}</aside></div>`; }
});
ACT.msg = id => dialog(`<h2>Text ${cl(id).name.split(' ')[0]}</h2><div class="chips">${['Running 10 min late', 'Your table is ready', 'See you soon!'].map(t => `<button class="chip" data-act="msgT:${t}">${t}</button>`).join('')}</div><textarea class="inp" id="msg-t" placeholder="Write a message"></textarea><div class="row">${btn('Cancel', { k: 'quiet' }).replace('<button', '<button data-close')}${btn('Send text', { act: `msgSend:${id}`, ic: 'chat' })}</div>`);
ACT.msgT = t => { document.getElementById('msg-t').value = t; };
ACT.msgSend = id => { const t = document.getElementById('msg-t').value.trim(); if (!t) { document.getElementById('msg-t').focus(); return; } closeDlg(); toast('Text sent', `To ${cl(id).phone}`, 'chat'); };

// s04 check-in
screen('s04', GD, 'Check-in', {
  nav: 'checkin', title: 'Check-in', crumb: 'Front desk',
  render: () => {
    const next = MY().filter(a => a.st === 'confirmed').sort((a, b) => a.start - b.start)[0];
    const code = ST.code || '', hit = code.length === 4 && code === '5708' ? next : null;
    const arriving = MY().filter(a => a.st === 'confirmed' && a.start < NOW + 150).sort((a, b) => a.start - b.start);
    return `<div class="split"><section class="card" style="display:grid;justify-items:center;gap:18px;padding:32px 20px">
      <div class="col" style="justify-items:center;text-align:center;gap:6px"><h1>Enter the client's code</h1><p class="mut">The 4-digit code on their BeaHub app (Bookings → Check in). Codes refresh every 60 seconds.</p></div>
      <div class="codebox ${code.length === 4 && !hit ? 'shake' : ''}" id="cbox">${[0, 1, 2, 3].map(k => `<span class="${k === code.length ? 'f' : ''}">${code[k] || ''}</span>`).join('')}</div>
      ${hit ? `<div class="card tint row" style="width:min(460px,100%);animation:pop .3s both">${avc(cl(hit.client), 52)}<span style="flex:1;display:grid"><b>${cl(hit.client).name}</b><span class="mut sm">${hm(hit.start)} · ${svc(hit.items[0]).name}</span></span>${btn('Check in', { act: `ciDo:${hit.id}`, ic: 'check' })}</div>`
        : code.length === 4 ? `<p class="banner bad" style="padding:10px 14px">${ic('alert', 18)}No booking matches ${code}. Ask the client to refresh their code.</p>` : `<p class="xs mut">${next ? `Demo: ${cl(next.client).name.split(' ')[0]}'s code is 5708` : 'Everyone booked with you today has checked in.'}</p>`}
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-act="cd:${n}">${n}</button>`).join('')}<button data-act="cdClr" style="font-size:14px;font-family:var(--sans);font-weight:700">Clear</button><button data-act="cd:0">0</button><button data-act="cdDel" style="font-size:0" aria-label="Delete">${ic('left', 26)}</button></div></section>
      <aside class="side"><div class="card"><h3 style="margin-bottom:6px">Arriving soon</h3><div class="list">${arriving.map(a => `<div class="li">${avc(cl(a.client), 40)}<span class="t"><b>${cl(a.client).name}</b><span>${hm(a.start)} · ${svc(a.items[0]).name}</span></span>${btn('Check in', { sm: true, k: 'soft', act: `ciDo:${a.id}` })}</div>`).join('') || '<p class="mut sm">No one due in the next 2 hours.</p>'}</div></div>
      ${btn('Walk-in client', { full: true, k: 'ghost', ic: 'plus', act: 'walkin' })}</aside></div>`;
  }
});
ACT.cd = n => { if ((ST.code || '').length >= 4) ST.code = ''; ST.code = (ST.code || '') + n; rerender(); };
ACT.cdDel = () => { ST.code = (ST.code || '').slice(0, -1); rerender(); };
ACT.cdClr = () => { ST.code = ''; rerender(); };
ACT.ciDo = id => { ap(id).st = 'checked'; ST.code = ''; ST.sel = id; toast(`${cl(ap(id).client).name} checked in`, 'Status is now Check-in', 'check'); go('s02'); };
ACT.walkin = () => { ST.newb = { client: null, items: ['cut'], staff: ME(), time: null }; S.tab.nbk = 'Walk-in'; go('s05'); };

// s05 new booking / walk-in
screen('s05', GD, 'New booking', {
  nav: 'today', title: 'New booking', crumb: 'Front desk',
  render: () => {
    const b = ST.newb; b.staff = ME(); if (!b.items.every(i => svc(i).cat === 'Combo' || stf(b.staff).skills.includes(svc(i).cat))) b.items = [D.services.find(x => stf(b.staff).skills.includes(x.cat)).id]; b.walk = curT('nbk', 'Booking') === 'Walk-in'; const q = (ST.cq || '').toLowerCase(), dur = b.items.reduce((s, i) => s + svc(i).min, 0);
    const staffOk = s => b.items.every(i => s.skills.includes(svc(i).cat) || svc(i).cat === 'Combo');
    const slots = []; for (let t = T(10); t <= T(17, 30); t += 30) slots.push(t);
    const who = b.staff === 'any' ? null : b.staff;
    const total = b.items.reduce((s, i) => s + svc(i).price, 0);
    return `<div class="split"><div class="sec">
      ${seg(['Booking', 'Walk-in'], 'nbk', b.walk ? 'Walk-in' : 'Booking')}
      <div class="card col"><span class="flabel">Client</span>
        ${b.client ? `<div class="row">${avc(cl(b.client), 44)}<span style="flex:1;display:grid"><b>${cl(b.client).name}</b><span class="mut sm">${cl(b.client).phone} · ${cl(b.client).visits} visits</span></span>${btn('Change', { k: 'ghost', sm: true, act: 'nbClient:' })}</div>`
        : `<label class="sbox" style="width:100%;display:flex">${ic('search', 18)}<input id="cq" placeholder="Search name or phone" value="${esc(ST.cq || '')}" aria-label="Search clients"></label>
          <div class="chips">${CL.filter(c => !q || (c.name + c.phone).toLowerCase().includes(q)).slice(0, 6).map(c => `<button class="chip" data-act="nbClient:${c.id}">${c.name}</button>`).join('')}<button class="chip" data-act="nbNew">${ic('plus', 16)}New client</button></div>`}</div>
      <div class="card col"><span class="flabel">Services</span><div class="g3">${[...D.services, D.combo].filter(s => s.cat === 'Combo' || stf(ME()).skills.includes(s.cat)).map(s => { const on = b.items.includes(s.id); return `<button class="opt${on ? ' on' : ''}" data-act="nbSvc:${s.id}"><span class="t" style="flex:1;display:grid"><b class="sm">${s.name}</b><span class="mut xs">${s.min} min · ${money(s.price)}</span></span>${on ? ic('check', 18) : ''}</button>`; }).join('')}</div></div>
      <div class="card col"><span class="flabel">${b.walk ? 'Start time' : 'Time today'}</span><div class="slots">${slots.map(t => { const off = who ? conflict(who, t, dur) : D.staff.filter(staffOk).every(s => conflict(s.id, t, dur)); return `<button class="slot${b.time === t ? ' on' : ''}${off ? ' off' : ''}" data-act="nbTime:${t}">${hm(t).replace(/ [AP]M/, '')}</button>`; }).join('')}</div><span class="hint">Greyed-out times clash with an appointment or a break for the full ${dur} min.</span></div>
    </div><aside class="side"><div class="card col"><span class="eyebrow">Summary</span><b style="font-size:18px">${b.client ? cl(b.client).name : 'No client yet'}</b>
      ${b.items.map(i => pr(svc(i).name, money(svc(i).price))).join('')}${pr('Specialist', stf(ME()).name)}${pr('Time', b.time ? `${hm(b.time)} · ${dur} min` : '—')}${pr('Estimated total', money(total * 1.13), 'tot')}
      ${btn(b.walk ? 'Start walk-in' : 'Create booking', { full: true, act: 'nbDo', dis: !b.client || !b.items.length || !b.time, ic: 'check' })}<p class="xs mut">The client gets a text confirmation and the booking shows in their BeaHub app.</p></div></aside></div>`;
  },
  mount: () => { const i = document.getElementById('cq'); if (i) { i.addEventListener('input', () => { ST.cq = i.value; rerender(); const n = document.getElementById('cq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }); } }
});
ACT.nbClient = id => { ST.newb.client = id || null; ST.cq = ''; rerender(); };
ACT.nbNew = () => dialog(`<h2>New client</h2>${field('Full name', '', { id: 'nc-n', ac: 'name' })}${field('Mobile', '', { id: 'nc-p', type: 'tel', pre: '+1' })}${check('nc-o', true, 'Send them a link to the BeaHub app')}<div class="row">${btn('Cancel', { k: 'quiet' }).replace('<button', '<button data-close')}${btn('Add client', { act: 'ncDo' })}</div>`);
ACT.ncDo = () => { const n = document.getElementById('nc-n').value.trim(); if (!n) { document.getElementById('nc-n').focus(); return; } const id = 'n' + CL.length; CL.push({ id, name: n, phone: document.getElementById('nc-p').value || '—', tag: 'New', pts: 0, visits: 0, spent: 0, last: '—', note: '', col: '#D6377A' }); ST.newb.client = id; closeDlg(); rerender(); toast('Client added', n, 'user'); };
ACT.nbSvc = id => { const it = ST.newb.items, i = it.indexOf(id); if (id === 'combo') ST.newb.items = i < 0 ? ['combo'] : []; else { ST.newb.items = it.filter(x => x !== 'combo'); i < 0 ? ST.newb.items.push(id) : ST.newb.items.splice(ST.newb.items.indexOf(id), 1); } ST.newb.time = null; rerender(); };
ACT.nbStaff = id => { ST.newb.staff = id; ST.newb.time = null; rerender(); };
ACT.nbTime = t => { ST.newb.time = +t; rerender(); };
ACT.nbDo = () => {
  const b = ST.newb, dur = b.items.reduce((s, i) => s + svc(i).min, 0);
  const staff = b.staff !== 'any' ? b.staff : D.staff.find(s => !conflict(s.id, b.time, dur) && b.items.every(i => s.skills.includes(svc(i).cat) || svc(i).cat === 'Combo'))?.id || 'er';
  const id = 'a' + (AP.length + 1);
  AP.push({ id, staff, client: b.client, items: [...b.items], start: b.time, dur, st: b.walk ? 'checked' : 'confirmed' });
  ST.sel = id; ST.filter = 'All'; go('s02'); toast(b.walk ? 'Walk-in started' : 'Booking created', `${cl(b.client).name} · ${hm(b.time)}`, 'cal');
  ST.newb = { client: null, items: ['cut'], staff: ME(), time: null };
};

// s06 checkout
function bill() {
  const want = ap(ST.checkout), a = want && want.staff === ME() ? want : MY().find(x => x.st === 'completed') || MY()[0], c = cl(a.client);
  const lines = [...a.items.map(i => [svc(i).name, svc(i).price, 'svc']), ...Object.entries(ST.extra).filter(([, q]) => q).map(([id, q]) => [`${q} × ${prd(id).name}`, prd(id).price * q, id])];
  const sub = lines.reduce((s, l) => s + l[1], 0);
  const v = D.vouchers.find(x => x.code === ST.voucher);
  let disc = v ? (v.pct ? sub * v.pct / 100 : v.amt) : 0; if (ST.points) disc += 10; disc = Math.min(sub, Math.round(disc * 100) / 100);
  const tax = Math.round((sub - disc) * 13) / 100, svcSub = a.items.reduce((s, i) => s + svc(i).price, 0);
  const tip = Math.round(svcSub * ST.tip) / 100;
  return { a, c, lines, sub, disc, tax, tip, total: sub - disc + tax + tip, pts: Math.floor((sub - disc) / 10) };
}
screen('s06', GD, 'Checkout', {
  nav: 'today', title: 'Checkout', crumb: 'Front desk',
  render: () => {
    const B = bill();
    if (ST.processing) return `<section class="card" style="display:grid;justify-items:center;text-align:center;gap:18px;padding:56px 24px"><div class="term">${ic('card', 56)}</div><h1>${money(B.total)}</h1><p class="lead">Ask ${B.c.name.split(' ')[0]} to tap, insert or swipe on the card reader.</p><p class="mut sm row" style="gap:8px"><span class="spin" style="border-color:var(--line);border-top-color:var(--rose)"></span>Waiting for card reader…</p>${btn('Cancel payment', { k: 'quiet', act: 'payCancel' })}</section>`;
    const toPay = MY().filter(a => a.st === 'completed');
    return `${toPay.length > 1 ? `<div class="chips">${toPay.map(a => `<button class="chip${a.id === B.a.id ? ' on' : ''}" data-act="coPick:${a.id}">${cl(a.client).name}</button>`).join('')}</div>` : ''}
    <div class="split wide"><div class="sec">
      <div class="card row">${avc(B.c, 52)}<span style="flex:1;display:grid"><b style="font-size:18px">${B.c.name}</b><span class="mut sm">${range(B.a)} · ${stf(B.a.staff).name} · ${B.c.pts} points</span></span>${stTag(B.a.st)}</div>
      <div class="card"><h3 style="margin-bottom:6px">Items</h3><div class="list">${B.lines.map(([n, p, k]) => `<div class="li"><span class="t"><b>${n}</b></span><b>${money(p)}</b>${k !== 'svc' ? `<button class="ibtn" data-act="rmx:${k}" aria-label="Remove">${ic('x', 18)}</button>` : ''}</div>`).join('')}</div>
        <span class="flabel" style="display:block;margin:12px 0 8px">Add retail</span><div class="chips">${D.products.map(p => `<button class="chip" data-act="addx:${p.id}">${ic('plus', 14)}${p.name} · ${money(p.price)}</button>`).join('')}</div></div>
      <div class="g2"><div class="card col"><span class="flabel">Voucher</span><div class="chips">${D.vouchers.filter(v => !v.offer).map(v => `<button class="chip${ST.voucher === v.code ? ' on' : ''}" data-act="coV:${v.code}">${v.code}</button>`).join('')}</div>
        <div class="between"><span class="sm"><b>Use 100 points</b><br><span class="mut">$10 off · ${B.c.pts} available</span></span><label class="sw"><input type="checkbox" id="co-pts" ${ST.points ? 'checked' : ''} ${B.c.pts < 100 ? 'disabled' : ''} aria-label="Use points"><i></i></label></div></div>
        <div class="card col"><span class="flabel">Tip on services</span><div class="seg" style="width:100%">${[0, 10, 15, 20].map(t => `<button class="${ST.tip === t ? 'on' : ''}" style="flex:1" data-act="tip:${t}">${t ? t + '%' : 'None'}</button>`).join('')}</div><span class="hint">Tips go 100% to ${stf(B.a.staff).name}.</span></div></div>
      <div class="card col"><span class="flabel">Payment method</span><div class="g4">${[['card', 'card', 'Card reader'], ['cash', 'wallet', 'Cash'], ['gift', 'gift', 'Gift card'], ['link', 'mail', 'Pay link']].map(([k, i, l]) => `<button class="opt${ST.pay === k ? ' on' : ''}" style="flex-direction:column;align-items:flex-start;gap:8px" data-act="pm:${k}"><span class="ico ${ST.pay === k ? 'rose' : ''}">${ic(i)}</span><b class="sm">${l}</b></button>`).join('')}</div></div>
    </div><aside class="side"><div class="card col">${pr('Subtotal', money(B.sub))}${B.disc ? pr('Discounts', money(-B.disc)) : ''}${pr('Tax (13%)', money(B.tax))}${pr(`Tip (${ST.tip}%)`, money(B.tip))}${pr('Total', money(B.total), 'tot')}
      <div class="banner ok" style="padding:10px 14px;font-size:13px">${ic('crown', 18)}<span>${B.c.name.split(' ')[0]} earns ${B.pts} points</span></div>
      ${btn(`Charge ${money(B.total)}`, { full: true, act: 'charge', ic: 'card', dis: B.a.st !== 'completed' })}${B.a.st !== 'completed' ? '<p class="xs mut">Finish the service before taking payment.</p>' : ''}</div></aside></div>`;
  },
  mount: () => { const p = document.getElementById('co-pts'); p && p.addEventListener('change', e => { ST.points = e.target.checked; rerender(); }); }
});
ACT.coPick = id => { ST.checkout = id; ST.extra = {}; rerender(); };
ACT.addx = id => { ST.extra[id] = (ST.extra[id] || 0) + 1; rerender(); };
ACT.rmx = id => { delete ST.extra[id]; rerender(); };
ACT.coV = c => { ST.voucher = ST.voucher === c ? null : c; rerender(); };
ACT.tip = t => { ST.tip = +t; rerender(); };
ACT.pm = k => { ST.pay = k; rerender(); };
ACT.charge = () => { if (ST.pay === 'cash') { finishPay(); return; } ST.processing = true; rerender(); later(finishPay, 2600); };
ACT.payCancel = () => { ST.processing = false; rerender(); };
function finishPay() { const B = bill(); ST.lastBill = B; ST.processing = false; B.a.st = 'paid'; B.c.pts += B.pts - (ST.points ? 100 : 0); go('s07'); }

screen('s07', GD, 'Payment complete', {
  nav: 'today', title: 'Payment complete', back: false,
  render: () => {
    const B = ST.lastBill || bill();
    return `<div class="split"><section class="card" style="position:relative;overflow:hidden;display:grid;justify-items:center;text-align:center;gap:12px;padding:44px 24px">
      ${succ()}
      <h1>${money(B.total)} paid</h1><p class="lead">${B.c.name} earned ${B.pts} points · ${{ card: 'Visa •••• 4242', cash: 'Cash', gift: 'Gift card', link: 'Pay link' }[ST.pay]}</p>
      <div class="row" style="flex-wrap:wrap;justify-content:center">${btn('Book next visit', { ic: 'cal', act: `apst:${B.a.id}:rebook` })}${btn('Email receipt', { k: 'ghost', ic: 'mail', act: 'toast:Receipt emailed|Sent to the client|mail' })}${btn('Print', { k: 'ghost', ic: 'receipt', act: 'toast:Sent to printer|Front desk printer|receipt' })}${btn('Done', { k: 'soft', act: 'done' })}</div></section>
      <aside class="side"><article class="card col" style="gap:6px"><div class="between">${ART.logo(24)}${tag('Paid', 'ok')}</div><p class="mut xs">Downtown · RCP-2026-0482 · Sat 4 Apr</p><hr class="hr">${B.lines.map(([n, p]) => pr(n, money(p))).join('')}${B.disc ? pr('Discounts', money(-B.disc)) : ''}${pr('Tax (13%)', money(B.tax))}${pr('Tip', money(B.tip))}${pr('Total', money(B.total), 'tot')}</article></aside></div>`;
  },
  mount: () => confetti(document.querySelector('.sview .card'))
});
ACT.done = () => { ST.extra = {}; ST.voucher = null; ST.points = false; ST.tip = 15; ST.sel = null; go('s02'); };
