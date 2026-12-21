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
  render: () => `<div class="splash3d">
    <div class="s3-bg" aria-hidden="true"></div>
    <canvas class="s3-canvas" aria-hidden="true"></canvas>
    <div class="s3-copy">
      <p class="s3-eyebrow">Welcome to</p>
      <h1 class="s3-word" aria-label="BeaHub">${'BEAHUB'.split('').map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</h1>
      <p class="s3-sub">Book your rituals, reschedule anytime and earn rewards at the salon and spa you love.</p>
      <div class="s3-cta"><button class="s3-btn gold" data-go="c02">Get started</button><button class="s3-btn glass" data-go="c04">Sign in</button></div>
    </div>
  </div>`,
  mount: app => {
    const cv = app.querySelector('.s3-canvas');
    import('/js/splash3d.js').then(m => m.start(cv)).catch(() => app.querySelector('.splash3d')?.classList.add('nogl'));
  }
});

// ---------- Onboarding & Welcome: illustrated scene, wavy edge, dark panel (game-like, premium) ----------
const OB_COIN = (icon, x, y, sz, c1, c2, d = 0, txt) => `<i class="ob-coin" style="left:${x}%;top:${y}%;--s:${sz}px;--c1:${c1};--c2:${c2};animation-delay:${d}s">${txt ? `<b>${txt}</b>` : ic(icon)}</i>`;
const OB_SPARK = (x, y, s, d) => `<svg class="ob-spark" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${d}s" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill="#fff"/></svg>`;
function obBea(pose) { // "Bea": a lotus-bud mascot on a golden coin pedestal
  const arm = pose === 'wave' ? `<g class="ob-wave-arm"><path d="M156 128c14-10 22-26 20-40 9 3 12 16 6 28-5 10-14 15-26 12z" fill="#7BB441"/><path d="M162 110c6-6 10-14 10-22" stroke="#5E9A2E" stroke-width="2" fill="none"/></g>`
    : `<path d="M156 138c16 2 26 12 26 24-10 2-22-4-28-14z" fill="#7BB441"/>`;
  const prop = pose === 'gift' ? `<g transform="translate(128 150) rotate(8)"><rect x="0" y="8" width="44" height="34" rx="6" fill="url(#obGift)"/><rect x="-3" y="0" width="50" height="12" rx="4" fill="#F7C548"/><rect x="18" y="0" width="8" height="42" fill="#fff" opacity=".85"/><path d="M22 0c-10-14-24-6-14 0zm0 0c10-14 24-6 14 0z" fill="#fff"/></g>` : '';
  return `<svg class="ob-bea" viewBox="0 0 220 262" aria-hidden="true"><defs>
    <radialGradient id="obBody" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#FFD3E3"/><stop offset=".45" stop-color="#F48FB5"/><stop offset="1" stop-color="#D6377A"/></radialGradient>
    <radialGradient id="obPet" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#FFE3EE"/><stop offset="1" stop-color="#EE7DA8"/></radialGradient>
    <linearGradient id="obGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#F2B437"/></linearGradient>
    <linearGradient id="obGift" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B79CFF"/><stop offset="1" stop-color="#7A57E8"/></linearGradient>
  </defs>
    <ellipse cx="110" cy="250" rx="84" ry="10" fill="#2B1A2B" opacity=".18"/>
    <ellipse cx="110" cy="236" rx="76" ry="18" fill="#D99A27"/><rect x="34" y="222" width="152" height="14" fill="#D99A27"/>
    <ellipse cx="110" cy="222" rx="76" ry="18" fill="url(#obGold)"/><ellipse cx="110" cy="222" rx="58" ry="12" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>
    <g class="ob-bob">
      <path d="M110 30c-22 10-30 34-24 52 10-6 18-8 24-8s14 2 24 8c6-18-2-42-24-52z" fill="url(#obPet)"/>
      <path d="M62 60c-14 18-12 42 2 54 6-12 14-18 24-22-2-14-12-26-26-32z" fill="url(#obPet)"/>
      <path d="M158 60c14 18 12 42-2 54-6-12-14-18-24-22 2-14 12-26 26-32z" fill="url(#obPet)"/>
      <path d="M110 22c-4-8-2-16 6-20 2 8 0 15-6 20z" fill="#7BB441"/><path d="M112 22c8-6 16-6 22-1-7 5-15 5-22 1z" fill="#8FC85A"/>
      <path d="M110 74c44 0 60 40 58 82-2 40-26 62-58 62s-56-22-58-62c-2-42 14-82 58-82z" fill="url(#obBody)"/>
      <ellipse cx="86" cy="100" rx="18" ry="10" fill="#fff" opacity=".35" transform="rotate(-28 86 100)"/>
      <ellipse cx="110" cy="150" rx="40" ry="34" fill="#FFF6F3"/>
      <g class="ob-blink"><ellipse cx="94" cy="146" rx="6.5" ry="8.5" fill="#2B1A2B"/><ellipse cx="126" cy="146" rx="6.5" ry="8.5" fill="#2B1A2B"/>
      <circle cx="96.5" cy="142.5" r="2.4" fill="#fff"/><circle cx="128.5" cy="142.5" r="2.4" fill="#fff"/></g>
      <ellipse cx="81" cy="162" rx="8" ry="5" fill="#F59CB0" opacity=".8"/><ellipse cx="139" cy="162" rx="8" ry="5" fill="#F59CB0" opacity=".8"/>
      <path d="M102 163q8 8 16 0" stroke="#2B1A2B" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M64 138c-16 2-26 12-26 24 10 2 22-4 28-14z" fill="#7BB441"/>${arm}${prop}
      <ellipse cx="90" cy="216" rx="16" ry="8" fill="#C42C6D"/><ellipse cx="130" cy="216" rx="16" ry="8" fill="#C42C6D"/>
    </g>
  </svg>`;
}
function obScene(kind) {
  const bg = `<svg class="ob-bg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
    <linearGradient id="obSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9D6E4"/><stop offset=".6" stop-color="#FCEBEF"/><stop offset="1" stop-color="#FFF4EC"/></linearGradient>
    <linearGradient id="obHillA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCCBEA"/><stop offset="1" stop-color="#E9DDF0"/></linearGradient>
    <linearGradient id="obHillB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFDC9F"/><stop offset="1" stop-color="#9CC870"/></linearGradient>
    <linearGradient id="obHillC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A6D177"/><stop offset="1" stop-color="#7BB441"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#obSky)"/><circle cx="300" cy="96" r="26" fill="#FFD6DE"/><circle cx="300" cy="96" r="40" fill="#FFD6DE" opacity=".35"/>
    <g class="ob-cloud" fill="#fff"><ellipse cx="70" cy="64" rx="38" ry="15"/><ellipse cx="96" cy="54" rx="24" ry="17"/><ellipse cx="50" cy="58" rx="18" ry="12"/></g>
    <g class="ob-cloud b" fill="#fff" opacity=".9"><ellipse cx="330" cy="40" rx="30" ry="11"/><ellipse cx="350" cy="32" rx="18" ry="13"/></g>
    <path d="M0 180c60-40 110-44 170-18s120 14 160-12 60-10 70-4v154H0z" fill="url(#obHillA)"/>
    <path d="M0 214c50-28 110-30 160-10s120 18 170-6 60-6 70 0v102H0z" fill="url(#obHillB)"/>
    ${[[34, 196, 18], [58, 190, 13], [352, 186, 17], [374, 194, 12], [312, 196, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#86BE52"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 2.4}" fill="#B6DC8A" opacity=".7"/>`).join('')}
    <path d="M0 246c70-20 140-22 200-12s140 10 200-6v72H0z" fill="url(#obHillC)"/>
    ${[[200, 292, 26, 6], [186, 276, 20, 5], [212, 264, 16, 4], [196, 254, 12, 3]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#F6E7C8"/>`).join('')}
    ${[[96, 262], [302, 258], [130, 280], [270, 284]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="2.4" ry="5" transform="rotate(${a}) translate(0 -3.5)" fill="#fff"/>`).join('')}<circle r="1.8" fill="#F7C548"/></g>`).join('')}
  </svg>`;
  const C = {
    book: OB_COIN('scissors', 6, 16, 64, '#B79CFF', '#7A57E8', 0) + OB_COIN('cal', 78, 8, 58, '#FFD36B', '#F2A91E', .6) + OB_COIN('drop', 2, 56, 52, '#7FD3F7', '#3A9BE0', 1.1) + OB_COIN('leaf', 82, 50, 56, '#8FE0C0', '#2FB38A', .3) + OB_COIN('heart', 64, 0, 44, '#FF9EC4', '#E0457F', .9),
    team: OB_COIN('star', 4, 12, 58, '#FFD36B', '#F2A91E', 0) + OB_COIN('chat', 80, 10, 54, '#B79CFF', '#7A57E8', .5) + OB_COIN('clock', 84, 46, 48, '#7FD3F7', '#3A9BE0', 1),
    rewards: OB_COIN('', 4, 14, 62, '#FFD36B', '#F2A91E', 0, '+10') + OB_COIN('crown', 78, 6, 58, '#B79CFF', '#7A57E8', .5) + OB_COIN('star', 0, 54, 50, '#FF9EC4', '#E0457F', 1) + OB_COIN('tag', 82, 48, 54, '#8FE0C0', '#2FB38A', .3),
    welcome: OB_COIN('scissors', 4, 14, 58, '#B79CFF', '#7A57E8', 0) + OB_COIN('gift', 80, 8, 56, '#FFD36B', '#F2A91E', .6) + OB_COIN('leaf', 0, 56, 48, '#8FE0C0', '#2FB38A', 1.1) + OB_COIN('star', 84, 50, 50, '#FF9EC4', '#E0457F', .3)
  }[kind];
  const peek = kind === 'team' || kind === 'welcome' ? `<div class="ob-peek">${D.staff.slice(0, kind === 'team' ? 4 : 3).map((s, k) => `<span style="--k:${k}">${ART.portrait(s.p)}</span>`).join('')}</div>` : '';
  return `<div class="ob-top">${bg}<div class="ob-stage">${C}${OB_SPARK(30, 6, 14, 0)}${OB_SPARK(70, 30, 10, .8)}${OB_SPARK(14, 42, 9, 1.4)}${obBea(kind === 'rewards' ? 'gift' : kind === 'welcome' || kind === 'book' ? 'wave' : '')}${peek}</div></div>`;
}
const obWave = () => {
  const sc = (y, w, h) => { let d = `M0 ${y + h}`; for (let x = 0; x < 400; x += w) d += ` q${w / 2} ${-h * 2} ${w} 0`; return d + ` V200 H0Z`; };
  const sv = (x, w, h) => { let d = `M${x + h} 0`; for (let y = 0; y < 400; y += w) d += ` q${-h * 2} ${w / 2} 0 ${w}`; return d + ` H200 V0Z`; };
  return `<svg class="ob-edge h" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="${sc(6, 50, 9)}" fill="#7B3E68"/><path d="${sc(20, 64, 10).replace('M0', 'M-20')}" fill="#4E2647" transform="translate(-14 0)"/><path d="${sc(36, 44, 8)}" fill="#2B1A2B"/></svg>
  <svg class="ob-edge v" viewBox="0 0 60 400" preserveAspectRatio="none" aria-hidden="true"><path d="${sv(6, 50, 9)}" fill="#7B3E68"/><path d="${sv(20, 64, 10)}" fill="#4E2647" transform="translate(0 -14)"/><path d="${sv(36, 44, 8)}" fill="#2B1A2B"/></svg>`;
};
const obPage = (kind, top, panel) => `<div class="ob ob-${kind}">${obScene(kind)}<div class="ob-tbar">${ART.logo(26)}${top || ''}</div><section class="ob-panel">${obWave()}<div class="ob-in">${panel}</div></section></div>`;

const SLIDES = [
  ['book', 'Beauty, booked<br>in seconds.', 'Pick a service, choose a time that suits you, and you’re in. No calls, no waiting.'],
  ['team', 'The hands<br>you trust.', 'See who’s free next, read real reviews, and book the specialist who knows you.'],
  ['rewards', 'Every visit<br>glows a little more.', 'Earn a point for every $10 and turn points into vouchers, facials and birthday treats.']
];
screen('c02', G1, 'Onboarding', {
  layout: 'bare',
  render: () => {
    const i = S.cur.slide || 0, [kind, t, d] = SLIDES[i];
    return obPage(kind, `<button class="ob-skip" data-go="c03">Skip</button>`,
      `<div class="dots ob-dots">${SLIDES.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
       <h1 class="ob-h">${t}</h1><p class="ob-p">${d}</p>
       <div class="ob-row">${i > 0 ? `<button class="b3d dark sq" data-act="slide:-1" aria-label="Back">${ic('left', 22)}</button>` : ''}<button class="b3d grow" data-act="slide:1">${i < 2 ? 'Next' : 'Get started'}</button></div>
       <p class="ob-foot">Already have an account? <button class="ob-link" data-go="c04">Log in</button></p>`);
  }
});
ACT.slide = d => { const n = (S.cur.slide || 0) + +d; if (n > 2) { S.cur.slide = 0; go('c03'); } else { S.cur.slide = Math.max(0, n); go('c02', false); } };

screen('c03', G1, 'Welcome', {
  layout: 'bare',
  render: () => obPage('welcome', `<button class="ob-skip" data-go="c02">${ic('eye', 16)}Intro</button>`,
    `<h1 class="ob-h">Welcome to BeaHub</h1><p class="ob-p">Book, shop and earn rewards at your favourite salon.</p>
     <button class="b3d full" data-go="c04">${ic('phone', 19)}Continue with mobile or email</button>
     <div class="ob-row"><button class="b3d white grow" data-act="apple">${ic('apple')}Apple</button><button class="b3d white grow" data-go="c09">${G_LOGO}Google</button></div>
     <p class="ob-foot"><button class="ob-link" data-go="c09">Continue without an account</button> · browsing only</p>
     <p class="ob-legal">By continuing you agree to our <a href="#c67">Terms</a> and <a href="#c67">Privacy Policy</a>.</p>`)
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
