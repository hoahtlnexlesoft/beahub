// PAY, PROFILE & STATES  s07–s12
const GP = 'Pay', GM = 'My account', GS = 'States';
const mny = n => ST.hide ? '••••' : '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
ACT.hide = () => { ST.hide = !ST.hide; rerender(); };
ACT.slip = i => { ST.slip = +i; go('s08'); };

screen('s07', GP, 'Pay', {
  nav: 'pay', title: 'Pay', crumb: 'Only you can see this',
  render: () => {
    const t = THIS(), l = SLIPS(), all = [...l].reverse(), mx = Math.max(...l.map(x => x.net)), ytd = l.reduce((s, x) => s + x.net, 0);
    return `<section class="pay"><div class="pay-m"><span>This pay period · ${t.p}</span><b>${mny(t.gross)}</b><small>Estimate before deductions · paid ${t.on}</small></div>
      <button class="pay-e" data-act="hide" aria-pressed="${ST.hide}">${ic('eye', 18)}${ST.hide ? 'Show' : 'Hide'}</button>
      <dl class="shc-n"><div><dt>${hrs(t.m)}</dt><dd>${mny(t.base)}</dd></div><div><dt>Commission</dt><dd>${mny(t.com)}</dd></div><div><dt>Tips</dt><dd>${mny(t.tips)}</dd></div></dl></section>
    <div class="pay2"><div class="card xvc"><h3>Payslips</h3><ul class="ps">${l.map(x => `<li><button data-act="slip:${x.i}"><span class="ps-i">${ic('receipt', 20)}</span><span class="ps-t"><b>${x.p}</b><small>Paid ${x.on}</small></span><b>${mny(x.net)}</b>${ic('right', 18)}</button></li>`).join('')}<li><button data-go="s16"><span class="ps-i adj">${ic('refresh', 20)}</span><span class="ps-t"><b>Adjustment · ${ADJ.p}</b><small>${ADJ.t}</small></span><b class="neg">– ${mny(-ADJ.amt)}</b>${ic('right', 18)}</button></li></ul><p class="mut xs">Paid payslips are never edited. Corrections show as their own line.</p></div>
      <div class="card xvc"><div class="vc-h"><h3>Paid in 2026</h3><b>${mny(ytd)}</b></div><div class="wb pb">${all.map((x, i) => `<div class="${i === all.length - 1 ? 'on' : ''}"><small>${ST.hide ? '' : '$' + (x.net / 1000).toFixed(1) + 'k'}</small><span><i style="height:${x.net / mx * 100}%"></i></span><em>${x.on.slice(4)}</em></div>`).join('')}</div><p class="mut sm">Take-home pay, by pay date</p></div></div>`;
  }
});

screen('s08', GP, 'Payslip', {
  nav: 'pay', title: 'Payslip', crumb: 'Pay', back: true,
  render: () => {
    const l = SLIPS(), x = l[ST.slip] || l[0], ytd = l.filter(y => y.i >= x.i), sum = k => ytd.reduce((s, y) => s + y[k], 0), s = stf(ME());
    const r = (a, b, c = '') => `<li><span><b>${a}</b>${c ? `<small>${c}</small>` : ''}</span><b>${b}</b></li>`, neg = n => ST.hide ? '••••' : '– ' + mny(n);
    return `<div class="sl"><section class="pay sl-h"><div class="pay-m"><span>Take-home pay</span><b>${mny(x.net)}</b><small>${x.p} · paid ${x.on}</small></div>${tag('Paid', 'ok')}
        <dl class="sl-f"><div><dt>Employee</dt><dd>${s.name}</dd></div><div><dt>Payslip</dt><dd>${x.no}</dd></div><div><dt>Paid to</dt><dd>Bank account •••• 2291</dd></div></dl>
        <div class="shc-b">${btn('Download PDF', { k: 'ckb', ic: 'download', act: 'toast:Payslip saved|' + x.no + '.pdf|download' })}</div></section>
      <div class="card xvc"><div class="vc-h"><h3>Earnings</h3><b>${mny(x.gross)}</b></div><ul class="sr">${r('Hours', mny(x.base), ST.hide ? hrs(x.m) : `${hrs(x.m)} × $${RATE[ME()]}.00`)}${r('Commission', mny(x.com), ST.hide ? '12% of your services' : `12% of $${x.sales.toLocaleString('en-US')} in services`)}${r('Tips', mny(x.tips))}</ul></div>
      <div class="card xvc"><div class="vc-h"><h3>Deductions</h3><b>${neg(x.ded)}</b></div><ul class="sr">${r('Income tax', neg(x.tax))}${r('Canada Pension Plan', neg(x.cpp))}${r('Employment Insurance', neg(x.ei))}</ul></div>
      <div class="card xvc sl-y"><h3>2026 so far</h3><div class="k3 in"><div><small>Earnings</small><b>${mny(sum('gross'))}</b></div><div><small>Deductions</small><b>${mny(sum('ded'))}</b></div><div><small>Take-home</small><b>${mny(sum('net'))}</b></div></div></div>
      <div class="fix"><span>Something looks wrong? This payslip is read-only.</span>${btn('Contact manager', { k: 'ghost', sm: true, ic: 'chat', act: 'mgr' })}</div></div>`;
  }
});

screen('s09', GM, 'Profile', {
  nav: 'me', title: 'Profile', crumb: 'Downtown',
  render: () => { const s = stf(ME()), n = NOTES().filter(x => x[5]).length;
    const it = (i, t, d, a) => `<li><button ${a}><span class="ps-i">${ic(i, 20)}</span><span class="ps-t"><b>${t}</b><small>${d}</small></span>${ic('right', 18)}</button></li>`;
    return `<div class="me2"><section class="pay me-h">${av(s, 92)}<div><h2>${s.name}</h2><p>${s.role} · Downtown</p><small>With BeaHub since March 2023</small></div>
        <dl class="shc-n"><div><dt>Rating</dt><dd>${s.rate}</dd></div><div><dt>Reviews</dt><dd>${s.n}</dd></div><div><dt>Skills</dt><dd class="sm">${s.skills.join(', ')}</dd></div></dl></section>
      <div class="card xvc"><h3>Work</h3><ul class="ps">${it('cal', 'Schedule', 'Shifts and bookings', 'data-act="week:0"')}${it('clock', 'Timesheet', 'Hours in this pay period', 'data-go="s06"')}${it('receipt', 'Payslips', `Latest: ${SLIPS()[0].p}`, 'data-go="s07"')}</ul></div>
      <div class="card xvc"><h3>Account</h3><ul class="ps">${it('bell', 'Notifications', n ? `${n} new` : 'All read', 'data-go="s10"')}${it('lock', 'Shift PIN', 'Change the PIN you clock in with', 'data-act="cpOpen"')}${it('shield', 'Security', 'Face ID and signed-in devices', 'data-go="s14"')}${it('device', 'Lock the app', 'Open it again with your PIN', 'data-act="lockNow"')}${it('user', 'Switch to the customer app', 'Opens the customer sign-in', 'data-act="toCustomer"')}</ul>${btn('Log out', { full: true, k: 'ghost', ic: 'out', act: 'logout' })}</div></div>`; }
});

ACT.nav = id => go(id);
screen('s10', GM, 'Notifications', {
  nav: 'me', title: 'Notifications', crumb: 'My account', back: true,
  render: () => { const l = NOTES(), g = (t, a) => a.length ? `<div class="card xvc"><h3>${t}</h3><ul class="ps">${a.map(([i, b, d, at, ac, nw]) => `<li><button data-act="${ac}"><span class="ps-i${nw ? ' nw' : ''}">${ic(i, 20)}</span><span class="ps-t"><b>${b}</b><small>${d}</small></span><time>${at}</time></button></li>`).join('')}</ul></div>` : ''; return `<div class="xnt">${g('New', l.filter(x => x[5]))}${g('Earlier', l.filter(x => !x[5]))}</div><button class="card flat hov row" data-go="s15" style="text-align:left"><span class="ps-i">${ic('sliders', 20)}</span><span style="flex:1;display:grid"><b>Notification settings</b><span class="mut sm">Choose what you hear about</span></span>${ic('right', 18)}</button>`; }
});

screen('s11', GS, 'Offline', {
  nav: 'today', title: 'Today', crumb: 'Saturday, 4 April · Downtown',
  render: () => `<div class="xoff">${ic('wifioff', 24)}<span><b>No connection</b>Showing your schedule from 9:38 AM. Your hours keep counting and sync when you are back online.</span>${btn('Try again', { sm: true, k: 'ghost', ic: 'refresh', act: 'retryS' })}</div>
    <div class="card xvc"><h3>Waiting to sync</h3><ul class="ps"><li><div><span class="ps-i">${ic('check', 20)}</span><span class="ps-t"><b>Linh Tran, service finished</b><small>9:40 AM · saved on this device</small></span>${tag('Waiting', 'warn')}</div></li></ul></div>
    <div class="dim" inert>${dayList()}</div>`
});
ACT.retryS = (_, el) => { el.innerHTML = '<span class="spin"></span>Checking…'; later(() => { go('s02'); toast('Back online', 'Your hours are up to date', 'wifi'); }, 1100); };

screen('s12', GS, 'Day off', {
  nav: 'today', title: 'Sunday', crumb: '5 April',
  render: () => { let k = TK + 2; while (!shiftOf(k)) k++; const l = dayAp(k); return `<div class="card">${empty('sun', 'Enjoy your day off', 'You have no shift and no bookings today.')}</div>
    <div class="card xvc"><div class="vc-h"><h3>Your next shift</h3><b>${dL(k)}, ${dS(k)}</b></div><b class="sd-t">${shT(shiftOf(k))}</b><ul class="xvp">${l.slice(0, 3).map(a => `<li><b>${cl(a.client).name}</b><span>${hm(a.start)} · ${items(a)}</span></li>`).join('')}</ul><button class="link sm" data-act="week:1">See next week</button></div>`; }
});
