// UI primitives + screen registry
const SC = {}, ORDER = [], ACT = {};
S.cur = { svc: 'col', staff: 'er', prod: 'sh', offer: 'o1', voucher: 'WELCOME10', reward: 'r1', gift: 0, order: 'ORD-003' };
function screen(id, g, n, def) { SC[id] = Object.assign({ id, g, n, layout: 'shell' }, def); ORDER.push(id); }

const at = o => Object.entries(o || {}).map(([k, v]) => v == null || v === false ? '' : ` ${k}="${esc(v)}"`).join('');
function btn(label, o = {}) {
  const cls = ['btn', o.k, o.sm && 'sm', o.full && 'full', o.cls].filter(Boolean).join(' ');
  return `<button class="${cls}"${at({ 'data-go': o.go, 'data-act': o.act, 'data-set': o.set, id: o.id, disabled: o.dis ? 'disabled' : null, 'aria-label': o.aria })}>${o.ic ? ic(o.ic, 18) : ''}${label}${o.ar ? ic('arrow', 18) : ''}</button>`;
}
const ibtn = (icn, o = {}) => `<button class="ibtn"${at({ 'data-go': o.go, 'data-act': o.act, 'aria-label': o.aria || icn })}>${ic(icn)}${o.dot ? '<i class="dot"></i>' : ''}</button>`;
const tag = (t, k = '') => `<span class="tag ${k}">${t}</span>`;
const stars = (r, n) => `<span class="stars"><svg viewBox="0 0 24 24">${ICONS.star}</svg>${r}${n != null ? `<span class="mut" style="font-weight:500">(${n})</span>` : ''}</span>`;
const sech = (t, go, lbl = 'See all', sub = '') => `<div class="sech"><div class="col" style="gap:2px"><h2>${t}</h2>${sub ? `<p class="mut sm">${sub}</p>` : ''}</div>${go ? `<button class="see" data-go="${go}">${lbl}${ic('right', 16)}</button>` : ''}</div>`;
function chips(list, key, def) {
  const cur = S.filter[key] ?? def ?? list[0];
  return `<div class="chips" role="tablist">${list.map(x => `<button class="chip${x === cur ? ' on' : ''}" role="tab" aria-selected="${x === cur}" data-act="filter:${key}:${x}">${x}</button>`).join('')}</div>`;
}
function seg(list, key, def) {
  const cur = S.tab[key] ?? def ?? list[0];
  return `<div class="seg" role="tablist">${list.map(x => `<button class="${x === cur ? 'on' : ''}" role="tab" aria-selected="${x === cur}" data-act="tab:${key}:${x}">${x}</button>`).join('')}</div>`;
}
const curF = (k, d) => S.filter[k] ?? d;
const curT = (k, d) => S.tab[k] ?? d;
const li = (icn, t, sub, right = ic('right', 18), o = {}) => `<${o.go || o.act ? 'button' : 'div'} class="li"${at({ 'data-go': o.go, 'data-act': o.act, 'data-set': o.set })}>${icn ? (icn.startsWith('<') ? icn : `<span class="ico ${o.tone || ''}">${ic(icn)}</span>`) : ''}<span class="t"><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</span>${right || ''}</${o.go || o.act ? 'button' : 'div'}>`;
const av = (s, size = 48) => `<span class="av" style="width:${size}px;height:${size}px">${ART.portrait(s.p)}</span>`;
const field = (label, val = '', o = {}) => `<div class="field"><label for="${o.id}">${label}</label>${o.pre ? `<div class="pre"><span>${o.pre}</span><input class="inp" id="${o.id}" type="${o.type || 'text'}" value="${esc(val)}" placeholder="${esc(o.ph || '')}"${o.ac ? ` autocomplete="${o.ac}"` : ''}></div>` : o.area ? `<textarea class="inp" id="${o.id}" placeholder="${esc(o.ph || '')}" maxlength="${o.max || 500}">${esc(val)}</textarea>` : `<input class="inp" id="${o.id}" type="${o.type || 'text'}" value="${esc(val)}" placeholder="${esc(o.ph || '')}"${o.ac ? ` autocomplete="${o.ac}"` : ''}>`}${o.hint ? `<span class="hint">${o.hint}</span>` : ''}</div>`;
const sw = (id, on, label) => `<label class="sw"><input type="checkbox" id="${id}" ${on ? 'checked' : ''} aria-label="${esc(label || id)}"><i></i></label>`;
const opt = (on, title, sub, act, right = '') => `<button class="opt${on ? ' on' : ''}" data-act="${act}" aria-pressed="${!!on}"><span class="rd"></span><span class="t" style="flex:1;display:grid;gap:2px"><b>${title}</b>${sub ? `<span class="mut sm">${sub}</span>` : ''}</span>${right}</button>`;
const pr = (l, r, cls = '') => `<div class="pr ${cls}"><span>${l}</span><span class="${String(r).startsWith('–') ? 'neg' : ''}">${r}</span></div>`;
const check = (id, on, label) => `<label class="check"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}><span>${label}</span></label>`;

function svcCard(s, o = {}) {
  return `<article class="card flat hov" style="padding:0;overflow:hidden;display:grid" data-go="${s.id === 'combo' ? 'c15' : 'c14'}" data-set="svc=${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}">
  <span class="art" style="border-radius:0;height:${o.h || 140}px">${ART.service(s.cat)}</span>
  <div style="padding:16px 18px;display:grid;gap:6px"><div class="between"><span class="tag">${s.cat}</span>${stars(s.rate, s.n)}</div><h3>${s.name}</h3>
  <div class="between"><span class="mut sm">${ic('clock', 15)} ${s.min} min</span><b style="font-size:17px">${s.was ? `<s class="mut sm" style="font-weight:500">${money(s.was)}</s> ` : ''}${money(s.price)}</b></div></div></article>`;
}
function svcRow(s) {
  return `<button class="li" data-go="${s.id === 'combo' ? 'c15' : 'c14'}" data-set="svc=${s.id}"><span class="art" style="width:76px;height:64px;flex:none">${ART.service(s.cat)}</span><span class="t"><b style="font-size:16px">${s.name}</b><span>${s.cat} · ${s.min} min · ★ ${s.rate} (${s.n})</span></span><b style="font-size:16px">${money(s.price)}</b>${ic('right', 18)}</button>`;
}
function staffCard(s, o = {}) {
  return `<article class="card flat hov" style="display:grid;gap:12px;justify-items:start" data-go="c17" data-set="staff=${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}">${av(s, o.size || 64)}<div><h3>${s.name}</h3><p class="mut sm">${s.role}</p></div>${stars(s.rate, s.n)}<span class="tag ok">Next ${s.next}</span></article>`;
}
function prodCard(p) {
  return `<article class="prod" data-go="c38" data-set="prod=${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}"><span class="art">${ART.product(p.kind)}<button class="add" data-act="add:${p.id}" aria-label="Add ${esc(p.name)} to bag">${ic('plus', 18)}</button></span><div style="display:grid;gap:2px"><b>${p.name}</b><span class="mut sm">${p.size} · ★ ${p.rate}</span><b style="font-size:16px">${money(p.price)}</b></div></article>`;
}
function vch(v, go = 'c55') {
  return `<button class="vch hov" data-go="${go}" data-set="voucher=${v.code}" style="text-align:left"><span class="l">${v.val.replace(' off', '<br><small style="font-size:13px;font-family:var(--sans)">off</small>')}</span><span class="r"><b>${v.title}</b><span class="mut sm">${v.code}</span><span class="xs mut">${v.exp}</span></span></button>`;
}
const empty = (icn, t, d, cta = '') => `<div class="empty"><span class="ico rose" style="width:72px;height:72px;border-radius:24px">${ic(icn, 30)}</span><h3>${t}</h3><p class="mut" style="max-width:40ch">${d}</p>${cta}</div>`;
const note = (t, icn = 'info') => `<p class="row sm mut" style="align-items:flex-start;gap:10px">${ic(icn, 18)}<span>${t}</span></p>`;

function toast(t, d = '', icn = 'check') {
  const el = document.createElement('div');
  el.className = 'toast'; el.setAttribute('role', 'status');
  el.innerHTML = `<span class="ico">${ic(icn, 18)}</span><span><b>${esc(t)}</b>${d ? `<br><span style="opacity:.75">${esc(d)}</span>` : ''}</span>`;
  document.getElementById('toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 2600);
}
function dialog(html) {
  const s = document.createElement('div');
  s.className = 'scrim'; s.innerHTML = `<div class="dlg" role="dialog" aria-modal="true">${html}</div>`;
  s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-close]')) s.remove(); });
  document.body.appendChild(s);
  s.querySelector('button')?.focus();
  return s;
}
function confetti(host) {
  const c = document.createElement('div'); c.className = 'conf';
  const cols = ['#D6377A', '#7BB441', '#F7C9D9', '#C9A27C', '#B4245F'];
  c.innerHTML = Array.from({ length: 40 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % 5]};animation-delay:${Math.random() * .6}s;animation-duration:${2 + Math.random() * 1.5}s"></i>`).join('');
  (host || document.body).appendChild(c); setTimeout(() => c.remove(), 4000);
}
function countUp(el, to, ms = 1000) {
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / ms); el.textContent = Math.round(to * (1 - (1 - k) ** 3)).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
// booking maths
function bookTotals() {
  const items = S.book.items.map(svc);
  const sub = items.reduce((a, s) => a + s.price, 0);
  const min = items.reduce((a, s) => a + s.min, 0);
  let disc = 0;
  const v = D.vouchers.find(x => x.code === S.book.voucher);
  if (v) disc += v.pct ? Math.round(sub * v.pct) / 100 : Math.min(v.amt, sub);
  if (S.book.usePoints) disc += 10;
  disc = Math.min(disc, sub);
  const tax = Math.round((sub - disc) * TAX * 100) / 100;
  return { items, sub, min, disc, tax, total: sub - disc + tax };
}
function bagTotals() {
  const rows = Object.entries(S.bag).filter(([, q]) => q > 0).map(([id, q]) => ({ p: prd(id), q }));
  const sub = rows.reduce((a, r) => a + r.p.price * r.q, 0);
  const ship = S.mode === 'pickup' ? 0 : S.ship === 'exp' ? 12 : 0;
  const v = D.vouchers.find(x => x.code === S.shopVoucher);
  const disc = v ? (v.pct ? Math.round(sub * v.pct) / 100 : Math.min(v.amt, sub)) : 0;
  const tax = Math.round((sub - disc + ship) * TAX * 100) / 100;
  const count = rows.reduce((a, r) => a + r.q, 0);
  return { rows, sub, ship, disc, tax, total: sub - disc + ship + tax, count, pts: Math.floor((sub - disc) / 10) };
}
const dayName = d => ['Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'][(d - 1) % 7]; // 1 Apr 2026 is a Wednesday
const when = () => `${dayName(S.book.day)}, ${S.book.day} Apr · ${S.book.time}`;
