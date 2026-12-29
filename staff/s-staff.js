// BeaHub Staff — screens S01–S33 for one specialist (spec: Staff_Mobile_App_Screen_Details, 21 Dec 2026)
const GA = 'Access', GP = 'Shift & PIN', GQ = 'Queue & service', GS = 'Schedule', GM = 'Profile & settings', GY = 'System', GPY = 'Payroll';

// ---------- small parts ----------
const okIc = (icn = 'check', tone = 'ok') => `<span class="sx-okic ${tone}">${ic(icn, 30)}</span>`;
const sxTag = (t, k = '') => `<span class="sx-tag ${k}">${t}</span>`;
const stat = (l, v) => `<div class="sx-stat"><span>${l}</span><b>${v}</b></div>`;
const stats = (turn = true) => `<div class="sx-stats">${turn ? stat('Turn', ['available', 'break', 'serving'].includes(ST.shift) ? '#' + ST.turn : '—') : ''}${stat('Clients', ST.clients)}${stat('Revenue', '$' + ST.revenue)}${turn ? '' : stat('Hours', ST.hours)}</div>`;
const xbtn = () => `<button class="sx-x" data-close aria-label="Close">${ic('x', 20)}</button>`;
const help = t => `<p class="sx-help">${t}</p>`;
const ghostClose = l => btn(l, { k: 'ghost', full: true }).replace('<button', '<button data-close');
const offBanner = (t = "You're offline. Queue updates may be delayed.", sub = '') => ST.offline ? `<div class="sx-ban warn">${ic('wifioff', 20)}<span><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span><button data-act="online">Retry</button></div>` : '';
ACT.online = () => { ST.offline = false; rerender(); toast('Back online', 'Queue is up to date', 'check'); };

// PIN boxes + keypad. ST.pins[key] holds the digits typed so far.
const pv = k => ST.pins[k] || '';
const boxes = (k, err) => `<div class="sx-pin${err ? ' err' : ''}" id="pin-${k}" aria-label="${pv(k).length} of 4 digits entered">${[0, 1, 2, 3].map(i => `<span class="${i === pv(k).length ? 'f' : ''}${i < pv(k).length ? ' on' : ''}">${i < pv(k).length ? '<i></i>' : ''}</span>`).join('')}</div>`;
const keypad = (k, off) => `<div class="sx-pad${off ? ' off' : ''}">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-act="pk:${k}:${n}" aria-label="${n}"${off ? ' disabled' : ''}>${n}</button>`).join('')}<span></span><button data-act="pk:${k}:0" aria-label="0"${off ? ' disabled' : ''}>0</button><button data-act="pkDel:${k}" aria-label="Delete"${off ? ' disabled' : ''}>${ic('left', 24)}</button></div>`;
ACT.pk = a => { const [k, d] = a.split(':'); if (pv(k).length >= 4) return; ST.pins[k] = pv(k) + d; ST.err = null; rerender(); };
ACT.pkDel = k => { ST.pins[k] = pv(k).slice(0, -1); ST.err = null; rerender(); };
document.addEventListener('keydown', e => { const p = document.querySelector('.sx-pad:not(.off)'); if (!p || e.target.matches('input,textarea')) return;
  if (/^\d$/.test(e.key)) p.querySelector(`[data-act$=":${e.key}"]`)?.click(); if (e.key === 'Backspace') p.querySelector('[data-act^="pkDel"]')?.click(); });
const pinBlock = (k, o) => `<div class="sx-pinb">${o.label ? `<p class="sx-plab">${o.label}</p>` : ''}${boxes(k, o.err)}${o.err ? `<p class="sx-perr" role="alert">${ic('alert', 16)}${o.err}</p>` : o.helper ? `<p class="sx-pnote">${o.helper}</p>` : ''}</div>`;

// a sheet over the current screen
function sheet(html, cls = '') { const s = dialog(`<div class="sx-sh ${cls}">${xbtn()}${html}</div>`); s.classList.add('sx-scrim'); return s; }

// ---------- ACCESS ----------
screen('s01', GA, 'Splash', {
  layout: 'bare',
  render: () => `<div class="sx-splash"><div class="sx-wm">${ART.logo(34)}<span>staff</span></div><div class="sx-prog"><i></i></div><p>Getting your shift ready</p></div>`,
  mount: () => { if (ST.boot) { ST.boot = 0; later(() => go('s02'), 1700); } }
});
screen('s02', GA, 'Sign in', {
  layout: 'bare',
  render: () => `<div class="sx-auth"><div class="sx-auth-c">
    <div class="sx-wm sm">${ART.logo(26)}<span>staff</span></div>
    <div class="sx-ah"><h1>Welcome back</h1><p>Sign in to see your shift and queue.</p></div>
    ${ST.err ? `<div class="sx-ban bad" role="alert">${ic('alert', 20)}<span><b>${ST.err}</b></span></div>` : ''}
    <form class="sx-form" onsubmit="return false">
      <div class="field"><label for="si-e">Work email</label><input class="inp" id="si-e" type="email" autocomplete="username" value="${ME.email}"></div>
      <div class="field"><label for="si-p">Password</label><div class="sx-pw"><input class="inp" id="si-p" type="password" autocomplete="current-password" placeholder="Your password"><button type="button" class="sx-eye" data-act="peek:si-p" aria-label="Show password">${ic('eye', 20)}</button></div></div>
      <div class="between"><label class="sx-chk"><input type="checkbox" checked><i>${ic('check', 14)}</i>Remember me</label><button type="button" class="sx-link" data-go="s03">Forgot password?</button></div>
      ${btn('Sign in', { full: true, act: 'signIn', id: 'si-b' })}
      ${btn('Use Face ID', { full: true, k: 'ghost', ic: 'face', act: 'faceIn' })}
    </form>
    <p class="sx-legal">Staff accounts only. By signing in you agree to the <a href="#">Staff Terms</a> and <a href="#">Privacy Policy</a>.</p>
    <p class="sx-switch">Not staff? <button class="sx-link" data-act="toCustomer">Open the customer app</button></p></div></div>`,
  mount: () => { ST.err = null; }
});
ACT.peek = id => { const i = document.getElementById(id); i.type = i.type === 'password' ? 'text' : 'password'; };
ACT.signIn = (_, el) => { const p = document.getElementById('si-p').value; if (p.length < 4) { ST.err = p ? 'Email or password is incorrect.' : 'Enter your password.'; rerender(); later(() => { ST.err = null; }, 0); return; }
  el.innerHTML = '<span class="spin"></span>Signing in…'; el.disabled = true; later(() => { H.length = 0; go('s04'); toast(`Welcome, ${ME.first}`, 'Your shift starts at 9:00 AM', 'spark'); }, 800); };
ACT.faceIn = () => { toast('Face ID', 'Signed in', 'face'); later(() => { H.length = 0; go('s04'); }, 500); };
ACT.toCustomer = () => { try { if (parent !== window && parent.bhGo) return parent.bhGo('c04'); } catch (e) {} location.href = '../app/index.html#c04'; };
screen('s03', GA, 'Forgot password', {
  layout: 'bare',
  render: () => `<div class="sx-auth"><div class="sx-auth-c">
    <button class="sx-back" data-go="s02" aria-label="Back to sign in">${ic('left', 22)}</button>
    ${ST.step.fp ? `<div class="sx-done">${okIc('mail')}<h1>Check your inbox</h1><p>We sent a reset link to ${ME.email}.</p>${btn('Back to sign in', { full: true, go: 's02' })}</div>`
    : `<div class="sx-ah"><h1>Reset your password</h1><p>Enter your work email and we'll send a reset link.</p></div>
      <form class="sx-form" onsubmit="return false"><div class="field"><label for="fp-e">Work email</label><input class="inp" id="fp-e" type="email" value="${ME.email}"></div>
      ${btn('Send reset link', { full: true, act: 'fpSend' })}<button type="button" class="sx-link c" data-go="s02">Back to sign in</button></form>`}</div></div>`,
  demo: () => { ST.step.fp = 0; }
});
ACT.fpSend = (_, el) => { el.innerHTML = '<span class="spin"></span>Sending…'; later(() => { ST.step.fp = 1; rerender(); }, 700); };

// ---------- SHIFT & PIN ----------
function homeHead() {
  const h = 9, part = h < 12 ? 'morning' : 'afternoon';
  return `<div class="sx-greet"><h1>Good ${part}, ${ME.first}</h1><p>Thursday, 13 November</p></div>`;
}
function shiftCard() {
  const s = ST.shift;
  if (s === 'available') return `<section class="sx-hero ok"><div class="sx-hrow">${okIc('check')}<div><h2>Available</h2><p class="sx-big">Turn #${ST.turn} of ${ST.of}</p><p>Approved at ${ST.approvedAt}</p></div></div>
    <div class="sx-acts">${btn('View queue', { go: 's13', ic: 'grid' })}${btn('On break', { k: 'ghost', ic: 'cup', act: 'breakAsk' })}</div></section>`;
  if (s === 'break') return `<section class="sx-hero gray"><div class="sx-hrow">${okIc('clock', 'gray')}<div><h2>On Break</h2><p class="sx-big">Your turn is held at #${ST.turn}</p><p>Return before 2:30 PM to keep your place.</p></div></div>
    <div class="sx-acts">${btn('Return to service', { act: 'retAsk', ic: 'arrow' })}${btn('View queue', { k: 'ghost', go: 's13' })}</div></section>`;
  if (s === 'serving') return `<button class="sx-hero info hov" data-go="s16"><div class="sx-hrow">${okIc('scissors', 'info')}<div><h2>Serving</h2><p class="sx-big">${NEXT.name}</p><p>${NEXT.svc} · ${NEXT.room} · started ${NEXT.at}</p></div>${ic('right', 20)}</div></button>`;
  if (s === 'pending') return `<button class="sx-hero warn hov" data-go="s08"><div class="sx-hrow">${okIc('clock', 'warn')}<div><h2>Pending Approval</h2><p>Arrival recorded at ${ST.arrival}</p><p>Waiting for a manager to approve your check-in.</p></div>${ic('right', 20)}</div></button>`;
  if (s === 'rejected') return `<button class="sx-hero bad hov" data-go="s10"><div class="sx-hrow">${okIc('x', 'bad')}<div><h2>Check-in rejected</h2><p>Manager is at capacity for this shift.</p></div>${ic('right', 20)}</div></button>`;
  const noPin = !ST.pinSet;
  return `<section class="sx-card sx-shift"><div class="between"><span class="sx-over">Today's shift</span>${sxTag('Not checked in', 'warn')}</div>
    <p class="sx-time">9:00 AM – 5:00 PM</p><p class="sx-mut">${ME.role} · ${ME.loc}</p>
    ${noPin ? `<p class="sx-note warn">${ic('lock', 16)}Set up your Personal PIN first</p>${btn('Create PIN', { full: true, ic: 'lock', go: 's05' })}`
    : `${btn('Check in to shift', { full: true, ic: 'lock', go: 's07', dis: ST.offline })}${help("You'll need your 4-digit shift PIN.")}`}</section>`;
}
function nextUpCard(cta) {
  return `<section class="sx-card sx-next"><div class="between"><span class="sx-over rose">Next up</span>${sxTag('Care', 'rose')}</div>
    <div class="sx-crow">${avi(NEXT.name, 52, NEXT.col)}<div><b>${NEXT.name}</b><span>${NEXT.svc} · ${NEXT.min} min</span><span>${NEXT.at} · ${NEXT.room}</span></div></div>
    ${help('Waiting for the front desk to start.')}${cta ? btn('View details', { full: true, k: 'soft', go: 's14' }) : `<button class="sx-link" data-go="s14">View details ${ic('right', 16)}</button>`}</section>`;
}
const nextShift = () => `<button class="sx-card sx-li hov" data-go="s19"><span class="sx-ico">${ic('cal', 22)}</span><span class="t"><b>Next shift</b><span>Fri, 14 Nov · 9:00 AM – 5:00 PM · Downtown</span></span>${ic('right', 18)}</button>`;
const quick = () => `<div class="sx-quick">${[['cal', 'My shifts', 's19'], ['grid', 'Queue', 's13'], ['user', 'Profile', 's21']].map(([i, l, g]) => `<button data-go="${g}">${ic(i, 22)}<span>${l}</span></button>`).join('')}</div>`;
function home() {
  const on = ['available', 'break', 'serving'].includes(ST.shift);
  return `${offBanner()}${homeHead()}<div class="sx-cols"><div class="sx-col">${shiftCard()}${stats(!on || true)}</div>
    <div class="sx-col">${on && ST.shift !== 'serving' ? nextUpCard() : nextShift()}${quick()}</div></div>${ST.offline ? help('Cached information. Pull to refresh when you\'re back online.') : ''}`;
}
const homeDef = (st, extra = {}) => Object.assign({ tab: 'home', head: 'home', render: home, demo: () => { ST.shift = st; ST.offline = false; Object.assign(ST, st === 'off' ? { clients: 0, revenue: 0, hours: 0 } : { clients: 2, revenue: 180, hours: 3.5 }); } }, extra);
screen('s04', GP, 'Home — not checked in', homeDef('off'));
ACT.home = () => { H.length = 0; go({ off: 's04', available: 's09', break: 's11', pending: 's08', rejected: 's10', serving: 's16' }[ST.shift] || 's04'); };

// S05 / S06 create + confirm PIN
screen('s05', GP, 'Create PIN', {
  back: true, title: 'Shift PIN',
  render: () => `<div class="sx-pinpage"><div class="sx-ah"><h1>Create your shift PIN</h1><p>Choose a 4-digit PIN. You'll use it to check in and return from breaks.</p></div>
    ${pinBlock('new', { err: ST.err, helper: 'Cannot be 0000.' })}${keypad('new')}${btn('Continue', { full: true, act: 'pinNew', dis: pv('new').length < 4 })}</div>`,
  demo: () => { ST.pins.new = ''; ST.err = null; }
});
ACT.pinNew = () => { if (pv('new') === '0000') { ST.err = 'Cannot be 0000. Choose another PIN.'; ST.pins.new = ''; rerender(); return; } ST.pins.cf = ''; ST.step.cf = 0; go('s06'); };
screen('s06', GP, 'Confirm PIN', {
  back: true, title: 'Shift PIN',
  render: () => ST.step.cf ? `<div class="sx-done">${okIc()}<h1>PIN saved</h1><p>Use your PIN to check in at the salon.</p>${btn('Go to shift', { full: true, act: 'home' })}</div>`
    : `<div class="sx-pinpage"><div class="sx-ah"><h1>Confirm your PIN</h1><p>Enter the same 4 digits again.</p></div>
    ${pinBlock('cf', { err: ST.err })}${keypad('cf')}${btn('Save PIN', { full: true, act: 'pinSave', dis: pv('cf').length < 4 })}</div>`,
  demo: () => { ST.pins.new = ST.pins.new || '2580'; ST.pins.cf = ''; ST.step.cf = 0; ST.err = null; }
});
ACT.pinSave = (_, el) => { if (pv('cf') !== pv('new')) { ST.err = 'PINs do not match. Try again.'; ST.pins.cf = ''; rerender(); return; }
  el.innerHTML = '<span class="spin"></span>Saving…'; later(() => { ST.pin = pv('new'); ST.pinSet = true; ST.step.cf = 1; rerender(); }, 600); };

// S07 check in with PIN
screen('s07', GP, 'Check in with PIN', {
  back: true, title: 'Check in',
  render: () => { const lock = ST.tries >= 5;
    return lock ? `<div class="sx-done">${okIc('lock', 'warn')}<h1>Too many attempts</h1><p>Try again in <b class="tab" id="lockt">14:59</b></p>${keypad('ci', true)}${help('Forgot your PIN? Reset it from Profile → Shift PIN.')}${btn('Reset PIN', { k: 'ghost', full: true, go: 's23' })}</div>`
    : `<div class="sx-pinpage"><div class="sx-ah"><h1>Check in</h1><p>Enter your 4-digit PIN to record your arrival.</p></div>
    ${pinBlock('ci', { err: ST.err })}${keypad('ci')}${btn('Check in', { full: true, act: 'checkIn', dis: pv('ci').length < 4 })}${help('Your manager will approve your check-in. Demo PIN: 1234')}</div>`; },
  mount: () => { if (ST.tries >= 5) { let s = 899; every(() => { s--; const e = document.getElementById('lockt'); if (e) e.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 1000); } },
  demo: () => { ST.pins.ci = ''; ST.err = null; ST.tries = 0; ST.shift = 'off'; }
});
ACT.checkIn = (_, el) => { if (pv('ci') !== ST.pin) { ST.tries++; ST.pins.ci = ''; ST.err = ST.tries >= 5 ? null : `Invalid PIN. ${5 - ST.tries} attempt${5 - ST.tries === 1 ? '' : 's'} left.`; rerender(); return; }
  el.innerHTML = '<span class="spin"></span>Checking in…'; later(() => { ST.tries = 0; ST.shift = 'pending'; ST.pins.ci = ''; H.length = 0; H.push('s04'); go('s08'); toast("You're checked in", 'Waiting for manager approval', 'check'); }, 700); };

// S08 pending approval
screen('s08', GP, 'Pending Approval', {
  back: true, title: 'Check-in status',
  render: () => `<section class="sx-hero warn"><div class="sx-hrow">${okIc('clock', 'warn')}<div><h2>Pending Approval</h2><p class="sx-big">Arrival recorded at ${ST.arrival}</p><p>Waiting for a manager to approve your check-in.</p></div></div></section>
    <section class="sx-card"><span class="sx-over">Timeline</span><ol class="sx-tl"><li class="ok"><b>Arrival</b><span>${ST.arrival} · Mobile PIN</span></li><li><b>Manager approval</b><span>Waiting</span></li></ol></section>
    ${help("You'll get a push notification when approved.")}
    <button class="sx-link c bad" data-act="cancelReq">Cancel request</button>
    <div class="sx-demo"><span>Prototype:</span><button data-act="approve">Manager approves</button><button data-act="reject">Manager rejects</button></div>`,
  demo: () => { ST.shift = 'pending'; }
});
ACT.cancelReq = () => sheet(`${okIc('alert', 'warn')}<h2>Withdraw check-in?</h2><p class="sx-mut">Your manager will no longer see this request.</p><div class="sx-two">${btn('Keep waiting', { k: 'ghost' }).replace('<button', '<button data-close')}${btn('Withdraw', { k: 'danger', act: 'withdraw' })}</div>`);
ACT.withdraw = () => { closeDlg(); ST.shift = 'off'; H.length = 0; go('s04'); toast('Check-in withdrawn', 'You can check in again any time', 'x'); };
ACT.approve = () => { ST.shift = 'available'; Object.assign(ST, { clients: 0, revenue: 0, hours: 0 }); H.length = 0; go('s09'); NOTES.forEach(n => { if (n.t.startsWith('Approved')) n.un = true; }); toast(`Approved — Turn #${ST.turn}`, `Approved at ${ST.approvedAt}`, 'check'); };
ACT.reject = () => { ST.shift = 'rejected'; H.length = 0; H.push('s04'); go('s10'); };

screen('s09', GP, 'Home — Available', homeDef('available'));
screen('s10', GP, 'Rejected', {
  back: true, title: 'Check-in status',
  render: () => `<section class="sx-hero bad"><div class="sx-hrow">${okIc('x', 'bad')}<div><h2>Check-in rejected</h2><p class="sx-big">Manager is at capacity for this shift.</p><p>No turn was assigned.</p></div></div></section>
    <div class="sx-stack">${btn('Try again', { full: true, ic: 'refresh', act: 'retry' })}${btn('Contact manager', { full: true, k: 'ghost', ic: 'chat', act: 'contactMgr' })}</div>${help('You can check in again if capacity opens.')}`,
  demo: () => { ST.shift = 'rejected'; }
});
ACT.retry = () => { ST.shift = 'off'; ST.pins.ci = ''; ST.err = null; go('s07'); };
screen('s11', GP, 'On Break', homeDef('break'));
ACT.breakAsk = () => sheet(`${okIc('cup', 'gray')}<h2>Take a break?</h2><p class="sx-mut">Your turn is held at #${ST.turn}. Return before 2:30 PM to keep your place.</p><div class="sx-two">${btn('Cancel', { k: 'ghost' }).replace('<button', '<button data-close')}${btn('Start break', { act: 'breakGo' })}</div>`);
ACT.breakGo = () => { closeDlg(); ST.shift = 'break'; H.length = 0; go('s11'); toast('On break', `Turn held at #${ST.turn}`, 'clock'); };

// S12 return to service — a sheet over On Break
const retSheet = () => `<h2>Welcome back</h2><p class="sx-mut">Enter your PIN to return to service.</p><div id="ret">${retBody()}</div>`;
const retBody = () => `${pinBlock('ret', { err: ST.err })}${keypad('ret')}${btn('Return to service', { full: true, act: 'retGo', dis: pv('ret').length < 4 })}${help('No manager approval needed.')}`;
ACT.retAsk = () => { ST.pins.ret = ''; ST.err = null; sheet(retSheet(), 'pin'); };
screen('s12', GP, 'Return to service (PIN)', Object.assign(homeDef('break'), { mount: () => later(ACT.retAsk, 60) }));
ACT.retGo = (_, el) => { if (pv('ret') !== ST.pin) { ST.err = 'Invalid PIN. Try again.'; ST.pins.ret = ''; document.getElementById('ret').innerHTML = retBody(); return; }
  el.innerHTML = '<span class="spin"></span>'; later(() => { closeDlg(); ST.shift = 'available'; H.length = 0; go('s09'); toast("You're back in service", `Turn #${ST.turn}`, 'check'); }, 500); };
// keypad inside the return sheet redraws only the sheet
const _pk = ACT.pk, _pd = ACT.pkDel;
ACT.pk = a => { if (a.startsWith('ret:')) { const d = a.slice(4); if (pv('ret').length < 4) ST.pins.ret = pv('ret') + d; ST.err = null; document.getElementById('ret').innerHTML = retBody(); return; } _pk(a); };
ACT.pkDel = k => { if (k === 'ret') { ST.pins.ret = pv('ret').slice(0, -1); document.getElementById('ret').innerHTML = retBody(); return; } _pd(k); };

// ---------- QUEUE & SERVICE ----------
const queueEmpty = () => `<div class="sx-empty">${okIc('user', 'ok')}<h2>No queue yet</h2><p>Your turn will appear here once your check-in is approved.</p>${btn('Refresh', { k: 'ghost', ic: 'refresh', act: 'qRefresh' })}</div>`;
ACT.qRefresh = () => { const v = document.getElementById('view'); v && v.classList.add('ld'); later(() => { rerender(); toast('Queue updated', 'Just now', 'refresh'); }, 500); };
screen('s13', GQ, 'Queue', {
  tab: 'queue', title: 'Queue', right: () => `<span class="sx-loc">${ic('pin', 16)}${ME.loc}</span>${ibtn('refresh', { act: 'qRefresh', aria: 'Refresh queue' })}`,
  render: () => { if (!['available', 'break', 'serving'].includes(ST.shift)) return queueEmpty();
    const b = ST.shift === 'break', sv = ST.shift === 'serving';
    return `${offBanner()}<div class="sx-cols"><div class="sx-col"><section class="sx-hero ${b ? 'gray' : sv ? 'info' : 'ok'}"><div class="between"><span class="sx-over">My position</span>${sxTag(b ? 'On Break' : sv ? 'Serving' : 'Available', b ? '' : sv ? 'info' : 'ok')}</div>
      <p class="sx-turn">Turn #${ST.turn} <small>of ${ST.of}</small></p><p>Approved at ${ST.approvedAt} · ${ME.loc}</p>
      <div class="sx-acts">${sv ? btn('Open session', { go: 's16', ic: 'scissors' }) : b ? btn('Return to service', { act: 'retAsk', ic: 'arrow' }) : btn('View my queue', { go: 's14', ic: 'user' })}${sv ? '' : b ? '' : btn('On break', { k: 'ghost', act: 'breakAsk', ic: 'cup' })}</div></section>${stats(false)}</div>
      <div class="sx-col">${sv ? '' : nextUpCard(true)}${help('Only your own place in the queue is shown.')}</div></div>`; },
  demo: () => { if (!['available', 'break', 'serving'].includes(ST.shift)) { ST.shift = 'available'; Object.assign(ST, { clients: 2, revenue: 180, hours: 3.5 }); } }
});
screen('s14', GQ, 'Next Up', {
  back: true, title: 'Next Up',
  render: () => `<section class="sx-card sx-client"><span class="sx-over rose">Next up</span><div class="sx-crow">${avi(NEXT.name, 64, NEXT.col)}<div><b>${NEXT.name}</b><span>${NEXT.svc} · ${NEXT.min} min</span><span>${NEXT.at} · ${NEXT.room}</span><span>Specialist: ${ME.name}</span></div></div>${sxTag('Care', 'rose')}</section>
    <section class="sx-hero info"><div class="sx-hrow">${okIc('clock', 'info')}<div><h2>Waiting for dispatch</h2><p>The front desk will start this session on your screen.</p></div></div></section>
    <div class="sx-stack">${btn('View care notes', { full: true, go: 's15', ic: 'doc' })}${btn('Contact front desk', { full: true, k: 'ghost', ic: 'chat', act: 'deskMsg' })}</div>
    <div class="sx-demo"><span>Prototype:</span><button data-act="dispatch">Front desk starts session</button></div>`,
  demo: () => { if (!['available', 'break'].includes(ST.shift)) ST.shift = 'available'; }
});
ACT.deskMsg = () => sheet(`<h2>Contact front desk</h2><p class="sx-mut">Send a quick note to the front desk at ${ME.loc}.</p><div class="sx-opts">${['Running 5 min behind', 'Room 2 needs setting up', 'Ready for my client'].map(t => `<button data-act="deskSend:${t}">${ic('chat', 20)}<span>${t}</span>${ic('right', 18)}</button>`).join('')}</div>${ghostClose('Close')}`);
ACT.deskSend = t => { closeDlg(); toast('Sent to front desk', t, 'chat'); };
ACT.dispatch = () => { ST.shift = 'serving'; ST.servedFrom = Date.now() - (42 * 60 + 18) * 1000; H.length = 0; H.push('s13'); go('s16'); toast("You're now serving", NEXT.name, 'scissors'); };
screen('s15', GQ, 'Care notes', {
  back: true, title: 'Care notes',
  render: () => `<section class="sx-card sx-client"><div class="sx-crow">${avi(NEXT.name, 56, NEXT.col)}<div><b>${NEXT.name}</b><span>${NEXT.svc} · ${NEXT.at} · ${NEXT.room}</span></div></div>${sxTag('Care', 'rose')}</section>
    <section class="sx-card sx-care">${NEXT.care.map(([i, l, v]) => `<div class="sx-cn${i === 'alert' ? ' bad' : ''}"><span class="sx-ico">${ic(i, 20)}</span><div><span>${l}</span><b>${v}</b></div></div>`).join('')}</section>
    ${help('Read-only. Only notes for your assigned client are shown.')}${btn('Close', { full: true, k: 'ghost', act: 'back' })}`
});
// S16 serving timer
const elapsed = () => { const s = Math.max(0, Math.floor((Date.now() - (ST.servedFrom || Date.now())) / 1000)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
screen('s16', GQ, 'Serving', {
  tab: 'queue', title: 'Serving',
  render: () => `${offBanner()}<div class="sx-cols"><div class="sx-col"><section class="sx-hero info sx-serve"><div class="between"><span class="sx-over">Serving</span>${sxTag('Care', 'rose')}</div>
      <div class="sx-crow">${avi(NEXT.name, 52, NEXT.col)}<div><b>${NEXT.name}</b><span>${NEXT.svc} · ${NEXT.room}</span><span>Started ${NEXT.at}</span></div></div>
      <div class="sx-timer"><b id="tmr">${elapsed()}</b><span>Elapsed</span></div></section></div>
    <div class="sx-col"><button class="sx-card sx-li hov" data-go="s15"><span class="sx-ico bad">${ic('alert', 20)}</span><span class="t"><b>Allergic to lavender oil</b><span>Quiet chair, no small talk · see all care notes</span></span>${ic('right', 18)}</button>
      <div class="sx-stack">${btn('Complete service', { full: true, ic: 'check', act: 'doneAsk', dis: ST.offline })}${btn('Contact front desk', { full: true, k: 'ghost', ic: 'chat', act: 'deskMsg' })}</div>${help('The front desk can reassign this session.')}
      <div class="sx-demo"><span>Prototype:</span><button data-act="reassign">Front desk reassigns</button></div></div></div>`,
  mount: () => every(() => { const t = document.getElementById('tmr'); if (t) t.textContent = elapsed(); }, 1000),
  demo: () => { ST.shift = 'serving'; ST.offline = false; if (!ST.servedFrom) ST.servedFrom = Date.now() - (42 * 60 + 18) * 1000; Object.assign(ST, { clients: 2, revenue: 180, hours: 3.5 }); }
});
// S17 reassignment
ACT.reassign = () => sheet(`${okIc('alert', 'warn')}<h2>Session reassigned</h2><p class="sx-mut">${NEXT.name}'s session was reassigned by the front desk. You're back in the queue at turn #${ST.turn}.</p><div class="sx-stack">${btn('Back to queue', { full: true, act: 'reasOk' })}${ghostClose('Close')}</div>`);
ACT.reasOk = () => { closeDlg(); ST.shift = 'available'; ST.servedFrom = 0; H.length = 0; go('s13'); toast(`You're back in the queue at turn #${ST.turn}`, '', 'refresh'); };
screen('s17', GQ, 'Reassignment alert', Object.assign({}, SC.s16, { id: 's17', n: 'Reassignment alert', g: GQ, mount: () => { SC.s16.mount(); later(ACT.reassign, 60); } }));
// S18 complete service
const doneBody = () => `<h2>Complete service</h2><div class="sx-sum"><div><b>${NEXT.name}</b><span>${NEXT.svc} · ${NEXT.min} min</span></div><b>${$$(NEXT.price)}</b></div>
  <div class="field"><label for="cn">Care note</label><textarea class="inp sx-ta" id="cn" maxlength="300" placeholder="Skin or hair condition, preferences, follow-up…" oninput="document.getElementById('cnc').textContent=this.value.length+'/300';document.getElementById('cn-e').hidden=true"></textarea><div class="between"><span class="sx-perr" id="cn-e" hidden>${ic('alert', 16)}Add a care note or tap Skip.</span><span class="sx-cnt" id="cnc">0/300</span></div></div>
  <div class="sx-two">${btn('Skip', { k: 'ghost', act: 'doneGo:skip' })}${btn('Complete service', { act: 'doneGo' })}</div>`;
ACT.doneAsk = () => sheet(`<div id="done">${doneBody()}</div>`);
ACT.doneGo = (a, el) => { const t = document.getElementById('cn').value.trim(); if (!t && a !== 'skip') { document.getElementById('cn-e').hidden = false; document.getElementById('cn').focus(); return; }
  el.innerHTML = '<span class="spin"></span>'; later(() => { ST.shift = 'available'; ST.servedFrom = 0; ST.clients++; ST.revenue += NEXT.price; ST.turn = 4;
    document.getElementById('done').innerHTML = `<div class="sx-done in">${okIc()}<h2>Service complete</h2><p class="sx-mut">You're back in the queue at turn #${ST.turn}.</p>${btn('View queue', { full: true, act: 'doneQ' })}</div>`; }, 600); };
ACT.doneQ = () => { closeDlg(); H.length = 0; go('s13'); toast('Service complete', t2(), 'check'); };
const t2 = () => 'Care note saved.';
screen('s18', GQ, 'Complete service', Object.assign({}, SC.s16, { id: 's18', n: 'Complete service', g: GQ, mount: () => { SC.s16.mount(); later(ACT.doneAsk, 60); } }));

// ---------- SCHEDULE ----------
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
screen('s19', GS, 'My shifts', {
  tab: 'sched', title: 'My shifts',
  render: () => { const m = ST.month, list = m === 10 ? SHIFTS.filter(s => ST.sflt === 'All' || (ST.sflt === 'Upcoming' ? s.st === 'up' : s.st !== 'up')) : [];
    return `${ST.offline ? `<div class="sx-ban warn">${ic('wifioff', 20)}<span><b>Offline — showing saved shifts</b><small>Last updated 09:12</small></span></div>` : ''}
    <div class="sx-month"><button class="ibtn" data-act="mon:-1" aria-label="Previous month">${ic('left')}</button><b>${MONTHS[m]} 2026</b><button class="ibtn" data-act="mon:1" aria-label="Next month">${ic('right')}</button></div>
    <div class="chips" role="group" aria-label="Filter shifts">${['All', 'Upcoming', 'Completed'].map(k => `<button class="chip${ST.sflt === k ? ' on' : ''}" aria-pressed="${ST.sflt === k}" data-act="sflt:${k}">${k}</button>`).join('')}</div>
    ${list.length ? `<div class="sx-list">${list.map(s => `<button class="sx-card sx-shrow hov" data-act="openShift:${s.id}"><span class="sx-date"><b>${s.d.split(' ')[1]}</b><small>${s.d.split(' ')[0]}</small></span><span class="t"><b>${s.t}</b><span>${ic('pin', 14)}${s.loc}</span>${sxTag(...SH_ST[s.st])}</span>${ic('right', 18)}</button>`).join('')}</div>`
    : `<div class="sx-empty">${okIc('cal', 'gray')}<h2>No shifts this month</h2><p>Your schedule will appear here.</p></div>`}`; }
});
ACT.mon = d => { ST.month = Math.min(11, Math.max(0, ST.month + +d)); rerender(); };
ACT.sflt = k => { ST.sflt = k; rerender(); };
ACT.openShift = id => { ST.shift_id = id; go('s20'); };
screen('s20', GS, 'Shift detail', {
  back: true, title: 'Shift detail',
  render: () => { const s = SHIFTS.find(x => x.id === ST.shift_id) || SHIFTS[2], done = ['ok', 'lock'].includes(s.st), pend = s.st === 'pend', up = s.st === 'up';
    const ev = done ? [['Checked in', '9:02 AM · Mobile PIN', 'ok'], ['Approved', '9:05 AM · Manager', 'ok'], ['Break', '12:30 PM', 'gray'], ['Returned', '12:45 PM · PIN', 'ok'], ['Checked out', '5:00 PM', 'ok'], ['Timesheet approved', '5:10 PM · Manager', 'ok']]
      : pend ? [['Checked in', '8:01 AM · Mobile PIN', 'ok'], ['Manager review', 'Waiting', '']] : [['Shift starts', s.t.split(' – ')[0], '']];
    return `<section class="sx-card"><div class="between"><div><h2>${s.d.replace(' ', ', ')} 2026</h2><p class="sx-mut">${s.t} · ${s.loc}</p></div>${sxTag(...SH_ST[s.st])}</div></section>
    ${done ? `<div class="sx-stats">${stat('Clients', s.clients)}${stat('Revenue', '$' + s.rev)}${stat('Hours', s.hrs)}</div>` : ''}
    <section class="sx-card"><span class="sx-over">Timeline</span><ol class="sx-tl">${ev.map(([t, d, k]) => `<li class="${k}"><b>${t}</b><span>${d}</span></li>`).join('')}</ol></section>
    ${done ? `<section class="sx-card sx-lock ${s.st}">${ic('lock', 20)}<div><b>${s.st === 'lock' ? 'Payroll locked' : 'Approved for payroll'}</b><span>${s.st === 'lock' ? 'Corrections use a payroll adjustment.' : 'Attendance record only.'}</span></div></section>` : up ? help('Check in with your PIN when you arrive.') : ''}
    ${help('Contact your manager if something looks wrong.')}<button class="sx-link c" data-act="contactMgr">${ic('chat', 18)}Contact manager</button>`; }
});

// ---------- PROFILE & SETTINGS ----------
const mrow = (i, t, sub, o = {}) => `<button class="sx-mrow"${o.go ? ` data-go="${o.go}"` : ''}${o.act ? ` data-act="${o.act}"` : ''}><span class="sx-ico">${ic(i, 20)}</span><span class="t"><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</span>${o.right || ic('right', 18)}</button>`;
screen('s21', GM, 'Profile', {
  tab: 'me', title: 'Profile',
  render: () => `<div class="sx-cols"><div class="sx-col"><section class="sx-card sx-me">${av(stf('er'), 72)}<div><h2>${ME.name}</h2><p class="sx-mut">${ME.role} · ${ME.loc}</p><p class="sx-mut sm">Member since ${ME.since}</p></div></section>
      <section class="sx-card sx-menu"><span class="sx-over">Shift</span>${mrow('lock', 'Shift PIN', 'Change or reset your 4-digit PIN', { go: 's22' })}${mrow('cal', 'My shifts', 'Schedule and attendance', { go: 's19' })}</section></div>
    <div class="sx-col"><section class="sx-card sx-menu"><span class="sx-over">Pay</span>${mrow('receipt', 'My payslips', 'Read-only', { go: 's31' })}</section>
      <section class="sx-card sx-menu"><span class="sx-over">Preferences</span>${mrow('bell', 'Notifications', `${unread()} unread`, { go: 's24' })}${mrow('shield', 'Security', 'Face ID and devices', { go: 's26' })}${mrow('user', 'Switch to customer app', 'Opens the customer sign-in', { act: 'toCustomer' })}</section>
      <button class="sx-out" data-act="logout">${ic('out', 20)}Sign out</button><p class="sx-ver">BeaHub Staff 1.0.0</p></div></div>`
});
ACT.logout = () => sheet(`${okIc('out', 'gray')}<h2>Sign out of BeaHub Staff?</h2><p class="sx-mut">${ST.shift === 'off' ? 'You can sign back in any time.' : 'Your shift status stays as it is. Sign back in to keep working.'}</p><div class="sx-two">${btn('Cancel', { k: 'ghost' }).replace('<button', '<button data-close')}${btn('Sign out', { k: 'danger', act: 'logoutDo' })}</div>`);
ACT.logoutDo = () => { closeDlg(); H.length = 0; go('s02'); toast('Signed out', 'See you next shift', 'out'); };
ACT.contactMgr = () => go('s33');

// S22 change PIN: current → new → confirm on one keypad
const CPS = [['cur', 'Current PIN'], ['nw', 'New PIN'], ['cf2', 'Confirm new PIN']];
screen('s22', GM, 'Change PIN', {
  back: true, title: 'Shift PIN',
  render: () => { const k = ST.step.cp || 0;
    if (k === 3) return `<div class="sx-done">${okIc()}<h1>PIN updated</h1><p>Your old PIN stopped working just now.</p>${btn('Back to profile', { full: true, act: 'toProfile' })}</div>`;
    return `<div class="sx-pinpage"><div class="sx-steps">${CPS.map(([, l], i) => `<span class="${i < k ? 'done' : i === k ? 'on' : ''}">${i < k ? ic('check', 14) : i + 1}<em>${l}</em></span>`).join('')}</div>
      ${pinBlock(CPS[k][0], { label: CPS[k][1], err: ST.err, helper: k === 1 ? 'Cannot be 0000.' : k === 2 ? 'Your old PIN stops working immediately.' : '' })}${keypad(CPS[k][0])}
      ${btn(k === 2 ? 'Save new PIN' : 'Continue', { full: true, act: 'cpNext', dis: pv(CPS[k][0]).length < 4 })}<button class="sx-link c" data-go="s23">Forgot PIN?</button></div>`; },
  demo: () => { ST.step.cp = 0; ST.pins.cur = ST.pins.nw = ST.pins.cf2 = ''; ST.err = null; }
});
ACT.cpNext = () => { const k = ST.step.cp || 0, v = pv(CPS[k][0]);
  if (k === 0 && v !== ST.pin) { ST.err = 'Current PIN is incorrect. Demo PIN: 1234'; ST.pins.cur = ''; return rerender(); }
  if (k === 1 && v === '0000') { ST.err = 'Cannot be 0000.'; ST.pins.nw = ''; return rerender(); }
  if (k === 2 && v !== pv('nw')) { ST.err = 'PINs do not match.'; ST.pins.cf2 = ''; return rerender(); }
  if (k === 2) ST.pin = v; ST.step.cp = k + 1; ST.err = null; rerender(); };
ACT.toProfile = () => { H.length = 0; go('s21'); };
// S23 forgot PIN
screen('s23', GM, 'Forgot PIN', {
  back: true, title: 'Forgot PIN',
  render: () => { const k = ST.step.fpin || 0;
    if (k === 0) return `<div class="sx-ah"><h1>Forgot PIN</h1><p>Verify your account to set a new PIN.</p></div><form class="sx-form" onsubmit="return false"><div class="field"><label for="fpw">Password</label><div class="sx-pw"><input class="inp" id="fpw" type="password" autocomplete="current-password" placeholder="Your account password"><button type="button" class="sx-eye" data-act="peek:fpw" aria-label="Show password">${ic('eye', 20)}</button></div></div>
      ${btn('Verify', { full: true, act: 'fpVerify' })}${btn('Use Face ID', { full: true, k: 'ghost', ic: 'face', act: 'fpFace' })}</form>${help('Your PIN is never shown.')}`;
    if (k === 3) return `<div class="sx-done">${okIc()}<h1>PIN updated</h1><p>Use your new PIN on your next check-in.</p>${btn('Back to profile', { full: true, act: 'toProfile' })}</div>`;
    const key = k === 1 ? 'fn' : 'fc';
    return `<div class="sx-pinpage"><div class="sx-ah"><h1>Create a new PIN</h1><p>${k === 1 ? 'Choose 4 digits. Cannot be 0000.' : 'Enter the same 4 digits again.'}</p></div>${pinBlock(key, { label: k === 1 ? 'New PIN' : 'Confirm new PIN', err: ST.err })}${keypad(key)}${btn(k === 1 ? 'Continue' : 'Save new PIN', { full: true, act: 'fpNext', dis: pv(key).length < 4 })}</div>`; },
  demo: () => { ST.step.fpin = 0; ST.pins.fn = ST.pins.fc = ''; ST.err = null; }
});
ACT.fpVerify = (_, el) => { const v = document.getElementById('fpw').value; if (v.length < 4) { document.getElementById('fpw').focus(); toast('Enter your password', 'At least 4 characters', 'alert'); return; } el.innerHTML = '<span class="spin"></span>Verifying…'; later(() => { ST.step.fpin = 1; rerender(); }, 600); };
ACT.fpFace = () => { ST.step.fpin = 1; rerender(); };
ACT.fpNext = () => { const k = ST.step.fpin; if (k === 1) { if (pv('fn') === '0000') { ST.err = 'Cannot be 0000.'; ST.pins.fn = ''; return rerender(); } ST.step.fpin = 2; ST.err = null; return rerender(); }
  if (pv('fc') !== pv('fn')) { ST.err = 'PINs do not match.'; ST.pins.fc = ''; return rerender(); } ST.pin = pv('fn'); ST.step.fpin = 3; ST.err = null; rerender(); };

// S24 notifications
screen('s24', GM, 'Notifications', {
  back: true, title: 'Notifications', right: () => unread() ? `<button class="sx-link" data-act="readAll">Mark all read</button>` : '',
  render: () => NOTES.length ? `${['Today', 'Earlier'].map(g => `<section class="sx-card sx-nt"><span class="sx-over">${g}</span>${NOTES.map((n, i) => n.g !== g ? '' : `<button class="sx-nr${n.un ? ' un' : ''}" data-act="nOpen:${i}"><span class="sx-ico ${n.tone}">${ic(n.ic, 20)}</span><span class="t"><b>${n.t}</b><span>${n.d}</span><small>${n.at}</small></span>${n.un ? '<i class="sx-dot" aria-label="Unread"></i>' : ''}</button>`).join('')}</section>`).join('')}
    <button class="sx-card sx-li hov" data-go="s25"><span class="sx-ico">${ic('sliders', 20)}</span><span class="t"><b>Notification settings</b><span>Choose what you hear about</span></span>${ic('right', 18)}</button>`
    : `<div class="sx-empty">${okIc('bell', 'info')}<h2>You're all caught up</h2><p>Queue and shift alerts will appear here.</p></div>`
});
ACT.readAll = () => { NOTES.forEach(n => n.un = false); rerender(); toast('All caught up', 'Marked as read', 'check'); };
ACT.nOpen = i => { const n = NOTES[+i]; n.un = false; if (n.go === 's32') ST.slip = 'p1'; if (n.go === 's20') ST.shift_id = 'n13'; go(n.go); };
// S25 notification settings
const tg = (k, t, sub) => `<label class="sx-tg"><span class="t"><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</span><span class="sw"><input type="checkbox" ${NSET[k] ? 'checked' : ''} data-ns="${k}" aria-label="${t}"><i></i></span></label>`;
screen('s25', GM, 'Notification settings', {
  back: true, title: 'Notification settings',
  render: () => `<div class="sx-cols"><div class="sx-col"><section class="sx-card sx-menu"><span class="sx-over">Channels</span>${tg('push', 'Push notifications')}${tg('sound', 'Sound')}${tg('vib', 'Vibration')}</section>
      <section class="sx-card sx-menu"><span class="sx-over">Quiet hours</span>${tg('quiet', 'Quiet hours', 'Pause non-urgent alerts between 9:00 PM and 8:00 AM.')}</section>
      <section class="sx-card sx-li"><span class="sx-ico ok">${ic('bell', 20)}</span><span class="t"><b>System notifications</b><span>Allowed</span></span><button class="sx-link" data-act="toast:Opening settings|iOS Settings › BeaHub Staff|sliders">Open settings</button></section></div>
    <div class="sx-col"><section class="sx-card sx-menu"><span class="sx-over">What you'll receive</span>${[['appr', 'Approval decisions'], ['queue', 'Queue updates'], ['next', 'Next Up alerts'], ['reas', 'Reassignment alerts'], ['rem', 'Shift reminders'], ['ts', 'Timesheet updates'], ['slip', 'Payslip published'], ['adj', 'Payslip adjustments']].map(([k, t]) => tg(k, t)).join('')}</section>
      ${help('Transactional approval and queue notices still appear in Notifications.')}</div></div>`,
  mount: a => a.querySelectorAll('[data-ns]').forEach(i => i.onchange = () => { NSET[i.dataset.ns] = i.checked ? 1 : 0; toast('Saved', `${i.getAttribute('aria-label')} ${i.checked ? 'on' : 'off'}`, 'check'); })
});
ACT.toast = a => { const [t, d, i] = a.split('|'); toast(t, d, i || 'check'); };
// S26 security
screen('s26', GM, 'Security and devices', {
  back: true, title: 'Security',
  render: () => `<section class="sx-card sx-menu">${mrow('lock', 'Change password', 'Asks for your current password', { act: 'toast:Check your inbox|Password change link sent|mail' })}<label class="sx-tg"><span class="sx-ico">${ic('face', 20)}</span><span class="t"><b>Face ID unlock</b><span>Passcode as backup</span></span><span class="sw"><input type="checkbox" checked aria-label="Face ID unlock"><i></i></span></label></section>
    <section class="sx-card sx-menu"><span class="sx-over">Active devices · 2</span>
      <div class="sx-mrow"><span class="sx-ico">${ic('device', 20)}</span><span class="t"><b>iPhone 15</b><span>Vancouver · Current</span></span>${sxTag('This device', 'ok')}</div>
      <div class="sx-mrow" id="dev2"><span class="sx-ico">${ic('laptop', 20)}</span><span class="t"><b>iPad Air</b><span>Vancouver · 2 days ago</span></span><button class="sx-link bad" data-act="devOut">Sign out</button></div></section>
    ${btn('Sign out all devices', { full: true, k: 'ghost', ic: 'out', act: 'allOut' })}`
});
ACT.devOut = () => { document.getElementById('dev2')?.remove(); toast('iPad Air signed out', '', 'out'); };
ACT.allOut = () => sheet(`${okIc('out', 'bad')}<h2>Sign out all devices?</h2><p class="sx-mut">You'll need to sign in again on every device, including this one.</p><div class="sx-two">${btn('Cancel', { k: 'ghost' }).replace('<button', '<button data-close')}${btn('Sign out all', { k: 'danger', act: 'logoutDo' })}</div>`);

// ---------- SYSTEM ----------
screen('s27', GY, 'Offline', Object.assign(homeDef('off'), { demo: () => { ST.shift = 'off'; ST.offline = true; } }));
screen('s28', GY, 'Error', {
  layout: 'bare',
  render: () => `<div class="sx-auth"><div class="sx-auth-c sx-done">${okIc('alert', 'bad')}<h1>Something went wrong</h1><p>Try again. If it keeps happening, contact your manager.</p>${btn('Try again', { full: true, act: 'home' })}${btn('Contact support', { full: true, k: 'ghost', act: 'toast:Support|We\'ll call you back within 1 hour|phone' })}<small class="sx-code">Error code E-204</small></div></div>`
});
screen('s29', GY, 'Loading and empty', {
  back: true, title: 'Loading and empty',
  render: () => `<div class="sx-cols"><div class="sx-col"><span class="sx-over">Home loading</span><section class="sx-card sx-skel"><i style="width:40%"></i><i style="width:70%;height:22px"></i><i style="height:52px"></i><div class="sx-stats"><i></i><i></i><i></i></div></section></div>
    <div class="sx-col"><span class="sx-over">Empty queue</span><section class="sx-card">${queueEmpty()}</section><span class="sx-over">Empty notifications</span><section class="sx-card"><div class="sx-empty">${okIc('bell', 'info')}<h2>You're all caught up</h2><p>Queue and shift alerts will appear here.</p></div></section></div></div>`
});
screen('s30', GY, 'Success and toasts', {
  back: true, title: 'Success and toasts',
  render: () => `<div class="sx-cols"><div class="sx-col"><section class="sx-card"><div class="sx-done">${okIc()}<h2>You're checked in</h2><p class="sx-mut">Waiting for a manager to approve your check-in.</p>${btn('View status', { full: true, go: 's08' })}</div></section></div>
    <div class="sx-col"><span class="sx-over">Tap to preview a toast</span><div class="sx-opts">${[['Approved — Turn #2', 'check'], ["You're back in the queue at turn #2", 'refresh'], ['Service complete. Care note saved.', 'check']].map(([t, i]) => `<button data-act="toast:${t}||${i}">${ic(i, 20)}<span>${t}</span>${ic('right', 18)}</button>`).join('')}</div></div></div>`
});

// ---------- PAYROLL (read-only) ----------
screen('s31', GPY, 'My payslips', {
  back: true, title: 'My payslips', right: () => `<span class="sx-loc">2026</span>`,
  render: () => { const f = ST.pflt, list = SLIPS.filter(p => f === 'All' || (f === 'Paid' ? p.st === 'paid' : p.st === 'pending'));
    return `${ST.offline ? `<div class="sx-ban warn">${ic('wifioff', 20)}<span><b>Offline — showing saved payslips</b></span></div>` : ''}
    <div class="chips" role="group" aria-label="Filter payslips">${['All', 'Confirmed', 'Paid'].map(k => `<button class="chip${f === k ? ' on' : ''}" aria-pressed="${f === k}" data-act="pflt:${k}">${k}</button>`).join('')}</div>
    <div class="sx-list">${f !== 'Confirmed' ? `<span class="sx-over">Adjustment · ${ADJ.p}</span><button class="sx-card sx-slip adj hov" data-act="openSlip:adj"><span class="t"><b>${ADJ.t}</b><span>Net adjustment</span></span><span class="sx-amt"><b class="neg">−${$$(-ADJ.amt)}</b>${sxTag('Adjusted', 'info')}</span>${ic('right', 18)}</button>${help('Paid payslips are never edited. Posted as a separate adjustment line.')}` : ''}
    ${list.map(p => `<button class="sx-card sx-slip hov" data-act="openSlip:${p.id}"><span class="t"><b>${p.p}</b><span>Gross ${$$(p.gross)}</span></span><span class="sx-amt"><b>${$$(p.net)}</b>${sxTag(...SL_ST[p.st])}</span>${ic('right', 18)}</button>`).join('') || `<div class="sx-empty">${okIc('receipt', 'gray')}<h2>No payslips yet</h2><p>Your payslips will appear here once payroll is confirmed.</p></div>`}</div>`; }
});
ACT.pflt = k => { ST.pflt = k; rerender(); };
ACT.openSlip = id => { ST.slip = id; go('s32'); };
const brk = (l, v, c = '') => `<div class="sx-br ${c}"><span>${l}</span><b>${v}</b></div>`;
screen('s32', GPY, 'Payslip detail', {
  back: true, title: 'Payslip',
  render: () => { if (ST.slip === 'adj') return `<section class="sx-card"><div class="between"><div><h2>Adjustment · ${ADJ.p}, 2026</h2><p class="sx-mut">BeaHub ${ME.loc} · ${ME.role}</p></div>${sxTag('Adjusted', 'info')}</div></section>
      <section class="sx-hero info"><span class="sx-over">Net adjustment</span><p class="sx-net neg">−${$$(-ADJ.amt)}</p><p>${ADJ.t}</p></section>
      <section class="sx-card"><span class="sx-over">Reason</span><p>${ADJ.reason}</p>${help('Paid payslips are never edited. Your Mar 1–15 payslip stays as it was paid.')}</section>
      <button class="sx-link c" data-act="contactMgr">${ic('chat', 18)}Contact manager</button>`;
    const p = SLIPS.find(x => x.id === ST.slip) || SLIPS[0], paid = p.st === 'paid';
    return `<section class="sx-card"><div class="between"><div><h2>${p.p}</h2><p class="sx-mut">BeaHub ${ME.loc} · ${ME.role}</p></div>${sxTag(...SL_ST[p.st])}</div></section>
    <div class="sx-cols"><div class="sx-col"><section class="sx-hero ${paid ? 'ok' : 'info'}"><span class="sx-over">Net pay</span><p class="sx-net">${$$(p.net)}</p><p>${paid ? `Paid ${p.paid}` : 'Payment is being processed.'}</p></section>
      <section class="sx-card"><span class="sx-over">Pay breakdown</span>${brk('Base pay', $$(2400))}${brk('Commission', $$(850))}${brk('Tips', $$(320))}${brk('Bonus', $$(p.gross - 3570))}${brk('Gross pay', $$(p.gross), 'b')}${brk('Deductions', '−' + $$(p.gross - p.net), 'neg')}${brk('Net pay', $$(p.net), 'b tot')}</section></div>
    <div class="sx-col"><section class="sx-card sx-li"><span class="sx-ico">${ic('clock', 20)}</span><span class="t"><b>${p.hrs}h approved</b><span>From approved timesheets.</span></span></section>
      <section class="sx-card"><span class="sx-over">Payment</span>${paid ? `${brk('Method', 'Direct deposit')}${brk('Paid', p.paid)}${brk('Reference', p.ref)}${brk('Processed by', 'Salon manager')}<p class="sx-note ok">${ic('check', 16)}Payment recorded in BeaHub.</p>` : `<p class="sx-mut">Payment is being processed. The reference appears once it's paid.</p>`}</section>
      <div class="sx-two">${btn('Download PDF', { ic: 'download', dis: !paid, act: 'toast:Payslip saved|' + p.p + ' · PDF|download' })}${btn('Share', { k: 'ghost', ic: 'share', act: 'toast:Share sheet|Choose where to send it|share' })}</div>
      <button class="sx-link c" data-act="contactMgr">${ic('chat', 18)}Contact manager</button></div></div>`; }
});
// S33 contact manager sheet
const mgrSheet = () => sheet(`<h2>Something looks wrong?</h2><p class="sx-mut">Your payslip is read-only. Contact your manager to raise a correction.</p>
  <div class="sx-opts"><button data-act="mgrDo:Message sent|Your manager will reply in the app|chat">${ic('chat', 20)}<span>Message manager</span>${ic('right', 18)}</button><button data-act="mgrDo:Calling salon|(604) 555-0100|phone">${ic('phone', 20)}<span>Call salon</span>${ic('right', 18)}</button><button data-act="mgrDo:Copied|Payslip summary copied|copy">${ic('copy', 20)}<span>Copy payslip summary</span>${ic('right', 18)}</button></div>${ghostClose('Close')}`);
ACT.mgrDo = a => { closeDlg(); ACT.toast(a); };
screen('s33', GPY, 'Contact manager', Object.assign({}, { back: true, title: 'Payslip', render: () => SC.s32.render() }, { mount: () => later(mgrSheet, 60) }));
ACT.contactMgr = () => mgrSheet();

// single-column pages stay at a readable width on iPad and Duo open
['s08', 's10', 's14', 's15', 's19', 's20', 's24', 's26', 's31'].forEach(i => { SC[i].nar = true; });
