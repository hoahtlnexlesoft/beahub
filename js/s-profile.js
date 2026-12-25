// PROFILE  C60–C68 · STATES & SYSTEM  C69–C74
// Customer photo: none until they add one, so the default is their initials
const meImg = (w = 300) => !S.userImg ? '' : S.userImg.startsWith('photo-') ? PH(S.userImg, w, `&h=${w}&crop=faces`) : `<img class="ph" src="${S.userImg}" alt="">`;
ACT.mePhoto = () => { S.userImg = D.user.img; rerender(); toast('Profile photo updated', '', 'camera'); };
const G6 = 'Profile', G7 = 'States & system';
const barcode = code => `<svg viewBox="0 0 220 56" style="width:100%;height:56px" aria-hidden="true">${Array.from({ length: 54 }, (_, k) => { const w = [1, 2, 3, 1, 2][(k * 7 + code.charCodeAt(k % code.length)) % 5]; return `<rect x="${k * 4.07}" y="0" width="${w}" height="56" fill="currentColor"/>`; }).join('')}</svg>`;
const setRow = (i, t, d, go, tone) => li(i, t, d, ic('right', 18), { go, tone });

// glossy, soft-3D tile art (drawn, no image requests)
const P3D = {
  crown: `<svg viewBox="0 0 96 96" aria-hidden="true"><defs><linearGradient id="p3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A3"/><stop offset="1" stop-color="#F2A93B"/></linearGradient><radialGradient id="p3cg" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><path d="M14 66 L20 28 L36 46 L48 20 L60 46 L76 28 L82 66 Z" fill="url(#p3c)"/><rect x="14" y="64" width="68" height="14" rx="6" fill="#E89A2C"/><path d="M14 66 L20 28 L36 46 L48 20 L60 46 L76 28 L82 66 Z" fill="url(#p3cg)"/><circle cx="48" cy="20" r="6" fill="#FF8FB8"/><circle cx="20" cy="28" r="5" fill="#FFF1C9"/><circle cx="76" cy="28" r="5" fill="#FFF1C9"/></svg>`,
  cal: `<svg viewBox="0 0 96 96" aria-hidden="true"><defs><linearGradient id="p3k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC2D6"/><stop offset="1" stop-color="#F0628F"/></linearGradient></defs><rect x="14" y="22" width="68" height="60" rx="16" fill="url(#p3k)"/><rect x="14" y="22" width="68" height="20" rx="10" fill="#E2477A"/><rect x="30" y="14" width="8" height="18" rx="4" fill="#fff"/><rect x="58" y="14" width="8" height="18" rx="4" fill="#fff"/><g fill="#fff" opacity=".9"><rect x="26" y="50" width="12" height="10" rx="3"/><rect x="42" y="50" width="12" height="10" rx="3"/><rect x="58" y="50" width="12" height="10" rx="3"/><rect x="26" y="64" width="12" height="10" rx="3"/><rect x="42" y="64" width="12" height="10" rx="3" fill="#FFE07A"/></g><ellipse cx="34" cy="34" rx="16" ry="6" fill="#fff" opacity=".25"/></svg>`,
  ticket: `<svg viewBox="0 0 96 96" aria-hidden="true"><defs><linearGradient id="p3t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9D4FF"/><stop offset="1" stop-color="#7C8CF2"/></linearGradient></defs><path d="M10 34a8 8 0 0 0 0-16V14h76v4a8 8 0 0 0 0 16v4a8 8 0 0 0 0 16v4H10v-4a8 8 0 0 0 0-16z" transform="rotate(-14 48 40) translate(0 10)" fill="url(#p3t)"/><circle cx="50" cy="52" r="11" fill="#fff" opacity=".9"/><path d="M45 52l3.5 3.5L56 48" stroke="#6F7FE8" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="38" cy="34" rx="18" ry="5" fill="#fff" opacity=".3" transform="rotate(-14 38 34)"/></svg>`,
  wallet: `<svg viewBox="0 0 96 96" aria-hidden="true"><defs><linearGradient id="p3w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC9B0"/><stop offset="1" stop-color="#F27B5C"/></linearGradient></defs><rect x="22" y="16" width="44" height="30" rx="8" fill="#7BC4A4" transform="rotate(-10 44 31)"/><rect x="12" y="30" width="72" height="50" rx="16" fill="url(#p3w)"/><rect x="56" y="46" width="30" height="18" rx="9" fill="#E8603F"/><circle cx="66" cy="55" r="4" fill="#FFE07A"/><ellipse cx="34" cy="40" rx="18" ry="5" fill="#fff" opacity=".3"/></svg>`
};
screen('c60', G6, 'Profile', {
  nav: 'profile', back: false, title: 'Profile',
  render: () => {
    const u = D.user;
    const group = (t, rows) => `<div class="pf3-grp"><h2 class="pf3-h">${t}</h2>${lxCard('', `<div class="lx-list">${rows.map(([i, l, d, g]) => lxRow({ i, t: l, d, go: g })).join('')}</div>`)}</div>`;
    const heroArt = `<svg class="pf3-silk" viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pfg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F3D9A6" stop-opacity=".2"/><stop offset=".5" stop-color="#E6BF7E"/><stop offset="1" stop-color="#F3D9A6" stop-opacity=".1"/></linearGradient><filter id="pfb"><feGaussianBlur stdDeviation="14"/></filter></defs>
      <path d="M-20 260C40 200 110 190 170 230" fill="none" stroke="#C98BB8" stroke-opacity=".35" stroke-width="40" filter="url(#pfb)"/>
      <path d="M0 74C30 30 80 8 150 -4" fill="none" stroke="url(#pfg)" stroke-width="1.6"/><path d="M0 90C36 44 90 18 170 6" fill="none" stroke="url(#pfg)" stroke-width=".8" opacity=".6"/>
      <path d="M250 228C300 196 350 180 410 168" fill="none" stroke="url(#pfg)" stroke-width="1.8"/><path d="M276 232C320 206 360 196 410 188" fill="none" stroke="url(#pfg)" stroke-width=".8" opacity=".6"/></svg>`;
    const codeArt = `<svg class="pf3-silk" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="pfc"><feGaussianBlur stdDeviation="7"/></filter><linearGradient id="pfl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9A064" stop-opacity="0"/><stop offset=".5" stop-color="#C9A064" stop-opacity=".7"/><stop offset="1" stop-color="#C9A064" stop-opacity="0"/></linearGradient></defs>
      <g filter="url(#pfc)"><path d="M-20 120C40 150 90 190 150 230L-20 230Z" fill="#D8B887" fill-opacity=".45"/><path d="M-20 140C50 160 100 200 130 230" fill="none" stroke="#FFF8EA" stroke-width="10" stroke-opacity=".8"/>
      <path d="M420 110C350 140 310 190 280 230L420 230Z" fill="#D8B887" fill-opacity=".45"/><path d="M420 132C360 156 320 196 300 230" fill="none" stroke="#FFF8EA" stroke-width="10" stroke-opacity=".8"/></g>
      <path d="M-10 112C50 140 100 182 150 214" fill="none" stroke="url(#pfl)" stroke-width="1"/><path d="M410 104C350 132 306 178 278 214" fill="none" stroke="url(#pfl)" stroke-width="1"/></svg>`;
    const stat = (i, l, v, g) => `<button class="pf3-st" data-go="${g}"><span class="pf3-sl">${ic(i, 16)}${l}</span><b>${v}</b><span class="pf3-go">${ic('right', 14)}</span></button>`;
    return `<div class="lx">
    <div class="pf3-head"><section class="pf3-hero">${PH('photo-1626383137804-ff908d2753a2', 1400).replace('class="ph"', 'class="ph pf3-ph"')}${heroArt}
      <div class="pf3-in"><div class="pf3-top"><span class="pf3-ey">${ic('crown', 15)}Gold member · since ${u.since}</span><button class="pf3-glass" data-go="c63" aria-label="Settings">${ic('sliders', 18)}</button></div>
        <div class="pf3-me"><span class="pf3-av">${S.userImg ? meImg(200) : `${u.first[0]}${u.last[0]}`}</span><div class="pf3-who"><h1>${u.first} ${u.last}</h1><p>${u.phone} · ${u.email}</p></div></div>
        <div class="pf3-act"><button class="pf3-pill" data-go="c61">${ic('edit', 16)}Edit profile</button><button class="pf3-pill" data-go="c50">${ic('crown', 16)}Rewards</button></div></div></section>
    <button class="pf3-code" data-go="c60" aria-label="Customer code ${u.code}">${codeArt}<span class="pf3-cl">Customer code</span><span class="pf3-bc">${barcode(u.code)}</span><b>${u.code.replace(/-/g, ' ')}</b><small>${ic('eye', 15)}Show at reception to check in</small></button></div>
    <div class="pf3-stats">${stat('star', 'Points', u.points.toLocaleString('en-US'), 'c56')}${stat('cal', 'Bookings', String(u.bookings).padStart(2, '0'), 'c35')}${stat('ticket', 'Vouchers', '03', 'c54')}${stat('wallet', 'Total spent', '$' + u.spent, 'c49')}</div>
    <div class="lx-g2"><div class="lx">
      ${group('Account', [['user', 'Personal info', 'Name, email, phone, birthday', 'c61'], ['pin', 'Addresses', 'Delivery addresses', 'c47'], ['card', 'Payment methods', 'Visa ending 4242', 'c48']])}
      ${group('Activity', [['cal', 'Appointments', 'Active and history', 'c35'], ['bag', 'Orders', 'Shop orders and refunds', 'c43'], ['crown', 'Rewards', `${u.points.toLocaleString('en-US')} points · 3 vouchers`, 'c50'], ['gift', 'Gift cards', '2 active cards', 'c57'], ['receipt', 'Payments & receipts', 'All transactions', 'c49']])}
    </div><div class="lx">
      ${group('Preferences', [['bell', 'Notifications', 'Reminders and offers', 'c63'], ['globe', 'Language & region', 'English · CAD · 12-hour', 'c65'], ['shield', 'Security', 'Password, devices', 'c64']])}
      ${group('Support', [['help', 'Help & support', 'FAQs and contact', 'c66'], ['doc', 'About & legal', 'Version, terms, privacy', 'c67']])}
      ${btn('Sign out', { k: 'ghost', ic: 'out', full: true, act: 'signout' })}
      <p class="xs mut" style="text-align:center;margin:0">BeaHub 1.0.0 · build 742</p>
    </div></div></div>`;
  }
});
ACT.signout = () => dialog(`<div class="es-dlg">${esArt('signout')}</div><h2>Sign out?</h2><p class="mut">You can sign back in with your mobile number.</p><div class="row">${btn('Stay', { k: 'quiet' }).replace('<button', '<button data-close')}${btn('Sign out', { act: 'signoutDo' })}</div>`);
ACT.signoutDo = () => { document.querySelector('.scrim')?.remove(); go('c03'); toast('Signed out', 'See you soon', 'out'); };

const pfHead = (ey, t) => `<div class="col lx-pagehead" style="gap:4px"><span class="lx-ey">${ey}</span><h1 style="font-size:34px">${t}</h1></div>`;
const subNav = cur => `<nav class="seg" style="flex-wrap:wrap" aria-label="Profile sections">${[['c61', 'Personal info'], ['c63', 'Notifications'], ['c64', 'Security'], ['c65', 'Language & region'], ['c66', 'Help'], ['c67', 'About & legal']].map(([g, l]) => `<button class="${g === cur ? 'on' : ''}" data-go="${g}">${l}</button>`).join('')}</nav>`;
// C61 — 2026 pattern: identity hero + inset grouped rows (label · value · chevron); every edit happens in a bottom sheet with one bold action
S.pi = S.pi || { first: D.user.first, last: D.user.last, dob: '12 Jun 1994', gen: 'Prefer not to say', email: D.user.email, phone: D.user.phone, salon: 'Downtown', lang: 'English', phoneOk: false };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const whCol = (k, list, cur) => `<div class="wh-c" data-k="${k}" tabindex="0" aria-label="${{ d: 'Day', m: 'Month', y: 'Year' }[k]}">${list.map(x => `<span class="wh-i${x === cur ? ' on' : ''}">${x}</span>`).join('')}</div>`;
function whMount(sc) {
  sc.querySelectorAll('.wh-c').forEach(c => {
    const H = 40, items = [...c.children], set = i => { i = Math.max(0, Math.min(items.length - 1, i)); items.forEach((e, j) => { e.classList.toggle('on', j === i); e.style.setProperty('--d', Math.min(3, Math.abs(j - i))); }); return i; };
    let i = Math.max(0, items.findIndex(e => e.classList.contains('on'))); c.scrollTop = i * H; set(i);
    let t; c.addEventListener('scroll', () => { set(Math.round(c.scrollTop / H)); clearTimeout(t); t = setTimeout(() => c.scrollTo({ top: Math.round(c.scrollTop / H) * H, behavior: 'smooth' }), 90); }, { passive: true });
    items.forEach((e, j) => e.addEventListener('click', () => c.scrollTo({ top: j * H, behavior: 'smooth' })));
    c.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); c.scrollTo({ top: (Math.round(c.scrollTop / H) + (e.key === 'ArrowDown' ? 1 : -1)) * H, behavior: 'smooth' }); } });
  });
}
const PI = {
  name: { t: 'Your name', i: 'user', v: () => `${S.pi.first} ${S.pi.last}`, f: () => `<div class="sh-f"><label for="e-f">First name</label><input id="e-f" class="inp" value="${esc(S.pi.first)}" autocomplete="given-name"></div><div class="sh-f"><label for="e-l">Last name</label><input id="e-l" class="inp" value="${esc(S.pi.last)}" autocomplete="family-name"></div>`, save: () => { S.pi.first = val('e-f') || S.pi.first; S.pi.last = val('e-l') || S.pi.last; } },
  dob: { t: 'Date of birth', i: 'gift', v: () => S.pi.dob, note: 'Unlocks a free blowdry in your birthday month. You can change it once a year.', f: () => { const [d, m, y] = S.pi.dob.split(' '); return `<div class="wh" role="group" aria-label="Date of birth">${whCol('d', Array.from({ length: 31 }, (_, i) => String(i + 1)), d)}${whCol('m', MON, m)}${whCol('y', Array.from({ length: 71 }, (_, i) => String(1940 + i)), y)}<i class="wh-band"></i></div>`; }, mount: whMount, save: () => { const g = k => document.querySelector(`.wh-c[data-k="${k}"] .on`)?.textContent; S.pi.dob = `${g('d')} ${g('m')} ${g('y')}`; } },
  gen: { t: 'Gender', i: 'face', v: () => S.pi.gen, opts: ['Prefer not to say', 'Woman', 'Man', 'Non-binary'] },
  email: { t: 'Email', i: 'mail', v: () => S.pi.email, ok: () => true, note: 'We’ll send a 6-digit code to confirm a new address.', f: () => `<div class="sh-f"><label for="e-e">Email</label><input id="e-e" class="inp" type="email" value="${esc(S.pi.email)}" autocomplete="email"></div>`, save: () => { S.pi.email = val('e-e') || S.pi.email; } },
  phone: { t: 'Phone', i: 'phone', v: () => S.pi.phone, ok: () => S.pi.phoneOk, note: 'We’ll text a 6-digit code to confirm this number.', f: () => `<div class="sh-f"><label for="e-p">Phone</label><input id="e-p" class="inp" type="tel" value="${esc(S.pi.phone)}" autocomplete="tel"></div>`, save: () => { S.pi.phone = val('e-p') || S.pi.phone; }, verify: true },
  salon: { t: 'Home salon', i: 'pin', v: () => S.pi.salon, opts: D.salons.map(x => x.name), sub: o => { const x = D.salons.find(y => y.name === o); return x ? `${x.addr} · ${x.km}` : ''; } },
  lang: { t: 'Language', i: 'globe', v: () => S.pi.lang, opts: ['English', 'Français', 'Tiếng Việt'] },
};
const val = id => (document.getElementById(id)?.value || '').trim();
const piRow = k => { const r = PI[k], ok = r.ok ? r.ok() : null; return `<button class="pi-r" data-act="piEdit:${k}"><span class="pi-ic">${ic(ICONS[r.i] ? r.i : 'user', 18)}</span><span class="pi-l">${r.t}</span><span class="pi-v"><span>${esc(r.v())}</span>${ok === true ? `<i class="pi-ok" aria-label="Verified">${ic('check', 12)}</i>` : ok === false ? `<i class="pi-no" role="img" aria-label="Not verified yet">!</i>` : ''}</span>${ic('right', 16)}</button>`; };
ACT.piEdit = k => {
  const r = PI[k];
  const body = r.opts ? `<div class="sh-opts" role="radiogroup">${r.opts.map(o => { const sub = r.sub && r.sub(o); return `<button class="sh-o${o === r.v() ? ' on' : ''}" role="radio" aria-checked="${o === r.v()}" data-act="piPick:${k}:${o}"><span class="sh-ot"><b>${o}</b>${sub ? `<small>${sub}</small>` : ''}</span><i class="sh-rd">${ic('check', 14)}</i></button>`; }).join('')}</div>` : `${r.f()}${r.note ? `<p class="sh-note">${r.note}</p>` : ''}<button class="btn full" data-act="piSave:${k}">${r.verify ? 'Save & send code' : 'Save'}</button>`;
  const sc = dialog(`<div class="sh-grab"></div><header class="sh-h"><span class="pi-ic">${ic(ICONS[r.i] ? r.i : 'user', 18)}</span><h2>${r.t}</h2><button class="sh-x" data-close aria-label="Close">${ic('x', 18)}</button></header>${body}`);
  sc.classList.add('sheet'); r.mount && r.mount(sc); setTimeout(() => sc.querySelector('input')?.focus(), 250);
};
ACT.piPick = a => { const i = a.indexOf(':'), k = a.slice(0, i), o = a.slice(i + 1); S.pi[k] = o; document.querySelector('.scrim')?.remove(); rerender(); toast(PI[k].t + ' updated', o, 'check'); };
ACT.piSave = k => { PI[k].save(); document.querySelector('.scrim')?.remove(); if (PI[k].verify) { S.piVc = k; go('c62'); return; } rerender(); toast(PI[k].t + ' updated', '', 'check'); };
screen('c61', G6, 'Personal info', {
  nav: 'profile', title: 'Personal info', crumb: 'Profile',
  render: () => `${pfHead('Profile', 'Personal info')}<div class="pi-sub">${subNav('c61')}</div><div class="pi3">
    <section class="pih" aria-label="Your profile"><span class="pih-cv" aria-hidden="true"></span>
      <label class="pih-av" style="--p:${S.pi.phoneOk ? 100 : 86};${avToneStyle(S.pi.first + S.pi.last)}" title="Change photo"><span class="pih-in">${S.userImg ? meImg(300) : `<span>${esc(S.pi.first[0])}${esc(S.pi.last[0])}</span>`}</span><i aria-hidden="true">${ic('camera', 18)}</i><input type="file" accept="image/*" hidden aria-label="Change photo"></label>
      <div class="pih-id"><h2>${esc(S.pi.first)} ${esc(S.pi.last)}</h2><p>${ic('crown', 16)}Gold member since ${D.user.since}</p></div>
      ${S.pi.phoneOk ? `<div class="pih-go done"><span><b>Your profile is complete</b><small>Thank you. 50 bonus points are yours.</small></span><em>${ic('check', 18)}</em></div>` : `<button class="pih-go" data-act="piEdit:phone"><span><b>One step left</b><small>Verify your phone for 50 bonus points</small></span><em>Verify</em></button>`}
    </section>
    <div class="pi-cols"><section class="pi-grp"><h3>About you</h3><div class="pi-box">${['name', 'dob', 'gen'].map(piRow).join('')}</div></section>
    <section class="pi-grp"><h3>Contact</h3><div class="pi-box">${['email', 'phone'].map(piRow).join('')}</div><p class="pi-foot">Used to sign in and for booking reminders.</p></section>
    <section class="pi-grp"><h3>Preferences</h3><div class="pi-box">${['salon', 'lang'].map(piRow).join('')}</div></section></div>
  </div>`
});
screen('c62', G6, 'Verify contact', {
  nav: 'profile', title: 'Verify contact', crumb: 'Profile',
  render: () => `<section class="card" style="display:grid;justify-items:center;text-align:center;gap:16px;padding:48px 24px;max-width:620px;margin:0 auto;width:100%">
    <span class="vc-ic" aria-hidden="true"><svg viewBox="0 0 120 120" class="vc-art"><defs><linearGradient id="vcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EC6AA0"/><stop offset=".55" stop-color="#CE3A7A"/><stop offset="1" stop-color="#9E2160"/></linearGradient><linearGradient id="vch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="vcr" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#F7D3E2" stop-opacity=".0"/><stop offset=".56" stop-color="#F9DCE8"/><stop offset="1" stop-color="#FDF0F5" stop-opacity=".2"/></radialGradient></defs><circle cx="60" cy="60" r="56" class="vc-h2"/><circle cx="60" cy="60" r="44" class="vc-h1"/><ellipse cx="60" cy="98" rx="20" ry="4" class="vc-sh"/><path d="M60 24c9 6 18 9 27 9.5v22c0 18-11 30-27 37-16-7-27-19-27-37v-22c9-.5 18-3.5 27-9.5Z" fill="url(#vcg)"/><path d="M60 28c8 5.2 16 8 23.5 8.6V46c-12 1-28-4-47 3V36.6C44 36 52 33.2 60 28Z" fill="url(#vch)"/><path d="m48 59 8.5 8.5L73 51" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="38" r="2.6" class="vc-dot"/><circle cx="98" cy="30" r="2" class="vc-dot"/><circle cx="100" cy="78" r="2.8" class="vc-dot"/><path d="M92 46l1.6 3.4L97 51l-3.4 1.6L92 56l-1.6-3.4L87 51l3.4-1.6Z" class="vc-spk"/></svg></span><h1>Verify your new contact</h1><p class="lead">Enter the 6-digit code we sent to <b style="color:var(--ink)">${S.piVc === 'phone' ? S.pi.phone : D.user.email}</b>.</p>${otp()}<p class="sm mut" id="rs"></p>
    <div class="vc-acts">${btn('Verify', { act: 'vc', full: true })}<button class="see" data-go="c61">Use a different contact</button></div></section>`,
  mount: () => { otpMount(() => ACT.vc()); resend('rs', 24); }
});
ACT.vc = () => { if (!otpOk()) return; if (S.piVc === 'phone') { S.pi.phoneOk = true; S.piVc = ''; } go('c61'); toast('Contact verified', 'You can use it to sign in', 'shield'); };

screen('c63', G6, 'Notifications settings', {
  nav: 'profile', title: 'Notifications', crumb: 'Profile',
  render: () => `${pfHead('Preferences', 'Notifications')}${subNav('c63')}<div class="split"><div class="sec">
    <div class="lx-card"><h3 style="margin-bottom:8px">Channels</h3><div class="list">${[['bell', 'Push notifications', 'Reminders, order updates and rewards', 1], ['mail', 'Email', 'Booking and order confirmations', 1], ['chat', 'SMS', 'Day-of reminders', 1]].map(([i, t, d, on], k) => li(i, t, d, sw('n-c' + k, on, t))).join('')}</div></div>
    <div class="lx-card"><h3 style="margin-bottom:8px">Choose what you get</h3><div class="list">${[['cal', 'Appointment reminders', '24 hours and 2 hours before', 1], ['truck', 'Order updates', 'Processing and delivery', 1], ['crown', 'Rewards', 'Points and vouchers', 1], ['tag', 'Offers and promotions', 'Salon news and seasonal offers', 0]].map(([i, t, d, on], k) => li(i, t, d, sw('n-t' + k, on, t))).join('')}</div></div>
    ${note('Booking confirmations and order updates may still arrive by email even when marketing is off.')}
  </div><aside class="side"><div class="lx-card"><div class="row"><span class="ico leaf">${ic('check')}</span><span style="display:grid"><b>System permissions</b><span class="mut sm">Notifications are allowed for BeaHub</span></span></div>${btn('Save preferences', { full: true, act: 'toast:Preferences saved||bell' })}</div></aside></div>`
});

screen('c64', G6, 'Security', {
  nav: 'profile', title: 'Security', crumb: 'Profile',
  render: () => `${pfHead('Preferences', 'Security')}${subNav('c64')}<div class="split"><div class="sec">
    <div class="lx-card"><div class="list">${li('lock', 'Change password', 'Last changed 3 months ago', ic('right', 18), { act: 'pw' })}${li('face', 'Biometric unlock', 'Use Face ID on this device', sw('bio', true, 'Biometric unlock'))}</div></div>
    <div class="lx-card"><h3 style="margin-bottom:8px">Active devices</h3><div class="list">${li('device', 'iPad Air · this device', 'Vancouver, BC · now', tag('Current', 'ok'))}${(S.devs ?? 1) ? li('laptop', 'MacBook Air', 'Vancouver, BC · 2 days ago', btn('Sign out', { k: 'ghost', sm: true, act: 'devOut' })) : ''}</div>${(S.devs ?? 1) ? `<div class="dev-all">${btn('Sign out all other devices', { full: true, k: 'quiet', act: 'devAll' })}</div>` : ''}</div>
  </div><aside class="side"><section class="lx-card dzc" aria-labelledby="dz-h"><span class="eyebrow dz">Danger zone</span><div class="dzc-r"><span class="dzc-i" aria-hidden="true">${ic('trash', 20)}</span><span><b id="dz-h">Delete account</b><small>Permanently removes your account and data. This can't be undone.</small></span></div>${btn('Delete account', { k: 'ghost', full: true, act: 'delSheet' })}</section></aside></div>`
});
ACT.devOut = () => { S.devs = 0; rerender(); toast('Signed out', 'MacBook Air', 'out'); };
ACT.devAll = () => { S.devs = 0; rerender(); toast('Signed out', 'All other devices', 'out'); };
ACT.pw = () => sheet('lock', 'Change password', `${sheetField('Current password', 'pw-o', '', 'type="password" autocomplete="current-password"')}${sheetField('New password', 'pw-n', '', 'type="password" autocomplete="new-password"')}<p class="sh-note">At least 8 characters with one letter and one number.</p>${btn('Update password', { full: true, act: 'pwDo' })}`);
ACT.pwDo = () => { document.querySelector('.scrim')?.remove(); toast('Password updated', 'Other devices stay signed in', 'lock'); };

screen('c65', G6, 'Language & region', {
  nav: 'profile', title: 'Language & region', crumb: 'Profile',
  render: () => {
    const langs = [['EN', 'English', 'English · Canada'], ['FR', 'Français', 'French · Canada'], ['VI', 'Tiếng Việt', 'Vietnamese']];
    const cur = curF('lang', 'English'), tf = curT('tfmt', '12-hour');
    const pick = n => `this.parentElement.querySelectorAll('.lr-o').forEach(b=>{const on=b===this;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});S.filter.lang='${n}'`;
    return `<div class="lr">
    <section class="lr-sec"><div class="lr-h"><h2>Language</h2><span>App text and messages</span></div>
      <div class="lr-langs" role="radiogroup" aria-label="Language">${langs.map(([c, n, d]) => `<button type="button" class="lr-o${cur === n ? ' on' : ''}" role="radio" aria-checked="${cur === n}" onclick="${pick(n)}"><span class="lr-badge">${c}</span><span class="lr-t"><b>${n}</b><small>${d}</small></span><span class="lr-ck" aria-hidden="true">${ic('check', 14)}</span></button>`).join('')}</div>
      <p class="lr-note">${ic('info', 15)}<span>This preview stays in English for now.</span></p></section>
    <section class="lr-sec"><div class="lr-h"><h2>Region</h2><span>Set by your salon</span></div>
      <div class="lr-card">
        <div class="lr-row"><span class="lr-ic">${ic('wallet', 20)}</span><span class="lr-rt"><b>Currency</b><small>Prices are never converted at checkout</small></span><span class="lr-v">CAD $</span></div>
        <div class="lr-row"><span class="lr-ic">${ic('globe', 20)}</span><span class="lr-rt"><b>Time zone</b><small>A 10:00 AM slot means 10:00 AM at Downtown</small></span><span class="lr-v">Vancouver</span></div>
        <div class="lr-row"><span class="lr-ic">${ic('clock', 20)}</span><span class="lr-rt"><b>Time format</b><small>${tf === '12-hour' ? 'e.g. 2:30 PM' : 'e.g. 14:30'}</small></span>${seg(['12-hour', '24-hour'], 'tfmt', '12-hour').replace('class="seg"', 'class="seg lr-seg"')}</div>
      </div></section>
    <div class="lr-dock">${btn('Save changes', { full: true, act: 'toast:Saved|Language & region updated|globe' })}</div>
    </div>`;
  }
});

screen('c66', G6, 'Help & support', {
  nav: 'profile', title: 'Help & support', crumb: 'Profile',
  render: () => `${pfHead('Support', 'How can we help?')}${subNav('c66')}<label class="sbox" style="width:100%;display:flex;height:56px">${ic('search')}<input placeholder="Search help articles" aria-label="Search help articles"></label>
    <div class="g4 pf-help">${[['cal', 'Bookings'], ['card', 'Payments'], ['crown', 'Rewards'], ['user', 'Account']].map(([i, t]) => `<button class="card flat hov" style="display:grid;gap:12px;text-align:left" data-act="toast:${t} articles|Opening the help centre|${i}">${lxIc(i)}<b>${t}</b><span class="mut sm">Browse articles</span></button>`).join('')}</div>
    <div class="split"><div class="lx-card"><h3 style="margin-bottom:8px">Contact</h3><div class="list">${li('phone', 'Call Downtown', D.user.phone, '')}${li('mail', 'Email the salon', 'hello@beahub.ca', '')}${li('nav', 'Directions', '1188 Robson St', ic('right', 18), { go: 'c18' })}</div></div>
    <div class="lx-card acts">${btn('Chat with support', { full: true, ic: 'chat', act: 'toast:Support chat|A team member will reply in a few minutes|chat' })}${btn('Report a problem', { full: true, k: 'ghost', ic: 'alert', go: 'c70' })}<p class="xs mut" style="text-align:center">BeaHub 1.0.0 · build 742</p></div></div>`
});

screen('c67', G6, 'About & legal', {
  // Brand-first About page in the style of premium apps (Aesop, Airbnb, Revolut): a silk brand card with the
  // logo, promise and version; what BeaHub does as three tiles; what's new; legal and contact as quiet lists
  nav: 'profile', title: 'About & legal', crumb: 'Profile',
  render: () => {
    const legal = [['doc', 'Terms of service', 'Updated 1 Dec 2026'], ['shield', 'Privacy policy', 'What we collect and why'], ['lock', 'Data & permissions', 'Location, photos, notifications'], ['info', 'Open-source licenses', 'Credits for the tools we use']];
    const tiles = [['cal', 'Book', 'Any service, any specialist', 'c13'], ['bag', 'Shop', 'Salon-grade care at home', 'c36'], ['gift', 'Rewards', 'Points on every visit', 'c50']];
    return `${pfHead('BeaHub', 'About & legal')}${subNav('c67')}<div class="split"><div class="sec ab3">
      <div class="ab3-hero cc2-plum">${ccArt('plum', 'ab3')}${ART.globe({ cls: 'cc2-globe ab3-globe', r: 1.7, step: 6.5, tilt: -18 })}
        <div class="ab3-top">${ART.logo(30, '', '#fff')}<span class="cc2-pill"><i></i>Up to date</span></div>
        <div class="ab3-b"><p class="serif ab3-t">Beauty, booked<br> beautifully.</p><p class="ab3-d">Your salon concierge for booking, shopping and rewards.</p>
          <div class="ab3-ver"><span>Version 1.0.0</span><i></i><span>Build 742</span><i></i><span>Dec 2026</span></div></div></div>
      <div class="ab3-tiles">${tiles.map(([i, t, d, g]) => `<button class="ab3-tile" data-go="${g}"><span class="ab3-ic">${ic(i, 22)}</span><b>${t}</b><span>${d}</span></button>`).join('')}</div>
      <section class="pf3-grp"><h2 class="pf3-h">What's new in 1.0</h2>${lxCard('', `<ul class="ab3-new">${[['spark', 'Book in three taps', 'Pick a service, a time, done.'], ['wallet', 'Wallet & gift cards', 'Pay faster and send a treat.'], ['crown', 'Gold member perks', 'Priority times and birthday gifts.']].map(([i, t, d]) => `<li><span class="ab3-nic">${ic(i, 18)}</span><span><b>${t}</b><span>${d}</span></span></li>`).join('')}</ul>`)}</section>
      <section class="pf3-grp"><h2 class="pf3-h">Legal</h2>${lxCard('', `<div class="lx-list">${legal.map(([i, t, d]) => lxRow({ i, t, d, act: `toast:${t}|Opens in your browser|doc` })).join('')}</div>`)}</section>
    </div>
    <aside class="side ab3"><section class="pf3-grp"><h2 class="pf3-h">Get in touch</h2>${lxCard('', `<div class="lx-list">${lxRow({ i: 'mail', t: 'hello@beahub.ca', d: 'We reply within a day', act: 'toast:Email copied|hello@beahub.ca|mail' })}${lxRow({ i: 'globe', t: 'beahub.ca', d: 'Salons, gift cards and careers', act: 'toast:beahub.ca|Opens in your browser|globe' })}${lxRow({ i: 'camera', t: '@beahub.salons', d: 'New looks every week', act: 'toast:@beahub.salons|Opens Instagram|camera' })}</div>`)}</section>
      ${S.appRated ? `<div class="ab3-rate done"><span class="ab3-stars">${[1, 2, 3, 4, 5].map(n => `<span class="${n <= S.appRated ? '' : 'off'}">${ic('starf', 18)}</span>`).join('')}</span><span><b>Thanks for rating us</b><span>You gave BeaHub ${S.appRated} star${S.appRated > 1 ? 's' : ''}</span></span><button class="link" data-act="rateApp">Edit</button></div>` : `<button class="ab3-rate" data-act="rateApp"><span class="ab3-stars">${ic('starf', 18).repeat(5)}</span><span><b>Enjoying BeaHub?</b><span>Rate us on the App Store</span></span>${ic('right', 16)}</button>`}
      <p class="ab3-foot">${ic('heart', 14)}<span>Made with care in Vancouver</span><br><span>© 2026 BeaHub Salons Ltd. All rights reserved.</span></p></aside></div>`;
  }
});

// Rate the app: a native-style prompt; nothing is thanked until a star is chosen and sent
ACT.rateApp = () => {
  S.rateDraft = S.appRated || 0;
  dialog(`<div class="rt-dlg">${ART.logo(30)}<h2>Enjoying BeaHub?</h2><p class="mut">Tap a star to rate your experience.</p>
    <div class="rt-stars" role="radiogroup" aria-label="Rating">${[1, 2, 3, 4, 5].map(n => `<button class="rt-s" role="radio" aria-checked="false" aria-label="${n} star${n > 1 ? 's' : ''}" data-act="rateSet:${n}">${ic('starf', 34)}</button>`).join('')}</div>
    <p class="rt-lbl" id="rtLbl">&nbsp;</p>
    <label class="rt-note" id="rtNote" hidden><span>What could we do better?</span><textarea class="inp" rows="3" placeholder="Optional — our team reads every note"></textarea></label></div>
    <div class="row">${btn('Not now', { k: 'quiet' }).replace('<button', '<button data-close')}${btn('Submit', { act: 'rateSubmit', dis: true })}</div>`);
  if (S.rateDraft) ACT.rateSet(S.rateDraft);
};
ACT.rateSet = v => {
  const n = +v; S.rateDraft = n; const d = document.querySelector('.rt-dlg'); if (!d) return;
  d.querySelectorAll('.rt-s').forEach((b, k) => { b.classList.toggle('on', k < n); b.setAttribute('aria-checked', k + 1 === n); });
  d.querySelector('#rtLbl').textContent = ['', 'Not great', 'Could be better', 'Okay', 'Really good', 'Love it!'][n];
  d.querySelector('#rtNote').hidden = n > 3;
  const sb = [...d.closest('.dlg').querySelectorAll('.row .btn')].pop(); sb.disabled = false; sb.removeAttribute('aria-disabled'); sb.classList.remove('dis');
};
ACT.rateSubmit = () => {
  const n = S.rateDraft; if (!n) return;
  document.querySelector('.scrim')?.remove(); S.appRated = n; rerender();
  n >= 4 ? toast('Thanks for the ' + n + ' stars', 'Opening the App Store so you can post it', 'starf') : toast('Thanks for your feedback', 'Our team will read it this week', 'chat');
};

screen('c68', G6, 'Delete account', { keepH1: true,
  nav: 'profile', title: 'Delete account', crumb: 'Profile · Security',
  render: () => {
    const lose = [['cal', 'Bookings', 'Upcoming visits are cancelled'], ['crown', 'Points', `${D.user.points.toLocaleString('en-US')} points and vouchers`], ['receipt', 'Order history', 'Receipts become unavailable'], ['gift', 'Gift cards', 'Remaining balance is forfeited']];
    const why = [['moon', "I don't use it anymore"], ['shield', 'Privacy concerns'], ['mail', 'Too many emails'], ['chat', 'Something else']];
    const cur = curF('del', why[0][1]);
    return `<div class="dl2">
    <section class="dl2-hero"><span class="dl2-art">${esArt('trash', 'bad')}</span>
      <div class="dl2-ht"><h1>Delete your account?</h1><p>This can't be undone. Your profile and access to BeaHub are removed for good.</p></div></section>
    ${S.booked ? `<section class="dl2-block" role="alert"><span class="dl2-bi">${ic('lock', 20)}</span><div><b>Deletion is blocked</b><p>You have an active booking on Sat, 4 Apr. Cancel it or contact support first.</p></div>
      <div class="dl2-ba"><button class="dl2-chip" data-go="c31">${ic('cal', 16)}View booking</button><button class="dl2-chip" data-go="c66">${ic('chat', 16)}Contact support</button></div></section>` : ''}
    <section class="dl2-sec"><h2>What you'll lose</h2><div class="dl2-lose">${lose.map(([i, t, d]) => `<div class="dl2-l"><span class="dl2-li">${ic(i, 20)}</span><b>${t}</b><span>${d}</span></div>`).join('')}</div></section>
    <section class="dl2-sec"><h2>Why are you leaving? <small>Optional</small></h2><div class="dl2-why" role="radiogroup">${why.map(([i, t]) => `<button class="dl2-r${cur === t ? ' on' : ''}" role="radio" aria-checked="${cur === t}" data-act="${S.booked ? 'delBlocked' : 'filter:del:' + t}"><span class="dl2-ri">${ic(i, 18)}</span><span class="dl2-rt">${t}</span><span class="dl2-rd" aria-hidden="true"></span></button>`).join('')}</div></section>
    <section class="dl2-sec"><h2>Confirm it's you</h2><label class="dl2-pw">${ic('lock', 18)}<input id="del-pw" type="password" autocomplete="current-password" placeholder="Re-enter your password" aria-label="Password" ${S.booked ? 'readonly onfocus="this.blur();ACT.delBlocked()"' : `oninput="document.getElementById('del-go').disabled=!this.value.trim()"`}></label><span class="dl2-hint">We ask for your password so nobody else can delete your account.</span></section>
    <div class="dl2-dock">${S.booked ? `<p class="dl2-why-off">${ic('lock', 15)}<span>Not available while you have an active booking. <button data-go="c31">View booking</button></span></p>` : ''}${S.booked ? btn('Delete my account', { full: true, k: 'danger', act: 'delBlocked', ic: 'trash' }).replace('<button', '<button id="del-go" aria-disabled="true"') : btn('Delete my account', { full: true, k: 'danger', dis: true, act: 'delAcc', ic: 'trash' }).replace('<button', '<button id="del-go"')}<button class="dl2-keep" data-act="back">Keep my account</button></div>
    </div>`;
  }
});

// Security → Delete account: the whole flow in one bottom sheet (we're already on a sub page)
ACT.delSheet = () => {
  const lose = [['cal', 'Bookings'], ['crown', `${D.user.points.toLocaleString('en-US')} points`], ['receipt', 'Order history'], ['gift', 'Gift cards']];
  const why = [['moon', "I don't use it anymore"], ['shield', 'Privacy concerns'], ['mail', 'Too many emails'], ['chat', 'Something else']];
  const pick = "this.parentElement.querySelectorAll('.dl2-r').forEach(b=>{const on=b===this;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})";
  const s = dialog(`<div class="sh-grab"></div><div class="dls"><div class="es-dlg">${esArt('trash', 'bad')}</div>
  <h2>Delete your account?</h2><p>This can't be undone. Your profile and access to BeaHub are removed for good.</p>
  ${S.booked ? `<section class="dl2-block dls-blk" role="alert"><span class="dl2-bi">${ic('lock', 20)}</span><div><b>Deletion is blocked</b><p>You have an active booking on Sat, 4 Apr. Cancel it or contact support first.</p></div>
    <div class="dl2-ba"><button class="dl2-chip" data-go="c31" data-close>${ic('cal', 16)}View booking</button><button class="dl2-chip" data-go="c66" data-close>${ic('chat', 16)}Contact support</button></div></section>` : ''}
  <div class="dls-f"><span class="dls-lb">What you'll lose</span><div class="dls-l">${lose.map(([i, t]) => `<span>${ic(i, 18)}${t}</span>`).join('')}</div></div>
  <div class="dls-lockable"${S.booked ? ' inert aria-disabled="true"' : ''}><div class="dls-f"><span class="dls-lb">Why are you leaving? <small>Optional</small></span><div class="dl2-why" role="radiogroup">${why.map(([i, t], k) => `<button type="button" class="dl2-r${k ? '' : ' on'}" role="radio" aria-checked="${!k}" onclick="${pick}"><span class="dl2-ri">${ic(i, 18)}</span><span class="dl2-rt">${t}</span><span class="dl2-rd" aria-hidden="true"></span></button>`).join('')}</div></div>
  <div class="dls-f"><span class="dls-lb">Confirm it's you</span><label class="dl2-pw">${ic('lock', 18)}<input id="dls-pw" type="password" autocomplete="current-password" placeholder="Re-enter your password" aria-label="Password"${S.booked ? '' : ` oninput="document.getElementById('dls-go').disabled=!this.value.trim()"`}></label><span class="dl2-hint">We ask for your password so nobody else can delete your account.</span></div></div>
  <div class="dls-a">${S.booked ? `<p class="dl2-why-off">${ic('lock', 15)}<span>Not available while you have an active booking.</span></p>` : ''}${(S.booked ? btn('Delete permanently', { full: true, k: 'danger', act: 'delNudge', ic: 'trash' }).replace('<button', '<button id="dls-go" aria-disabled="true"') : btn('Delete permanently', { full: true, k: 'danger', dis: true, act: 'delDo', ic: 'trash' }).replace('<button', '<button id="dls-go"'))}${btn('Keep my account', { full: true, k: 'quiet' }).replace('<button', '<button data-close')}</div></div>`);
  s.classList.add('sheet');
};
// blocked: point at the reason instead of opening another dialog
ACT.delNudge = () => { const c = document.querySelector('.dls-blk'); if (!c) return; c.scrollIntoView({ behavior: 'smooth', block: 'center' }); c.classList.remove('nudge'); void c.offsetWidth; setTimeout(() => c.classList.add('nudge'), 250); };
ACT.delBlocked = () => { if (document.querySelector('.dlb-dlg')) return; dialog(`<div class="dlb-dlg"><div class="es-dlg">${esArt('cal', 'bad', 'lock')}</div>
  <h2>You can't delete it yet</h2><p>You have an active booking. Cancel it or contact support first, then come back here.</p>
  <button class="dlb-bk" data-go="c31" data-close><span class="dlb-d"><small>SAT</small><b>4</b><small>APR</small></span><span class="dlb-bt"><b>Color Treatment</b><span>10:00 – 11:30 AM · Emily R. · Downtown</span></span>${ic('right', 18)}</button>
  <div class="dlb-a">${btn('View booking', { full: true, k: 'ink', go: 'c31', ic: 'cal' }).replace('<button', '<button data-close')}${btn('Contact support', { full: true, k: 'ghost', go: 'c66', ic: 'chat' }).replace('<button', '<button data-close')}</div>
  <button class="dlb-ok" data-close>Got it</button></div>`); };
// Last step only: the final "are you sure" sits right before the irreversible action
ACT.delAcc = () => { if (!validate([['del-pw', document.getElementById('del-pw').value, 'Enter your password to continue.']])) return;
  const s = dialog(`<div class="sh-grab"></div><div class="dls"><div class="es-dlg">${esArt('trash', 'bad')}</div>
  <h2>Delete permanently?</h2><p>Your profile, ${D.user.points.toLocaleString('en-US')} points, vouchers and history are removed for good. This can't be undone.</p>
  <div class="dls-a">${btn('Delete permanently', { full: true, k: 'danger', act: 'delDo', ic: 'trash' })}${btn('Cancel', { full: true, k: 'quiet' }).replace('<button', '<button data-close')}</div></div>`); s.classList.add('sheet'); };
ACT.delDo = (_, el) => { el.innerHTML = '<span class="spin"></span>Deleting…'; el.disabled = true; later(() => { document.querySelectorAll('.scrim').forEach(x => x.remove()); toast('Request received', 'We will email you to confirm', 'trash'); go('c03'); }, 900); };

// ---------- states ----------
screen('c69', G7, 'Offline', {
  nav: 'home', title: 'Home', crumb: 'Offline',
  render: () => {
    const paused = [['cal', 'New bookings'], ['bag', 'Shop & checkout'], ['crown', 'Redeem rewards'], ['star', 'Reviews']];
    return `<div class="ofl">
    <section class="ofl-bar" role="status"><span class="ofl-bi">${ic('wifioff', 20)}</span><span class="ofl-bt"><b>You're offline</b><span>Saved on this phone · 9:38 AM</span></span><button class="ofl-retry" data-act="retry" aria-label="Retry connection">${ic('refresh', 16)}<span>Retry</span></button></section>
    <div class="ofl-hi"><p class="ofl-h" role="heading" aria-level="1">Good morning, Sarah</p><p>Everything you need for Saturday is saved on this phone.</p></div>
    <div class="ofl-sec"><span class="ofl-lbl">${ic('check', 14)}Available offline</span>
      <article class="lx-card ofl-appt"><div class="ofl-ah">${dateBlock(4, 'APR', true)}<div class="ofl-at"><span class="ofl-ey">Next appointment</span><b>Color Treatment</b><span>Emily R. · Sat 10:00–11:30</span><span>Downtown · 1188 Robson St</span></div></div>
        <div class="ofl-acts"><button class="ofl-pass" data-go="c32">${ic('qr', 18)}<span><b>Check-in pass</b><small>Works without signal</small></span>${ic('right', 16)}</button></div></article>
      <button class="lx-card ofl-vch" data-go="c55" data-set="voucher=WELCOME10"><span class="ofl-vl"><b>10%</b><small>off</small></span><span class="ofl-vt"><b>WELCOME10</b><span>Show it at reception</span></span>${ic('right', 16)}</button>
    </div>
    <div class="ofl-sec"><span class="ofl-lbl mut">${ic('wifioff', 14)}Back when you reconnect</span>
      <section class="lx-card ofl-paused">${paused.map(([i, t]) => `<div class="ofl-p"><span class="ofl-pi">${ic(i, 18)}</span><b>${t}</b><span class="ofl-pt">Paused</span></div>`).join('')}</section>
      <p class="ofl-note">${ic('shield', 14)}Payments are never retried on their own — nothing is charged until you're back online.</p>
    </div></div>`;
  }
});
ACT.retry = (_, el) => { el.innerHTML = '<span class="spin"></span>Checking…'; later(() => { go('c09'); toast('Back online', 'Everything is synced', 'wifi'); }, 1200); };

const stateCard = (icn, tone, t, d, cta) => `<section class="card state-card"><div class="empty" style="padding:0">${esArt(icn, tone === 'b' ? 'bad' : tone === 'w' ? 'warn' : '')}</div><h1>${t}</h1><p class="lead">${d}</p>${cta}</section>`;
screen('c70', G7, 'Error', { keepH1: true,
  nav: 'home', title: 'Something went wrong',
  render: () => stateCard('alert', 'b', 'Something went wrong', 'Try again. If it keeps happening, contact support.', `<span class="kbd">Error code E-204</span><div class="row">${btn('Try again', { ic: 'refresh', act: 'retry' })}${btn('Contact support', { k: 'ghost', go: 'c66' })}</div><p class="xs mut">No technical details are shown. Your data is safe.</p>`)
});
screen('c71', G7, 'Salon closed', {
  nav: 'home', title: 'Waterfront',
  render: () => stateCard('moon', 'w', 'Closed right now', 'Waterfront opens tomorrow at 9:00 AM. You can still book for a future date.', `<div class="lx-card" style="width:min(420px,100%)">${D.hours.map(([d, h]) => pr(d, `<b>${h}</b>`)).join('')}</div><div class="row">${btn('Book for later', { go: 'c23' })}${btn('Switch location', { k: 'ghost', go: 'c10' })}</div>`)
});
screen('c72', G7, 'Permission', {
  layout: 'bare',
  render: () => `<div class="pq">
    <div class="pq-bg">${ART.scene()}</div>
    <button class="pq-x" data-act="perm:0" aria-label="Close">${ic('x', 18)}</button>
    <section class="pq-card" role="dialog" aria-labelledby="pqT">
      <div class="pq-stack" aria-hidden="true">
        <div class="pq-n back"><span class="pq-app">${ART.mark(16, '#fff')}</span><span class="pq-tx"><b>Order ready</b><span>Silk Repair Shampoo is waiting at Downtown.</span></span><i>2h</i></div>
        <div class="pq-n front"><span class="pq-app">${ART.mark(16, '#fff')}</span><span class="pq-tx"><b>See you tomorrow, Sarah</b><span>Color Treatment with Emily R. · 10:00 AM</span></span><i>now</i></div>
      </div>
      <p class="pq-eye">Notifications · Reminders and updates <span class="tag ok" style="margin-left:8px;text-transform:none;letter-spacing:0">Suggested</span></p>
      <h1 id="pqT" class="pq-t">Never miss a visit</h1>
      <p class="pq-d">Get appointment reminders, order updates and reward alerts. We'll only send what matters.</p>
      <ul class="pq-list">
        <li><span class="ico">${ic('cal', 20)}</span><div><b>Appointment reminders</b><small>A day before and two hours before</small></div></li>
        <li><span class="ico">${ic('bag', 20)}</span><div><b>Order updates</b><small>When your products are ready</small></div></li>
        <li><span class="ico">${ic('crown', 20)}</span><div><b>Rewards</b><small>When you unlock a voucher</small></div></li>
      </ul>
      <button class="pq-cta" data-act="perm:1">Allow notifications</button>
      <button class="pq-no" data-act="perm:0">Not now</button>
      <p class="pq-f">You can change this anytime in Profile → Notifications. If you decline, we'll show a shortcut to settings instead of asking again.</p>
    </section></div>`
});
ACT.perm = v => { go('c09'); toast(+v ? 'Notifications on' : 'No problem', +v ? "We'll remind you before each visit" : 'You can turn them on in Profile', +v ? 'bell' : 'info'); };

screen('c73', G7, 'Loading & empty', {
  nav: 'home', title: 'Loading & empty',
  render: () => `<section class="sec"><span class="eyebrow">Content loading</span><div class="g3">${[0, 1, 2].map(() => `<div class="card flat col"><div class="sk" style="height:130px"></div><div class="sk" style="height:18px;width:60%"></div><div class="sk" style="height:14px;width:40%"></div></div>`).join('')}</div></section>
    <div class="g2"><section class="sec"><span class="eyebrow">Empty state</span><div class="card">${empty('cal', 'No upcoming visits', 'Book your next appointment and it will appear here.', btn('Book now', { go: 'c21' }))}</div></section>
    <section class="sec"><span class="eyebrow">Button loading</span><div class="card col">${btn('<span class="spin"></span>Booking…', { full: true, dis: false })}${btn('Try a loading button', { full: true, k: 'ghost', act: 'loadDemo' })}</div>
      <span class="eyebrow">Loading rows</span><div class="card col">${[0, 1, 2].map(() => `<div class="row"><div class="sk" style="width:44px;height:44px;border-radius:14px"></div><div style="flex:1;display:grid;gap:8px"><div class="sk" style="height:14px;width:70%"></div><div class="sk" style="height:12px;width:40%"></div></div></div>`).join('')}${btn('Load more', { k: 'ghost', sm: true })}</div></section></div>`
});
ACT.loadDemo = (_, el) => { const t = el.innerHTML; el.innerHTML = '<span class="spin" style="border-color:var(--line);border-top-color:var(--rose)"></span>Loading…'; later(() => { el.innerHTML = t; toast('Done', 'Loaded in 1.2s', 'check'); }, 1200); };

screen('c74', G7, 'Success & toast', {
  nav: 'home', title: 'Success & toast',
  render: () => `<h1>Success patterns</h1><p class="lead">One clear next step, a quiet check and a short confirmation. Errors appear inline when you need to fix something, not as toasts.</p>
    <div class="g2" style="align-items:start"><section class="sec"><span class="eyebrow">Toasts · tap to preview</span><div class="col">${[['store', 'Salon changed', 'Downtown is now your salon.'], ['tag', 'Voucher applied', 'WELCOME10 · 10% off'], ['cal', 'Booking moved', 'Sat, 4 Apr · 2:00 PM'], ['star', 'Review posted', 'Thank you for your feedback.']].map(([i, t, d]) => `<button class="card flat hov row" style="text-align:left" data-act="toast:${t}|${d}|${i}"><span class="ico rose">${ic(i)}</span><span style="flex:1;display:grid"><b>${t}</b><span class="mut sm">${d}</span></span>${ic('bolt', 18)}</button>`).join('')}</div></section>
    <section class="sec"><span class="eyebrow">Success screen</span><div class="card" style="position:relative;overflow:hidden;display:grid;justify-items:center;text-align:center;gap:12px;padding:40px 24px">${succ()}<h2>Reward unlocked</h2><p class="mut">A voucher is in your wallet.</p>${btn('View', { go: 'c54' })}${btn('Replay animation', { k: 'ghost', sm: true, act: 'replay' })}</div></section></div>`
});
ACT.replay = () => { rerender(); confetti(document.querySelectorAll('.view .card')[4]); };

// C75 — every toast state on one page: the four tones, the variants, and the rules (Triet 25 Dec)
const TST = [
  ['rose', 'Info', 'store', 'Salon changed', 'Downtown is now your salon.', 'Something changed that the customer asked for: salon, language, default address.'],
  ['ok', 'Success', 'check', 'Booking confirmed', 'Sat, 4 Apr · 10:00 AM', 'An action finished: saved, posted, booked, added, copied.'],
  ['warn', 'Warning', 'alert', 'Choose another default first', 'Your default address cannot be deleted', 'The action was blocked and nothing changed; say why in one line.'],
  ['bad', 'Deleted', 'trash', 'Address deleted', 'Work', 'Something was removed after the customer confirmed it.']];
const tstSpec = (tone, icn, t, d, act) => `<div class="toast tst-spec" aria-hidden="true"><span class="tst-ic ${tone}">${ic(icn, 18)}</span><span class="tst-t"><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span>${act ? `<span class="tst-act">${act}</span>` : ''}</div>`;
screen('c75', G7, 'Toasts', {
  nav: 'home', title: 'Toasts', crumb: 'States & system',
  render: () => `<div class="lx tsp">
    <section class="tsp-sec"><h2 class="tsp-h">Four tones</h2><p class="tsp-p">The capsule is always the same neutral dark; only the small icon carries the status colour.</p>
      <div class="tsp-grid">${TST.map(([tone, name, icn, t, d, use]) => `<article class="tsp-card"><div class="tsp-top"><span class="tsp-tag ${tone}"><i></i>${name}</span><button class="tsp-try" data-act="toast:${t}|${d}|${icn}">${ic('eye', 14)}Preview</button></div>
        <div class="tsp-stage">${tstSpec(tone, icn, t, d)}</div><p class="tsp-use">${use}</p></article>`).join('')}</div></section>
    <section class="tsp-sec"><h2 class="tsp-h">Variants</h2>
      <div class="tsp-grid">
        <article class="tsp-card"><div class="tsp-top"><span class="tsp-tag n">Title only</span></div><div class="tsp-stage">${tstSpec('ok', 'copy', 'Address copied')}</div><p class="tsp-use">When the title already says everything.</p></article>
        <article class="tsp-card"><div class="tsp-top"><span class="tsp-tag n">Title + detail</span></div><div class="tsp-stage">${tstSpec('rose', 'tag', 'Voucher applied', 'WELCOME10 · 10% off')}</div><p class="tsp-use">The detail names what changed. One line, cut with an ellipsis if longer.</p></article>
        <article class="tsp-card"><div class="tsp-top"><span class="tsp-tag n">With action</span></div><div class="tsp-stage">${tstSpec('bad', 'trash', 'Address deleted', 'Work', 'Undo')}</div><p class="tsp-use">Only for a quick reversible step. The action is one short word.</p></article>
        <article class="tsp-card"><div class="tsp-top"><span class="tsp-tag n">Long text</span></div><div class="tsp-stage">${tstSpec('warn', 'alert', 'Choose another default first', 'Set Work as default, then delete Home from your saved addresses')}</div><p class="tsp-use">Title wraps at most to two lines; the detail stays on one line.</p></article>
      </div></section>
    <section class="tsp-sec"><h2 class="tsp-h">Rules</h2><div class="lx-card tsp-rules">${[
      ['pin', 'Where', 'Phone: centred just above the tab bar. iPad and Duo: bottom centre, 28 px from the edge.'],
      ['clock', 'How long', 'About 2.6 seconds, then it slides away. A toast with an action stays 5 seconds.'],
      ['grid', 'How many', 'One at a time; a new one replaces the old.'],
      ['alert', 'Not for errors', 'If the customer has to fix something (a field, a card), show it inline or in a dialog, never only in a toast.'],
      ['trash', 'Deleting', 'Always ask first in a confirm dialog; the toast only reports what was deleted.']].map(([i, t, d]) => lxRow({ i, t, d })).join('')}</div></section></div>`
});

// Picking a file on the avatar (Personal info) shows it as the profile photo; without a photo the initials stay
document.addEventListener('change', e => {
  const inp = e.target.closest && e.target.closest('.pih-av input[type=file]');
  if (!inp) return;
  const f = inp.files && inp.files[0];
  S.userImg = f ? URL.createObjectURL(f) : D.user.img;
  rerender(); toast('Profile photo updated', '', 'camera');
});
