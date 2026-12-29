// FROM THE OLD STAFF DESIGN (v2.3 wireframe, S01–S33), merged into this app (Triet 29 Dec):
// clock in and back from a break with the shift PIN, manager approval of the clock-in, care notes by section,
// read-only pay with a separate adjustment line, contact manager, shift PIN, security and devices, notification settings.
// Own scope only: nothing here shows other staff, edits pay or approves anything.
const GX = 'My account';

// ---------- the shift PIN sheet ----------
ST.spin = '1234'; ST.appr = 'ok'; ST.tries = 0;
const pinRow = v => `<div class="pins sp-pins" id="sp-pins">${[0, 1, 2, 3].map(k => `<i class="${k < v.length ? 'on' : ''}"></i>`).join('')}</div>`;
const pinPad = () => `<div class="pad sp-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-act="spk:${n}" aria-label="${n}">${n}</button>`).join('')}<span></span><button data-act="spk:0" aria-label="0">0</button><button data-act="spDel" aria-label="Delete" style="font-size:0">${ic('left', 26)}</button></div>`;
let SP = null; // { v, title, body, help, done }
function pinSheet(o) {
  SP = Object.assign({ v: '' }, o);
  dialog(`<div class="sp"><button class="sp-x" data-close aria-label="Close">${ic('x', 20)}</button><span class="sp-ic">${ic('lock', 26)}</span><h2>${o.title}</h2><p class="mut">${o.body}</p>${pinRow('')}<p class="sp-e" id="sp-e" role="alert"></p>${pinPad()}<p class="xs mut">${o.help || 'Demo PIN: 1234'}</p></div>`);
}
const spPaint = () => { const p = document.getElementById('sp-pins'); if (p) p.querySelectorAll('i').forEach((el, k) => el.classList.toggle('on', k < SP.v.length)); };
ACT.spk = n => { if (!SP || SP.v.length >= 4) return; SP.v += n; document.getElementById('sp-e').textContent = ''; spPaint();
  if (SP.v.length < 4) return;
  if (SP.v === ST.spin) { ST.tries = 0; const f = SP.done; later(() => { closeDlg(); SP = null; f(); }, 200); return; }
  ST.tries++; const p = document.getElementById('sp-pins'); p.classList.add('shake');
  later(() => { p.classList.remove('shake'); SP.v = ''; spPaint(); document.getElementById('sp-e').textContent = ST.tries >= 5 ? 'Too many tries. Ask your manager to reset your PIN.' : `Wrong PIN. ${5 - ST.tries} tries left.`; }, 420); };
ACT.spDel = () => { if (!SP) return; SP.v = SP.v.slice(0, -1); spPaint(); };
document.addEventListener('keydown', e => { if (!SP || !document.getElementById('sp-pins') || e.target.matches('input,textarea')) return; if (/^\d$/.test(e.key)) ACT.spk(e.key); if (e.key === 'Backspace') ACT.spDel(); });

// clock in and end a break: both ask for the PIN; a clock-in waits for the manager to approve it
const _clk = ACT.clk;
ACT.clk = w => {
  if (w === 'in') return pinSheet({ title: 'Clock in', body: 'Enter your shift PIN to record your arrival. Your manager approves it.', done: () => { ST.appr = 'pending'; _clk('in'); toast('Clocked in', 'Waiting for your manager to approve', 'clock'); } });
  if (w === 'back') return pinSheet({ title: 'Welcome back', body: 'Enter your shift PIN to end your break. No approval needed.', done: () => _clk('back') });
  _clk(w);
};
// the approval line on the shift card and the time clock
const apprLine = () => ckSt() === 'out' && ST.appr !== 'rejected' ? '' : ({
  pending: `<div class="ap ap-w">${ic('hourglass', 18)}<span><b>Waiting for approval</b>Your manager approves your clock-in. You can start working.</span><button data-act="apDemo:ok">Approve</button></div>`,
  rejected: `<div class="ap ap-r">${ic('x', 18)}<span><b>Clock-in not approved</b>The salon is full for this shift. Talk to your manager.</span><button data-act="mgr">Contact</button></div>`
}[ST.appr] || '');
ACT.apDemo = v => { ST.appr = v; rerender(); toast(v === 'ok' ? 'Clock-in approved' : 'Clock-in not approved', v === 'ok' ? 'By your manager' : 'Talk to your manager', v === 'ok' ? 'check' : 'x'); };

// ---------- care notes by section (read-only, own client) ----------
const CARE = {
  sj: [['alert', 'Allergies', 'Lavender oil'], ['heart', 'Preferences', 'Quiet chair, no small talk'], ['history', 'Last visit', 'Regular every 6 weeks. Prefers a soft gloss finish.'], ['doc', 'Notes', 'Patch test done 28 Mar.']],
  lt: [['alert', 'Allergies', 'Lavender oil'], ['heart', 'Preferences', 'Likes a cooler tone']],
  gk: [['alert', 'Sensitive scalp', 'Use the gentle line'], ['heart', 'Preferences', 'Medium pressure']]
};

// ---------- contact manager (from timesheet, pay, approval) ----------
ACT.mgr = () => dialog(`<h2>Something looks wrong?</h2><p class="mut">Your hours and pay are read-only here. Your manager can correct them.</p>
  <div class="sp-o">${[['chat', 'Message manager', 'Message sent|Your manager will reply in the app'], ['phone', 'Call the salon', 'Calling Downtown|(604) 555-0100'], ['copy', 'Copy the details', 'Copied|Paste them into your message']].map(([i, t, a]) => `<button data-act="mgrDo:${a}|${i}">${ic(i, 20)}<span>${t}</span>${ic('right', 18)}</button>`).join('')}</div>
  ${keep('Close', { full: true, k: 'ghost' })}`);
ACT.mgrDo = a => { closeDlg(); ACT.toast(a); };

// ---------- s13 shift PIN ----------
screen('s13', GX, 'Shift PIN', {
  nav: 'me', title: 'Shift PIN', crumb: 'Profile', back: true,
  render: () => { const k = ST.cp || 0, L = ['Enter your current PIN', 'Choose a new PIN', 'Enter the new PIN again'];
    return k === 3 ? `<div class="card">${empty('lock', 'PIN updated', 'Use your new PIN next time you clock in. The old one has stopped working.', btn('Back to profile', { go: 's09' }))}</div>`
    : `<div class="card cp"><ol class="cp-s">${L.map((l, i) => `<li class="${i < k ? 'done' : i === k ? 'on' : ''}">${i < k ? ic('check', 14) : i + 1}</li>`).join('')}</ol><h2>${L[k]}</h2><p class="mut">${k === 1 ? 'Four digits. It cannot be 0000.' : 'You use this PIN to clock in and to end a break.'}</p>
      ${pinRow(ST.cpv || '')}<p class="sp-e" role="alert">${ST.cpe || ''}</p>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-act="cpk:${n}" aria-label="${n}">${n}</button>`).join('')}<span></span><button data-act="cpk:0" aria-label="0">0</button><button data-act="cpDel" aria-label="Delete" style="font-size:0">${ic('left', 26)}</button></div>
      <button class="link sm" data-act="cpForgot">Forgot your PIN?</button></div>`; },
  mount: () => { if (ST.cp === 3) return; }
});
ACT.cpk = n => { ST.cpv = (ST.cpv || '') + n; ST.cpe = ''; if (ST.cpv.length < 4) return rerender();
  const k = ST.cp || 0, v = ST.cpv; ST.cpv = '';
  if (k === 0 && v !== ST.spin) ST.cpe = 'That is not your current PIN. Demo PIN: 1234';
  else if (k === 1 && v === '0000') ST.cpe = 'Choose a PIN other than 0000.';
  else if (k === 2 && v !== ST.cpn) { ST.cpe = 'The two PINs do not match. Choose the new PIN again.'; ST.cp = 1; }
  else { if (k === 1) ST.cpn = v; if (k === 2) ST.spin = v; ST.cp = k + 1; }
  rerender(); };
ACT.cpDel = () => { ST.cpv = (ST.cpv || '').slice(0, -1); rerender(); };
ACT.cpForgot = () => dialog(`<h2>Reset your PIN</h2><p class="mut">Confirm it's you with your account password, then choose a new PIN.</p><div class="field"><label for="cpw">Password</label><input class="inp" id="cpw" type="password" autocomplete="current-password"></div><div class="row">${keep('Cancel')}${btn('Continue', { act: 'cpReset' })}</div>`);
ACT.cpReset = () => { const p = document.getElementById('cpw'); if (p.value.length < 4) return p.focus(); closeDlg(); ST.cp = 1; ST.cpv = ''; ST.cpe = ''; rerender(); toast('Verified', 'Choose a new PIN', 'check'); };

// ---------- s14 security and devices ----------
screen('s14', GX, 'Security and devices', {
  nav: 'me', title: 'Security', crumb: 'Profile', back: true,
  render: () => `<div class="card xvc"><h3>Sign-in</h3><ul class="ps"><li><button data-act="toast:Check your inbox|A link to change your password is on its way|mail"><span class="ps-i">${ic('lock', 20)}</span><span class="ps-t"><b>Change password</b><small>We email you a secure link</small></span>${ic('right', 18)}</button></li>
      <li><label class="tgl"><span class="ps-i">${ic('face', 20)}</span><span class="ps-t"><b>Unlock with Face ID</b><small>Your PIN still works</small></span>${sw('fid', true, 'Unlock with Face ID')}</label></li></ul></div>
    <div class="card xvc"><h3>Signed in on</h3><ul class="ps"><li><div><span class="ps-i">${ic('device', 20)}</span><span class="ps-t"><b>iPhone 15</b><small>Vancouver · now</small></span>${tag('This phone', 'ok')}</div></li>
      ${ST.dev2 ? '' : `<li><div><span class="ps-i">${ic('laptop', 20)}</span><span class="ps-t"><b>Salon iPad</b><small>Downtown · 2 days ago</small></span><button class="link sm" data-act="devOut">Sign out</button></div></li>`}</ul>
      ${btn('Sign out everywhere', { full: true, k: 'ghost', ic: 'out', act: 'allOut' })}</div>`
});
ACT.devOut = () => { ST.dev2 = 1; rerender(); toast('Signed out', 'Salon iPad', 'out'); };
ACT.allOut = () => dialog(`<h2>Sign out everywhere?</h2><p class="mut">You'll need your password on every device again, this phone too. Your hours keep counting.</p><div class="row">${keep('Cancel')}${btn('Sign out', { act: 'logoutDo' })}</div>`);

// ---------- s15 notification settings ----------
const NS = { push: 1, sound: 1, book: 1, change: 1, appr: 1, rem: 1, hours: 1, slip: 1, adj: 1, quiet: 0 };
screen('s15', GX, 'Notification settings', {
  nav: 'me', title: 'Notification settings', crumb: 'Notifications', back: true,
  render: () => { const t = (k, b, s) => `<li><label class="tgl"><span class="ps-t"><b>${b}</b>${s ? `<small>${s}</small>` : ''}</span>${sw('ns-' + k, NS[k], b)}</label></li>`;
    return `<div class="card xvc"><h3>How</h3><ul class="ps">${t('push', 'Push notifications')}${t('sound', 'Sound and vibration')}${t('quiet', 'Quiet hours', 'No sound from 9 PM to 8 AM, except urgent changes')}</ul></div>
    <div class="card xvc"><h3>What</h3><ul class="ps">${t('book', 'New bookings with me')}${t('change', 'Moved or cancelled bookings')}${t('appr', 'Clock-in approvals')}${t('rem', 'Shift reminders')}${t('hours', 'Hours approved')}${t('slip', 'New payslip')}${t('adj', 'Pay adjustments')}</ul><p class="mut sm">Approvals and booking changes always show in Notifications.</p></div>`; },
  mount: a => a.querySelectorAll('input[id^="ns-"]').forEach(i => i.onchange = () => { NS[i.id.slice(3)] = +i.checked; toast('Saved', `${i.getAttribute('aria-label')} ${i.checked ? 'on' : 'off'}`, 'check'); })
});

// ---------- pay: a correction after payday is its own line; a paid payslip never changes ----------
const ADJ = { p: '9 – 22 Mar', on: 'Fri 3 Apr', t: 'Commission correction', amt: -4.52, why: 'A client refund on 18 March lowered the services your commission is based on.' };
screen('s16', GP, 'Pay adjustment', {
  nav: 'pay', title: 'Pay adjustment', crumb: 'Pay', back: true,
  render: () => `<section class="pay sl-h"><div class="pay-m"><span>Adjustment · ${ADJ.p}</span><b>– ${mny(-ADJ.amt)}</b><small>${ADJ.t} · on your ${ADJ.on} pay</small></div>${tag('Adjusted', 'gold')}</section>
    <div class="card xvc"><h3>Why</h3><p>${ADJ.why}</p><p class="mut sm">Paid payslips are never edited. A correction shows here as its own line and is taken from your next pay.</p></div>
    <div class="fix"><span>Does this look wrong?</span>${btn('Contact manager', { k: 'ghost', sm: true, ic: 'chat', act: 'mgr' })}</div>`
});

ACT.cpOpen = () => { ST.cp = 0; ST.cpv = ''; ST.cpe = ''; go('s13'); };
