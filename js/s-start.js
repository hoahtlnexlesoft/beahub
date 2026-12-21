// GETTING STARTED  C01–C08
const G1 = 'Getting started';
function pane(o = {}) {
  return `<aside class="pane${o.cls ? ' ' + o.cls : ''}">
    <div class="between" style="position:relative;z-index:2">${ART.logo(30)}${o.top || ''}</div>
    ${o.art && !o.bg ? `<div style="position:absolute;top:84px;right:0;width:min(100%,520px);height:min(56%,420px);opacity:.95" class="art">${o.art}</div>` : (o.bg ? `<div class="pane-bg">${o.bg}</div>` : ART.hiwBg() + ART.hiw())}
    <div class="marq">calm · glow · ritual · calm · glow · ritual · calm · glow · ritual ·</div>
    <div style="position:relative;z-index:2;display:grid;gap:14px;max-width:440px">${o.body || `<p class="big">Beauty, on your time.</p><p style="color:#D9C6D3;font-size:17px">Book, shop and earn rewards at the salon you love.</p>`}</div>
  </aside>`;
}
const auth = (p, f) => `<div class="auth">${p}<section class="form"><div><span class="auth-logo">${ART.logo(30)}</span>${f}</div></section></div>`;
const authHead = (t, d, backTo) => `${backTo ? `<button class="row link" data-go="${backTo}" style="gap:6px">${ic('left', 18)}Back</button>` : ''}<div class="col" style="gap:8px"><h1>${t}</h1>${d ? `<p class="lead">${d}</p>` : ''}</div>`;

screen('c01', G1, 'Splash', {
  layout: 'bare',
  render: () => `<div class="splash lux" data-go="c02" role="button" tabindex="0" aria-label="Continue">
    <i class="lx-light"></i>
    <svg class="lx-silk" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="lxg" x1="0" x2="1"><stop offset="0" stop-color="#C9A27E" stop-opacity="0"/><stop offset=".5" stop-color="#C08A6E"/><stop offset="1" stop-color="#B9727F" stop-opacity="0"/></linearGradient></defs>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M-60 ${520 + i * 16} C 180 ${380 + i * 22}, 420 ${700 - i * 10}, 860 ${470 + i * 18}" fill="none" stroke="url(#lxg)" stroke-width="${i === 2 ? 1.4 : .8}" opacity="${(.55 - i * .07).toFixed(2)}"/>`).join('')}</svg>
    <i class="sp-grain"></i>
    <div class="lx-stack"><i class="lx-mono" aria-hidden="true">B</i>
      <div class="lx-logo">${ART.logo(60).replace(/stroke-width="3"/g, 'stroke-width="6"')}</div>
      <i class="lx-rule"></i>
      <p class="lx-tag">Beauty, on your time.</p>
      <div class="lx-bar"><i></i></div>
    </div>
    <p class="lx-foot">Salon · Spa · Rewards</p>
  </div>`,
  mount: () => later(() => go('c02'), 2800)
});

const SLIDES = [
  ['Welcome', 'Beauty, on your time.', 'Book your favourite services in seconds, at the salon you love.', 'scene'],
  ['Your specialist', 'The hands you trust.', 'See who is free next, read real reviews and book the person who knows you.', 'team'],
  ['Rewards', 'Every visit glows a little more.', 'Earn a point for every $10. Turn points into vouchers, facials and birthday treats.', 'rewards']
];
screen('c02', G1, 'Onboarding', {
  layout: 'bare',
  render: () => {
    const i = S.cur.slide || 0, [eb, t, d, kind] = SLIDES[i];
    const art = kind === 'team' ? `<div style="display:grid;grid-template-columns:repeat(2,160px);gap:18px;padding:40px" class="float">${D.staff.map((s, k) => `<div style="border-radius:28px;overflow:hidden;transform:translateY(${k % 2 ? 30 : 0}px);box-shadow:var(--sh2)">${ART.portrait(s.p)}</div>`).join('')}</div>`
      : kind === 'rewards' ? `<div style="display:grid;place-items:center;height:100%"><div class="gc float" style="width:320px;transform:rotate(-6deg)"><b>${ART.logo(22, '', '#fff')}</b><div><div class="big-num">1,240</div><span style="opacity:.8">points · Downtown</span></div></div></div>` : null;
    return auth(pane({ art, bg: art ? null : ART.scene(), cls: 'onb', top: `<button class="btn lite sm" data-go="c03">Skip</button>`, body: `<div class="dots">${SLIDES.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div><p class="big">${t}</p>` }),
      `<span class="eyebrow">${eb}</span><h1>${t}</h1><p class="lead">${d}</p>
       <div class="row" style="margin-top:12px">${i > 0 ? btn('Back', { k: 'ghost', act: 'slide:-1' }) : ''}${btn(i < 2 ? 'Next' : 'Get started', { act: 'slide:1', ar: true, cls: 'grow' })}</div>
       <p class="sm mut">Already a member? <button class="link" data-go="c04">Sign in</button></p>`);
  }
});
ACT.slide = d => { const n = (S.cur.slide || 0) + +d; if (n > 2) { S.cur.slide = 0; go('c03'); } else { S.cur.slide = Math.max(0, n); go('c02', false); } };

screen('c03', G1, 'Welcome', {
  layout: 'bare',
  render: () => auth(pane(), `<span class="auth-mark">${ART.mark(52)}</span><div class="col" style="gap:8px"><h1>Welcome to BeaHub</h1><p class="lead">Book, shop and earn rewards at your favourite salon.</p></div>
    <div class="col">
      <button class="btn ink full" data-act="apple">${ic('apple')}Continue with Apple</button>
      <button class="btn ghost full" data-go="c09">${G_LOGO}Continue with Google</button>
      <button class="btn soft full" data-go="c04">${ic('phone', 18)}Continue with mobile or email</button>
    </div>
    <div class="card tint" style="padding:16px"><button class="link" data-go="c09">Continue without an account</button><p class="sm mut" style="margin-top:4px">Browsing only? Points, vouchers and visit history need a customer account.</p></div>
    <p class="xs mut">By continuing you agree to our <a href="#c67">Terms</a> and <a href="#c67">Privacy Policy</a>.</p>
    <button class="row link sm" data-go="c02" style="gap:8px">${ic('eye', 18)}See the 30-second intro</button>`)
});
ACT.apple = () => { go('c09'); toast('Signed in with Apple', 'Welcome back, Sarah', 'spark'); };

screen('c04', G1, 'Sign in', {
  layout: 'bare',
  render: () => auth(pane({ body: `<p class="big">Welcome back.</p><p style="color:#D9C6D3;font-size:17px">Your next visit, rewards and saved services are waiting.</p>` }),
    `${authHead('Sign in', 'Sign in to see your next visit, rewards and saved services.', 'c03')}
    <form class="col" style="gap:16px" id="f-signin">
      ${field('Mobile number', '(604) 555-0101', { id: 'si-phone', pre: '+1', type: 'tel', ac: 'tel', hint: 'Your mobile number is your BeaHub ID. Email also works.' })}
      <div class="field"><label for="si-pw">Password</label><div class="pre" style="padding-right:4px"><input class="inp" id="si-pw" type="password" autocomplete="current-password" placeholder="Your password"><button type="button" class="ibtn" style="border:0" data-act="peek:si-pw" aria-label="Show password">${ic('eye')}</button></div></div>
      <div class="between">${check('si-rem', true, 'Remember me')}<button type="button" class="link sm" data-go="c07">Forgot password?</button></div>
      ${btn('Sign in', { full: true, act: 'signin', id: 'si-btn' })}
    </form>
    <div class="row mut xs" style="gap:12px"><hr class="hr" style="flex:1">OR<hr class="hr" style="flex:1"></div>
    <button class="btn ink full" data-go="c09">${ic('apple')}Continue with Apple</button>
    <p class="sm mut">New to BeaHub? <button class="link" data-go="c05">Create an account</button></p>`)
});
ACT.peek = id => { const i = document.getElementById(id); i.type = i.type === 'password' ? 'text' : 'password'; };
ACT.signin = (_, el, e) => { e.preventDefault(); el.innerHTML = '<span class="spin"></span>Signing in…'; el.disabled = true; later(() => { go('c09'); toast('Welcome back, Sarah', 'Your next visit is Sat, 4 Apr', 'spark'); }, 1100); };

screen('c05', G1, 'Create account', {
  layout: 'bare',
  render: () => auth(pane({ body: `<p class="big">A birthday treat is waiting.</p><p style="color:#D9C6D3;font-size:17px">It takes a minute. Your mobile number becomes your customer ID.</p>` }),
    `${authHead('Make an account', 'It takes a minute. Your mobile number is your customer ID and a birthday reward is waiting.', 'c03')}
    <form class="col" style="gap:16px" onsubmit="return false">
      <div class="g2">${field('First name', '', { id: 'ca-f', ac: 'given-name', ph: 'Sarah' })}${field('Last name', '', { id: 'ca-l', ac: 'family-name', ph: 'Johnson' })}</div>
      ${field('Mobile number', '', { id: 'ca-p', pre: '+1', type: 'tel', ac: 'tel', ph: '(604) 555-0101', hint: 'This is your BeaHub ID. We use it for reminders and sign-in.' })}
      ${field('Email (optional)', '', { id: 'ca-e', type: 'email', ac: 'email', ph: 'you@email.com', hint: 'For receipts and confirmations. You can add it later.' })}
      <div class="field"><label for="ca-pw">Password</label><input class="inp" id="ca-pw" type="password" autocomplete="new-password" placeholder="At least 8 characters"><div class="steps" id="pw-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div><span class="hint" id="pw-hint">At least 8 characters with one letter and one number.</span></div>
      ${field('Date of birth (optional)', '', { id: 'ca-dob', type: 'date', hint: 'We use this for your birthday reward.' })}
      <div class="field"><span class="flabel">Preferred location</span>${chips(D.salons.map(s => s.name), 'loc', 'Downtown')}</div>
      ${check('ca-t', false, 'I agree to the <a href="#c67">Terms</a> and <a href="#c67">Privacy Policy</a>.')}
      ${check('ca-o', true, 'Send me offers and salon news. You can change this anytime.')}
      ${btn('Create account', { full: true, go: 'c06' })}
    </form>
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
ACT.verify = () => { const b = document.getElementById('v-btn'); if (b) { b.innerHTML = '<span class="spin"></span>Verifying…'; } later(() => { go('c08'); toast('Phone verified', 'Your BeaHub ID is ready', 'shield'); }, 900); };

screen('c07', G1, 'Reset password', {
  layout: 'bare',
  render: () => {
    const st = +(S.tab.reset || 1);
    const body = st === 1 ? `${field('Mobile number or email', '', { id: 'rp-id', ph: '(604) 555-0101 or you@email.com', ac: 'username' })}${btn('Send code', { full: true, act: 'reset:2' })}<div class="banner ok" style="font-weight:500">${ic('shield')}<span>If an account exists, we'll send a code. For your security, this message stays the same either way.</span></div>`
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
    <div class="col"><span class="flabel">Preferred salon</span>${D.salons.map(s => opt(S.salon === s.id, s.name, s.addr, `salon:${s.id}`, s.open ? tag('Open now', 'ok') : tag('Opens 9:00 AM', 'warn'))).join('')}</div>
    <div class="field"><span class="flabel">Language</span>${chips(['English', 'Français', 'Tiếng Việt'], 'lang', 'English')}<span class="hint">Your preference is saved. This version's screens stay in English.</span></div>
    <div class="card tint" style="padding:16px;display:grid;gap:10px">${li('wallet', 'Currency · CAD', 'Prices are charged in Canadian dollars', '')}${li('clock', 'Timezone · America/Vancouver', 'Appointment times use 12-hour format', '')}</div>
    <div class="row">${btn('Continue', { go: 'c72', ar: true })}${btn('Skip for now', { k: 'ghost', go: 'c09' })}</div>
    ${note("We'll ask about notifications once, so you never miss a visit.", 'bell')}`)
});
ACT.salon = id => { S.salon = id; rerender(); toast('Salon changed', `${salon().name} is now your salon.`, 'store'); };
