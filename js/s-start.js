// GETTING STARTED  C01–C08
const G1 = 'Getting started';
function pane(o = {}) {
  return `<aside class="pane${o.cls ? ' ' + o.cls : ''}">
    <div class="between" style="position:relative;z-index:2;justify-content:flex-end">${o.top || ''}</div>
    ${o.art && !o.bg ? `<div style="position:absolute;top:84px;right:0;width:min(100%,520px);height:min(56%,420px);opacity:.95" class="art">${o.art}</div>` : (o.bg ? `<div class="pane-bg">${o.bg}</div>` : ART.hiwBg() + ART.hiw())}
    <div class="marq">calm · glow · ritual · calm · glow · ritual · calm · glow · ritual ·</div>
    <div style="position:relative;z-index:2;display:grid;gap:14px;max-width:440px">${o.body || `<p class="big">Beauty, on your time.</p><p style="color:#D9C6D3;font-size:17px">Book, shop and earn rewards at the salon you love.</p>`}</div>
  </aside>`;
}
// phones: a photo header that fades into a sheet holding the form (same language as Onboarding); tablets keep the split pane
const AUTH_P = { c04: 'photo-1626383137804-ff908d2753a2', c05: 'photo-1562322140-8baeececf3df', c06: 'photo-1600334129128-685c5582fd35', c07: 'photo-1570172619644-dfd03ed5d881', c08: 'photo-1604654894610-df63bc536371' };
const auth = (p, f) => { const id = (location.hash.match(/c0\d/) || ['c04'])[0];
  return `<div class="auth">${p}<div class="auth-hero">${PH(AUTH_P[id] || AUTH_P.c04, 1200)}<span></span></div><section class="form"><div>${f}</div></section></div>`; };
const authHead = (t, d, backTo) => `${backTo ? `<button class="row link" data-go="${backTo}" style="gap:6px">${ic('left', 18)}Back</button>` : ''}<div class="col" style="gap:8px"><h1>${t}</h1>${d ? `<p class="lead">${d}</p>` : ''}</div>`;

// guilloche: fans of fine lines from the top and bottom centre that sweep out to the sides; where the two fans cross they form a lattice,
// and the space they leave in the middle is a long, slightly curved diamond (like the reference). Drawn from the element's real size
// and redrawn when it changes (e.g. the Duo folds), so it never gets stretched.
function guilloche(svg) {
  const r = svg.getBoundingClientRect(), W = Math.max(1, Math.round(r.width)), H = Math.max(1, Math.round(r.height));
  if (svg.dataset.k === W + 'x' + H) return; svg.dataset.k = W + 'x' + H;
  const cx = W / 2, k = Math.min(W * .3, H * .22), d = Math.max(7, k / 14), n = Math.ceil(cx / d) + 1, t = .35, lines = [];
  for (let i = 0; i < n; i++) for (const sx of [-1, 1]) for (const [y0, y2] of [[0, H], [H, 0]]) {
    const x0 = cx + sx * i * d, x2 = cx + sx * (i * d + 2 * k);
    lines.push(`M${x0.toFixed(1)} ${y0}Q${(x0 + (x2 - x0) * t).toFixed(1)} ${H / 2} ${x2.toFixed(1)} ${y2}`);
  }
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = `<g fill="none" stroke="currentColor" stroke-width=".9">${lines.map(p => `<path d="${p}"/>`).join('')}</g>`;
}
// splash logo: the B mark animates on its own, then "eaHub" rises in beside it
function wordmark() {
  let i = 0;
  return ART.logo(60, '', '#8CCB4E').replace('viewBox="0 0 1694 420"', 'viewBox="400 0 1294 420"')
    .replace(/<path [^>]*\/>/, '').replace(/<path /g, () => `<path class="la-w" style="--i:${i++}" `);
}
// crisp vector logo laid exactly over the film's logo (each glyph fitted to where the film draws it), faded in once the film settles
screen('c01', G1, 'Splash', {
  layout: 'bare',
  // the client's own logo film; wide screens (Duo open, iPad landscape) play a landscape cut whose light and sparkle run edge to edge
  render: () => { const w = matchMedia('(min-aspect-ratio:3/4)').matches ? '-wide' : '';
    return `<div class="spv" data-go="c02" role="button" tabindex="0" aria-label="Continue">
      <video class="spv-v" src="/assets/splash${w}.mp4?v=5" poster="/assets/splash${w}-poster.jpg?v=5" autoplay muted playsinline preload="auto" aria-label="BeaHub"></video>
    </div>`; },
  mount: app => {
    const v = app.querySelector('.spv-v'), root = app.querySelector('.spv'); let done = false;
    const next = () => { if (done) return; done = true; root.classList.add('out'); later(() => go('c02'), 520); };
    v.addEventListener('timeupdate', () => { if (v.duration && v.currentTime > v.duration - .45) next(); });
    v.addEventListener('ended', next);
    // folding, unfolding or rotating mid-film: swap the cut and carry on from the same moment
    const mq = matchMedia('(min-aspect-ratio:3/4)');
    const swap = () => { if (!v.isConnected) return mq.removeEventListener('change', swap); if (done) return;
      const t = v.currentTime, w = mq.matches ? '-wide' : ''; v.poster = ''; v.src = `/assets/splash${w}.mp4?v=5`;
      v.addEventListener('loadedmetadata', () => { v.currentTime = t; v.play().catch(() => {}); }, { once: true }); };
    mq.addEventListener('change', swap);
    v.play().catch(() => later(next, 2500)); later(next, 6500);
  }
});

// ---------- Onboarding & Welcome: illustrated scene, wavy edge, dark panel (game-like, premium) ----------
function obScene(kind) { // real photography, slow Ken Burns drift, one quiet glass card with real data
  const P = { book: 'photo-1600334129128-685c5582fd35', team: 'photo-1562322140-8baeececf3df', rewards: 'photo-1570172619644-dfd03ed5d881', welcome: 'photo-1626383137804-ff908d2753a2' };
  const mas = D.services.find(x => x.id === 'mas'), st = D.staff[0];
  const glass = {
    book: `<span class="ob-gi">${ic('cal', 18)}</span><div><b>${mas.name}</b><small>${mas.min} min · ${money(mas.price)} · Today, 2:30 PM</small></div><span class="ob-gk">${ic('star', 13)}${mas.rate}</span>`,
    team: `<span class="ob-ga">${ART.portrait(st.p)}</span><div><b>${st.name}</b><small>${st.role} · Next ${st.next}</small></div><span class="ob-gk">${ic('star', 13)}${st.rate}</span>`,
    rewards: `<span class="ob-gi gold">${ic('crown', 18)}</span><div><b>${D.user.points.toLocaleString('en-US')} points</b><small>Gold member · 260 to your next facial</small></div><span class="ob-gk">+10</span>`,
    welcome: ''
  }[kind];
  return `<div class="ob-top"><div class="ob-photo">${PH(P[kind], 1400)}</div><div class="ob-shade"></div>${glass ? `<div class="ob-glass">${glass}</div>` : ''}</div>`;
}
const obWave = () => { // layered pointed (triangle) edge into the panel
  const zz = (y, w, h, ph = 0) => { let d = `M0 ${y}`; for (let x = -ph; x < 400 + w; x += w) d += ` L${(x + w / 2).toFixed(1)} ${y - h} L${(x + w).toFixed(1)} ${y}`; return d + ' V200 H0Z'; };
  const zv = (x0, w, h, ph = 0) => { let d = `M${x0} 0`; for (let y = -ph; y < 400 + w; y += w) d += ` L${x0 - h} ${(y + w / 2).toFixed(1)} L${x0} ${(y + w).toFixed(1)}`; return d + ' H200 V0Z'; };
  return `<svg class="ob-edge h" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="${zz(30, 46, 26, 10)}" fill="#7B3E68" opacity=".55"/><path d="${zz(44, 34, 22, 22)}" fill="#4E2647"/><path d="${zz(56, 26, 16, 4)}" fill="#2B1A2B"/></svg>
  <svg class="ob-edge v" viewBox="0 0 60 400" preserveAspectRatio="none" aria-hidden="true"><path d="${zv(30, 46, 26, 10)}" fill="#7B3E68" opacity=".55"/><path d="${zv(44, 34, 22, 22)}" fill="#4E2647"/><path d="${zv(56, 26, 16, 4)}" fill="#2B1A2B"/></svg>`;
};
// ---------- Onboarding & Welcome, after the strongest salon shots on Dribbble: full-bleed photo, soft fade to plum, serif headline over the image ----------
const OBX_P = { book: 'photo-1600334129128-685c5582fd35', team: 'photo-1562322140-8baeececf3df', rewards: 'photo-1570172619644-dfd03ed5d881', welcome: 'photo-1626383137804-ff908d2753a2' };
const obx = (kind, top, body) => `<div class="obx obx-${kind}"><div class="obx-photo">${PH(OBX_P[kind], 1600)}</div><div class="obx-shade"></div>
  <header class="obx-top">${top}</header><div class="obx-body">${body}</div></div>`;
const SLIDES = [
  ['book', 'Book', 'Beauty, booked<br><em>in seconds.</em>', 'Pick a service, choose a time that suits you, and you’re in. No calls, no waiting.'],
  ['team', 'Specialists', 'The hands<br><em>you trust.</em>', 'See who’s free next, read real reviews, and book the specialist who knows you.'],
  ['rewards', 'Rewards', 'Every visit<br><em>glows a little more.</em>', 'Earn a point for every $10 and turn points into vouchers, facials and birthday treats.']
];
screen('c02', G1, 'Onboarding', {
  layout: 'bare',
  render: () => {
    const i = S.cur.slide || 0, [kind, eb, t, d] = SLIDES[i];
    return obx(kind,
      `<div class="obx-seg">${SLIDES.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'on' : ''}"><b></b></i>`).join('')}</div><button class="obx-skip" data-go="c03">Skip</button>`,
      `<p class="obx-eb">0${i + 1} — ${eb}</p><h1 class="obx-h">${t}</h1><p class="obx-p">${d}</p>
       <div class="obx-act">${i > 0 ? `<button class="obx-round" data-act="slide:-1" aria-label="Back">${ic('left', 20)}</button>` : ''}
         <button class="obx-cta" data-act="slide:1"><span>${i < 2 ? 'Next' : 'Get started'}</span><i>${ic('right', 18)}</i></button></div>
       <p class="obx-foot">Already have an account? <button data-go="c04">Log in</button></p>`);
  }
});
ACT.slide = d => { const n = (S.cur.slide || 0) + +d; if (n > 2) { S.cur.slide = 0; go('c03'); } else { S.cur.slide = Math.max(0, n); go('c02', false); } };

screen('c03', G1, 'Welcome', {
  layout: 'bare',
  render: () => obx('welcome', `${ART.logo(26, '', '#fff')}<button class="obx-skip" data-go="c02">Intro</button>`,
    `<p class="obx-eb">Salon · Spa · Rewards</p><h1 class="obx-h">Your salon,<br><em>on your time.</em></h1><p class="obx-p">Book, shop and earn rewards at the salon you love.</p>
     <button class="obx-cta full" data-go="c04"><span>Continue with mobile or email</span><i>${ic('right', 18)}</i></button>
     <div class="obx-row"><button class="obx-glass" data-act="apple">${ic('apple')}Apple</button><button class="obx-glass" data-act="google">${G_LOGO}Google</button></div>
     <p class="obx-foot"><button data-go="c09">Continue without an account</button></p>
     <p class="obx-legal" style="margin-top:-6px">Browsing only — points, vouchers and visit history need a customer account.</p>
     <p class="obx-legal">By continuing you agree to our <a href="#c67">Terms</a> and <a href="#c67">Privacy Policy</a>.</p>
     <p class="obx-foot"><button data-go="c02">See the 30-second intro</button></p>`)
});
ACT.apple = () => { go('c09'); toast('Signed in with Apple', 'Welcome back, Sarah', 'spark'); };
ACT.google = () => { go('c09'); toast('Signed in with Google', 'Welcome back, Sarah', 'spark'); };

screen('c04', G1, 'Sign in', {
  layout: 'bare',
  render: () => auth(pane({ body: `<p class="big">Welcome back.</p><p style="color:#D9C6D3;font-size:17px">Your next visit, rewards and saved services are waiting.</p>` }),
    `${authHead('Sign in', 'Sign in to see your next visit, rewards and saved services.', 'c03')}
    <div class="banner bad" id="si-err" hidden>${ic('info')}<span>Mobile number or password doesn't match. Try again.</span></div>
    <form class="col" style="gap:16px" id="f-signin">
      ${field('Mobile number', '(604) 555-0101', { id: 'si-phone', pre: '+1', type: 'tel', ac: 'tel', hint: 'Your mobile number is your BeaHub ID. Email also works.' })}
      <div class="field"><label for="si-pw">Password</label><div class="pre" style="padding-right:4px"><input class="inp" id="si-pw" type="password" autocomplete="current-password" placeholder="Your password"><button type="button" class="ibtn" style="border:0" data-act="peek:si-pw" aria-label="Show password">${ic('eye')}</button></div></div>
      <div class="between">${check('si-rem', true, 'Remember me')}<button type="button" class="link sm" data-go="c07">Forgot password?</button></div>
      ${btn('Sign in', { full: true, act: 'signin', id: 'si-btn' })}
    </form>
    <div class="row mut xs" style="gap:12px"><hr class="hr" style="flex:1">OR<hr class="hr" style="flex:1"></div>
    <div class="soc-row"><button type="button" class="soc" data-act="google">${G_LOGO}Google</button><button type="button" class="soc" data-act="apple">${ic('apple', 20)}Apple</button></div>
    <p class="sm mut">New to BeaHub? <button class="link" data-go="c05">Create an account</button></p>`)
});
ACT.peek = id => { const i = document.getElementById(id); i.type = i.type === 'password' ? 'text' : 'password'; };
ACT.signin = (_, el, e) => { e.preventDefault();
  const ph = document.getElementById('si-phone').value.trim(), pw = document.getElementById('si-pw').value;
  if (!validate([['si-phone', ph, 'Enter your mobile number or email.'], ['si-pw', pw, 'Enter your password.']])) return;
  const bad = pw.length < 4; document.getElementById('si-err').hidden = !bad; if (bad) return;
  el.innerHTML = '<span class="spin"></span>Signing in…'; el.disabled = true; later(() => { go('c09'); toast('Welcome back, Sarah', 'Your next visit is Sat, 4 Apr', 'spark'); }, 1100); };

screen('c05', G1, 'Create account', {
  layout: 'bare',
  render: () => auth(pane({ body: `<p class="big">A birthday treat is waiting.</p><p style="color:#D9C6D3;font-size:17px">It takes a minute. Your mobile number becomes your customer ID.</p>` }),
    `${authHead('Make an account', 'It takes a minute. Your mobile number is your customer ID and a birthday reward is waiting.', 'c03')}
    <div class="banner bad" id="ca-sum" hidden>${ic('info')}<span>Check the highlighted fields and try again.</span></div>
    <form class="col" style="gap:16px" onsubmit="return false">
      <div class="g2">${field('First name', '', { id: 'ca-f', ac: 'given-name', ph: 'Sarah' })}${field('Last name', '', { id: 'ca-l', ac: 'family-name', ph: 'Johnson' })}</div>
      ${field('Mobile number', '', { id: 'ca-p', pre: '+1', type: 'tel', ac: 'tel', ph: '(604) 555-0101', hint: 'This is your BeaHub ID. We use it for reminders and sign-in.' })}
      ${field('Email (optional)', '', { id: 'ca-e', type: 'email', ac: 'email', ph: 'sarah@email.com', hint: 'For receipts and confirmations. You can add it later.' })}
      <div class="field"><label for="ca-pw">Password</label><input class="inp" id="ca-pw" type="password" autocomplete="new-password" placeholder="8+ characters, letters and numbers"><div class="steps" id="pw-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div><span class="hint" id="pw-hint">At least 8 characters with one letter and one number.</span></div>
      ${field('Date of birth (optional)', '', { id: 'ca-dob', type: 'date', hint: 'We use this for your birthday reward.' })}
      <div class="field"><span class="flabel">Preferred location</span>${chips(D.salons.map(s => s.name), 'loc', 'Downtown')}</div>
      ${check('ca-t', false, 'I agree to the <a href="#c67">Terms</a> and <a href="#c67">Privacy Policy</a>.')}
      ${check('ca-o', true, 'Send me offers and salon news. You can change this anytime.')}
      ${btn('Create account', { full: true, act: 'signup' })}
    </form>
    <div class="row mut xs" style="gap:12px"><hr class="hr" style="flex:1">OR SIGN UP WITH<hr class="hr" style="flex:1"></div>
    <div class="soc-row"><button type="button" class="soc" data-act="google">${G_LOGO}Google</button><button type="button" class="soc" data-act="apple">${ic('apple', 20)}Apple</button></div>
    <p class="sm mut">Already have an account? <button class="link" data-go="c04">Sign in</button></p>`),
  mount: () => {
    const pw = document.getElementById('ca-pw');
    pw.addEventListener('input', () => {
      const v = pw.value, s = (v.length >= 8) + /[a-z]/i.test(v) + /\d/.test(v) + /[^a-z0-9]/i.test(v);
      document.querySelectorAll('#pw-meter i').forEach((el, k) => el.className = k < s && v ? 'on' : '');
      document.getElementById('pw-hint').textContent = !v ? 'At least 8 characters with one letter and one number.' : ['Too short', 'Weak', 'Okay', 'Strong', 'Very strong'][s];
    });
  }
});

function otp(n = 6) { return `<div class="otp" role="group" aria-label="Verification code">${Array.from({ length: n }, (_, k) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${k + 1}" id="otp${k}">`).join('')}</div>`; }
function otpMount(after) {
  const ins = [...document.querySelectorAll('.otp input')];
  ins[0]?.focus();
  ins.forEach((el, k) => {
    el.addEventListener('input', () => { el.value = el.value.replace(/\D/g, '').slice(-1); if (el.value && ins[k + 1]) ins[k + 1].focus(); if (ins.every(x => x.value)) after && after(); });
    el.addEventListener('keydown', e => { if (e.key === 'Backspace' && !el.value && ins[k - 1]) ins[k - 1].focus(); });
    el.addEventListener('paste', e => { const t = (e.clipboardData.getData('text') || '').replace(/\D/g, ''); if (t) { e.preventDefault(); ins.forEach((x, j) => x.value = t[j] || ''); ins[Math.min(t.length, ins.length) - 1].focus(); if (ins.every(x => x.value)) after && after(); } });
  });
}
function resend(id, s = 30) {
  const el = document.getElementById(id); if (!el) return;
  let t = s; const tick = () => { el.innerHTML = t > 0 ? `Resend code · ${t}s` : '<button class="link" data-act="resent">Resend code</button>'; t--; };
  tick(); every(() => t >= -1 && tick(), 1000);
}
ACT.resent = () => toast('New code sent', 'Check your messages', 'mail');
screen('c06', G1, 'Verify email', {
  layout: 'bare',
  render: () => auth(pane({ body: `<p class="big">Almost there.</p>` }), `${authHead('Check your messages', `Enter the 6-digit code we texted to <b style="color:var(--ink)">${D.user.phone}</b>.`, 'c05')}
    ${otp()}
    <p class="sm mut">Didn't get it? <span id="rs"></span></p>
    <div class="row">${btn('Verify', { act: 'verify', id: 'v-btn' })}${btn('Use a different number', { k: 'ghost', go: 'c05' })}</div>
    ${note('Codes expire after 10 minutes. We sent this one by SMS.', 'clock')}`),
  mount: () => { otpMount(() => ACT.verify()); resend('rs'); }
});
function otpOk() {
  const ins = [...document.querySelectorAll('.otp input')], code = ins.map(x => x.value).join(''), o = document.querySelector('.otp');
  o?.parentElement.querySelector('.ferr')?.remove(); o?.classList.remove('bad');
  if (code.length < 6 || code === '000000') { o?.classList.add('bad'); o?.insertAdjacentHTML('afterend', `<span class="ferr" role="alert" style="justify-content:center">${ic('info', 14)}That code doesn't match. Try again.</span>`); ins.forEach(x => x.value = ''); ins[0]?.focus(); return false; }
  return true;
}
ACT.verify = () => {
  if (!otpOk()) return;
  const b = document.getElementById('v-btn'); if (b) { b.innerHTML = '<span class="spin"></span>Verifying…'; } later(() => { go('c08'); toast('Phone verified', 'Your BeaHub ID is ready', 'shield'); }, 900); };

screen('c07', G1, 'Reset password', {
  layout: 'bare',
  render: () => {
    const st = +(S.tab.reset || 1);
    const body = st === 1 ? `${field('Mobile number or email', '', { id: 'rp-id', ph: '(604) 555-0101 or you@email.com', ac: 'username' })}${btn('Send code', { full: true, act: 'reset:2' })}<div class="banner ok" style="font-weight:500">${ic('shield')}<span>If an account exists, we've sent a code. For your security, this message stays the same either way.</span></div>`
      : st === 2 ? `${otp()}<p class="sm mut">Didn't get it? <span id="rs"></span></p>${btn('Continue', { full: true, act: 'reset:3' })}`
        : `${field('New password', '', { id: 'rp-n', type: 'password', ac: 'new-password', hint: 'At least 8 characters with one letter and one number.' })}${field('Confirm password', '', { id: 'rp-c', type: 'password', ac: 'new-password' })}${btn('Save new password', { full: true, act: 'reset:done' })}`;
    return auth(pane({ body: `<p class="big">Let's get you back in.</p>` }), `${authHead(['Find your account', 'Enter the code', 'Choose a new password'][st - 1], ["We'll send a code if an account exists. We never reveal whether a number or email is registered.", 'We sent a 6-digit code to the number or email you entered.', 'Use something you have not used here before.'][st - 1], 'c04')}
      <div class="col" style="gap:8px"><span class="eyebrow">Step ${st} of 3</span><div class="steps">${[1, 2, 3].map(k => `<i class="${k <= st ? 'on' : ''}"></i>`).join('')}</div></div>${body}`);
  },
  mount: () => { if (+(S.tab.reset || 1) === 2) { otpMount(); resend('rs'); } }
});
ACT.reset = a => { if (a === 'done') { S.tab.reset = 1; go('c04'); toast('Password updated', 'Sign in with your new password', 'lock'); } else { S.tab.reset = a; rerender(); } };

screen('c08', G1, 'Make it yours', {
  layout: 'bare',
  render: () => auth(pane({ bg: ART.storefront(), body: `<p class="big">Your salon, your way.</p>` }),
    `${authHead('Make it yours', 'Choose your usual salon. You can switch anytime.')}
    <div class="col"><span class="flabel">Preferred salon</span>${D.salons.map(s => opt(S.salon === s.id, s.name, s.addr, `salon:${s.id}`, s.open ? tag('Open now', 'ok') : tag('Closed · opens 9:00 AM', 'warn'))).join('')}</div>
    <div class="field"><span class="flabel">Language</span>${chips(['English', 'Français', 'Tiếng Việt'], 'lang', 'English')}<span class="hint">Your preference is saved. This version's screens stay in English.</span></div>
    <div class="card tint" style="padding:16px;display:grid;gap:10px">${li('wallet', 'Currency · CAD', 'Prices are charged in Canadian dollars', '')}${li('clock', 'Timezone · America/Vancouver', 'Appointment times are shown in America/Vancouver · 12-hour', '')}</div>
    <div class="row">${btn('Continue', { go: 'c72', ar: true })}${btn('Skip for now', { k: 'ghost', go: 'c09' })}</div>
    ${note("We'll ask about notifications once, so you never miss a visit.", 'bell')}`)
});
ACT.salon = id => { S.salon = id; rerender(); toast('Salon changed', `${salon().name} is now your salon.`, 'store'); };

ACT.signup = () => {
  const v = id => (document.getElementById(id)?.value || '').trim(), pw = v('ca-pw'), em = v('ca-e');
  if (validate([['ca-f', v('ca-f'), 'Enter your first name.'], ['ca-l', v('ca-l'), 'Enter your last name.'], ['ca-p', v('ca-p').replace(/\D/g, '').length >= 10, 'Enter your mobile number.'],
    ['ca-e', !em || /^\S+@\S+\.\S+$/.test(em), 'Enter a valid email address.'], ['ca-pw', pw.length >= 8 && /[a-z]/i.test(pw) && /\d/.test(pw), 'Use 8+ characters with a letter and a number.'],
    ['ca-t', document.getElementById('ca-t').checked, 'Please agree to the terms to continue.']], 'ca-sum')) go('c06');
};
