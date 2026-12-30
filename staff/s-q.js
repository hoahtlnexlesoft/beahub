// HOME (s02) and QUEUE (s04): review comments from Thảo, 29 Dec
// Home, in this order: the highlighted appointment, the specialist's numbers (income first), today's appointments,
// alerts, clocking in (check-in), quick actions.
// Queue (was Schedule): the walk-in turn line-up. Which turn you are on, your next turn, the turns you finished, what you earned.

// ---------- shared figures ----------
const qPrice = a => a.items.reduce((s, i) => s + svc(i).price, 0);
const qDone = () => MY().filter(a => ['completed', 'paid'].includes(a.st));
const Q_TIPS = { er: 18, ml: 22, ps: 15, dk: 9 };
const qIncome = () => { const s = qDone().reduce((t, a) => t + qPrice(a), 0); return { s, tips: s ? Q_TIPS[ME()] || 0 : 0, all: s + (s ? Q_TIPS[ME()] || 0 : 0) }; };
// the salon's walk-in rotation this morning: whoever has had the fewest turns goes next; ties go to who finished first
const QLINE = () => {
  const me = ME(), done = qDone().length;
  return [
    { id: 'ps', turns: 2, st: 'free', note: 'Free now' },
    { id: me, turns: done, st: 'busy', note: 'With Sarah J. · until 11:30' },
    { id: 'dk', turns: 2, st: 'busy', note: 'With Ethan T. · until 11:15' },
    { id: 'ml', turns: 3, st: 'break', note: 'On break · back 12:30' }
  ].filter((x, i, l) => l.findIndex(y => y.id === x.id) === i && D.staff.some(s => s.id === x.id));
};
const QWAIT = [['Grace Lee', 'Haircut & Blowdry', 6], ['Tom Nguyen', 'Beard trim', 2]];
const qPos = () => QLINE().findIndex(x => x.id === ME()) + 1;
const ord = n => n + (['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || 'th');

// ---------- s02 home ----------
const hmNext = () => { const l = MY().filter(a => !['cancelled', 'noshow'].includes(a.st)); return l.find(a => ['service', 'checked'].includes(a.st)) || l.find(a => a.st === 'confirmed' && a.start + a.dur > NOW) || null; };
function hmUp() {
  const a = hmNext();
  if (!a) return `<section class="hm-up hm-up0"><p class="hm-eb">${ic('check', 14)} All done</p><h2>No more appointments today</h2><p class="hm-s">New bookings show up here the moment they are made.</p></section>`;
  const c = cl(a.client), mins = a.start - NOW, al = (CARE[c.id] || []).find(x => x[0] === 'alert'), n = nextAction[a.st];
  const when = a.st === 'service' ? 'In service now' : a.st === 'checked' ? 'Checked in · waiting for you' : mins > 0 ? `Up next · in ${mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins} min`}` : 'Up next · now';
  return `<section class="hm-up" aria-label="Your next appointment"><p class="hm-eb"><i></i>${when}</p>
    <div class="hm-who">${avc(c, 64)}<span><h2>${c.name}${c.tag ? ` <em>${c.tag}</em>` : ''}</h2><p>${items(a)} · ${a.dur}&nbsp;min</p></span><span class="hm-t"><b>${hm(a.start).replace(/ [AP]M/, '')}</b><small>${hm(a.start).slice(-2)} – ${hm(a.start + a.dur)}</small></span></div>
    ${al ? `<p class="hm-al">${ic('alert', 16)}<span><b>${al[1]}:</b> ${al[2]}</span></p>` : ''}
    <div class="hm-b">${n ? btn(n[0], { k: 'ckb', ic: n[2], act: `apst:${a.id}:${n[1]}` }) : ''}<button class="btn cka" data-act="hmOpen:${a.id}">${ic('doc', 18)}Open visit</button></div></section>`;
}
ACT.hmOpen = id => { ST.sel = id; go('s03'); };
function hmStats() {
  const live = MY().filter(a => !['cancelled', 'noshow'].includes(a.st)), inc = qIncome(), s = stf(ME());
  const k = (i, l, v, sub, tone) => `<div class="hm-k ${tone}"><span class="hm-ki">${ic(i, 18)}</span><small>${l}</small><b>${v}</b>${sub ? `<em>${sub}</em>` : ''}</div>`;
  return `<div class="hm-ks" aria-label="Your day in numbers">${k('wallet', 'Income today', money(inc.all).replace('.00', ''), inc.tips ? `incl. ${money(inc.tips).replace('.00', '')} tips` : 'No turns yet', 'gold')}${k('check', 'Turns done', qDone().length, `${live.length - qDone().length} to go`, 'leaf')}${k('cal', 'Bookings', live.length, hrs(live.reduce((t, a) => t + a.dur, 0)).replace(' 00m', '') + ' booked', 'rose')}${k('starf', 'Rating', s.rate, `${s.n} reviews`, 'plum')}</div>`;
}
function hmAlerts() {
  const live = MY().filter(a => ['confirmed', 'checked', 'service'].includes(a.st));
  const al = live.flatMap(a => (CARE[a.client] || []).filter(x => x[0] === 'alert').map(x => ['alert', 'al', `${cl(a.client).name} · ${x[1].toLowerCase()}`, `${x[2]} · ${hm(a.start)}`, `hmOpen:${a.id}`]));
  const l = [...al, ['history', 'mv', 'Olivia Chen moved her booking', 'Now at 12:00 PM, was 11:00 AM', `hmOpen:${(live.find(a => a.client === 'oc') || live[0] || {}).id}`], ['check', 'ok', 'Your clock-in was approved', 'By Anna, salon manager · 7:36 AM', 'nav:s05']];
  return `<div class="card xvc hm-alr"><div class="vc-h"><h3>Alerts</h3><b>${l.length}</b></div><ul>${l.map(([i, t, b, s, act]) => `<li><button class="hm-a ${t}" ${act.startsWith('nav:') ? `data-go="${act.slice(4)}"` : `data-act="${act}"`}><span class="hm-ai">${ic(i, 18)}</span><span><b>${b}</b><small>${s}</small></span>${ic('right', 16)}</button></li>`).join('')}</ul></div>`;
}
function hmQuick() {
  // four shortcut tiles that each show something live, 2 x 2 on phones, one row on tablets (Triet 30 Dec)
  const sh = SHEET(ME()).reduce((t, x) => t + x.m, 0) + worked() / 60, slip = SLIPS()[0];
  const q = [['hourglass', 'Queue', `${ord(qPos())} in line`, 'go', 's04', 'rose'], ['doc', 'Timesheet', hrs(sh), 'go', 's06', 'plum'], ['receipt', 'Payslips', `$${slip.net.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 'go', 's07', 'gold'], ['chat', 'Manager', 'Anna', 'act', 'mgr', 'leaf']];
  return `<div class="hm-qs" aria-label="Quick actions">${q.map(([i, l, sub, k, v, t]) => `<button class="hm-qt ${t}" data-${k}="${v}"><span class="hm-qi">${ic(i, 20)}</span><span class="hm-qx"><b>${l}</b><small>${sub}</small></span></button>`).join('')}</div>`;
}
Object.assign(SC.s02, { n: 'Home', title: 'Home', crumb: '' }); // no date line: everything on Home is today; the salon sits on the check-in card (Triet 30 Dec)
SC.s02.render = () => {
  // a status with nobody in it is not offered as a filter: it only led to an empty list, and six pills did not fit the column (Triet 30 Dec)
  const chips = `<div class="chips st-f" role="group" aria-label="Filter by status">${['All', ...FLOW].map(k => { const n = MY().filter(a => k === 'All' ? !['cancelled', 'noshow'].includes(a.st) : a.st === k).length; return !n && k !== 'All' && k !== ST.filter ? '' : `<button class="chip${ST.filter === k ? ' on' : ''}" aria-pressed="${ST.filter === k}" data-act="flt:${k}">${k === 'All' ? 'All' : `<i class="dot-${k}"></i>${STATUS[k][0]}`}<small>${n}</small></button>`; }).join('')}</div>`;
  return `<div class="hm2"><div class="hm-l">${hmUp()}${hmStats()}<div class="hm-h"><h3>Today's appointments</h3></div>${chips}${dayList()}</div>
    <div class="hm-r">${hmAlerts()}<div class="hm-h"><h3>Check-in</h3></div>${shiftCard().replace(/<\/section>$/, `<p class="ckp-l hm-loc">${ic('pin', 16)}Downtown · 1188 Robson St</p></section>`)}<div class="hm-h"><h3>Quick actions</h3></div>${hmQuick()}</div></div>`;
};
// on Home a row opens the visit; the highlighted card already shows what is next
{ const sel0 = ACT.sel; ACT.sel = id => current() === 's02' ? (ST.sel = id, go('s03')) : sel0(id); }

// ---------- s04 queue (was Schedule) ----------
Object.assign(SC.s04, { n: 'Queue', title: 'Queue', crumb: 'Walk-in turns · Downtown' });
SC.s04.render = () => {
  const line = QLINE(), pos = qPos(), done = qDone(), inc = qIncome(), turn = done.length + 1, ahead = line.slice(0, pos - 1), me = line[pos - 1];
  const who = id => id === ME() ? 'You' : stf(id).name;
  // the hero says where you stand; when, after what and how busy sit in one quiet strip; pausing is a small pill, not a second big button (Triet 30 Dec)
  const hero = `<section class="q-h q-h2${ST.qp ? ' paused' : ''}" aria-label="Your place in the queue"><div class="q-top"><p class="hm-eb"><i></i>${ST.qp ? 'Your turns are paused' : 'Walk-in queue · live'}</p><button class="q-pz" data-act="qPause" aria-pressed="${!!ST.qp}">${ic(ST.qp ? 'refresh' : 'cup', 16)}${ST.qp ? 'Resume' : 'Pause'}</button></div>
    <div class="q-big"><b>${ord(pos)}</b><span><h2>in line for turn ${turn}</h2><p>${ahead.length ? `You are up after ${ahead.map(x => who(x.id)).join(' and ')}`.replace(/\.?$/, '.') : 'You take the next walk-in.'}</p></span></div>
    <dl class="q-m"><div><dt>Next turn</dt><dd>~11:30</dd></div><div><dt>After</dt><dd>${me && me.st === 'busy' ? 'Your 10:00 booking' : 'Next walk-in'}</dd></div><div><dt>Waiting</dt><dd>${QWAIT.length} walk-ins · ~${QWAIT[0][2] + 9} min</dd></div></dl></section>`;
  const k = (i, l, v, sub, tone) => `<div class="hm-k ${tone}"><span class="hm-ki">${ic(i, 18)}</span><small>${l}</small><b>${v}</b>${sub ? `<em>${sub}</em>` : ''}</div>`;
  const stats = `<div class="hm-ks">${k('hourglass', 'Your turn', `#${turn}`, `${ord(pos)} in line`, 'rose')}${k('clock', 'Next turn', '~11:30', 'after Priya S.', 'plum')}${k('check', 'Completed', done.length, 'turns today', 'leaf')}${k('wallet', 'Income', money(inc.all).replace('.00', ''), inc.tips ? `incl. ${money(inc.tips).replace('.00', '')} tips` : 'today', 'gold')}</div>`;
  const ln = `<div class="card xvc q-ln"><div class="vc-h"><h3>Line-up</h3><b>${line.length} on shift</b></div><ol>${line.map((x, i) => { const s = stf(x.id); return `<li class="${x.id === ME() ? 'me' : ''}"><span class="q-n">${i + 1}</span>${av(s, 40)}<span class="q-p"><b>${who(x.id)}${x.id === ME() ? '' : ` <small>${s.role}</small>`}</b><small>${x.note}</small></span><span class="q-tn"><b>${x.turns}</b><small>turn${x.turns === 1 ? '' : 's'}</small></span><span class="q-st ${x.st}">${{ free: 'Free', busy: 'Busy', break: 'Break' }[x.st]}</span></li>`; }).join('')}</ol></div>`;
  const wt = `<div class="card xvc q-w"><div class="vc-h"><h3>Waiting</h3><b>${QWAIT.length}</b></div><ul>${QWAIT.map(([n, s, m]) => `<li>${avc({ col: '#B4245F', name: n }, 40)}<span><b>${n}</b><small>${s}</small></span><em>${m} min</em></li>`).join('')}</ul></div>`;
  const cp = `<div class="card xvc q-c"><div class="vc-h"><h3>Completed turns</h3><b>${money(inc.s).replace('.00', '')}</b></div>${done.length ? `<ul>${done.map((a, i) => { const c = cl(a.client); return `<li><span class="q-n">${i + 1}</span><span><b>${c.name}</b><small>${hm(a.start)} · ${items(a)}</small></span><span class="q-am"><b>${money(qPrice(a)).replace('.00', '')}</b>${tag(...(a.st === 'paid' ? ['Paid', 'ok'] : ['To pay', 'warn']))}</span></li>`; }).join('')}</ul><p class="q-tip">${ic('heart', 16)}Tips today <b>${money(inc.tips).replace('.00', '')}</b></p>` : '<p class="mut">Your finished turns show here.</p>'}</div>`;
  return `<div class="q2"><div class="q-l">${hero}${cp}</div><div class="q-r">${ln}${wt}</div></div>`;
};
ACT.qPause = () => { ST.qp = !ST.qp; rerender(); toast(ST.qp ? 'Your turns are paused' : 'You are back in the line-up', ST.qp ? 'Walk-ins go to the next person' : `You are ${ord(qPos())} in line`, ST.qp ? 'cup' : 'check'); };

// ---------- s05: richer Today and This week cards (Triet 30 Dec) ----------
{ const r0 = SC.s05.render;
  SC.s05.render = () => {
    const html = r0(), cut = html.indexOf('<div class="ck-r">'); if (cut < 0) return html;
    const sh = shiftOf(TK), e = ck(), st = ckSt(), inT = e.find(x => x[0] === 'in'), br = Math.floor(rested() / 60);
    const ev = { in: ['Clocked in', 'clock', 'g'], break: ['Break started', 'cup', 'o'], back: ['Back from break', 'check', 'g'], out: ['Clocked out', 'out', 'r'] };
    const tl = e.map(([w, t]) => `<li class="${ev[w][2]}"><i></i><b>${ev[w][0]}</b><time>${hm(Math.floor(t / 60))}</time></li>`).join('')
      + (st !== 'out' && sh ? `<li class="nx"><i></i><b>Shift ends</b><time>${hm(sh[1])}</time></li>` : '');
    const today = `<div class="card xvc ct"><div class="vc-h"><h3>Today</h3><b>${hrs(worked() / 60).replace(' 00m', 'h').replace(/^0h /, '')} worked</b></div>
      <div class="ct-k"><span><small>In</small><b>${inT ? hm(Math.floor(inT[1] / 60)) : '—'}</b></span><span><small>Break</small><b>${br ? `${br} min` : 'Not yet'}</b></span><span><small>Ends</small><b>${sh ? hm(sh[1]) : '—'}</b></span></div>
      ${e.length ? `<ol class="ct-tl">${tl}</ol>` : '<p class="mut">Clock in when you arrive at the salon.</p>'}</div>`;
    const S = SHEET(ME()), wk = [0, 1, 2, 3, 4, 5, 6].map(k => k === TK ? worked() / 60 : (S.find(x => x.k === k) || {}).m || 0), tot = wk.reduce((a, b) => a + b, 0), n = wk.filter((m, k) => m && k <= TK).length, mx = 600;
    const week = `<div class="card xvc cw"><div class="vc-h"><h3>This week</h3><b>${hrs(tot)}</b></div><p class="cw-s">${n} shifts so far · about ${(tot / 60 / Math.max(1, n)).toFixed(1)}h a day</p>
      <div class="cw-b">${wk.map((m, k) => { const off = !shiftOf(k), fut = k > TK; return `<div class="${k === TK ? 'on' : ''}${off ? ' off' : ''}${fut ? ' fut' : ''}"><small>${m ? (m / 60).toFixed(1) : off ? '' : fut ? '' : '0'}</small><span>${off ? '<em>Off</em>' : `<i style="height:${m ? Math.max(8, m / mx * 100) : 0}%"></i>`}</span><b>${k === TK ? 'Today' : dW(k)}</b></div>`; }).join('')}</div>
      <button class="cw-l" data-go="s06"><span>${ic('doc', 18)}See timesheet</span>${ic('right', 16)}</button></div>`;
    return html.slice(0, cut) + `<div class="ck-r">${today}${week}</div></div>`;
  };
}

// ---------- s06: the correction row becomes the same help card as the payslip (icon tile, title, button) (Triet 30 Dec) ----------
{ const r0 = SC.s06.render;
  SC.s06.render = () => r0().replace(/<div class="fix">[\s\S]*?<\/div>\s*$/, `<div class="ts-help"><span class="ts-hb">${bea('confused')}</span><span class="ts-ht"><b>Is a time wrong?</b><small>Your manager can correct it. Tell them the day and the right time.</small></span>${btn('Ask for a correction', { k: 'ghost', sm: true, act: 'fix' })}</div>`);
  // tablets: the summary and the help card sit in a side column, the two weeks stack beside it, so nothing stretches across the whole screen (Triet 30 Dec)
  const r1 = SC.s06.render;
  SC.s06.render = () => { const h = r1(), a = h.indexOf('<section class="ts-h"'), b = h.indexOf('<div class="ts2">'), c = h.indexOf('<div class="ts-help">');
    if (a < 0 || b < 0 || c < 0 || document.documentElement.classList.contains('sduo')) return h; // Duo open: s-duo splits the blocks around the hinge, nothing may cross it
    return `<div class="ts3"><aside class="ts3-l">${h.slice(a, b)}${h.slice(c)}</aside><div class="ts3-r">${h.slice(b, c)}</div></div>`; };
}
