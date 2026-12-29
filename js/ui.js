// UI primitives + screen registry
const SC = {}, ORDER = [], ACT = {};
S.cur = { svc: 'col', staff: 'er', prod: 'sh', offer: 'o1', voucher: 'WELCOME10', reward: 'r1', gift: 0, order: 'ORD-003' };
function screen(id, g, n, def) { SC[id] = Object.assign({ id, g, n, layout: 'shell' }, def); ORDER.push(id); }

const at = o => Object.entries(o || {}).map(([k, v]) => v == null || v === false ? '' : ` ${k}="${esc(v)}"`).join('');
function btn(label, o = {}) {
  const cls = ['btn', o.k, o.sm && 'sm', o.full && 'full', o.cls].filter(Boolean).join(' ');
  return `<button class="${cls}"${at({ 'data-go': o.go, 'data-act': o.act, 'data-set': o.set, id: o.id, disabled: o.dis ? 'disabled' : null, 'aria-label': o.aria })}>${o.ic ? ic(o.ic, 18) : ''}${label}${o.ar ? ic('arrow', 18) : ''}</button>`;
}
// Directions open Google Maps over the whole device screen, the way a phone switches to its maps app (Triet 28 Dec).
// claude.ai does not let a page frame another site, so the artifact shows a drawn map in the same full-screen view.
const MAP_LIVE = /(^|\.)(github\.io|vercel\.app|localhost)$/.test(location.hostname);
const mapEmbed = (addr, mode) => `https://www.google.com/maps?saddr=${encodeURIComponent('Burrard Station, Vancouver, BC')}&daddr=${encodeURIComponent(addr + ', BC, Canada')}&dirflg=${{ Walk: 'w', Bike: 'b', Drive: 'd' }[mode]}&output=embed`;
const mapSal = addr => (D.salons.find(x => x.addr === addr) || D.salons[0]).id;
const mapA = (addr, html) => html.replace(/ data-(act|go)="[^"]*"/, '').replace(/^<button/, `<button data-act="maps:${mapSal(addr)}" aria-label="Directions to ${addr}"`);
const ibtn = (icn, o = {}) => `<button class="ibtn"${at({ 'data-go': o.go, 'data-act': o.act, 'aria-label': o.aria || icn })}>${ic(icn)}${o.dot ? '<i class="dot"></i>' : ''}</button>`;
const tag = (t, k = '') => `<span class="tag ${k}">${t}</span>`;
const stars = (r, n) => `<span class="stars"><svg viewBox="0 0 256 256">${ICONS.starf}</svg>${r}${n != null ? `<span class="mut" style="font-weight:500">(${n})</span>` : ''}</span>`;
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
// Default avatar colours when there is no photo: one soft tone per person, picked from their name
const AV_TONES = [['#E6F2E8', '#3E7A3F', '#CFE5D2'], ['#FBE6EF', '#B23A69', '#F3CCDC'], ['#FBF1D9', '#8C6614', '#EEDDB0'], ['#E4EEF7', '#2F6389', '#CADCEC'], ['#EFE7F5', '#6A4B8C', '#DDCFEA']];
const avTone = name => AV_TONES[[...String(name)].reduce((a, c) => a + c.charCodeAt(0), 0) % AV_TONES.length];
const avToneStyle = name => { const [bg, fg, ring] = avTone(name); return `--av-bg:${bg};--av-fg:${fg};--av-ring:${ring}`; };
const av = (s, size = 48) => `<span class="av" style="width:${size}px;height:${size}px">${ART.portrait(s.p)}</span>`;
const field = (label, val = '', o = {}) => `<div class="field"><label for="${o.id}">${label}</label>${o.pre ? `<div class="pre"><span>${o.pre}</span><input class="inp" id="${o.id}" type="${o.type || 'text'}" value="${esc(val)}" placeholder="${esc(o.ph || '')}"${o.ac ? ` autocomplete="${o.ac}"` : ''}></div>` : o.area ? `<textarea class="inp" id="${o.id}" placeholder="${esc(o.ph || '')}" maxlength="${o.max || 500}">${esc(val)}</textarea>` : `<input class="inp" id="${o.id}" type="${o.type || 'text'}" value="${esc(val)}" placeholder="${esc(o.ph || '')}"${o.ac ? ` autocomplete="${o.ac}"` : ''}>`}${o.hint ? `<span class="hint">${o.hint}</span>` : ''}</div>`;
const sw = (id, on, label) => `<label class="sw"><input type="checkbox" id="${id}" ${on ? 'checked' : ''} aria-label="${esc(label || id)}"><i></i></label>`;
const opt = (on, title, sub, act, right = '') => `<button class="opt${on ? ' on' : ''}" data-act="${act}" aria-pressed="${!!on}"><span class="rd"></span><span class="t" style="flex:1;display:grid;gap:2px"><b>${title}</b>${sub ? `<span class="mut sm">${sub}</span>` : ''}</span>${right}</button>`;
const pr = (l, r, cls = '') => `<div class="pr ${cls}"><span>${l}</span><span class="${String(r).startsWith('–') ? 'neg' : ''}">${r}</span></div>`;
const check = (id, on, label) => `<label class="check"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}><span>${label}</span></label>`;

function svcCard(s, o = {}) {
  return `<article class="card flat hov" style="padding:0;overflow:hidden;display:grid" data-go="${s.id === 'combo' ? 'c15' : 'c14'}" data-set="svc=${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}">
  <span class="art" style="border-radius:0;height:${o.h || 140}px">${ART.service(s.cat)}</span>
  <div class="svc-b" style="padding:16px;display:grid;gap:8px"><div class="between svc-m"><span class="tag">${s.cat}</span>${stars(s.rate, s.n)}</div><h3>${s.name}</h3>
  <div class="between"><span class="mut sm">${ic('clock', 15)} ${s.min} min</span><b style="font-size:17px">${s.was ? `<s class="mut sm" style="font-weight:500">${money(s.was)}</s> ` : ''}${money(s.price)}</b></div></div></article>`;
}
function svcRow(s) {
  return `<button class="li v" data-go="${s.id === 'combo' ? 'c15' : 'c14'}" data-set="svc=${s.id}"><span class="art" style="width:76px;height:64px;flex:none">${ART.service(s.cat)}</span><span class="t"><b style="font-size:16px">${s.name}</b><span><i class="mx">${s.cat} · </i>${s.min} min · ★ ${s.rate}<i class="mo"> (${s.n})</i></span></span><b class="vp" style="font-size:16px">${money(s.price)}</b>${ic('right', 18)}</button>`;
}
function staffCard(s, o = {}) {
  // portrait-led card: photo fills the card, name and role on a soft fade, rating and next slot as glass chips
  const nx = String(s.next).replace(/^Next\s+/i, '');
  return `<article class="tm-card" data-go="c17" data-set="staff=${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}, ${esc(s.role)}, next available ${esc(nx)}">
  <span class="tm-ph" aria-hidden="true">${ART.portrait(s.p)}</span>
  <span class="tm-rt">${ic('star', 13)}${s.rate}</span>
  <span class="tm-b"><b>${s.name}</b><span>${s.role}</span><span class="tm-nx"><i></i>${nx}</span></span></article>`;
}
function prodCard(p) {
  return `<article class="prod" data-go="c38" data-set="prod=${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}"><span class="art">${ART.product(p.kind)}<button class="add" data-act="add:${p.id}" aria-label="Add ${esc(p.name)} to bag">${ic('plus', 18)}</button></span><div style="display:grid;gap:2px"><b>${p.name}</b><span class="mut sm">${p.size} · ★ ${p.rate}</span><b style="font-size:16px">${money(p.price)}</b></div></article>`;
}
function vch(v, go = 'c55') {
  return `<button class="vch hov" data-go="${go}" data-set="voucher=${v.code}" style="text-align:left"><span class="l">${v.val.replace(' off', '<br><small style="font-size:13px;font-family:var(--sans)">off</small>')}</span><span class="r"><b>${v.title}</b><span class="mut sm">${v.code}</span><span class="xs mut">${v.exp}</span></span></button>`;
}
// Empty-state illustrations: thin line art, white fills, a filled badge and a few confetti dots
const ES_BADGE = {
  plus: '<path d="M88 20v10M83 25h10"/>',
  lock: '<rect x="83.5" y="24" width="9" height="7" rx="1.6" fill="#fff" stroke="none"/><path d="M85.6 24v-2.2a2.4 2.4 0 0 1 4.8 0V24"/>',
  check: '<path d="M83.5 25.5l3 3 5.5-6"/>',
  clock: '<circle cx="88" cy="25" r="5"/><path d="M88 22.2v3l2 1.4"/>',
  search: '<circle cx="87" cy="24" r="3.6"/><path d="M89.7 26.7l2.8 2.8"/>',
  bang: '<path d="M88 19.5v6.5"/><circle cx="88" cy="30" r=".7" fill="#fff"/>',
  wifi: '<path d="M82.5 24a8 8 0 0 1 11 0M85 27a4.2 4.2 0 0 1 6 0"/><circle cx="88" cy="29.8" r=".7" fill="#fff"/><path d="M83 20l10 11"/>',
  pin: '<path d="M88 31s-4.5-4.4-4.5-7.6a4.5 4.5 0 0 1 9 0c0 3.2-4.5 7.6-4.5 7.6z"/><circle cx="88" cy="23.4" r="1.4"/>',
  heart: '<path d="M88 29.5s-5-3-5-6.4a2.6 2.6 0 0 1 5-1 2.6 2.6 0 0 1 5 1c0 3.4-5 6.4-5 6.4z"/>'
};
const ES_ART = {
  trash: ['bang', `<path d="M40 40h40l-3.6 34.5a4 4 0 0 1-4 3.5H47.6a4 4 0 0 1-4-3.5z" class="f"/><rect x="34" y="32" width="52" height="9" rx="3" class="s"/><path d="M51 32v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M52 49v20M60 49v20M68 49v20" class="l"/>`],
  signout: ['check', `<rect x="32" y="26" width="38" height="54" rx="6" class="f"/><rect x="38" y="32" width="26" height="42" rx="3" class="s"/><circle cx="59" cy="54" r="1.6"/><path d="M62 54h26M80 46l8 8-8 8" class="l"/>`],
  home: ['bang', `<path d="M30 52L58 30l28 22" /><path d="M36 48v28h44V48" class="f"/><rect x="51" y="58" width="14" height="18" rx="2" class="s"/><path d="M42 56h6M68 56h6" class="l"/>`],
  card: ['lock', `<rect x="24" y="34" width="66" height="42" rx="7" class="f"/><rect x="24.8" y="44" width="64.4" height="8" class="s" stroke="none"/><path d="M24 44h66M24 52h66"/><rect x="31" y="58" width="11" height="8" rx="2" class="l"/><path d="M50 66h14M70 66h10" class="l"/>`],
  booked: ['check', `<rect x="30" y="28" width="56" height="50" rx="7" class="f"/><path d="M30 43h56"/><rect x="30.8" y="28.8" width="54.4" height="14" rx="6.4" class="s" stroke="none"/><path d="M42 23v10M74 23v10"/>
    ${[0, 1, 2, 3].map(c => [0, 1].map(r => `<rect x="${38 + c * 11}" y="${50 + r * 11}" width="7" height="7" rx="2" class="${c === 1 && r === 1 ? 'a' : 'g'}" stroke="none"/>`).join('')).join('')}<path d="M50 64.6l1.6 1.6 3-3.4" class="ck"/>`],
  order: ['check', `<path d="M33 40h50l-3.5 37a4 4 0 0 1-4 3.6H40.5a4 4 0 0 1-4-3.6z" class="f"/><path d="M47 47v-9a11 11 0 0 1 22 0v9"/><rect x="44" y="55" width="28" height="15" rx="3" class="s" stroke="none"/><path d="M48 60h14M48 65h9" class="l"/>`],
  gift: ['check', `<rect x="30" y="46" width="56" height="32" rx="5" class="f"/><rect x="27" y="36" width="62" height="12" rx="4" class="s"/><path d="M58 36v42"/><path d="M58 36c-4-9-15-10-15-3 0 3 6 3 15 3zM58 36c4-9 15-10 15-3 0 3-6 3-15 3z" class="a"/>`],
  cal: ['plus', `<rect x="30" y="28" width="56" height="50" rx="7" class="f"/><path d="M30 43h56" /><rect x="30.8" y="28.8" width="54.4" height="14" rx="6.4" class="s" stroke="none"/><path d="M42 23v10M74 23v10"/>
    ${[0, 1, 2, 3].map(c => [0, 1].map(r => `<rect x="${38 + c * 11}" y="${50 + r * 11}" width="7" height="7" rx="2" class="${c === 2 && r === 0 ? 'a' : 'g'}" stroke="none"/>`).join('')).join('')}`],
  alert: ['bang', `<rect x="28" y="28" width="60" height="48" rx="7" class="f"/><path d="M28 39h60"/><circle cx="35" cy="33.5" r="1.3"/><circle cx="40" cy="33.5" r="1.3"/><circle cx="45" cy="33.5" r="1.3"/>
    <path d="M38 60h8l4-8 6 14 5-10 3 4h12" class="l"/><path d="M50 66.5l3-3m0 3l-3-3M64 66.5l3-3m0 3l-3-3" />`],
  moon: ['clock', `<path d="M45 40L60 27l15 13"/><circle cx="60" cy="26" r="2.2" class="f"/><rect x="34" y="40" width="52" height="32" rx="6" class="f"/><text x="60" y="59" text-anchor="middle" class="tx">CLOSED</text>
    <path d="M30 34a8 8 0 1 0 9-11 6.5 6.5 0 0 1-9 11z" class="a"/>`],
  offline: ['wifi', `<path d="M38 66a14 14 0 0 1 2-27.8A18 18 0 0 1 75 42a12 12 0 0 1 3 24z" class="f"/><path d="M50 56a12 12 0 0 1 16 0M54.5 61a5.5 5.5 0 0 1 7 0" class="l"/><circle cx="58" cy="65.5" r="1.4" class="a"/>`],
  permission: ['pin', `<rect x="34" y="22" width="40" height="60" rx="8" class="f"/><path d="M48 27h12"/><rect x="39" y="34" width="30" height="34" rx="4" class="s"/><path d="M54 59s-7-6.4-7-11a7 7 0 0 1 14 0c0 4.6-7 11-7 11z" class="a"/><circle cx="54" cy="48" r="2.4" class="f"/>`],
  qr: ['clock', `<rect x="32" y="26" width="52" height="52" rx="8" class="f"/>${[[40, 34], [64, 34], [40, 58]].map(([x, y]) => `<rect x="${x}" y="${y}" width="12" height="12" rx="2.5"/><rect x="${x + 3.5}" y="${y + 3.5}" width="5" height="5" rx="1" class="a" stroke="none"/>`).join('')}<path d="M64 60h4M72 60h4M64 68h12M68 64v8" class="l"/>`],
  bag: ['plus', `<path d="M33 40h50l-3.5 37a4 4 0 0 1-4 3.6H40.5a4 4 0 0 1-4-3.6z" class="f"/><path d="M47 47v-9a11 11 0 0 1 22 0v9"/><path d="M48 58c3 4 17 4 20 0" class="l"/>`],
  bell: ['check', `<path d="M30 40c1.5-5 4-8.5 7.5-11M86 40c-1.5-5-4-8.5-7.5-11" class="l"/><path d="M58 24a3 3 0 0 1 3 3v1.2c9 2 15 9.6 15 19v10l5 8H35l5-8v-10c0-9.4 6-17 15-19V27a3 3 0 0 1 3-3z" class="f"/><path d="M52 69a6 6 0 0 0 12 0"/><path d="M46 46c0-5 3-9 8-10.5" class="l"/>`],
  scissors: ['plus', `<rect x="30" y="32" width="50" height="44" rx="7" class="f"/><path d="M39 44h20M39 52h14" class="l"/><path d="M53 64.5L89.5 41.5 86.5 37.5 50.5 59z" class="f"/><path d="M61 71.5L85 33.5 80.5 32 56.5 67.5z" class="f"/><circle cx="49" cy="66" r="6" class="f"/><circle cx="58" cy="74" r="6" class="f"/><circle cx="68.6" cy="53.4" r="1.4"/>`],
  search: ['search', `<rect x="28" y="26" width="46" height="54" rx="6" class="f"/><path d="M37 38h22M37 46h28M37 54h16" class="l"/><circle cx="68" cy="62" r="11" class="f"/><circle cx="68" cy="62" r="6" class="s" stroke="none"/><path d="M76 70l8 8"/>`],
  ticket: ['clock', `<path d="M28 38a4 4 0 0 1 4-4h52a4 4 0 0 1 4 4v8a6 6 0 0 0 0 12v8a4 4 0 0 1-4 4H32a4 4 0 0 1-4-4v-8a6 6 0 0 0 0-12z" class="f"/><path d="M68 36v32" stroke-dasharray="2.5 3"/><path d="M42 60l12-14"/><circle cx="43.5" cy="47.5" r="2.6"/><circle cx="52.5" cy="58.5" r="2.6"/>`],
  user: ['search', `<rect x="30" y="30" width="54" height="46" rx="7" class="f"/><circle cx="47" cy="49" r="7" class="s"/><path d="M36 66c2-6 6-8.5 11-8.5s9 2.5 11 8.5"/><path d="M64 46h12M64 53h9M64 60h11" class="l"/>`],
  sun: ['clock', `<rect x="30" y="28" width="56" height="50" rx="7" class="f"/><path d="M30 41h56"/><path d="M42 23v10M74 23v10"/><circle cx="58" cy="59" r="7" class="a" stroke="none"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<path d="M${(58 + Math.cos(r) * 11).toFixed(1)} ${(59 + Math.sin(r) * 11).toFixed(1)}L${(58 + Math.cos(r) * 14).toFixed(1)} ${(59 + Math.sin(r) * 14).toFixed(1)}" class="l"/>`; }).join('')}`]
};
const ES_BACK = { card: 1, alert: 1, cal: 1, scissors: 1, search: 1, user: 1, sun: 1, ticket: 1 };
// Bea the bee: the brand mascot stands in for the line illustrations wherever a pose fits the moment
const BEA = { cal: 'sleepy', bag: 'sleepy', bell: 'sleepy', moon: 'sleepy', scissors: 'search', search: 'search', user: 'search', spark: 'honey', ticket: 'voucher', hourglass: 'expired', gift: 'voucher', alert: 'confused', offline: 'confused', permission: 'wave', booked: 'celebrate', order: 'celebrate' };
const BEA_ANIM = {}; // poses with a real animated loop (from Flow video, transparent WebP)
const BEA_BADGE = {};
const beaMedal = (pose, cls = '') => `<span class="es-art bea-medal bea-${pose}${BEA_ANIM[pose] ? ' is-anim' : ''}${cls ? ' ' + cls : ''}" aria-hidden="true"><img class="es-bea" src="/assets/bea/${pose}${BEA_ANIM[pose] ? '-anim' : '-bust'}.webp?v=5" alt="" decoding="async"></span>`;
const bea = (pose, cls = '') => BEA_BADGE[pose] ? `<span class="bea-wrap">${beaMedal(pose, cls)}<i class="bea-badge is-${BEA_BADGE[pose][1]}" aria-hidden="true">${ic(BEA_BADGE[pose][0], 16)}</i></span>` : beaMedal(pose, cls);
// Line spot illustrations (no character) for system moments — soft outline, pale fills, one rose accent, gold dots, ground shadow
// no base ellipse or loose dots: the drawing sits straight on the card (Triet 28 Dec)
const LN = (body) => `<svg class="es-art ln-art" viewBox="0 14 160 92" aria-hidden="true">${body}</svg>`;
const LINE_ART = {
  calLock: LN(`<rect x="38" y="30" width="68" height="64" rx="9" class="ln-p"/><path d="M38 46h68" class="ln-s" stroke-width="7"/><path d="M54 24v12M90 24v12" class="ln-l2"/><path d="M50 60h8M64 60h8M78 60h8M50 74h8" class="ln-l"/><rect x="62" y="69" width="16" height="10" rx="3" class="ln-a" style="stroke:none"/><circle cx="110" cy="82" r="17" class="ln-gold" style="stroke:#fff;stroke-width:3;paint-order:stroke"/><rect x="103" y="81" width="14" height="10" rx="2.2" fill="#fff"/><path d="M106 81v-3a4 4 0 0 1 8 0v3" fill="none" stroke="#fff" stroke-width="2.4"/>`),
  trash: LN(`<rect x="38" y="24" width="62" height="74" rx="9" class="ln-p"/><circle cx="69" cy="50" r="11" class="ln-gold"/><path d="M52 80c2-10 9-15 17-15s15 5 17 15" class="ln-l2" fill="none"/><circle cx="108" cy="80" r="18" class="ln-a"/><path d="M99.5 73.5h17" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M104.5 73.5v-2a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v2" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><path d="M101.8 76.5l1.3 11a2 2 0 0 0 2 1.8h5.8a2 2 0 0 0 2-1.8l1.3-11z" fill="#fff"/><path d="M106.3 79.5v6.5M109.7 79.5v6.5" stroke="#CE3A7A" stroke-width="1.8" stroke-linecap="round"/>`),
  calX: LN(`<rect x="38" y="30" width="68" height="64" rx="9" class="ln-p"/><path d="M38 46h68" class="ln-s" stroke-width="7"/><path d="M54 24v12M90 24v12" class="ln-l2"/><path d="M50 60h8M64 60h8M78 60h8M50 74h8M64 74h8" class="ln-l"/><circle cx="110" cy="82" r="16" class="ln-a"/><path d="M104 76l12 12M116 76l-12 12" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`),
  cardX: LN(`<rect x="34" y="34" width="72" height="50" rx="8" class="ln-p"/><path d="M34 48h72" class="ln-s" stroke-width="7"/><rect x="44" y="60" width="14" height="10" rx="2.5" class="ln-gold"/><path d="M66 63h26M66 70h16" class="ln-l"/><circle cx="108" cy="82" r="15" class="ln-a"/><path d="M101 82h14" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`),
  signout: LN(`<path d="M50 22h40a6 6 0 0 1 6 6v68H44V28a6 6 0 0 1 6-6z" class="ln-p"/><path d="M58 30h30v58H58z" class="ln-l2" fill="none"/><circle cx="82" cy="60" r="3" class="ln-gold"/><path d="M36 96h72" class="ln-l"/><circle cx="114" cy="56" r="16" class="ln-a"/><path d="M107 56h14M116 50l6 6-6 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
  secure: LN(`<rect x="48" y="22" width="46" height="78" rx="9" class="ln-p"/><path d="M64 30h14" class="ln-l"/><circle cx="71" cy="58" r="11" class="ln-l2"/><path d="M66 58h10M71 53v10" class="ln-l"/><path d="M71 86h0" class="ln-l"/><path d="M108 48l18 6v13c0 11-8 18-18 22-10-4-18-11-18-22V54z" class="ln-a"/><path d="M100.5 67l5 5 9.5-10" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`),
  legal: LN(`<rect x="40" y="20" width="58" height="76" rx="8" class="ln-p"/><path d="M50 34h28M50 44h38M50 54h22" class="ln-l"/><path d="M50 70h38M50 82h38" class="ln-l"/><circle cx="64" cy="70" r="5" class="ln-ring"/><circle cx="78" cy="82" r="5" class="ln-ring"/><path d="M114 40l18 6v13c0 11-8 18-18 22-10-4-18-11-18-22V46z" class="ln-a"/><path d="M107 61h14" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`),
  offline: LN(`<path d="M50 78h52a16 16 0 0 0 1-32 22 22 0 0 0-42-5 15 15 0 0 0-11 37z" class="ln-p"/><path d="M62 60a20 20 0 0 1 28 0M68 67a11 11 0 0 1 16 0" class="ln-l"/><circle cx="76" cy="73" r="2.6" class="ln-gold"/><path d="M58 50l36 32" stroke="#CE3A7A" stroke-width="3.4" stroke-linecap="round"/><rect x="104" y="62" width="22" height="36" rx="5" class="ln-p"/><path d="M110 92l4 3 7-8" fill="none" stroke="#C9A46A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -14)"/>`),
  card: LN(`<rect x="34" y="34" width="72" height="50" rx="8" class="ln-p"/><path d="M34 48h72" class="ln-s" stroke-width="7"/><rect x="44" y="60" width="14" height="10" rx="2.5" class="ln-gold"/><path d="M66 63h26M66 70h16" class="ln-l"/><path d="M110 50l18 6v13c0 11-8 18-18 22-10-4-18-11-18-22V56z" class="ln-a"/><rect x="103.5" y="66" width="13" height="10" rx="2" fill="#fff"/><path d="M106 66v-3a4 4 0 0 1 8 0v3" fill="none" stroke="#fff" stroke-width="2.4"/>`),
  home: LN(`<path d="M72 92c-14-16-22-28-22-40a22 22 0 0 1 44 0c0 12-8 24-22 40z" class="ln-p"/><circle cx="72" cy="52" r="9" class="ln-gold"/><path d="M60 96h24" class="ln-l"/><circle cx="104" cy="78" r="15" class="ln-a"/><path d="M97 78h14" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`),
  sun: LN(`<circle cx="74" cy="60" r="30" class="ln-p"/><path d="M74 38v3M74 79v3M52 60h3M93 60h3" class="ln-l"/><path d="M74 60V46M74 60l10 6" fill="none" class="ln-hand"/><circle cx="74" cy="60" r="3" class="ln-gold"/><circle cx="112" cy="40" r="12" class="ln-gold"/><path d="M112 20v5M112 55v5M92 40h5M127 40h5M98 26l3.5 3.5M122.5 50.5L126 54M98 54l3.5-3.5M122.5 29.5L126 26" class="ln-ray"/>`)
};
const lnIntro = (k, t, d, cls = '') => `<section class="lx-card ln-intro ${cls}">${LINE_ART[k]}<div><h3>${t}</h3><p>${d}</p></div></section>`;
const esArt = (icn, tone = '', badge) => {
  if (tone === 'bad' && LINE_ART[icn + 'X']) return LINE_ART[icn + 'X'];
  if (LINE_ART[icn]) return LINE_ART[icn];
  if (BEA[icn]) return bea(badge === 'lock' ? 'confused' : BEA[icn]);
  let [b, body] = ES_ART[icn] || ES_ART.search; if (badge) b = badge;
  const back = ES_BACK[icn] ? '<rect x="40" y="20" width="48" height="46" rx="6" transform="rotate(9 64 43)" class="s"/>' : '';
  return `<svg class="es-art" viewBox="0 0 120 86" aria-hidden="true"><g class="ln">${back}${body}</g><circle cx="88" cy="25" r="10" class="bd ${tone}"/><g class="bg">${ES_BADGE[b]}</g></svg>`;
};
const empty = (icn, t, d, cta = '') => `<div class="empty">${esArt(icn)}<h3 class="es-t">${t}</h3><p class="es-d">${d}</p>${cta}</div>`;
const note = (t, icn = 'info') => `<p class="row sm mut" style="align-items:flex-start;gap:12px">${ic(icn, 18)}<span>${t}</span></p>`;

function toast(t, d = '', icn = 'check') {
  const el = document.createElement('div');
  el.className = 'toast'; el.setAttribute('role', 'status');
  // tone from the icon: green for done/saved, amber for warnings, red for deletions, brand pink for everything else
  const tone = ['alert', 'lock', 'wifioff'].includes(icn) ? 'warn' : icn === 'trash' ? 'bad' : ['check', 'star', 'heart', 'gift', 'cal', 'crown', 'out'].includes(icn) ? 'ok' : 'rose';
  el.innerHTML = `<span class="tst-ic ${tone}">${ic(icn, 18)}</span><span class="tst-t"><b>${esc(t)}</b>${d ? `<small>${esc(d)}</small>` : ''}</span>`;
  const box = document.getElementById('toasts'); box.querySelectorAll('.toast').forEach(x => x.remove()); // one at a time: a new toast replaces the old
  box.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 2600);
}
function dialog(html) {
  const s = document.createElement('div');
  s.className = 'scrim sheet'; s.innerHTML = `<div class="dlg" role="dialog" aria-modal="true">${html.includes('sh-grab') ? '' : '<div class="sh-grab"></div>'}${html}</div>`;
  s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-close]')) s.remove(); });
  document.body.appendChild(s); queueMicrotask(() => Duo.sheets()); // after the caller has marked it as a sheet
  const d = s.firstElementChild; d.tabIndex = -1; d.focus({ preventScroll: true }); // focus the dialog itself, so no button opens with a ring
  return s;
}
// Every overlay opens in one place, yes/no questions too (Triet 28 Dec): a sheet from the bottom on phone and Duo folded, a card at the bottom right on Duo open and iPad. Nothing opens in the middle.
function sheet(icon, title, body) {
  const s = dialog(`<div class="sh-grab"></div><header class="sh-h"><h2>${title}</h2><button class="sh-x" data-close aria-label="Close">${ic('x', 18)}</button></header>${body}`);
  s.classList.add('sheet'); setTimeout(() => s.querySelector('input')?.focus({ preventScroll: true }), 300);
  return s;
}
const sheetField = (label, id, value = '', attrs = '') => `<div class="sh-f"><label for="${id}">${label}</label><input class="inp" id="${id}" value="${value}" ${attrs}></div>`;
function confetti(host) { return; // retired: Triet rejects confetti/sparkles over content

  const c = document.createElement('div'); c.className = 'conf';
  const cols = ['#CE3A7A', '#7BB441', '#F7C9D9', '#C9A27C', '#B4245F'];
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
const when = () => `${dayName(S.book.day)}, ${S.book.day} Apr · ${S.book.time || '10:00 AM'}`;

// Success mark: soft rings, rose seal with a drawn check, sparkles
const succ = () => `<span class="ok-bea" aria-hidden="true">${bea('celebrate')}<i class="ok-badge"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></i></span>`;

/* Inline validation, matching the prototype's error states: each rule is [inputId, isValid, message]. */
function validate(rules, summaryId) {
  let ok = true;
  rules.forEach(([id, valid, msg]) => {
    const el = document.getElementById(id); if (!el) return;
    const f = el.closest('.field') || el.closest('.check') || el.parentElement;
    f.querySelector(':scope > .ferr')?.remove();
    f.classList.toggle('bad', !valid); el.setAttribute('aria-invalid', !valid);
    if (!valid) { ok = false; f.insertAdjacentHTML('beforeend', `<span class="ferr" role="alert">${ic('info', 14)}${msg}</span>`); }
  });
  if (summaryId) { const s = document.getElementById(summaryId); if (s) s.hidden = ok; }
  if (!ok) document.querySelector('.bad .inp, .bad input')?.focus();
  return ok;
}

// Floating scroll thumb: shows while a page, sheet or list scrolls, takes no space, no track
(() => {
  let bar, t;
  document.addEventListener('scroll', e => {
    const el = e.target === document ? document.scrollingElement : e.target;
    if (!el || !el.clientHeight || el.scrollHeight - el.clientHeight < 8 || el.clientHeight < 120 || el.matches('.wh-c')) return;
    if (el._sy === el.scrollTop) return; // sideways only
    el._sy = el.scrollTop;
    if (!bar || !bar.isConnected) { bar = document.createElement('i'); bar.className = 'fsb'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar); }
    const r = el === document.scrollingElement ? { top: 0, right: innerWidth, height: innerHeight } : el.getBoundingClientRect();
    const pad = el.closest('.scrim') ? 44 : 16, H = r.height - pad * 2, h = Math.max(36, H * el.clientHeight / el.scrollHeight);
    const y = r.top + pad + (H - h) * Math.min(1, Math.max(0, el.scrollTop / (el.scrollHeight - el.clientHeight)));
    bar.style.cssText = `top:${y}px;left:${r.right - 7}px;height:${h}px`;
    bar.classList.add('on'); clearTimeout(t); t = setTimeout(() => bar.classList.remove('on'), 900);
  }, { capture: true, passive: true });
})();

// ===== the logo scrolls away with the page; the title stays in its own glass pill (Triet 29 Dec; look in css/app.css) (both apps). hd: the header, v: the scrolling page, m: the frame that carries .scrolled =====
function headScroll(hd, v, m) {
  const kids = [...hd.querySelectorAll('.hd-logo')];
  kids.forEach(e => e.classList.add('hd-t'));
  // follow the column under the title: one that stands still (sticky, or a list beside its detail) keeps its title
  const col = v.querySelector('.dcol'), pane = v.querySelector('.md2>*');
  if (col && !v.scrollTop) col._r0 = col.offsetTop;
  const stay = col && col._r0 !== undefined && getComputedStyle(col).position === 'sticky' ? col.offsetTop - col._r0 : 0;
  const y = Math.max(0, v.scrollTop - stay + (pane ? pane.scrollTop : 0));
  hd.style.setProperty('--hy', Math.min(y, 90)); hd.style.setProperty('--ho', Math.max(0, 1 - y / 34).toFixed(2));
  hd.classList.toggle('hd-gone', y > 34);
  m.classList.toggle('scrolled', v.scrollTop > 4 || [...v.querySelectorAll('.md2>*')].some(e => e.scrollTop > 4));
}

// ===== one header for both apps (Triet 29 Dec): logo or back button on the left, the title in the middle of the page, round buttons on the right.
// The small line above the title stays only when it does or says something: the salon picker, a date, a note. It never repeats the section, the tab bar shows that =====
const hdTitle = (title, crumb, small) => `<div class="hd-m${String(title).length > 11 ? ' long' : ''}${String(title).length > 18 ? ' xl' : ''}">${small ? `<div class="crumb">${String(crumb).replace(' · Downtown', '<i> · Downtown</i>')}</div>` : ''}<span>${title}</span></div>`;
const hdLogo = () => `<span class="hd-logo">${ART.logo(28)}</span>`;
