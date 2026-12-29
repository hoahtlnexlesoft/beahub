// CLIENTS, SHOP & OPERATIONS  s08–s18
const GC = 'Clients', GO = 'Shop orders', GM = 'Manage', GS = 'States';

screen('s08', GC, 'Clients', {
  nav: 'clients', title: 'Clients', crumb: 'Downtown · ' + CL.length + ' clients',
  render: () => {
    const f = curF('cl', 'All'), q = (ST.clq || '').toLowerCase();
    const rows = CL.filter(c => (f === 'All' || c.tag === f || (f === 'Today' && MY().some(a => a.client === c.id))) && (!q || (c.name + c.phone).toLowerCase().includes(q)));
    return `<div class="between"><label class="sbox" style="display:flex;width:min(380px,100%)">${ic('search', 18)}<input id="clq" placeholder="Search name or phone" value="${esc(ST.clq || '')}" aria-label="Search clients"></label>${chips(['All', 'Today', 'VIP', 'New'], 'cl', 'All')}${btn('Add client', { ic: 'plus', act: 'nbNewC' })}</div>
    <div class="card" style="padding:4px 8px;overflow-x:auto"><table class="tbl"><thead><tr><th>Client</th><th class="hide-n">Phone</th><th>Last visit</th><th>Visits</th><th>Spent</th><th>Points</th></tr></thead><tbody>
      ${rows.map(c => `<tr class="click" data-act="openClient:${c.id}"><td><span class="row" style="gap:10px">${avc(c, 36)}<b>${c.name}</b>${c.tag ? tag(c.tag, c.tag === 'VIP' ? 'gold' : 'ok') : ''}</span></td><td class="hide-n mut">${c.phone}</td><td>${c.last}</td><td>${c.visits}</td><td>${money(c.spent).replace('.00', '')}</td><td>${c.pts.toLocaleString('en-US')}</td></tr>`).join('') || `<tr><td colspan="6">${empty('user', 'No clients found', 'Try another name or phone number.')}</td></tr>`}
    </tbody></table></div>`;
  },
  mount: () => { const i = document.getElementById('clq'); i && i.addEventListener('input', () => { ST.clq = i.value; rerender(); const n = document.getElementById('clq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }); }
});
ACT.nbNewC = () => { ST.newb = { client: null, items: ['cut'], staff: ME(), time: null }; ACT.nbNew(); };

screen('s09', GC, 'Client profile', {
  nav: 'clients', title: 'Client', crumb: 'Clients',
  render: () => {
    const c = cl(ST.client) || CL[0], up = MY().filter(a => a.client === c.id && !['paid', 'cancelled', 'noshow'].includes(a.st));
    const t = curT('cp', 'Visits');
    return `<section class="hero" style="grid-template-columns:auto 1fr auto;align-items:center;min-height:0">${avc(c, 96)}<div class="col" style="gap:8px"><div class="row">${c.tag ? tag(c.tag, c.tag === 'VIP' ? 'gold' : 'ok') : ''}<span style="color:#D9C6D3;font-size:13px">Client since 2024 · Downtown</span></div><h1>${c.name}</h1><p style="color:#D9C6D3">${c.phone}</p></div>
      <div class="col">${btn('Book', { ic: 'cal', act: `bookFor:${c.id}` })}${btn('Text', { k: 'lite', ic: 'chat', act: `msg:${c.id}` })}</div></section>
    <div class="kpis"><div class="kpi"><span>Visits</span><b>${c.visits}</b></div><div class="kpi"><span>Total spent</span><b>${money(c.spent).replace('.00', '')}</b></div><div class="kpi"><span>Points</span><b>${c.pts.toLocaleString('en-US')}</b></div><div class="kpi"><span>Last visit</span><b style="font-size:24px">${c.last}</b></div></div>
    <div class="split"><div class="sec">${seg(['Visits', 'Purchases', 'Notes'], 'cp', 'Visits')}
      ${t === 'Visits' ? `<div class="card" style="padding:6px 18px"><div class="list">${c.visits ? [['28 Mar', 'Color Treatment', 'Emily R.', 132.04], ['12 Feb', 'Glow Facial', 'Priya S.', 107.35], ['24 Jan', 'Haircut & Blowdry', 'Emily R.', 73.45]].slice(0, Math.min(3, c.visits)).map(([d, s, w, p]) => li('cal', s, `${d} · ${w} · ★★★★★`, `<b>${money(p)}</b>`)).join('') : empty('cal', 'No visits yet', 'Their first visit will show here.')}</div></div>`
        : t === 'Purchases' ? `<div class="card" style="padding:6px 18px"><div class="list">${SO.filter(o => o.client === c.id).map(o => li('bag', o.id, `${o.at} · ${o.items.map(([i, q]) => q + ' × ' + prd(i).name).join(', ')}`, `<b>${money(o.total)}</b>`, { act: `openOrder:${o.id}` })).join('') || empty('bag', 'No shop orders', 'Products they buy in the app or at the desk show here.')}</div></div>`
          : `<div class="card col"><textarea class="inp" placeholder="Preferences, formulas, allergies…">${esc(c.note)}</textarea>${btn('Save note', { sm: true, k: 'ghost', act: 'toast:Note saved|Visible to the whole team|doc' })}</div>`}
    </div><aside class="side"><div class="card"><h3 style="margin-bottom:6px">Upcoming</h3>${up.map(a => `<button class="li" data-act="sel:${a.id}"><span class="ico rose">${ic('cal')}</span><span class="t"><b>Today · ${hm(a.start)}</b><span>${a.items.map(i => svc(i).name).join(' + ')}</span></span>${stTag(a.st)}</button>`).join('') || '<p class="mut sm">Nothing booked.</p>'}</div>
      ${c.note ? `<div class="card col"><span class="eyebrow">Team note</span><p>${c.note}</p></div>` : ''}</aside></div>`;
  }
});
ACT.bookFor = id => { ST.newb = { client: id, items: ['cut'], staff: ME(), time: null }; S.tab.nbk = 'Booking'; go('s05'); };

// orders
ACT.openOrder = id => { ST.order = id; go('s10'); };
const nextOrder = { Pending: ['Confirm order', 'Processing'], Processing: ['Mark as packed', 'Ready'], Ready: ['Mark as collected / shipped', 'Completed'] };
screen('s10', GO, 'Shop orders', {
  nav: 'orders', title: 'Shop orders', crumb: 'Orders from the BeaHub app',
  render: () => {
    const t = curT('so', 'Pending'), list = SO.filter(o => o.st === t || (t === 'Ready' && o.st === 'Ready'));
    const o = SO.find(x => x.id === ST.order && x.st === t) || list[0];
    return `${seg(['Pending', 'Processing', 'Ready', 'Completed'].map(s => s), 'so', 'Pending')}
    <div class="tw" style="grid-template-columns:minmax(0,1fr) 380px"><div class="card" style="padding:6px 18px"><div class="list">${list.map(x => `<button class="li" data-act="pickOrder:${x.id}" style="${o && o.id === x.id ? 'background:var(--rsoft)' : ''}">${avc(cl(x.client), 40)}<span class="t"><b>${x.id} · ${cl(x.client).name}</b><span>${x.at} · ${x.mode}</span></span><b>${money(x.total)}</b>${tag(x.st, x.st === 'Pending' ? 'warn' : x.st === 'Completed' ? 'ok' : 'rose')}</button>`).join('') || empty('bag', `No ${t.toLowerCase()} orders`, 'New orders from the app land in Pending.')}</div></div>
    ${o ? `<div class="pane2"><div class="card col"><div class="between"><h2>${o.id}</h2>${tag(o.st, o.st === 'Pending' ? 'warn' : 'ok')}</div><p class="mut sm">${cl(o.client).name} · ${o.at}</p>
      <div class="list">${o.items.map(([i, q]) => `<div class="li" style="padding:8px 0"><span class="art" style="width:52px;height:52px;flex:none">${ART.product(prd(i).kind)}</span><span class="t"><b>${q} × ${prd(i).name}</b><span>${STOCK[i]} in stock</span></span><b>${money(prd(i).price * q)}</b></div>`).join('')}</div>
      ${pr('Total paid', money(o.total), 'tot')}<div class="row sm" style="align-items:flex-start">${ic(o.mode === 'Pickup' ? 'store' : 'truck', 18)}<span>${o.addr}</span></div>
      ${nextOrder[o.st] ? btn(nextOrder[o.st][0], { full: true, act: `ordNext:${o.id}`, ic: 'check' }) : ''}${o.st === 'Pending' ? btn('Decline & refund', { full: true, k: 'ghost', act: `ordDecline:${o.id}` }) : ''}
      <p class="xs mut">The client sees each step in their app's order tracker.</p></div></div>` : ''}</div>`;
  }
});
ACT.pickOrder = id => { ST.order = id; rerender(); };
ACT.ordNext = id => { const o = SO.find(x => x.id === id), [l, to] = nextOrder[o.st]; o.st = to; if (to === 'Processing') o.items.forEach(([i, q]) => STOCK[i] -= q); S.tab.so = to; rerender(); toast(`${id} · ${to}`, `${cl(o.client).name} has been notified`, 'truck'); };
ACT.ordDecline = id => { const o = SO.find(x => x.id === id); o.st = 'Completed'; rerender(); toast(`${id} declined`, 'Refund issued to the original card', 'refresh'); };

screen('s11', GO, 'Refund requests', {
  nav: 'orders', title: 'Refund requests', crumb: 'Shop orders',
  render: () => `<div class="g2" style="align-items:start">${RF.map(r => `<article class="card col"><div class="between"><span class="row">${avc(cl(r.client), 40)}<span style="display:grid"><b>${cl(r.client).name}</b><span class="mut sm">${r.order} · ${r.at}</span></span></span>${tag(r.st, r.st === 'Open' ? 'warn' : r.st === 'Approved' ? 'ok' : 'bad')}</div>
      <div class="between"><span class="flabel">${r.reason}</span><b style="font-size:20px">${money(r.amount)}</b></div><p class="mut">“${r.text}”</p>
      <div class="row">${[0, 1].map(() => `<span class="art" style="width:72px;height:72px">${ART.product('shampoo')}</span>`).join('')}<span class="xs mut">2 photos from the client</span></div>
      ${r.st === 'Open' ? `<div class="row">${btn('Approve refund', { act: `rf:${r.id}:Approved`, ic: 'check' })}${btn('Decline', { k: 'ghost', act: `rf:${r.id}:Declined` })}</div>` : `<p class="xs mut">Refunded to Visa •••• 4242 · processed by Anna B.</p>`}</article>`).join('')}</div>
    ${note('Refunds go back to the original payment method. The client sees the status in their app.')}`
});
ACT.rf = v => { const [id, st] = v.split(':'); RF.find(r => r.id === id).st = st; rerender(); toast(`Refund ${st.toLowerCase()}`, st === 'Approved' ? '$36.16 back to Visa •••• 4242 in 3–5 days' : 'Client notified with your reason', st === 'Approved' ? 'check' : 'x'); };

// team
screen('s12', GM, 'Team & shifts', {
  nav: 'team', title: 'Team & shifts', crumb: 'Week of 30 Mar – 5 Apr',
  render: () => {
    const days = ['Mon 30', 'Tue 31', 'Wed 1', 'Thu 2', 'Fri 3', 'Sat 4', 'Sun 5'];
    const sh = { er: ['9–5', '9–5', 'Off', '10–6', '10–6', '9–5', 'Off'], ml: ['Off', '10–6', '10–6', '10–6', '9–5', '9–5', 'Off'], ps: ['9–5', 'Off', '9–5', '9–5', '12–8', '8–4', '10–5'], dk: ['12–8', '12–8', '12–8', 'Off', 'Off', '9–6', '10–5'] };
    const busy = id => { const a = AP.find(x => x.staff === id && ['service', 'checked'].includes(x.st)); return a ? ['Serving', 'rose', 'With a client'] : BREAKS.some(([s, b, d]) => s === id && NOW >= b && NOW < b + d) ? ['On break', 'gold', ''] : ['Free now', 'ok', 'Next ' + hm((AP.filter(x => x.staff === id && x.start > NOW).sort((p, q) => p.start - q.start)[0] || {}).start || T(17))]; };
    return `<div class="g4">${D.staff.map(s => { const [l, k, d] = busy(s.id), n = AP.filter(a => a.staff === s.id && !['cancelled', 'noshow'].includes(a.st)), mins = n.reduce((x, a) => x + a.dur, 0); return `<article class="card col" style="gap:10px"><div class="row">${av(s, 48)}<span style="display:grid"><b>${s.name}</b><span class="mut sm">${s.role}</span></span></div>${tag(l, k)}<span class="mut sm">${d || '&nbsp;'}</span><div class="col" style="gap:4px"><div class="between xs mut"><span>Booked today</span><span>${Math.round(mins / 480 * 100)}%</span></div><div class="bar"><i style="width:${Math.min(100, mins / 480 * 100)}%;background:var(--rose)"></i></div></div></article>`; }).join('')}</div>
    <div class="card" style="overflow-x:auto"><table class="tbl"><thead><tr><th>Specialist</th>${days.map(d => `<th style="${d === 'Sat 4' ? 'color:var(--rink)' : ''}">${d}</th>`).join('')}</tr></thead><tbody>${D.staff.map(s => `<tr><td><span class="row" style="gap:8px">${av(s, 30)}<b class="sm">${s.name}</b></span></td>${sh[s.id].map((x, k) => `<td><span class="shift" style="background:${x === 'Off' ? 'var(--surf2)' : k === 5 ? 'var(--rose)' : 'var(--rsoft)'};color:${x === 'Off' ? 'var(--mut)' : k === 5 ? '#fff' : 'var(--rink)'}">${x}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="row">${btn('Request time off', { k: 'ghost', ic: 'cal', act: 'toast:Request sent|Your manager will review it|cal' })}${btn('Swap a shift', { k: 'ghost', ic: 'refresh', act: 'toast:Swap request posted|Visible to the team|refresh' })}</div>`;
  }
});

// reports
screen('s13', GM, 'Reports', {
  nav: 'reports', title: 'Reports', crumb: 'Downtown',
  render: () => {
    const p = curT('rp', 'Week');
    const W = { Today: [[9, 180], [10, 260], [11, 310], [12, 140], [13, 220], [14, 330], [15, 290], [16, 160], [17, 70]], Week: [['Mon', 1420], ['Tue', 1610], ['Wed', 1280], ['Thu', 1890], ['Fri', 2340], ['Sat', 2870], ['Sun', 1150]], Month: [['W1', 9800], ['W2', 11250], ['W3', 10400], ['W4', 12560]] }[p];
    const mx = Math.max(...W.map(x => x[1])), sum = W.reduce((s, x) => s + x[1], 0);
    return `<div class="between">${seg(['Today', 'Week', 'Month'], 'rp', 'Week')}${btn('Export CSV', { k: 'ghost', sm: true, ic: 'download', act: 'toast:Report ready|Emailed to the salon manager|mail' })}</div>
    <div class="kpis"><div class="kpi"><span>Revenue</span><b>${money(sum).replace('.00', '')}</b><em>+9% vs previous</em></div><div class="kpi"><span>Appointments</span><b>${{ Today: 16, Week: 94, Month: 388 }[p]}</b><em>+6%</em></div><div class="kpi"><span>Avg. ticket</span><b>$${{ Today: 113, Week: 135, Month: 113 }[p]}</b><em>+4%</em></div><div class="kpi"><span>No-shows</span><b>${{ Today: 1, Week: 3, Month: 11 }[p]}</b><em style="color:var(--warn)">2.8% rate</em></div></div>
    <div class="split"><div class="card"><div class="between"><h3>Revenue</h3><span class="mut sm">Sample data · CAD</span></div><div class="bars">${W.map(([l, v]) => `<div><span class="xs b">${v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v}</span><i class="${v === mx ? 'hi' : ''}" style="height:${v / mx * 140}px"></i><span>${typeof l === 'number' ? hm(T(l)).replace(':00', '') : l}</span></div>`).join('')}</div></div>
      <div class="card"><h3 style="margin-bottom:8px">Service mix</h3>${[['Color', 38], ['Hair', 27], ['Skin', 16], ['Massage', 11], ['Nails', 5], ['Grooming', 3]].map(([n, v]) => `<div class="hbar" style="grid-template-columns:80px 1fr 40px"><span>${n}</span><span class="t"><i style="width:${v / 38 * 100}%"></i></span><b>${v}%</b></div>`).join('')}</div></div>
    <div class="g2"><div class="card"><h3 style="margin-bottom:8px">Team leaderboard</h3>${D.staff.map((s, k) => `<div class="li">${av(s, 36)}<span class="t"><b>${s.name}</b><span>${[31, 26, 22, 15][k]} appointments · ★ ${s.rate}</span></span><b>${money([4120, 3560, 2480, 1390][k]).replace('.00', '')}</b></div>`).join('')}</div>
      <div class="card"><h3 style="margin-bottom:8px">Retail</h3>${D.products.slice(0, 5).map((pp, k) => `<div class="hbar" style="grid-template-columns:150px 1fr 40px"><span>${pp.name}</span><span class="t"><i style="width:${[100, 72, 55, 40, 30][k]}%;background:var(--leaf)"></i></span><b>${[18, 13, 10, 7, 5][k]}</b></div>`).join('')}<p class="xs mut" style="margin-top:8px">Units sold this ${p.toLowerCase()}.</p></div></div>`;
  }
});

// inventory
screen('s14', GM, 'Inventory', {
  nav: 'inventory', title: 'Inventory', crumb: 'Retail stock · Downtown',
  render: () => `${D.products.some(p => STOCK[p.id] <= 5) ? `<div class="banner">${ic('alert')}<span>${D.products.filter(p => STOCK[p.id] <= 5).map(p => p.name).join(', ')} running low.</span>${btn('Reorder all low', { sm: true, k: 'ink', act: 'reorderAll' })}</div>` : `<div class="banner ok">${ic('check')}<span>Stock levels look healthy.</span></div>`}
    <div class="card" style="padding:4px 8px;overflow-x:auto"><table class="tbl"><thead><tr><th>Product</th><th class="hide-n">Size</th><th>Price</th><th>In stock</th><th>Adjust</th></tr></thead><tbody>
    ${D.products.map(p => { const n = STOCK[p.id]; return `<tr><td><span class="row" style="gap:10px"><span class="art" style="width:44px;height:44px;flex:none">${ART.product(p.kind)}</span><b>${p.name}</b></span></td><td class="hide-n mut">${p.size}</td><td>${money(p.price)}</td><td>${tag(n + ' left', n <= 5 ? 'bad' : n <= 10 ? 'warn' : 'ok')}</td><td><div class="qty"><button data-act="stk:${p.id}:-1" aria-label="Remove one">${ic('minus', 16)}</button><span>${n}</span><button data-act="stk:${p.id}:1" aria-label="Add one">${ic('plus', 16)}</button></div></td></tr>`; }).join('')}</tbody></table></div>
    ${note('Stock updates in the customer app straight away. Orders confirmed in Shop orders take stock off automatically.')}`
});
ACT.stk = v => { const [id, d] = v.split(':'); STOCK[id] = Math.max(0, STOCK[id] + +d); rerender(); };
ACT.reorderAll = () => { D.products.forEach(p => { if (STOCK[p.id] <= 5) STOCK[p.id] += 24; }); rerender(); toast('Reorder placed', '24 units each · arrives Tue', 'truck'); };

// settings
screen('s15', GM, 'Salon settings', {
  nav: 'settings', title: 'Salon settings', crumb: 'Downtown · Manager access',
  render: () => `<div class="split"><div class="sec">
    <div class="card row"><span class="ico ${ST.open ? 'leaf' : 'rose'}">${ic('store')}</span><span style="flex:1;display:grid"><b>${ST.open ? 'Open for bookings' : 'Closed right now'}</b><span class="mut sm">${ST.open ? 'Clients can book and check in from the app.' : 'Clients see “This salon is closed right now” and can only book future dates.'}</span></span><label class="sw"><input type="checkbox" id="open" ${ST.open ? 'checked' : ''} aria-label="Salon open"><i></i></label></div>
    <div class="card"><h3 style="margin-bottom:6px">Opening hours</h3>${D.hours.map(([d, h]) => `<div class="li"><span class="t"><b>${d}</b></span><span>${h}</span>${btn('Edit', { k: 'ghost', sm: true, act: 'toast:Hours editor|Changes apply from next week|clock' })}</div>`).join('')}</div>
    <div class="card"><h3 style="margin-bottom:6px">Booking rules</h3><div class="list">${li('shield', 'Free cancellation window', '24 hours before the visit', tag('24 h'))}${li('clock', 'Slot hold at review', 'Time held while the client confirms', tag('5 min'))}${li('qr', 'Check-in opens', 'Before the appointment', tag('2 h'))}${li('crown', 'Points rate', '1 point per $10 after tax and discounts', tag('1 / $10'))}</div></div>
  </div><aside class="side"><div class="card col"><span class="eyebrow">This device</span><b>Salon iPad</b><span class="mut sm">Signed in as ${ST.user} · auto-lock after 5 min</span>${btn('Lock now', { full: true, k: 'ghost', ic: 'lock', go: 's01' })}${btn('Switch to customer app', { full: true, k: 'ghost', ic: 'user', act: 'toCustomer' })}${btn('Log out', { full: true, ic: 'out', act: 'logout' })}</div><div class="card col"><span class="eyebrow">Location</span>${D.salons.map(s => opt(s.id === 'dt', s.name, s.addr, 'toast:Switch location|Ask a manager to move this device|store')).join('')}</div></aside></div>`,
  mount: () => document.getElementById('open').addEventListener('change', e => { ST.open = e.target.checked; rerender(); toast(ST.open ? 'Salon open' : 'Salon closed', ST.open ? 'Bookings and check-in are live' : 'The app shows the closed notice', 'store'); })
});

screen('s16', GM, 'Activity', {
  nav: 'today', title: 'Activity', crumb: 'Today',
  render: () => `<div class="card" style="padding:6px 18px"><div class="list">${ACTIVITY.map(([i, t, d, at, g, sel]) => `<button class="li" data-act="actGo:${g}:${sel}"><span class="ico rose">${ic(i)}</span><span class="t"><b>${t}</b><span>${d}</span></span><span class="xs mut">${at}</span>${ic('right', 18)}</button>`).join('')}</div></div>`
});

ACT.actGo = v => { const [g, sel] = v.split(':'); if (sel) ST.sel = sel; go(g); };

// states
screen('s17', GS, 'Offline', {
  nav: 'today', title: 'Today', crumb: 'Offline',
  render: () => `<div class="banner">${ic('wifioff')}<span style="flex:1"><b>No connection.</b> The schedule is from 9:38 AM. Check-ins are saved on this iPad and sync when you're back online.</span>${btn('Retry', { sm: true, k: 'ink', ic: 'refresh', act: 'retryS' })}</div>
    <div class="card"><h3 style="margin-bottom:6px">Waiting to sync</h3><div class="list">${li('check', 'Emma Wilson checked in', '10:24 AM · saved offline', tag('Queued', 'warn'))}${li('card', 'Card payments', 'Paused — take cash or retry when online', tag('Paused', 'bad'))}</div></div>
    <div style="opacity:.6;pointer-events:none">${calendar()}</div>`
});
ACT.retryS = (_, el) => { el.innerHTML = '<span class="spin"></span>Checking…'; later(() => { go('s02'); toast('Back online', '1 check-in synced', 'wifi'); }, 1100); };
screen('s18', GS, 'Quiet day', {
  nav: 'today', title: 'Sunday, 5 April', crumb: 'Downtown',
  render: () => `<div class="card">${empty('sun', 'Nothing booked yet', 'Sunday opens at 10:00 AM. Walk-ins and app bookings will show here.', `<div class="row">${btn('New booking', { ic: 'plus', act: 'bookFor:' })}${btn('Back to today', { k: 'ghost', go: 's02' })}</div>`)}</div>
    <div class="g3">${[0, 1, 2].map(() => `<div class="card flat col"><div class="sk" style="height:18px;width:50%"></div><div class="sk" style="height:60px"></div></div>`).join('')}</div>`
});
