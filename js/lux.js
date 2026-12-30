// LUX KIT — shared premium building blocks for the screens from Notifications (C12) onward.
// Same language as the Home hero: plum photo cards with a faint diagonal stripe, serif display type,
// white primary + glass secondary on dark, white cards with hairline borders on light, pink only for the main CTA.

const lxPill = (t, tone = '') => `<span class="lx-pill ${tone}"><i></i>${t}</span>`;

// Photo hero. o: { img, eyebrow, pill, title, sub, meta, actions, side, go, cls, tall }
function lxHero(o) {
  return `<section class="lx-hero${o.cls ? ' ' + o.cls : ''}${o.tall ? ' tall' : ''}"${o.go ? ` data-go="${o.go}" role="button" tabindex="0"` : ''}>
    ${o.img ? `<div class="lx-hph" aria-hidden="true">${o.img}</div>` : ''}
    <div class="lx-hin">
      ${o.eyebrow || o.pill ? `<div class="lx-htop"><span class="lx-over">${o.eyebrow || ''}</span>${o.pill || ''}</div>` : ''}
      <div class="lx-hmain"><h1 class="lx-ht">${o.title}</h1>${o.sub ? `<p class="lx-hs">${o.sub}</p>` : ''}</div>
      ${o.meta ? `<div class="lx-hmeta">${o.meta}</div>` : ''}
      ${o.side ? `<div class="lx-hside">${o.side}</div>` : ''}
      ${o.actions ? `<div class="lx-hact">${o.actions}</div>` : ''}
    </div></section>`;
}
const lxM = (icn, t) => `<span class="lx-m">${ic(icn, 15)}${t}</span>`;

// White strip of key facts separated by hairlines (like the Home quick actions).
const lxFacts = items => `<div class="lx-facts" data-n="${items.length}">${items.map(([i, l, v, go]) => `<${go ? 'button' : 'div'} class="lx-fact"${go ? ` data-go="${go}"` : ''}><span class="lx-fi">${ic(i, 19)}</span><span class="lx-ft"><small>${l}</small><b>${v}</b></span></${go ? 'button' : 'div'}>`).join('')}</div>`;

// Card with a quiet header line.
const lxCard = (title, body, o = {}) => `<section class="lx-card${o.cls ? ' ' + o.cls : ''}">${title ? `<div class="lx-ch"><h3>${title}</h3>${o.right || ''}</div>` : ''}${body}</section>`;

// Neutral icon tile.
const lxIc = (icn, o = {}) => `<span class="lx-ic${o.dot ? ' dot' : ''}${o.tone ? ' ' + o.tone : ''}">${ic(icn, o.s || 19)}</span>`;

// List row: icon tile / avatar / photo, title, sub, right.
function lxRow(o) {
  const tagN = o.go || o.act ? 'button' : 'div';
  const lead = o.lead || (o.i ? lxIc(o.i, { dot: o.dot, tone: o.tone }) : '');
  return `<${tagN} class="lx-row${o.cls ? ' ' + o.cls : ''}"${at({ 'data-go': o.go, 'data-act': o.act, 'data-set': o.set })}>${lead}<span class="lx-rt"><b>${o.t}</b>${o.d ? `<span>${o.d}</span>` : ''}</span>${o.r ?? (tagN === 'button' ? `<span class="lx-chev">${ic('right', 16)}</span>` : '')}</${tagN}>`;
}

// Numbered steps.
const lxSteps = list => `<ol class="lx-steps">${list.map(([t, d], k) => `<li><span class="lx-sn">${String(k + 1).padStart(2, '0')}</span><div><b>${t}</b><p>${d}</p></div></li>`).join('')}</ol>`;

// Check list.
const lxChecks = list => `<ul class="lx-checks">${list.map(t => `<li><span>${ic('check', 13)}</span>${t}</li>`).join('')}</ul>`;

// Editorial quote.
const lxQuote = (q, who, r = '5.0') => `<figure class="lx-quote"><div class="lx-qtop">${stars(r)}<span>${who}</span></div><blockquote>“${q}”</blockquote></figure>`;

// Photo tile for a service (image-led, caption on a fade).
function lxSvc(s, o = {}) {
  const go = s.id === 'combo' ? 'c15' : 'c14';
  return `<article class="lx-svc${o.wide ? ' wide' : ''}"${o.right ? ' data-duo-right' : ''} data-go="${go}" data-set="svc=${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}">
    <span class="lx-sph" aria-hidden="true">${ART.service(s.cat)}</span>
    <span class="lx-stop"><span class="lx-glass">${s.cat}</span><span class="lx-glass">${ic('star', 12)}${s.rate}</span></span>
    <span class="lx-sb"><b>${s.name}</b><span class="lx-smeta"><span>${ic('clock', 14)}${s.min} min</span><span class="lx-price">${s.was ? `<s>${money(s.was)}</s>` : ''}${money(s.price)}</span></span>${o.wide && s.desc ? `<span class="lx-sdesc">${s.desc}</span>` : ''}</span></article>`;
}

// Stylised map (no external tiles): streets, a park and a pin.
const lxMap = (label = 'Downtown') => `<div class="lx-map" aria-label="Map showing ${esc(label)}"><svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="600" height="260" class="m-bg"/><path class="m-park" d="M380 20h150v90H380z"/><path class="m-water" d="M0 210c90-30 180 20 300-10s220-40 300-20v80H0z"/>
  <g class="m-rd"><path d="M-10 70h620M-10 150h620M90-10v280M250-10v280M440-10v280"/><path class="m-main" d="M-10 110L610 40M160 270L330-10"/></g>
  <g class="m-blk">${[[20, 85, 55, 50], [110, 80, 120, 55], [270, 85, 150, 50], [460, 125, 120, 15], [20, 165, 55, 30], [270, 160, 150, 30]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`).join('')}</g></svg>
  <span class="lx-pin"><i>${ic('pin', 18)}</i><b>${esc(label)}</b></span></div>`;

// Salon switcher in the top-bar eyebrow (same as Home): pin · DOWNTOWN ▾ → Choose salon
const salonCrumb = (pre = '') => () => `<button class="crumb-loc" data-go="c10" aria-label="Change salon, current ${salon().name}">${ic('pin', 13)}${pre ? `<i>${pre}</i>` : ""}${salon().name}<span class="hm3-chev">${ic('right', 12)}</span></button>`;

// Sticky book bar: slides in once the hero's buttons scroll out of view, so price + main action stay in reach at the end of a long page.
const lxBar = (label, price, sub, cta) => `<div class="lx-bar2" aria-hidden="true"><div class="lx-b2in"><div class="lx-b2t"><small>${label}</small><b>${price}</b>${sub ? `<span>${sub}</span>` : ''}</div>${cta}</div></div>`;
function lxBarMount() {
  const bar = document.querySelector('.view .lx-bar2'), anchor = document.querySelector('.view .lx-hact, .view .lxp-info .btn.grow');
  if (!bar || !anchor || !('IntersectionObserver' in window)) return;
  // phone: dock next to the floating tab bar (outside the scrolling view, whose entrance animation would trap a fixed child)
  const tabs = document.querySelector('.shell .tabs');
  if (tabs && getComputedStyle(tabs).display !== 'none') { tabs.parentElement.appendChild(bar); bar.classList.add('dock'); if (!document.querySelector('.view .btn.full:not(.lx-bar2 *), .view .lx-endcta')) document.getElementById('view')?.classList.add('has-bar'); }
  // appear as soon as the reader starts scrolling (like Airbnb / Fresha detail pages), hide again back at the top
  const v = document.getElementById('view'); let on = false, endSeen = false;
  // hide again when the page's own main button is on screen (top hero buttons, or the same action at the end of the page) — never show two
  const ends = [...v.querySelectorAll('.btn.full, .lx-endcta'), anchor].filter(b => b && !bar.contains(b)); // the hero's own Book button counts too: on open Duo it can stay on screen beside the bar
  const set = () => { const n = v.scrollTop > 60 && !endSeen; if (n !== on) { on = n; bar.classList.toggle('on', on); bar.setAttribute('aria-hidden', !on); } };
  if (ends.length) { const io = new IntersectionObserver(es => { endSeen = es.some(e => e.isIntersecting) || ends.some(b => { const r = b.getBoundingClientRect(), vr = v.getBoundingClientRect(); return r.top < vr.bottom - 90 && r.bottom > vr.top; }); set(); }, { root: v, threshold: 0.4 }); ends.forEach(b => io.observe(b)); }
  v.addEventListener('scroll', set, { passive: true }); set();
}

// Phone: steps with a summary aside (booking, bag, checkout) keep their main button reachable.
// A frosted bar with the total + the same action docks above the tab bar whenever the aside's own button is off screen.
function ctaDock() {
  document.querySelectorAll('.cta-dock').forEach(b => b.remove()); window._ctaIO && window._ctaIO.disconnect();
  const v = document.getElementById('view'), tabs = document.querySelector('.shell .tabs');
  const real = document.querySelector('.view aside.side #cta');
  // iPad portrait hides the tab bar during the booking steps: the bar is then the only button on the page
  const solo = !!document.querySelector('.shell .bk-steps') && innerWidth >= 700 && innerWidth <= 900;
  // folded Duo has its menu on the side, so the bar docks to the bottom of the page column instead of above a tab bar
  const fold = document.querySelector('.dshell:not(.dtwo)>.main'), host = fold || (tabs && (solo || getComputedStyle(tabs).display !== 'none') ? tabs.parentElement : null);
  if (!v || !host || !real || document.querySelector('.lx-bar2.dock:not(.cta-dock)')) { v && v.classList.remove('has-cta'); return; }
  const tot = real.closest('aside').querySelector('.bk-tot .tot'), [l, r] = tot ? tot.children : [];
  const label = (real.textContent || '').split(' · ')[0].trim();
  const bar = document.createElement('div');
  bar.className = 'lx-bar2 dock cta-dock' + (tot ? '' : ' solo');
  bar.innerHTML = `<div class="lx-b2in"><div class="lx-b2t"><small>${l ? l.textContent : 'Total'}</small><b>${r ? r.textContent : ''}</b></div><button class="btn"${real.disabled ? ' disabled' : ''}>${label}${ic('arrow', 18)}</button></div>`;
  bar.querySelector('button').onclick = () => real.click();
  host.appendChild(bar);
  const bb = bar.querySelector('button');
  new MutationObserver(() => { bb.disabled = real.disabled; if (real.querySelector('.spin')) bb.innerHTML = real.innerHTML; }).observe(real, { attributes: true, childList: true }); // keep both buttons in step
  const show = on => { bar.classList.toggle('on', on); bar.setAttribute('aria-hidden', !on); };
  if ('IntersectionObserver' in window) {
    const io = window._ctaIO = new IntersectionObserver(([e]) => show(e.intersectionRatio < .98), { root: v, rootMargin: fold ? '0px 0px -20px 0px' : document.body.classList.contains('tland') ? (document.documentElement.classList.contains('mb') ? '0px 0px -16px 0px' : '0px 0px -100px 0px') : '0px 0px -124px 0px', threshold: [0, .98, 1] });
    io.observe(real);
  } else show(true);
}

// any picture that fails to load (or has no source) falls back to the branded default
document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && !t.dataset.fb && typeof PH_DEF !== 'undefined') { t.dataset.fb = 1; t.src = PH_DEF; } }, true);

// ===== Voucher picker: a compact row on the page + a bottom sheet with colourful tickets =====
const VC_CTX = {
  book: { get: () => S.book.voucher, set: c => { S.book.voucher = c; }, list: () => D.vouchers.filter(v => !v.shopOnly && (!v.offer || v.code === S.book.voucher)), save: () => bookTotals().disc },
  shop: { get: () => S.shopVoucher, set: c => { S.shopVoucher = c; }, list: () => D.vouchers.filter(v => ['SHOP5', 'WELCOME10', 'BDAY15'].includes(v.code)), save: () => bagTotals().disc }
};
const VC_THEMES = ['rose', 'plum', 'champ', 'sage'];
const vcBig = v => v.pct ? v.pct + '%' : '$' + v.amt;
function vcTicket(v, i, on, ctx) {
  return `<button class="vt vt-${VC_THEMES[i % VC_THEMES.length]}${on ? ' on' : ''}" data-act="vcPick:${ctx}:${v.code}" aria-pressed="${on}">
    <span class="vt-stub"><b>${vcBig(v)}</b><small>off</small></span>
    <span class="vt-b"><b>${v.title}</b><span class="vt-meta"><span class="vt-code">${v.code}</span><small>${v.exp.replace(/^(Expires|Valid until) /, "Until ")}</small></span></span>
    <span class="vt-ck">${ic('check', 13)}</span></button>`;
}
function vcRow(ctx) {
  const c = VC_CTX[ctx], code = c.get(), list = c.list(), v = D.vouchers.find(x => x.code === code), n = list.length;
  if (v) {
    const i = Math.max(0, list.findIndex(x => x.code === code));
    const off = c.save(); // applied: a green "Voucher applied" bar, then what it is and what it takes off (Triet 28 Dec)
    return `<div class="vcx on" role="group" aria-label="Voucher ${v.code} applied"><div class="vcx-bar"><span class="vcx-ok"><i>${ic('check', 12)}</i><span><span class="vcx-w">Voucher </span>applied</span></span><button data-act="vcOpen:${ctx}" aria-haspopup="dialog" aria-label="Change voucher">Change</button><button data-act="vcDrop:${ctx}" aria-label="Remove voucher ${v.code}">Remove</button></div>
      <div class="vcx-main"><span class="vcx-stub vt-${VC_THEMES[i % VC_THEMES.length]}"><b>${vcBig(v)}</b><small>off</small></span><span class="vcx-t"><b>${v.title}</b><span class="vt-code">${v.code}</span></span>${off > 0 ? `<span class="vcx-amt"><b>−${money(off)}</b><small>You save</small></span>` : ''}</div></div>`;
  }
  return `<button class="vcx" data-act="vcOpen:${ctx}" aria-haspopup="dialog"><span class="vcx-ic">${ic('ticket', 22)}</span><span class="vcx-t"><b>Add a voucher</b><small>${n} available for you</small></span><span class="vcx-go">Choose ${ic('right', 14)}</span></button>`;
}
function vcSheet(ctx) {
  const c = VC_CTX[ctx], code = c.get();
  return `<div class="sh-ov" data-act="vcClose" aria-hidden="true"></div>
  <div class="sh-sheet vc-sheet" role="dialog" aria-modal="true" aria-labelledby="vc-t">
    <span class="sh-grab" aria-hidden="true"></span>
    <div class="between"><h2 id="vc-t" class="sh-t">Your vouchers</h2><button class="sh-x" data-act="vcClose" aria-label="Close">${ic('x', 18)}</button></div>
    <label class="vc-in">${ic('tag', 18)}<input id="vc-code" placeholder="Have a code? Enter it here" aria-label="Voucher code" aria-describedby="vc-err" autocapitalize="characters" autocomplete="off"><button type="button" data-act="vcApply:${ctx}">Apply</button></label>
    <p class="vc-err" id="vc-err" role="alert" hidden>${ic('alert', 16)}<span></span></p>
    <p class="vt-note">One voucher per ${ctx === 'shop' ? 'order' : 'booking'}.${ctx === 'book' ? ' Points can be combined with a voucher.' : ''}</p>
    <div class="vt-list">${c.list().map((v, i) => vcTicket(v, i, v.code === code, ctx)).join('')}</div>
    ${code ? `<button class="btn full" data-act="vcClose">Use ${code}</button>` : `<button class="btn quiet full" data-act="vcClose">Close</button>`}
  </div>`;
}
ACT.vcOpen = ctx => { S.vcSheet = ctx; rerender(); };
ACT.vcDrop = ctx => { const code = VC_CTX[ctx].get(); VC_CTX[ctx].set(null); rerender(); toast('Voucher removed', `${code} is still in your wallet`, 'tag'); };
ACT.vcClose = () => { S.vcSheet = null; rerender(); };
// pick in place: no full re-render, so the sheet doesn't replay its slide-in or jump; the page behind refreshes on close
ACT.vcPick = a => {
  const [ctx, code] = a.split(':'), c = VC_CTX[ctx]; c.set(c.get() === code ? null : code);
  const cur = c.get(), sh = document.querySelector('.vc-sheet');
  if (!sh) return rerender();
  sh.querySelectorAll('.vt').forEach(b => { const on = !!cur && b.dataset.act === `vcPick:${ctx}:${cur}`; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const btn = sh.querySelector('.btn.full');
  if (btn) { btn.className = cur ? 'btn full' : 'btn ghost full'; btn.textContent = cur ? `Use ${cur}` : 'Close'; }
};
// Typed codes: the answer shows right under the field, inside the sheet (a toast behind the sheet looked like nothing happened) (Triet 28 Dec)
const vcErr = (code, ctx) => { const v = D.vouchers.find(x => x.code === code);
  if (!code) return 'Enter your code first.';
  if (!v) return `We can't find “${code}”. Check the spelling or pick a voucher below.`;
  if (ctx === 'book' && v.shopOnly) return `${code} only works on shop orders.`;
  if (ctx === 'shop' && !VC_CTX.shop.list().includes(v)) return `${code} only works on salon bookings.`;
  return ''; };
const vcSay = msg => { const box = document.querySelector('.vc-sheet .vc-in'), p = document.getElementById('vc-err'), i = document.getElementById('vc-code'); if (!box || !p) return;
  box.classList.toggle('bad', !!msg); p.hidden = !msg; p.lastElementChild.textContent = msg; i.setAttribute('aria-invalid', !!msg); };
ACT.vcApply = ctx => { const i = document.getElementById('vc-code'), code = (i.value || '').trim().toUpperCase(), msg = vcErr(code, ctx);
  if (msg) { vcSay(msg); i.focus({ preventScroll: true }); return; }
  VC_CTX[ctx].set(code); S.vcSheet = null; rerender(); toast('Voucher applied', `${code} · you save ${money(VC_CTX[ctx].save())}`, 'check'); };
document.addEventListener('input', e => { if (e.target.id === 'vc-code') vcSay(''); });
document.addEventListener('keydown', e => { if (e.target.id === 'vc-code' && e.key === 'Enter') { e.preventDefault(); e.target.closest('.vc-in').querySelector('button').click(); } });

// ===== One date picker for the whole app: a bottom sheet with the iOS-style wheel (same as Personal info → Date of birth) =====
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const fmtDay = v => { const [d, m, y] = (v || '').split(' '); const i = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(m); if (i < 0) return v; return `${DOW[new Date(+y, i, +d).getDay()]}, ${+d} ${m} ${y}`; };
function dateSheet(o) {
  const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], [a, b] = o.years;
  const [d, m, y] = (o.value || `1 ${MO[0]} ${Math.round((a + b) / 2)}`).split(' ');
  const sc = dialog(`<div class="sh-grab"></div><header class="sh-h"><h2>${o.t}</h2><button class="sh-x" data-close aria-label="Close">${ic('x', 18)}</button></header>
    <div class="wh" role="group" aria-label="${o.t}">${whCol('d', Array.from({ length: 31 }, (_, i) => String(i + 1)), d)}${whCol('m', MO, m)}${whCol('y', Array.from({ length: b - a + 1 }, (_, i) => String(a + i)), y)}<i class="wh-band"></i></div>
    ${o.note ? `<p class="sh-note">${o.note}</p>` : ''}<button class="btn full" data-ds>${o.cta || 'Save'}</button>`);
  sc.classList.add('sheet'); whMount(sc);
  sc.querySelector('[data-ds]').addEventListener('click', () => { const g = k => sc.querySelector(`.wh-c[data-k="${k}"] .wh-i.on`).textContent; const v = `${g('d')} ${g('m')} ${g('y')}`; sc.remove(); o.onSave(v); });
}
// a form field that opens the date sheet: <button> shows the value, a hidden input keeps it for forms
const dateField = (label, id, value, o = {}) => `<div class="field"><label for="${id}-b">${label}</label><button type="button" class="inp dsel${value ? '' : ' empty'}" id="${id}-b" data-act="dsel:${id}" data-t="${esc(o.t || label)}" data-y="${o.years.join('-')}" data-n="${esc(o.note || '')}"><span class="dsel-v">${value ? fmtDay(value) : (o.ph || 'Select a date')}</span>${ic('cal', 18)}</button><input type="hidden" id="${id}" value="${esc(value || '')}">${o.hint ? `<span class="hint">${o.hint}</span>` : ''}</div>`;
ACT.dsel = (id, el) => {
  const h = document.getElementById(id), [a, b] = el.dataset.y.split('-').map(Number);
  dateSheet({ t: el.dataset.t, value: h.value, years: [a, b], note: el.dataset.n, onSave: v => { h.value = v; el.classList.remove('empty'); el.querySelector('.dsel-v').textContent = fmtDay(v); h.dispatchEvent(new Event('input', { bubbles: true })); } });
};

// ===== Glass header (iOS style): the page scrolls under the header; the header is clear at the top and turns frosted once content passes beneath =====
function glassHeader() {
  const m = document.querySelector('.main'), tp = m && m.querySelector(':scope>.top'), v = document.getElementById('view');
  if (!tp || !v) return;
  m.classList.add('gh');
  if (!v.dataset.pt) v.dataset.pt = parseFloat(getComputedStyle(v).paddingTop) || 0;
  // the page starts the same distance under the header's lowest button or title on every screen: 24px on Duo (the same as above the header), 16px on phone, 20px on iPad. Rects are in screen px, padding is in page px, hence the zoom
  const gap = () => document.body.matches('.duo') ? 24 : document.body.matches('.cmp') ? 16 : 20;
  const fit = () => { const h = tp.offsetHeight, t0 = tp.getBoundingClientRect().top;
    const low = Math.max(0, ...[...tp.querySelectorAll('*')].filter(e => e.matches('button,a,input') || (!e.closest('svg') && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))).map(e => e.getBoundingClientRect()).filter(r => r.width && r.height).map(r => r.bottom - t0)); m.style.setProperty('--hh', h + 'px'); v.style.paddingTop = (low ? low / (tp.currentCSSZoom || 1) + gap() : h + +v.dataset.pt) + 'px'; v.style.scrollPaddingTop = h + 'px'; m.style.setProperty('--vt', v.style.paddingTop); };
  fit(); if (!tp._ro) { tp._ro = new ResizeObserver(fit); tp._ro.observe(tp); }
  const on = () => { const h = m.querySelector(':scope>.top'); if (h) headScroll(h, v, m); };
  on(); if (!v._gh) { v._gh = 1; v.addEventListener('scroll', on, { passive: true, capture: true }); } // once per page, not once per redraw
}
