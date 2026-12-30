// PAY, PROFILE & STATES  s07–s16
const GP = 'Pay', GM = 'My account', GS = 'States';
const mny = n => ST.hide ? '••••' : '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
ACT.hide = () => { ST.hide = !ST.hide; rerender(); };
ACT.slip = i => { ST.slip = +i; go('s08'); };

screen('s07', GP, 'Pay', {
  nav: 'pay', title: 'Pay', crumb: '', // no 'Only you see this' line: it took room under the title (Triet 30 Dec)
  render: () => {
    const t = THIS(), l = SLIPS(), all = [...l].reverse(), mx = Math.max(...l.map(x => x.net)), ytd = l.reduce((s, x) => s + x.net, 0);
    return `<section class="pay"><div class="pay-m"><span>This pay period · ${t.p}</span><b>${mny(t.gross)}</b><small>Estimate before deductions · paid ${t.on}</small></div>
      <button class="pay-e" data-act="hide" aria-pressed="${ST.hide}">${ic('eye', 18)}${ST.hide ? 'Show' : 'Hide'}</button>
      <dl class="shc-n"><div><dt>${hrs(t.m)}</dt><dd>${mny(t.base)}</dd></div><div><dt>Commission</dt><dd>${mny(t.com)}</dd></div><div><dt>Tips</dt><dd>${mny(t.tips)}</dd></div></dl></section>
    <div class="pay2">${(() => { const ps = `<div class="card xvc pay-ps" data-sd-right><h3>Payslips</h3><ul class="ps">${l.map(x => `<li><button data-act="slip:${x.i}"><span class="ps-i">${ic('receipt', 20)}</span><span class="ps-t"><b>${x.p}</b><small>Paid ${x.on}</small></span><b>${mny(x.net)}</b>${ic('right', 18)}</button></li>`).join('')}<li><button data-go="s09"><span class="ps-i adj">${ic('refresh', 20)}</span><span class="ps-t"><b>Adjustment · ${ADJ.p}</b><small>${ADJ.t}</small></span><b class="neg">– ${mny(-ADJ.amt)}</b>${ic('right', 18)}</button></li></ul><p class="mut xs">Paid payslips are never edited. Corrections show as their own line.</p></div>`, ch = `<div class="card xvc"><div class="vc-h"><h3>Paid in 2026</h3><b>${mny(ytd)}</b></div><div class="wb pb">${all.map((x, i) => `<div class="${i === all.length - 1 ? 'on' : ''}"><small>${ST.hide ? '' : '$' + (x.net / 1000).toFixed(1) + 'k'}</small><span><i style="height:${x.net / mx * 100}%"></i></span><em>${x.on.slice(4)}</em></div>`).join('')}</div><p class="mut sm">Take-home pay, by pay date</p></div>`; return document.documentElement.classList.contains('sduo') ? ch + ps : ps + ch; })()}</div>`;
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

// The account area (S10, S11, S12, S13, S14) on iPad and Duo open: who I am and the menu stay on the left, only the right side changes
// (like Settings on iPad). Phone and Duo folded: one page at a time, the menu shows on S10 only.
const acct = (id, body) => { const s = stf(ME()), n = NOTES().filter(x => x[5]).length;
  const it = ([k, i, t, d, a]) => `<li><button ${a}${k === id ? ' class="on" aria-current="page"' : ''}><span class="ps-i">${ic(i, 20)}</span><span class="ps-t"><b>${t}</b><small>${d}</small></span>${k === 's11' && n ? `<i class="ac-b" aria-hidden="true">${n}</i>` : ''}${ic('right', 18)}</button></li>`;
    // S10: the full profile card heads the account column on every device, so iPad, Duo and phone show the same blocks (Triet 30 Dec)
  // the same profile card heads every account page (S10–S14) on iPad and Duo open; on the inner pages it leads back to the profile (Triet 30 Dec)
  const hm0 = body.match(/<section class="pay me-h">[\s\S]*?<\/section>/), card = `<section class="pay me-h"${id === 's10' ? '' : ' data-go="s10" role="link" tabindex="0" aria-label="Your profile"'}>${av(s, 92)}<div><h2>${s.name}</h2><p>${s.role} · Downtown</p><small>With BeaHub since March 2023</small></div>
        <dl class="shc-n"><div><dt>Rating</dt><dd>${s.rate}</dd></div><div><dt>Reviews</dt><dd>${s.n}</dd></div><div><dt>Skills</dt><dd class="sm">${s.skills.join(', ')}</dd></div></dl></section>`, top = card;
  if (id === 's10' && hm0) body = body.replace(hm0[0], '');
  return `<div class="ac ac-h${id === 's10' ? ' ac-0' : ''}"><aside class="ac-l" aria-label="Account">${top}
    <div class="card ac-n"><h3>Account</h3><ul>${[['s11', 'bell', 'Notifications', 'Bookings, hours and pay', 'data-go="s11"'], ['s14', 'sliders', 'Notification settings', 'What you hear about', 'data-go="s14"'], ['s12', 'lock', 'Shift PIN', 'For clocking in', 'data-act="cpOpen"'], ['s13', 'shield', 'Security', 'Face ID and devices', 'data-go="s13"']].map(it).join('')}</ul></div>
    <div class="ac-x">${btn('Lock app', { k: 'ghost', ic: 'lock', act: 'lockNow' })}${btn('Log out', { k: 'ghost', ic: 'out', act: 'logout' })}</div></aside>
    <div class="ac-r">${body}</div></div>`; };
screen('s10', GM, 'Profile', {
  nav: 'me', title: 'Profile', wide: 'Overview', crumb: 'Downtown', split: true,
  render: () => { const s = stf(ME()), h = SHEET(ME()).reduce((a, x) => a + x.m, 0) + worked() / 60, l = SLIPS()[0]; let k = TK + 1; while (!shiftOf(k)) k++;
    const it = (i, t, d, v, a) => `<li><button ${a}><span class="ps-i">${ic(i, 20)}</span><span class="ps-t"><b>${t}</b><small>${d}</small></span><b>${v}</b>${ic('right', 18)}</button></li>`;
    return acct('s10', `<section class="pay me-h">${av(s, 92)}<div><h2>${s.name}</h2><p>${s.role} · Downtown</p><small>With BeaHub since March 2023</small></div>
        <dl class="shc-n"><div><dt>Rating</dt><dd>${s.rate}</dd></div><div><dt>Reviews</dt><dd>${s.n}</dd></div><div><dt>Skills</dt><dd class="sm">${s.skills.join(', ')}</dd></div></dl></section>
      <div class="ac-2"><div class="card xvc"><h3>Work</h3><ul class="ps">${it('clock', 'Timesheet', 'This period', hrs(h), 'data-go="s06"')}${it('receipt', 'Payslips', l.p, mny(l.net), 'data-go="s07"')}</ul></div>
      <div class="card xvc"><h3>About me</h3><ul class="xvp"><li><b>Role</b><span>${s.role}</span></li><li><b>Salon</b><span>Downtown</span></li><li><b>Skills</b><span>${s.skills.join(', ')}</span></li><li><b>Started</b><span>March 2023</span></li></ul></div></div>
      <button class="card hov ac-sh" data-act="${k > 6 ? 'dayGo' : 'nextDay'}:${k}" aria-label="Next shift, ${dL(k)} ${dS(k)}, ${shT(shiftOf(k))}, ${dayAp(k).length} bookings. Open the schedule"><span class="ash-h"><b>Next shift</b><span>Open schedule${ic('right', 16)}</span></span>
        <span class="ash-b"><span class="ash-w"><span class="ash-c"><small>${dW(k)}</small><b>${dayD(k).getDate()}</b><small>${dS(k).split(' ')[1]}</small></span><span class="ash-t"><b>${shT(shiftOf(k))}</b><small>${hrs(shiftOf(k)[1] - shiftOf(k)[0]).replace(' 00m', '')} · ${dayAp(k).length} bookings</small></span></span>
          <span class="ash-l">${dayAp(k).slice(0, 3).map(a => `<span><time>${hm(a.start)}</time><b>${cl(a.client).name}</b><small>${items(a)}</small></span>`).join('')}</span></span></button>`); }
});

ACT.nav = id => go(id);
screen('s11', GM, 'Notifications', {
  nav: 'me', title: 'Notifications', crumb: 'My account', back: true, split: true,
  render: () => { const l = NOTES(), g = (t, a) => a.length ? `<div class="card xvc"><h3>${t}</h3><ul class="ps">${a.map(([i, b, d, at, ac, nw]) => `<li><button data-act="${ac}"><span class="ps-i${nw ? ' nw' : ''}">${ic(i, 20)}</span><span class="ps-t"><b>${b}</b><small>${d}</small></span><time>${at}</time></button></li>`).join('')}</ul></div>` : ''; return acct('s11', `<div class="xnt">${g('New', l.filter(x => x[5]))}${g('Earlier', l.filter(x => !x[5]))}</div><button class="card hov ac-p nt-set" data-go="s14"><span class="ps-i">${ic('sliders', 20)}</span><span class="nt-set-t"><b>Notification settings</b><span>Choose what you hear about</span></span>${ic('right', 18)}</button>`); }
});

screen('s15', GS, 'Offline', {
  nav: 'today', title: 'Home', crumb: '', // same title as Home, which this page stands in for when offline (Triet 30 Dec)
  render: () => `<div class="xoff">${ic('wifioff', 24)}<span><b>No connection</b>Showing your schedule from 9:38 AM. Your hours keep counting and sync when you are back online.</span>${btn('Try again', { sm: true, k: 'ghost', ic: 'refresh', act: 'retryS' })}</div>
    <div class="ofl2"><div class="ofl2-d">${dayList()}</div>
      <div class="card xvc ofl2-w"><h3>Waiting to sync</h3><ul class="ps"><li><div><span class="ps-i">${ic('check', 20)}</span><span class="ps-t"><b>Linh Tran, service finished</b><small>9:40 AM · saved on this device</small></span>${tag('Waiting', 'warn')}</div></li></ul></div>
      <div class="card xvc ofl2-k"><h3>While you are offline</h3><ul class="ofl2-l">${[['check', 'You can see today’s bookings and care notes'], ['check', 'You can clock in, take a break and clock out'], ['check', 'You can start and finish a visit'], ['x', 'New bookings and pay show when you are back']].map(([i, x]) => `<li class="${i}">${ic(i, 16)}<span>${x}</span></li>`).join('')}</ul></div></div>`
});
ACT.retryS = (_, el) => { el.innerHTML = '<span class="spin"></span>Checking…'; later(() => { go('s02'); toast('Back online', 'Your hours are up to date', 'wifi'); }, 1100); };

screen('s16', GS, 'Day off', {
  nav: 'today', title: 'Sunday', crumb: '5 April',
  render: () => { let k = TK + 2; while (!shiftOf(k)) k++; const l = dayAp(k), days = [7, 8, 9, 10, 11, 12, 13], tot = days.reduce((s, d) => { const x = shiftOf(d); return s + (x ? x[1] - x[0] : 0); }, 0), h = m => (m / 60 + 11) % 12 + 1;
    return `<div class="do2"><section class="do-h" aria-label="Day off"><span class="do-b">${bea('sleepy')}</span><div class="do-t"><p class="do-eb">${ic('moon', 14)} Day off</p><h2>Enjoy your day off</h2><p>No shift and no bookings today. You're back ${dL(k)} at ${hm(shiftOf(k)[0])}.</p></div></section>
      <div class="card xvc"><div class="vc-h"><h3>Your next shift</h3><b>${dL(k)}, ${dS(k)}</b></div><b class="sd-t">${shT(shiftOf(k))}</b><ul class="do-l">${l.slice(0, 4).map(a => `<li><time>${hm(a.start)}</time><span><b>${cl(a.client).name}</b><small>${items(a)}</small></span></li>`).join('')}</ul></div></div>
    <div class="wk do-w"><div class="vc-h"><h3>Next week</h3><span class="mut sm">${days.filter(d => shiftOf(d)).length} shifts · ${hrs(tot).replace(' 00m', '')}</span></div><div class="wk-d">${days.map(d => { const x = shiftOf(d); return `<button aria-label="${dL(d)} ${dS(d)}, ${x ? shT(x) : 'day off'}" class="${x ? '' : 'off'}" data-act="dayGo:${d}"><small>${dW(d)}</small><b>${dayD(d).getDate()}</b><span>${x ? `${h(x[0])}–${h(x[1])}` : 'Off'}</span></button>`; }).join('')}</div></div>`; }
});
ACT.dayGo = k => { ST.week = 1; ST.day = +k; go('s04'); };
ACT.nextDay = k => { ST.week = 0; ST.day = +k; go('s04'); };
