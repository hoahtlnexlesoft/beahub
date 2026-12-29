// Richer staff pages (Triet 29 Dec: "đơn điệu quá — cao cấp hơn, có điểm nhấn, thêm icon, hình ảnh").
// Same data and actions as before; only the drawing changes: tinted icon tiles, section headers with icons,
// a take-home / deductions split bar, a timeline for the adjustment, a protection summary with line art for security.
const lxT = (i, t = 'rose', s = 20) => `<span class="lx-ti ${t}">${ic(i, s)}</span>`;
const lxH = (i, t, right = '', tone = 'rose') => `<div class="lx-hd">${lxT(i, tone, 18)}<h3>${t}</h3>${right ? `<b>${right}</b>` : ''}</div>`;
const lxDate = d => { const [w, n, m] = String(d).split(' '); return `<span class="lxh-d"><small>${w}</small><b>${n}</b><small>${m}</small></span>`; };
const lxHelp = (txt, btnHtml) => `<div class="lx-help">${lxT('chat', 'plum')}<span><b>Something looks wrong?</b><small>${txt}</small></span>${btnHtml}</div>`;

// ---------- S08 payslip ----------
SC.s08.render = () => {
  const l = SLIPS(), x = l[ST.slip] || l[0], ytd = l.filter(y => y.i >= x.i), sum = k => ytd.reduce((s, y) => s + y[k], 0), s = stf(ME());
  const hide = ST.hide, pct = n => Math.round(n / x.gross * 100), neg = n => hide ? '••••' : '– ' + mny(n);
  const row = (i, tone, a, b, sub, share) => `<li>${lxT(i, tone)}<span class="lx-rt"><b>${a}</b>${sub ? `<small>${sub}</small>` : ''}${share != null ? `<i class="lx-sh"><i style="width:${share}%"></i></i>` : ''}</span><b class="lx-amt">${b}</b></li>`;
  const pNet = pct(x.net);
  return `<div class="sl lx">
    <section class="pay lx-hero lxh"><div class="lxh-in"><p class="lxh-eb">Take-home pay · ${x.p}</p><h2 class="lxh-h">${mny(x.net)}</h2>
      <div class="lxh-box">${lxDate(x.on)}<span class="lxh-t"><em>Paid · Bank •••• 2291</em><b>${x.no}</b><span>${s.name} · ${s.role}</span></span></div>
      <div class="lx-split"><div class="lx-bar" role="img" aria-label="Take-home ${pNet}%, deductions ${100 - pNet}% of earnings"><i class="n" style="width:${pNet}%"></i><i class="d" style="width:${100 - pNet}%"></i></div>
        <div class="lx-leg"><span><i class="n"></i>Take-home <b>${pNet}%</b></span><span><i class="d"></i>Deductions <b>${100 - pNet}%</b></span><span class="mut">of ${hide ? '••••' : mny(x.gross)} earned</span></div></div>
      <div class="lxh-acts">${btn('Download PDF', { k: 'ckb', ic: 'download', act: 'toast:Payslip saved|' + x.no + '.pdf|download' })}<button class="lxh-l" data-act="toast:Share sheet|Choose where to send it|share">${ic('share', 18)}Share</button></div></div>${tag('Paid', 'ok')}</section>
    <div class="card xvc lx-c">${lxH('wallet', 'Earnings', mny(x.gross), 'leaf')}<ul class="lx-rows">
      ${row('clock', 'gold', 'Hours', mny(x.base), hide ? hrs(x.m) : `${hrs(x.m)} × $${RATE[ME()]}.00`, pct(x.base))}
      ${row('scissors', 'rose', 'Commission', mny(x.com), hide ? '12% of your services' : `12% of $${x.sales.toLocaleString('en-US')} in services`, pct(x.com))}
      ${row('heart', 'leaf', 'Tips', mny(x.tips), 'From your clients', pct(x.tips))}</ul></div>
    <div class="card xvc lx-c">${lxH('receipt', 'Deductions', neg(x.ded), 'gold')}<ul class="lx-rows">
      ${row('doc', 'plum', 'Income tax', neg(x.tax), 'Federal and BC')}${row('shield', 'plum', 'Canada Pension Plan', neg(x.cpp), 'CPP')}${row('hand', 'plum', 'Employment Insurance', neg(x.ei), 'EI')}</ul></div>
    <div class="card xvc sl-y lx-c">${lxH('cal', '2026 so far', `${ytd.length} payslip${ytd.length === 1 ? '' : 's'}`, 'rose')}
      <div class="lx-k3">${[['wallet', 'leaf', 'Earnings', sum('gross')], ['receipt', 'gold', 'Deductions', sum('ded')], ['spark', 'rose', 'Take-home', sum('net')]].map(([i, t, k, v]) => `<div>${lxT(i, t, 18)}<small>${k}</small><b>${mny(v)}</b></div>`).join('')}</div></div>
    ${lxHelp('This payslip is read-only. Your manager can correct it.', btn('Contact manager', { k: 'ghost', sm: true, act: 'mgr' }))}</div>`;
};

// ---------- S09 pay adjustment: the amount, three steps in a row, one plain sum ----------
SC.s09.render = () => {
  const amt = mny(-ADJ.amt), step = (n, i, tone, t, d, cur) => `<div class="aj-s${cur ? ' cur' : ''}"><span class="aj-i ${tone}">${ic(i, 22)}</span><div><small>Step ${n}</small><b>${t}</b><p>${d}</p></div></div>`;
  return `<div class="lx aj">
  <section class="pay lx-hero lxh"><div class="lxh-in"><p class="lxh-eb">Adjustment · ${ADJ.p}</p><h2 class="lxh-h">–${amt}</h2>
    <div class="lxh-box">${lxDate(ADJ.on)}<span class="lxh-t"><em class="w">Taken from your next pay</em><b>${ADJ.t}</b><span>Refund on 18 Mar · 12% of $37.67</span></span></div>
    <div class="lxh-acts">${btn('Contact manager', { k: 'ckb', ic: 'chat', act: 'mgr' })}<button class="lxh-l" data-go="s08">${ic('receipt', 18)}See payslip</button></div></div>${tag('Adjusted', 'gold')}</section>
  <section class="card aj-c"><h3>What happened</h3>
    <div class="aj-steps">${step(1, 'receipt', 'leaf', 'Payslip paid', 'Fri 27 Mar · PS-2026-06 stays as it was paid')}${step(2, 'refresh', 'gold', 'Client refund', '18 Mar · a Color Treatment of yours was refunded')}${step(3, 'wallet', 'rose', 'Correction', `${ADJ.on} pay · –${amt} comes off`, 1)}</div></section>
  <section class="card aj-c"><h3>How it was worked out</h3>
    <div class="aj-eq"><div><b>$37.67</b><small>Refunded service</small></div><span class="aj-op" aria-label="times">×</span><div><b>12%</b><small>Your commission</small></div><span class="aj-op" aria-label="equals">=</span><div class="r"><b>–${amt}</b><small>Commission to correct</small></div></div>
    <p class="aj-n">${ic('info', 16)}<span>${ADJ.why} Paid payslips are never edited; the correction is its own line on your next pay.</span></p></section>
</div>`;
};

// ---------- S13 security and devices (inside the account area: menu left, this page right) ----------
SC.s13.render = () => {
  const pad = document.body.classList.contains('native') ? Math.min(innerWidth, innerHeight) >= 740 : ST.orient !== 'phone',
    me = pad ? ['laptop', 'Salon iPad', 'Downtown'] : ['device', 'iPhone', 'Vancouver'], ot = pad ? ['device', 'iPhone', 'Vancouver'] : ['laptop', 'Salon iPad', 'Downtown'];
  return acct('s13', `<div class="lx lx-sec">
  <section class="pay lx-hero lx-prot"><div class="pay-m"><span>${ic('shield', 16)} Account security</span><b class="lx-h2">You're protected</b><small>Your work account is locked to you and the devices below.</small>
    <div class="lx-chips">${[['Password set', 'lock'], [ST.fid === 0 ? 'Face ID off' : 'Face ID on', 'face'], ['Shift PIN set', 'hand']].map(([t, i]) => `<span>${ic(i, 15)}${t}</span>`).join('')}</div></div>
    <div class="lx-art" aria-hidden="true">${LINE_ART.secure}</div></section>
  <div class="lx-2">
    <div class="card xvc lx-c">${lxH('lock', 'Sign-in', '', 'rose')}<ul class="ps lx-ps">
      <li><button data-act="toast:Check your inbox|A link to change your password is on its way|mail">${lxT('mail', 'gold')}<span class="ps-t"><b>Change password</b><small>We email you a secure link</small></span>${ic('right', 18)}</button></li>
      <li><label class="tgl">${lxT('face', 'leaf')}<span class="ps-t"><b>Unlock with Face ID</b><small>Your PIN still works</small></span>${sw('fid', ST.fid !== 0, 'Unlock with Face ID')}</label></li></ul></div>
    <div class="card xvc lx-c">${lxH('device', 'Signed in on', ST.dev2 ? '1 device' : '2 devices', 'plum')}<ul class="lx-dev">
      <li><span class="lx-dv">${ic(me[0], 26)}<i class="on" aria-label="Active now"></i></span><span><b>${me[1]}</b><small>${ic('pin', 13)} ${me[2]} · active now</small></span>${tag('This device', 'ok')}</li>
      ${ST.dev2 ? '' : `<li><span class="lx-dv">${ic(ot[0], 26)}</span><span><b>${ot[1]}</b><small>${ic('pin', 13)} ${ot[2]} · 2 days ago</small></span><button class="link sm" data-act="devOut">Sign out</button></li>`}</ul></div>
  </div>
  <div class="lx-help">${lxT('alert', 'gold')}<span><b>Lost a phone or iPad?</b><small>Sign out everywhere, then tell your manager. Your hours keep counting.</small></span>${btn('Sign out everywhere', { k: 'ghost', sm: true, ic: 'out', act: 'allOut' })}</div></div>`);
};
SC.s13.mount = a => { const f = a.querySelector('#fid'); if (f) f.onchange = () => { ST.fid = f.checked ? 1 : 0; rerender(); toast(f.checked ? 'Face ID on' : 'Face ID off', f.checked ? 'Unlock with a glance' : 'Use your PIN to unlock', 'face'); }; };

// ---------- S14 notification settings: an icon for every switch, inside the account area ----------
SC.s14.render = () => {
  const t = (k, i, tone, b, sub) => `<li><label class="tgl">${lxT(i, tone)}<span class="ps-t"><b>${b}</b>${sub ? `<small>${sub}</small>` : ''}</span>${sw('ns-' + k, NS[k], b)}</label></li>`;
  const c = (i, tone, h, l) => `<div class="card xvc lx-c"><div class="lx-hd"><h3>${h}</h3></div><ul class="ps lx-ps">${l.join('')}</ul></div>`;
  return acct('s14', `<div class="lx"><div class="lx-2"><div class="lx">${c('bell', 'rose', 'How we reach you', [t('push', 'bell', 'rose', 'Push notifications', 'On this device'), t('sound', 'spark', 'gold', 'Sound and vibration'), t('quiet', 'moon', 'plum', 'Quiet hours', '9 PM to 8 AM, except urgent changes')])}${c('clock', 'leaf', 'Shifts', [t('appr', 'check', 'leaf', 'Clock-in approvals'), t('rem', 'clock', 'plum', 'Shift reminders')])}</div>
    <div class="lx">${c('cal', 'rose', 'Bookings', [t('book', 'cal', 'rose', 'New bookings with me'), t('change', 'refresh', 'gold', 'Moved or cancelled')])}${c('wallet', 'gold', 'Pay', [t('hours', 'history', 'plum', 'Hours approved'), t('slip', 'receipt', 'leaf', 'New payslip'), t('adj', 'wallet', 'gold', 'Pay adjustments')])}</div></div>
    <p class="mut sm ns-n">Approvals and booking changes always show in Notifications.</p></div>`);
};
