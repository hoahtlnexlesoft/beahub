// REWARDS  C50–C59
const G5 = 'Rewards';
const rwCardOld = r => {
  const can = r.unit === 'points' ? D.user.points >= r.cost : false;
  return `<article class="card flat hov" style="display:grid;gap:12px" data-go="c52" data-set="reward=${r.id}" role="button" tabindex="0">
    <div class="between"><span class="ico ${r.type === 'Points' ? 'gold' : r.type === 'Birthday' ? 'rose' : 'leaf'}">${ic(r.type === 'Points' ? 'crown' : r.type === 'Birthday' ? 'gift' : 'spark')}</span>${r.unit === 'points' ? tag(r.cost + ' pts', can ? 'ok' : '') : tag(r.unit === 'visits' ? '5 visits' : 'Birthday only', 'gold')}</div>
    <h3>${r.title}</h3><p class="mut sm">${r.note}</p></article>`;
};

// ---------- Rewards C50–C59 · Lux kit (references: membership/wallet shots on Dribbble & Behance) ----------
const rwArt = { r1: 'Hair', r2: 'Skin', r3: 'Color', r4: 'Hair', r5: 'Grooming' };
const rwCard = r => {
  const can = r.unit === 'points' && D.user.points >= r.cost;
  return `<article class="lx-svc lx-rw" data-go="c52" data-set="reward=${r.id}" tabindex="0" role="button" aria-label="${esc(r.title)}">
    <span class="lx-sph" aria-hidden="true">${ART.service(rwArt[r.id] || 'Hair')}</span>
    <span class="lx-stop"><span class="lx-glass">${r.type}</span><span class="lx-glass">${r.unit === 'points' ? `${ic('crown', 12)}${r.cost} pts` : r.unit === 'visits' ? '5 visits' : 'Birthday only'}</span></span>
    <span class="lx-sb"><b>${r.title}</b><span class="lx-sdesc">${r.note}</span><span class="lx-smeta"><span>${can ? 'Ready to redeem' : r.unit === 'points' ? `${r.cost - D.user.points} pts to go` : 'Unlocks automatically'}</span><span class="lx-price">${ic('right', 16)}</span></span></span></article>`;
};
const lxVch = (v, go = 'c55', pick) => `<button class="lx-vch${pick === v.code ? ' on' : ''}" ${pick ? `data-act="pickV:${v.code}" aria-pressed="${pick === v.code}"` : `data-go="${go}" data-set="voucher=${v.code}"`}><span class="lx-vl"><b>${v.val.replace(' off', '')}</b><small>off</small></span><span class="lx-vr"><span class="lx-ey">${v.code}</span><b>${v.title}</b><span class="mut xs">${v.exp}</span></span><span class="lx-chev">${ic('right', 16)}</span></button>`;
const satin = (o = {}) => `<section class="hm5-pts lx-satin"${o.go ? ` data-go="${o.go}" role="button" tabindex="0"` : ''}>
  <div class="hm5-top"><span class="hm5-ey">${ic('crown', 16)}BeaHub Rewards · ${salon().name}</span><span class="hm5-gift" aria-hidden="true">${ic('gift', 20)}</span></div>
  <div class="hm5-num"><b id="pts">${D.user.points.toLocaleString('en-US')}</b><span>Points</span></div>
  <p class="hm5-msg">${o.msg || 'Earn 1 point for every $10 spent.'}</p>
  <div class="hm5-foot"><span class="hm5-id">${D.user.first} ${D.user.last} · ${D.user.code}</span>${o.cta || ''}</div></section>`;

screen('c50', G5, 'Rewards', {
  nav: 'rewards', back: false, title: 'Rewards',
  render: () => `<div class="lx">
    <div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Member since ${D.user.since}</span><h1 style="font-size:34px">Every visit glows a little more.</h1></div>
    <div class="lx-rwtop">${satin({ msg: 'Enough for a <b>Free Glow Facial</b> — 2 rewards ready to redeem.', cta: `<span class="row" style="gap:8px"><button class="hm5-go" data-go="c51">Browse rewards ${ic('arrow', 16)}</button></span>` })}
      <div class="lx-card vr2"><div class="vr2-h"><span class="lx-ey">Visit reward</span><span class="vr2-n"><b>3</b> of 5 visits</span></div>
        <h3 class="vr2-t">Two more visits unlock a free trim.</h3>
        <ol class="vr2-st" aria-label="3 of 5 visits done">${[1, 2, 3, 4, 5].map(k => `<li class="${k <= 3 ? 'on' : k === 5 ? 'gift' : ''}">${k <= 3 ? ic('check', 16) : k === 5 ? ic('gift', 18) : `<span>${k}</span>`}</li>`).join('')}</ol>
        <button class="vr2-l" data-go="c56">Points history ${ic('right', 14)}</button></div></div>
    <section class="bdy" aria-label="Birthday reward"><span class="bdy-ph" aria-hidden="true"><img src="/assets/offer-birthday.jpg" alt="" decoding="async"></span>
      <div class="bdy-b"><span class="lx-ey">Birthday reward</span><h3>A free blowdry, on us.</h3><p>Yours all through your birthday month.</p>${btn('Add birthday', { sm: true, k: 'ink', ic: 'gift', go: 'c61' })}</div></section>
    <section class="sec">${sech('Available rewards', 'c51')}<div class="lx-grid">${['r1', 'r2', 'r4'].map(id => rwCard(D.rewards.find(r => r.id === id))).join('')}</div></section>
    <div class="lx-split"><div class="lx">
      <section class="sec">${sech('Your vouchers', 'c54')}<div class="lx-g2">${D.vouchers.filter(v => !v.offer).slice(0, 2).map(v => lxVch(v)).join('')}</div></section>
      ${lxCard('Points activity', `<div class="lx-list">${D.points.flatMap(g => g.rows).slice(0, 3).map(([t, d, p]) => lxRow({ i: p > 0 ? 'spark' : 'ticket', t, d, r: `<b class="lx-pt ${p > 0 ? 'up' : ''}">${p > 0 ? '+' : '−'}${Math.abs(p)}</b>` })).join('')}</div>`, { right: `<button class="see" data-go="c56">See all${ic('right', 16)}</button>` })}
    </div><aside>${lxCard('How points work', `<span class="hpw-art hpw-bea" aria-hidden="true">${bea('honey')}</span>` + lxSteps([['Earn', '1 point for every $10 after tax and discounts. Points are per salon; the earn rate comes from salon settings.'], ['Redeem', 'Points are deducted only when you confirm a redemption.'], ['Keep', 'Points expire 24 months after they are earned.']]), { cls: 'hpw' })}</aside></div></div>`,
  mount: () => countUp(document.getElementById('pts'), D.user.points)
});

screen('c51', G5, 'Rewards catalog', {
  nav: 'rewards', title: 'Rewards catalog',
  render: () => {
    const f = curF('rw', 'All');
    return `<div class="lx"><div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">${D.user.points.toLocaleString('en-US')} points available</span><h1 style="font-size:34px">Choose your treat.</h1></div>${chips(['All', 'Points', 'Visits', 'Birthday'], 'rw', 'All')}</div>
    <div class="lx-grid">${D.rewards.filter(r => f === 'All' || r.type === f).map(rwCard).join('')}</div>${note('Vouchers and gift cards are issued instantly where eligible.', 'bolt')}</div>`;
  }
});

const rw = () => D.rewards.find(r => r.id === S.cur.reward) || D.rewards[0];
screen('c52', G5, 'Reward details', {
  nav: 'rewards', title: 'Reward',
  render: () => {
    const r = rw(), pts = r.unit === 'points', val = r.title.match(/\$\d+/)?.[0];
    return `<div class="lx">${lxHero({ img: ART.service(rwArt[r.id] || 'Hair'), tall: true, eyebrow: r.type + ' reward', pill: lxPill(pts ? `${r.cost} points` : r.unit, 'gold'), title: r.title, sub: r.note,
      actions: pts ? btn(`Redeem for ${r.cost} points`, { go: 'c53', dis: D.user.points < r.cost, ar: true }) : btn(r.unit === 'visits' ? 'Book a visit' : 'Add your birthday', { go: r.unit === 'visits' ? 'c21' : 'c61', ar: true }),
      side: `<div class="lx-glassbox"><span class="lx-over">Value<br><span style="text-transform:none;letter-spacing:0;font-weight:500;font-size:12px">Balance ${D.user.points.toLocaleString('en-US')} pts</span></span><span class="lx-big">${val ? val : 'Free'}</span></div>` })}
    ${lxFacts([['wallet', 'Value', val ? val + '.00' : 'One service'], ['clock', 'Validity', '90 days'], ['pin', 'Where', 'All BeaHub salons'], ['user', 'Eligibility', 'Earning at this salon']])}
    <div class="lx-g2">${lxCard('Terms', lxChecks([r.note, 'One reward per redemption', 'Not combinable with other vouchers', 'Valid for 90 days after redemption']))}${lxCard('Good to know', '<p class="mut" style="margin:0">Your points are deducted only after you confirm. If anything fails, your balance stays unchanged.</p>')}</div></div>`;
  }
});

screen('c53', G5, 'Redeem reward', {
  nav: 'rewards', title: 'Redeem reward',
  render: () => {
    const r = rw(), after = D.user.points - r.cost, val = r.title.match(/\$\d+/)?.[0];
    if (S.cur.redeemed) return `<div class="lx"><section class="bk-done">
      <div class="bk-dl">${succ()}<span class="lx-ey">Reward unlocked</span><h1 class="bk-t">It's in your wallet.</h1><p class="lead" style="margin:0">A voucher for ${r.title.toLowerCase()} is ready to use.</p><div class="row" style="gap:12px;flex-wrap:wrap;justify-content:center">${btn('View my vouchers', { go: 'c54', ar: true })}${btn('Use in booking', { k: 'ghost', go: 'c21' })}</div></div>
      <div>${lxVch({ code: 'REWARD10', title: r.title, val: val ? val + ' off' : 'Free', exp: 'Expires in 90 days' })}</div></section></div>`;
    const pts = n => `${n.toLocaleString('en-US')} points`;
    const pct = Math.round(after / D.user.points * 100);
    return `<div class="rd2">
      <section class="rd2-hero"><span class="rd2-ph">${ART.service(rwArt[r.id] || 'Hair')}</span>
        <div class="rd2-in"><span class="rd2-ey">${ic('crown', 14)} BeaHub Rewards</span><h1>${r.title}</h1>
          <p>${val ? 'Worth ' + val + '.00 · ' : ''}One voucher, ready in your wallet</p>
          <span class="rd2-cost"><b>${r.cost.toLocaleString('en-US')}</b> points</span></div></section>
      <section class="rd2-math" aria-label="Points after redeeming">
        <div class="rd2-row"><span>Your balance</span><b>${pts(D.user.points)}</b></div>
        <div class="rd2-bar" aria-hidden="true"><i style="width:${pct}%"></i><em style="width:${100 - pct}%"></em></div>
        <div class="rd2-row rd2-mut"><span>${ic('minus', 14)} This reward</span><span>−${pts(r.cost)}</span></div>
        <div class="rd2-row rd2-tot"><span>Balance after</span><b>${pts(after)}</b></div>
      </section>
      <p class="rd2-n">${ic('info', 16)}<span>Points are taken only once. If anything goes wrong, your balance stays the same.</span></p>
      <div class="rd2-dock">${btn(`Redeem for ${pts(r.cost)}`, { full: true, act: 'redeem' })}<button class="rd2-no" data-act="back">Not now</button></div></div>`;
  },
  mount: () => { if (S.cur.redeemed) { confetti(document.querySelector('.view .bk-done')); S.cur.redeemed = false; } }
});
ACT.redeem = (_, el) => { el.innerHTML = '<span class="spin"></span>Redeeming…'; el.disabled = true; later(() => { D.user.points -= rw().cost; S.cur.redeemed = true; go('c53', false); toast('Reward unlocked', 'A voucher is in your wallet.', 'gift'); }, 1000); };

// C54: one list of vouchers. Open Duo = list on the left, the chosen voucher ready to use on the right (like C10); everywhere else tapping one opens C55
const USED_V = [{ code: 'REWARD10', title: '$10 off any service', val: '$10 off', exp: 'Used 28 Mar 2026' }];
const duoOpen = () => document.body.classList.contains('duo') && innerWidth >= 700;
screen('c54', G5, 'My vouchers', {
  nav: 'rewards', title: 'My vouchers',
  render: () => {
    const t = curT('vc', 'Available'), used = t === 'Used', list = used ? USED_V : t === 'Available' ? D.vouchers.filter(v => !v.offer) : [];
    const sel = list.find(v => v.code === S.pickV) || list[0], pick = duoOpen() && sel ? sel.code : '';
    return `<div class="lx vw" data-duo-grid><div class="vw-l"><div class="between" style="flex-wrap:wrap;gap:12px"><div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">Wallet</span><h1 style="font-size:34px">My vouchers</h1></div>${seg(['Available', 'Used', 'Expired'], 'vc', 'Available')}</div>
    ${list.length > 1 ? `<label class="sbox" style="display:flex;width:100%">${ic('search', 18)}<input placeholder="Search vouchers" aria-label="Search vouchers" oninput="ACT.findV(this.value)"></label>` : ''}
    ${list.length ? `<div class="lx-g2${used ? ' vw-used' : ''}">${list.map(v => lxVch(v, 'c55', pick)).join('')}</div>` : lxCard('', empty('ticket', 'No expired vouchers', 'We remind you 3 days before a voucher expires.'))}
    <p class="vw-none" hidden>No voucher matches. Try a code or a name.</p>
    ${note("One voucher per booking or order. Vouchers are validated before they're applied.")}</div>
    <aside class="vw-r">${sel ? vxPass(sel, used) : ''}${sel && !used ? `${lxCard('How to use', `<ol class="vw-steps">${vxSteps(sel).map(([t], i) => `<li><span class="vx-n">${i + 1}</span>${t}</li>`).join('')}</ol><p class="vw-terms">Not valid for cash or with another voucher.</p>`)}<div class="vw-a">${sel.shopOnly ? btn('Shop now', { full: true, go: 'c36', ar: true }) : btn('Use in booking', { full: true, act: `useV:${sel.code}`, ar: true })}</div>` : ''}${sel && !used ? '' : lxCard('Get another voucher', `<p class="vx-terms">Turn your ${D.user.points.toLocaleString('en-US')} points into a voucher for your next visit.</p>${btn('Browse rewards', { go: 'c51', ar: true })}`)}</aside></div>`;
  }
});
ACT.pickV = c => { S.pickV = c; const q = document.querySelector('.vw .sbox input')?.value; rerender(); if (q) ACT.findV(q); };
ACT.findV = q => { const t = q.trim().toLowerCase(); let n = 0; document.querySelectorAll('.vw .lx-vch').forEach(e => { e.hidden = !!t && !e.textContent.toLowerCase().includes(t); n += !e.hidden; }); document.querySelector('.vw-none').hidden = n > 0; };

const vxBars = code => { let x = 0, r = ''; const seq = [2, 1, 1, 2, 3, 2]; [...('*' + code + '*')].forEach((ch, i) => { const n = ch.charCodeAt(0) * 7 + i * 13; for (let k = 0; k < 6; k++) { const w = 1 + ((n >> k) + seq[k]) % 3; if (k % 2 === 0) r += `<rect x="${x}" width="${w}" height="44"/>`; x += w; } x += 1; }); return `<svg class="vx-bars" viewBox="0 0 ${x} 44" preserveAspectRatio="none" aria-hidden="true">${r}</svg>`; };
const vxInfo = v => ({ val: v.val.replace(' off', ''), until: v.exp.replace(/^(Expires|Valid until|Used)\s*/, ''), scope: v.shopOnly ? 'Shop products' : /colour/i.test(v.title) ? 'Colour services' : 'All services', sub: v.shopOnly ? 'On your next order in the BeaHub shop' : 'On any eligible service · one per booking' });
const vxSteps = v => [v.shopOnly ? ['Add products to your bag', 'Anything in the BeaHub shop qualifies.'] : ['Book a service', 'Pick any eligible service, stylist and time.'], [v.shopOnly ? 'Applied at checkout' : 'Applied at review', 'We add the voucher before you confirm — no code to type.'], ['Or show it in salon', 'Reception scans the barcode at checkout.']];
// the voucher as a pass: the whole of C55, and the right half of C54 on the open Duo
const vxPass = (v, used) => { const { val, until, scope, sub } = vxInfo(v); return `<section class="vx-pass${used ? ' used' : ''}" aria-label="${v.title} voucher">
        <div class="vx-top">
          <div class="vx-hd"><span class="vx-brand">${ic('crown', 15)}BeaHub · Voucher</span><span class="vx-st"><i></i>${used ? 'Used' : 'Active'}</span></div>
          <div class="vx-val"><b>${val}</b><span>off</span></div>
          <h2 class="vx-t">${v.title}</h2><p class="vx-sub">${sub}</p>
        </div>
        <div class="vx-cut" aria-hidden="true"></div>
        <div class="vx-stub">
          <dl class="vx-meta"><div><dt>${used ? 'Used on' : 'Valid until'}</dt><dd>${until}</dd></div><div><dt>Applies to</dt><dd>${scope}</dd></div></dl>
          ${used ? '' : `<div class="vx-code"><div><span>Voucher code</span><b>${v.code}</b></div><button class="vx-copy" data-act="copy:${v.code}" aria-label="Copy code ${v.code}">${ic('copy', 16)}Copy</button></div>
          <div class="vx-bc">${vxBars(v.code)}<small>Or show this at reception</small></div>`}
        </div>
      </section>`; };
screen('c55', G5, 'Voucher details', {
  nav: 'rewards', title: 'Voucher',
  render: () => {
    const v = [...D.vouchers, ...USED_V].find(x => x.code === S.cur.voucher) || D.vouchers[0], used = USED_V.includes(v);
    const { until } = vxInfo(v);
    const step = (n, t, d) => `<li><span class="vx-n">${n}</span><div><b>${t}</b><span>${d}</span></div></li>`;
    return `<div class="split"><div class="lx vx">
      ${vxPass(v, used)}
      ${used ? '' : lxCard('How to use', `<ol class="vx-steps">${vxSteps(v).map(([t, d], i) => step(i + 1, t, d)).join('')}</ol>`)}
      ${lxCard('Terms', `<p class="vx-terms">One voucher per ${v.shopOnly ? 'order' : 'booking'}. ${v.title} cannot be exchanged for cash or combined with other vouchers. ${used ? `Used on ${until}.` : `Valid at all BeaHub salons until ${until}.`}</p>`)}
    </div>
    <aside class="side"><div class="lx-card vx-act acts">${used ? btn('Browse rewards', { full: true, go: 'c51', ar: true }) : v.shopOnly ? btn('Shop now', { full: true, go: 'c36', ar: true }) : btn('Use in booking', { full: true, act: `useV:${v.code}`, ar: true }) + btn('Shop now', { full: true, k: 'ghost', go: 'c36' })}</div></aside></div>`;
  }
});
ACT.copy = t => { try { navigator.clipboard.writeText(t).then(() => toast('Copied', t, 'copy'), () => toast('Copy this code', t, 'copy')); } catch (e) { toast('Copy this code', t, 'copy'); } };
ACT.useV = c => { S.book.voucher = c; go('c21'); toast('Voucher ready', c + ' will apply at review', 'tag'); };

screen('c56', G5, 'Points history', {
  nav: 'rewards', title: 'Points history',
  render: () => {
    const t = curT('ph', 'All');
    return `<div class="lx">${satin({ msg: 'Earn 1 point for every $10 spent at BeaHub.', cta: `<button class="hm5-go" data-go="c51">Redeem ${ic('arrow', 16)}</button>` })}
    <div class="between" style="flex-wrap:wrap;gap:12px"><h2>Activity</h2>${seg(['All', 'Earned', 'Redeemed'], 'ph', 'All')}</div>
    ${D.points.map(g => { const rows = g.rows.filter(r => t === 'All' || (t === 'Earned' ? r[2] > 0 : r[2] < 0)); return rows.length ? lxCard(g.m, `<div class="lx-list">${rows.map(([a, b, p]) => lxRow({ i: p > 0 ? 'spark' : 'ticket', t: a, d: b, r: `<b class="lx-pt ${p > 0 ? 'up' : ''}">${p > 0 ? '+' : '−'}${Math.abs(p)}</b>` })).join('')}</div>`) : ''; }).join('')}
    ${note("Points expire 24 months after they're earned.", 'clock')}</div>`;
  },
  mount: () => countUp(document.getElementById('pts'), D.user.points)
});

const giftVis = (amt, code, st, exp, rot = 0) => `<div class="gc lx-gift" style="transform:rotate(${rot}deg)"><div class="between">${ART.logo(22, '', '#fff')}${st ? `<span class="tag" style="background:rgb(255 255 255/.2);color:#fff">${st}</span>` : ''}</div><div><div class="serif" style="font-size:42px;line-height:1">${amt}</div><div class="between" style="opacity:.85;font-size:13px"><span>${code}</span><span>${exp}</span></div></div></div>`;
// Gift cards this customer holds. `qr` is the real QR of the code: 21 rows of 21 modules, 6 hex digits a row.
const GIFTS = [
  { amt: '$75.00', code: 'GC-8842-0192', st: 'Active', exp: '12 Feb 2027', left: 'Full balance available', got: '1 Feb 2026', qr: 'fe43f8824a08ba02e8bab2e8ba72e882aa08feabf800c000623b406999e02315c0bce7500f7d8000b028fe67d8820048ba5f28ba3720bafd9882d608fe5ef8',
    tx: [['gift', 'Gift card purchased', '1 Feb 2026', '+$75.00', 1]] },
  { amt: '$25.00', code: 'GC-1120-4471', st: 'Partly used', exp: '1 Jan 2027', left: 'Left of $50.00', got: '1 Jan 2026', champ: 1, qr: 'fe4bf8825a08ba9ae8ba5ae8baa2e882f208feabf80078004ac5a0d4a2d8d667f88d6b90b38e8000a7d0fe19408231c8baaea8ba5818ba52a082a6a8fe6e38',
    tx: [['scissors', 'Haircut & Blowdry', '24 Jan 2026 · Downtown', '−$25.00', 0], ['gift', 'Gift card received', '1 Jan 2026 · from Mai', '+$50.00', 1]] }];
// gift cards use the wallet-card look: plum or champagne silk, dot globe, logo, status pill, serif balance (Triet 25 Dec)
const giftCard = g => { const th = g.champ ? 'gold' : 'plum', id = 'gc' + g.code.slice(-4);
  return `<div class="cc2 gcw cc2-${th}">${ccArt(th, id)}${ART.globe({ cls: 'cc2-globe', r: 1.7, step: 6.5, tilt: -18 })}<div class="cc2-top">${ART.logo(22, '', '#fff')}${g.st ? `<span class="cc2-pill${g.st === 'Active' ? '' : ' part'}"><i></i>${g.st}</span>` : ''}</div><div class="gcw-b"><div class="serif gcw-amt">${g.amt}</div><div class="cc2-foot"><span>${g.code}</span><span>Expires ${g.exp}</span></div></div></div>`; };
function qrSvg(hex, label) {
  const n = 21, on = (x, y) => (parseInt(hex.substr(y * 6, 6), 16) >> (23 - x)) & 1, eye = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (on(x, y) && !eye(x, y)) d += `<rect x="${x + .03}" y="${y + .03}" width=".94" height=".94" rx=".3"/>`;
  const e = (x, y) => `<rect x="${x + .5}" y="${y + .5}" width="6" height="6" rx="1.7" fill="none" stroke="currentColor"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".9"/>`;
  return `<svg class="gqr" viewBox="0 0 21 21" fill="currentColor" role="img" aria-label="${label}">${d}${e(0, 0)}${e(14, 0)}${e(0, 14)}</svg>`;
}
screen('c57', G5, 'Gift cards', {
  nav: 'rewards', title: 'Gift cards',
  render: () => `<div class="gfl"><div class="gfl-g">${GIFTS.map((g, i) => `<button class="lx-gbtn" data-go="c58" data-set="gift=${i}" aria-label="Gift card ${g.code}, ${g.amt}, ${g.st}">${giftCard(g)}</button>`).join('')}</div>
    <div class="gfl-a">${btn('Buy a gift card', { full: true, ic: 'gift', go: 'c59' })}<p>Gift cards can be used at the salon or online at checkout.</p></div></div>`
});
screen('c58', G5, 'Gift card details', {
  nav: 'rewards', title: 'Gift card',
  render: () => {
    const g = GIFTS[S.cur.gift || 0];
    return `<div class="gfd"><section class="gfd-a">${giftCard(g).replace('<div class="serif"', '<small class="gc-l">Balance</small><div class="serif"').replace(`<span>${g.code}</span>`, `<span>${g.left}</span>`)}</section>
      <section class="gfd-b"><div class="gfd-c"><div class="gfd-ch"><div><small>Code</small><b>${g.code}</b></div><button class="gfd-cp" data-act="copy:${g.code}">${ic('copy', 18)}Copy</button></div>
        <div class="gfd-q">${qrSvg(g.qr, 'QR code for gift card ' + g.code)}<p>Show this at the salon or use the code at checkout.</p></div></div>
        ${lxCard('Transactions', `<div class="lx-list">${g.tx.map(([i, t, d, r, up]) => lxRow({ i, t, d, r: `<b class="lx-pt${up ? ' up' : ''}">${r}</b>` })).join('')}</div>`)}</section>
      <section class="gfd-w">${btn('Add to Apple Wallet', { full: true, k: 'ghost', ic: 'wallet', act: 'toast:Added to Wallet|' + g.code + '|wallet' })}<p>Treat this code like cash.</p>
        <button class="gfd-t" data-act="giftTerms">${lxIc('doc')}<span><b>Gift card terms</b><small>Version 1.0 · Accepted ${g.got}</small></span>${ic('right', 16)}</button></section></div>`;
  }
});
ACT.giftTerms = () => {
  const g = GIFTS[S.cur.gift || 0], row = (i, t, d) => `<li>${lxIc(i)}<span><b>${t}</b><small>${d}</small></span></li>`;
  const sc = dialog(`<div class="gtm"><i class="sh-grab gtm-gb"></i><div class="gtm-art${g.champ ? ' champ' : ''}" aria-hidden="true"><div class="gtm-cd">${ART.logo(13, '', g.champ ? '#2E2414' : '#fff')}<b>${g.amt}</b></div></div>
    <h2>Gift card terms</h2><p class="gtm-v">Version 1.0 · Accepted ${g.got}</p>
    <ul>${row('pin', 'Use it anywhere', 'At every BeaHub salon, or online at checkout.')}${row('wallet', 'Spend it your way', 'Over several visits, until the balance is used.')}${row('cal', `Valid until ${g.exp}`, 'Enjoy the full balance by this day.')}${row('shield', 'Not exchangeable for cash', 'Keep the code safe, just like cash.')}</ul>
    <p class="gtm-n">These terms stay with your card, even when newer ones come out.</p>${btn('Close', { full: true, k: 'quiet' }).replace('<button', '<button data-close')}</div>`);
  sc.classList.add('sheet'); sc.firstElementChild.classList.add('dlg-gtm');
};

screen('c59', G5, 'Buy a gift card', {
  nav: 'rewards', title: 'Buy a gift card',
  render: () => {
    const g = S.gift = S.gift || { amt: 50, des: 'blush' };
    const DES = [['blush', 'Blush'], ['plum', 'Midnight'], ['salon', 'Salon']];
    const card = d => `<div class="gbc gbc-${d}" id="g-prev">${d === 'salon' ? `<span class="gbc-ph">${ART.service('Hair')}</span>` : ''}${d === 'blush' ? '<span class="gbc-art"><img src="/assets/offer-gift.jpg" alt=""></span>' : ''}
      <div class="gbc-top">${ART.logo(20, '', d === 'blush' ? '#7BB441' : '#fff')}<span>Gift card</span></div>
      <div class="gbc-bot"><b id="g-amt">$${g.amt}</b><span id="g-to">For someone lovely</span></div></div>`;
    const sum = `<div class="gb-sum"><div class="gb-row"><span>Gift card</span><b id="g-sv">$${g.amt}.00</b></div><div class="gb-row"><span>Pay with</span><b>${ic('card', 16)}Visa ·· 4242</b></div>
      <p class="ferr" id="g-sum" hidden>${ic('info', 14)}Add a recipient name and email to continue.</p>${btn(`Pay $${g.amt} & send`, { full: true, act: 'giftBuy', id: 'cta', ic: 'gift' })}<p class="gb-fine">The recipient gets an email with the code. Valid for 12 months at every BeaHub salon.</p></div>`;
    return `<div class="gb" data-duo-grid>
      <section class="gb-prev">${card(g.des)}
        <div class="gb-des" role="radiogroup" aria-label="Card design">${DES.map(([k, l]) => `<button class="gb-sw gbs-${k}${k === g.des ? ' on' : ''}" role="radio" aria-checked="${k === g.des}" data-act="gDes:${k}"><i></i><span>${l}</span></button>`).join('')}</div></section>
      <div class="gb-form">
        <section class="gb-sec"><h3>Amount</h3><div class="gb-amts" role="radiogroup" aria-label="Amount">${[25, 50, 100, 150].map(a => `<button class="gb-amt${a === g.amt ? ' on' : ''}" role="radio" aria-checked="${a === g.amt}" data-act="gAmt:${a}"><b>$${a}</b>${a === 100 ? '<small>Popular</small>' : ''}</button>`).join('')}</div>
          <label class="gb-cust"><span>Other amount</span><span class="gb-cin">$<input id="g-cust" type="number" inputmode="numeric" min="10" max="500" placeholder="10 – 500" aria-label="Other amount"></span></label></section>
        <section class="gb-sec"><h3>Who's it for?</h3><div class="gb-box">
          <label class="gb-f"><span>Name</span><input id="g-name" placeholder="Alex Morgan" autocomplete="off"></label>
          <label class="gb-f"><span>Email</span><input id="g-mail" type="email" placeholder="alex@email.com" autocomplete="off"></label></div></section>
        <section class="gb-sec"><h3>Add a note <small>Optional</small></h3><div class="gb-box"><label class="gb-f gb-ta"><textarea id="g-msg" maxlength="120" rows="3" placeholder="A little treat, just because." aria-label="Message"></textarea><small id="g-cnt">0/120</small></label></div></section>
        <section class="gb-sec"><h3>Delivery</h3><div class="gb-box">
          <button type="button" class="gb-f gb-row2 gb-dt" data-act="dsel:g-date" data-t="Send on" data-y="2026-2027" data-n="We email the card at 9:00 AM on this day."><span>${ic('cal', 18)}Send on</span><b class="dsel-v">${fmtDay(S.gift.date || '2 Apr 2026')}</b>${ic('right', 16)}</button><input type="hidden" id="g-date" value="${S.gift.date || '2 Apr 2026'}"></div></section>
      </div><aside class="side gb-side">${sum}</aside></div>`;
  },
  mount: () => {
    const v = document.querySelector('.view'), $ = id => document.getElementById(id);
    v.addEventListener('input', e => {
      if (e.target.id === 'g-cust') { const n = Math.round(+e.target.value || 0); if (n) { S.gift.amt = n; document.querySelectorAll('.gb-amt').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-checked', 'false'); }); giftSync(); } }
      if (e.target.id === 'g-name') $('g-to').textContent = e.target.value.trim() ? 'For ' + e.target.value.trim() : 'For someone lovely';
      if (e.target.id === 'g-date') S.gift.date = e.target.value;
      if (e.target.id === 'g-msg') $('g-cnt').textContent = e.target.value.length + '/120';
    });
  }
});
function giftSync() { const a = S.gift.amt, $ = id => document.getElementById(id); $('g-amt').textContent = '$' + a; $('g-sv').textContent = '$' + a + '.00'; const c = $('cta'); if (c) c.lastChild.textContent !== undefined && (c.innerHTML = c.innerHTML.replace(/Pay \$\d+/, 'Pay $' + a)); }
ACT.gAmt = a => { S.gift.amt = +a; const c = document.getElementById('g-cust'); if (c) c.value = ''; document.querySelectorAll('.gb-amt').forEach(b => { const on = b.dataset.act === 'gAmt:' + a; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); giftSync(); };
ACT.gDes = d => { S.gift.des = d; const keep = ['g-name', 'g-mail', 'g-msg', 'g-cust'].map(id => [id, document.getElementById(id)?.value]); rerender(); keep.forEach(([id, val]) => { const el = document.getElementById(id); if (el && val != null) el.value = val; }); const n = document.getElementById('g-name').value.trim(); if (n) document.getElementById('g-to').textContent = 'For ' + n; giftSync(); };
ACT.giftBuy = (_, el) => { const m = document.getElementById('g-mail'); if (!validate([['g-name', document.getElementById('g-name').value.trim(), 'Enter the recipient name.'], ['g-mail', /^\S+@\S+\.\S+$/.test(m.value.trim()), 'Enter a valid email address.']], 'g-sum')) return; el.innerHTML = '<span class="spin"></span>Sending…'; later(() => { go('c57'); toast('Gift card sent', 'To ' + m.value, 'gift'); }, 1100); };
