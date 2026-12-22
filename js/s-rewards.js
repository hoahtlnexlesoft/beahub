// REWARDS  C50–C59
const G5 = 'Rewards';
const rwCard = r => {
  const can = r.unit === 'points' ? D.user.points >= r.cost : false;
  return `<article class="card flat hov" style="display:grid;gap:10px" data-go="c52" data-set="reward=${r.id}" role="button" tabindex="0">
    <div class="between"><span class="ico ${r.type === 'Points' ? 'gold' : r.type === 'Birthday' ? 'rose' : 'leaf'}">${ic(r.type === 'Points' ? 'crown' : r.type === 'Birthday' ? 'gift' : 'spark')}</span>${r.unit === 'points' ? tag(r.cost + ' pts', can ? 'ok' : '') : tag(r.unit === 'visits' ? '5 visits' : 'Birthday only', 'gold')}</div>
    <h3>${r.title}</h3><p class="mut sm">${r.note}</p></article>`;
};

screen('c50', G5, 'Rewards', {
  nav: 'rewards', back: false, title: 'Rewards',
  render: () => `<section class="hero" style="grid-template-columns:1fr 1fr;align-items:center">
    <div class="col" style="gap:14px;position:relative;z-index:1"><span style="color:#E8A3C0;font-weight:700;font-size:13px">BeaHub member · Downtown</span><div><span class="big-num" style="font-size:80px" id="pts">${D.user.points.toLocaleString('en-US')}</span><span style="color:#D9C6D3;font-size:18px"> points</span></div>
      <p style="color:#D9C6D3">Earn 1 point for every $10 spent.</p><div class="row" style="flex-wrap:wrap">${btn('Browse rewards', { go: 'c51' })}${btn('Points history', { k: 'lite', go: 'c56' })}</div></div>
    <div class="gc float" style="transform:rotate(-5deg);max-width:340px;justify-self:center;width:100%"><div class="between">${ART.logo(22, '', '#fff')}${ic('crown', 22)}</div><div><div class="serif" style="font-size:28px">Sarah Johnson</div><span style="opacity:.8;font-size:13px">${D.user.code}</span></div></div></section>
  <div class="g2"><div class="card col"><div class="between"><b>Visit reward</b>${tag('3 of 5 visits', 'ok')}</div><div class="bar"><i style="width:60%"></i></div><p class="mut sm">Two more visits unlock a free trim.</p></div>
    <div class="card col"><div class="between"><b>Birthday reward</b><span class="ico" style="width:40px;height:40px">${ic('gift', 18)}</span></div><p class="mut sm">Add your birthday to unlock a treat.</p>${btn('Add birthday', { sm: true, k: 'ink', go: 'c61' })}</div></div>
  <section class="sec">${sech('Available rewards', 'c51')}<div class="g3">${['r1', 'r2', 'r4'].map(id => rwCard(D.rewards.find(r => r.id === id))).join('')}</div></section>
  <section class="split"><div class="sec">${sech('Your vouchers', 'c54')}<div class="col">${D.vouchers.filter(v => !v.offer).slice(0, 2).map(v => vch(v)).join('')}</div></div>
    <div class="sec">${sech('Points activity', 'c56')}<div class="card" style="padding:6px 18px"><div class="list">${D.points.flatMap(g => g.rows).slice(0, 3).map(([t, d, p]) => li(p > 0 ? 'spark' : 'ticket', t, d, `<b style="color:${p > 0 ? 'var(--link)' : 'var(--rink)'}">${p > 0 ? '+' : '−'}${Math.abs(p)}</b>`, { tone: p > 0 ? 'leaf' : 'rose' })).join('')}</div></div></div></section>
  <div class="card tint"><h3 style="margin-bottom:6px">How points work</h3><p class="mut">Points are per salon, and the earn rate comes from salon settings — here, 1 point for every $10 you spend after tax and discounts. Points expire 24 months after they are earned, and are deducted only when you confirm a redemption.</p></div>`,
  mount: () => countUp(document.getElementById('pts'), D.user.points)
});

screen('c51', G5, 'Rewards catalog', {
  nav: 'rewards', title: 'Rewards catalog',
  render: () => {
    const f = curF('rw', 'All');
    return `<div class="between">${chips(['All', 'Points', 'Visits', 'Birthday'], 'rw', 'All')}${tag(D.user.points.toLocaleString('en-US') + ' points available', 'gold')}</div>
    <div class="g3">${D.rewards.filter(r => f === 'All' || r.type === f).map(rwCard).join('')}</div>${note('Vouchers and gift cards are issued instantly where eligible.', 'bolt')}`;
  }
});

const rw = () => D.rewards.find(r => r.id === S.cur.reward) || D.rewards[0];
screen('c52', G5, 'Reward detail', {
  nav: 'rewards', title: 'Reward',
  render: () => {
    const r = rw(), pts = r.unit === 'points';
    return `<section class="hero" style="grid-template-columns:auto 1fr;align-items:center"><div class="vch" style="grid-template-columns:150px;border:0"><span class="l" style="font-size:40px;padding:28px">${r.title.match(/\$\d+|\d+%/)?.[0] || ic('gift', 48)}</span></div>
      <div class="col" style="gap:10px"><h1>${r.title}</h1><p style="color:#D9C6D3;font-size:17px">${pts ? `${r.cost} points · balance ${D.user.points.toLocaleString('en-US')}` : r.unit}</p></div></section>
    <div class="split"><div class="sec"><div class="card">${[['Value', r.title.match(/\$\d+/)?.[0] ? r.title.match(/\$\d+/)[0] + '.00' : 'One service'], ['Validity', '90 days after redemption'], ['Where', 'All BeaHub salons'], ['Eligibility', 'Signed in and earning at this salon']].map(([a, b]) => pr(`<span class="mut">${a}</span>`, `<b>${b}</b>`)).join('')}</div>
      <div class="card flat"><h3 style="margin-bottom:6px">Terms</h3><p class="mut">${r.note} One reward per redemption. Not combinable with other vouchers. Valid for 90 days.</p></div></div>
    <aside class="side"><div class="card col">${pts ? btn(`Redeem for ${r.cost} points`, { full: true, go: 'c53', dis: D.user.points < r.cost }) : btn(r.unit === 'visits' ? '3 of 5 visits' : 'Add your birthday', { full: true, k: 'soft', go: r.unit === 'visits' ? 'c21' : 'c61' })}<p class="xs mut">Your points are deducted only after you confirm.</p></div></aside></div>`;
  }
});

screen('c53', G5, 'Redeem reward', {
  nav: 'rewards', title: 'Redeem reward',
  render: () => {
    const r = rw(), after = D.user.points - r.cost;
    if (S.cur.redeemed) return `<section class="card" style="position:relative;overflow:hidden;display:grid;justify-items:center;text-align:center;gap:14px;padding:48px 24px">
      ${succ()}<h1>Reward unlocked</h1><p class="lead">A voucher for ${r.title.toLowerCase()} is in your wallet.</p>
      <div style="width:min(420px,100%)">${vch({ code: 'REWARD10', title: r.title, val: r.title.match(/\$\d+/)?.[0] ? r.title.match(/\$\d+/)[0] + ' off' : 'Free', exp: 'Expires in 90 days' })}</div>
      <div class="row">${btn('View my vouchers', { go: 'c54' })}${btn('Use in booking', { k: 'ghost', go: 'c21' })}</div></section>`;
    return `<div class="split"><div class="sec"><h1>Redeem reward</h1><div class="card row"><span class="ico gold" style="width:56px;height:56px">${ic('crown', 26)}</span><span style="display:grid"><b style="font-size:18px">${r.title}</b><span class="mut">${r.title.match(/\$\d+/)?.[0] ? r.title.match(/\$\d+/)[0] + '.00 · ' : ''}${r.cost} points</span></span></div>
      <div class="card">${pr('Current balance', D.user.points.toLocaleString('en-US') + ' points')}${pr('Points cost', '–' + r.cost + ' points')}${pr('Balance after', after.toLocaleString('en-US') + ' points', 'tot')}</div>
      ${note('Points are deducted once, atomically. If anything fails, your balance stays unchanged.', 'shield')}</div>
    <aside class="side"><div class="card col">${btn(`Redeem for ${r.cost} points`, { full: true, act: 'redeem' })}${btn('Not now', { full: true, k: 'ghost', act: 'back' })}</div></aside></div>`;
  },
  mount: () => { if (S.cur.redeemed) { confetti(document.querySelector('.view .card')); S.cur.redeemed = false; } }
});
ACT.redeem = (_, el) => { el.innerHTML = '<span class="spin"></span>Redeeming…'; el.disabled = true; later(() => { D.user.points -= rw().cost; S.cur.redeemed = true; go('c53', false); toast('Reward unlocked', 'A voucher is in your wallet.', 'gift'); }, 1000); };

screen('c54', G5, 'My vouchers', {
  nav: 'rewards', title: 'My vouchers',
  render: () => {
    const t = curT('vc', 'Available');
    return `<div class="between">${seg(['Available', 'Used', 'Expired'], 'vc', 'Available')}<label class="sbox" style="display:flex">${ic('search', 18)}<input placeholder="Search vouchers" aria-label="Search vouchers"></label></div>
    ${t === 'Available' ? `<div class="g2">${D.vouchers.filter(v => !v.offer).map(v => vch(v)).join('')}</div>` : t === 'Used' ? `<div class="g2" style="opacity:.6">${vch({ code: 'REWARD10', title: '$10 off any service', val: '$10 off', exp: 'Used 28 Mar 2026' })}</div>` : `<div class="card">${empty('ticket', 'No expired vouchers', 'We remind you 3 days before a voucher expires.')}</div>`}
    ${note('One voucher per booking or order. Vouchers are validated before they are applied.')}`;
  }
});

screen('c55', G5, 'Voucher', {
  nav: 'rewards', title: 'Voucher',
  render: () => {
    const v = D.vouchers.find(x => x.code === S.cur.voucher) || D.vouchers[0];
    return `<div class="split"><div class="sec"><div class="vch" style="grid-template-columns:180px 1fr;box-shadow:var(--sh2)"><span class="l" style="font-size:40px">${v.val.replace(' off', '<br><small style="font-size:16px;font-family:var(--sans)">off</small>')}</span><span class="r" style="padding:26px;gap:8px">${tag('Active', 'ok')}<h2>${v.title}</h2><span class="mut">${v.exp} · Ready to use</span></span></div>
      <div class="card row"><div style="flex:1;display:grid;gap:4px"><span class="flabel">Voucher code</span><span class="serif" style="font-size:32px;letter-spacing:.08em">${v.code}</span></div>${btn('Copy', { k: 'ghost', ic: 'copy', act: `copy:${v.code}` })}</div>
      <div class="card flat"><h3 style="margin-bottom:6px">Terms</h3><p class="mut">One voucher per booking or order. ${v.title} cannot be exchanged for cash. Valid at all BeaHub salons on eligible services.</p><span class="flabel" style="display:block;margin-top:14px">Applies to</span><div class="row" style="margin-top:8px">${tag('All services')}${tag('Colour')}</div></div></div>
    <aside class="side"><div class="card col">${btn('Use in booking', { full: true, act: `useV:${v.code}` })}${btn('Shop now', { full: true, k: 'ghost', go: 'c36' })}</div></aside></div>`;
  }
});
ACT.copy = t => { try { navigator.clipboard.writeText(t).then(() => toast('Copied', t, 'copy'), () => toast('Copy this code', t, 'copy')); } catch (e) { toast('Copy this code', t, 'copy'); } };
ACT.useV = c => { S.book.voucher = c; go('c21'); toast('Voucher ready', c + ' will apply at review', 'tag'); };

screen('c56', G5, 'Points history', {
  nav: 'rewards', title: 'Points history',
  render: () => {
    const t = curT('ph', 'All');
    return `<div class="card dark row" style="padding:28px"><div style="flex:1"><span class="big-num" id="pts">${D.user.points.toLocaleString('en-US')}</span> <span class="mut">points</span><p class="mut sm" style="margin-top:6px">Earn 1 point for every $10 spent at BeaHub.</p></div>${btn('Redeem', { go: 'c51' })}</div>
    ${seg(['All', 'Earned', 'Redeemed'], 'ph', 'All')}
    ${D.points.map(g => { const rows = g.rows.filter(r => t === 'All' || (t === 'Earned' ? r[2] > 0 : r[2] < 0)); return rows.length ? `<section class="sec"><span class="eyebrow">${g.m}</span><div class="card" style="padding:6px 18px"><div class="list">${rows.map(([a, b, p]) => li(p > 0 ? 'spark' : 'ticket', a, b, `<b style="font-size:17px;color:${p > 0 ? 'var(--link)' : 'var(--rink)'}">${p > 0 ? '+' : '−'}${Math.abs(p)}</b>`, { tone: p > 0 ? 'leaf' : 'rose' })).join('')}</div></div></section>` : ''; }).join('')}
    ${note('Points expire 24 months after they are earned.', 'clock')}`;
  },
  mount: () => countUp(document.getElementById('pts'), D.user.points)
});

const giftVis = (amt, code, st, exp, rot = 0) => `<div class="gc" style="transform:rotate(${rot}deg)"><div class="between">${ART.logo(22, '', '#fff')}${st ? `<span class="tag" style="background:rgb(255 255 255/.2);color:#fff">${st}</span>` : ''}</div><div><div class="serif" style="font-size:42px;line-height:1">${amt}</div><div class="between" style="opacity:.85;font-size:13px"><span>${code}</span><span>${exp}</span></div></div></div>`;
screen('c57', G5, 'Gift cards', {
  nav: 'rewards', title: 'Gift cards',
  render: () => `<div class="between"><p class="mut">Gift cards can be used at the salon or online at checkout.</p>${btn('Buy a gift card', { ic: 'gift', go: 'c59' })}</div>
    <div class="g3"><button class="hov" style="text-align:left;border-radius:22px" data-go="c58" data-set="gift=0">${giftVis('$75.00', 'GC-8842-0192', 'Active', 'Expires 12 Feb 2027')}</button><button class="hov" style="text-align:left;border-radius:22px" data-go="c58" data-set="gift=1">${giftVis('$25.00', 'GC-1120-4471', 'Partly used', 'Expires 1 Jan 2027').replace('class="gc"', 'class="gc" style="background:#5A3A57"')}</button>
    <button class="card flat hov" style="display:grid;place-items:center;gap:8px;border-style:dashed;aspect-ratio:1.6" data-go="c59"><span class="ico rose">${ic('plus')}</span><b>Give a little glow</b></button></div>`
});
screen('c58', G5, 'Gift card', {
  nav: 'rewards', title: 'Gift card',
  render: () => {
    const g = [['$75.00', 'GC-8842-0192', 'Active', '12 Feb 2027'], ['$25.00', 'GC-1120-4471', 'Partly used', '1 Jan 2027']][S.cur.gift || 0];
    return `<div class="split"><div class="sec"><div style="max-width:460px">${giftVis(g[0], g[1], g[2], 'Exp ' + g[3])}</div>
      <div class="card row"><div style="flex:1;display:grid;gap:4px"><span class="flabel">Code</span><span class="serif" style="font-size:28px;letter-spacing:.06em">${g[1]}</span><span class="mut sm">Show this at the salon or use the code at checkout.</span></div>${btn('Copy', { k: 'ghost', ic: 'copy', act: `copy:${g[1]}` })}</div>
      <div class="card"><h3 style="margin-bottom:6px">Transactions</h3><div class="list">${li('gift', 'Gift card purchased', '1 Feb 2026', '<b style="color:var(--link)">+$75.00</b>', { tone: 'leaf' })}${li('scissors', 'Haircut & Blowdry', '24 Jan 2026 · Downtown', '<b>−$0.00</b>')}</div></div></div>
    <aside class="side"><div class="card col"><span class="mut sm">Balance</span><span class="big-num">${g[0]}</span><span class="mut sm">Gift card ${g[1]}</span>${btn('Add to Apple Wallet', { full: true, k: 'ink', ic: 'wallet', act: 'toast:Added to Wallet|' + g[1] + '|wallet' })}<p class="xs mut">Expires ${g[3]}. Treat this code like cash.</p></div></aside></div>`;
  }
});

screen('c59', G5, 'Buy a gift card', {
  nav: 'rewards', title: 'Buy a gift card',
  render: () => {
    const amt = curF('gamt', '$50');
    return `<div class="split wide"><div class="sec"><div class="col" style="gap:6px"><h1>Give a little glow.</h1><p class="lead">They choose the service. You choose the amount.</p></div>
      <div class="field"><span class="flabel">Amount</span>${chips(['$25', '$50', '$100', '$150', 'Custom'], 'gamt', '$50')}${amt === 'Custom' ? `<div class="pre" style="max-width:220px;margin-top:8px"><span>$</span><input class="inp" id="g-cust" type="number" min="10" max="500" value="75" aria-label="Custom amount"></div>` : ''}</div>
      <div class="g2">${field('Recipient name', '', { id: 'g-name', ph: 'Alex Morgan' })}${field('Recipient email', '', { id: 'g-mail', type: 'email', ph: 'alex@email.com' })}</div>
      ${field('Message (120 characters)', '', { id: 'g-msg', area: true, max: 120, ph: 'A little treat, just because.' })}
      <div class="g2">${field('Delivery date', '', { id: 'g-date', type: 'date' })}<div class="field"><span class="flabel">Pay with</span><div class="opt on" style="cursor:default"><span class="ico">${ic('card')}</span><span style="display:grid"><b>Visa ending 4242</b><span class="mut sm">Default card</span></span></div></div></div>
    </div><aside class="side"><div class="gc" id="g-prev"><div class="between">${ART.logo(22, '', '#fff')}<span class="xs">BEAHUB GIFT CARD</span></div><div><div class="serif" style="font-size:46px;line-height:1" id="g-amt">${amt === 'Custom' ? '$75' : amt}</div><div style="opacity:.9;font-size:14px" id="g-to">For someone lovely</div><div style="opacity:.8;font-size:13px;font-style:italic" id="g-m"></div></div></div>
      <div class="card col"><p class="ferr" id="g-sum" hidden>${ic('info', 14)}Add a recipient name and email to continue.</p>${btn('Pay & send', { full: true, act: 'giftBuy', ic: 'gift' })}<p class="xs mut">The recipient gets an email with the code. Gift cards don't expire for 12 months.</p></div></aside></div>`;
  },
  mount: () => {
    const u = () => { const c = document.getElementById('g-cust'); if (c) document.getElementById('g-amt').textContent = '$' + (c.value || 0); const n = document.getElementById('g-name').value; document.getElementById('g-to').textContent = n ? 'For ' + n : 'For someone lovely'; document.getElementById('g-m').textContent = document.getElementById('g-msg').value; };
    document.querySelector('.view').addEventListener('input', u);
  }
});
ACT.giftBuy = (_, el) => { const m = document.getElementById('g-mail'); if (!validate([['g-name', document.getElementById('g-name').value.trim(), 'Enter the recipient name.'], ['g-mail', /^\S+@\S+\.\S+$/.test(m.value.trim()), 'Enter a valid email address.']], 'g-sum')) return; el.innerHTML = '<span class="spin"></span>Sending…'; later(() => { go('c57'); toast('Gift card sent', 'To ' + m.value, 'gift'); }, 1100); };
