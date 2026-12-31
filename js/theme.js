// ===== The brand colour, in one place (30 Dec, Thảo: every client gets their own colour) =====
// The design is drawn in BeaHub's pink and plum. For another client this file turns that whole family
// (CSS, inline SVG, canvas) into the client's colour. Nothing else moves: photos, gold, neutrals, and the
// colours that carry meaning (error red, success green, warning) stay.
//
// The rule that keeps text readable: a colour keeps its LUMINANCE. WCAG contrast depends on luminance only,
// so every pair in a client theme has the same contrast as the approved BeaHub pair, whatever colour comes in.
//
// BeaHub has a second colour, the logo green (Orders button, chosen chips, the + on products). A client can give a second
// colour too; without one, those take the main colour. Green that says "confirmed" or "paid" is not brand and stays green.
//
// Use: ?theme=blue (a preset below), ?theme=1F5FBF (any hex) or ?theme=1F5FBF-F2B33D (main and second colour).
// No parameter = BeaHub, and this file does nothing.
(() => {
  // name, main colour, second colour. The four clients are Thảo's (30 Dec), sampled from their App Store pages and kingstonnailsspa.ca:
  // close to the real thing, to be replaced by their brand hex codes when we have them. Handy Fairies shows one colour only.
  const THEMES = {
    beahub: ['BeaHub', '#DC3B7F', '#7BB441'], lunhata: ['Lunhata Head Spa', '#2A5A66', '#C6A25A'], freya: ['Freya Spa', '#90301F', '#B98A7A'],
    handy: ['Handy Fairies', '#912D29'], kingston: ['Kingston Nails Spa', '#EC5598', '#81A090'] };
  const q = (new URLSearchParams(location.search).get('theme') || '').toLowerCase().replace('#', '');
  const LOGO_BASE = new URL('../assets/clients/', (document.currentScript && document.currentScript.src) || location.href).href;
  const [hex, hex2] = THEMES[q] ? THEMES[q].slice(1) : /^[0-9a-f]{6}(-[0-9a-f]{6})?$/.test(q) ? q.split('-').map(x => '#' + x) : [];
  const api = window.BHTheme = { list: THEMES, on: false, color: x => x };
  if (!hex || q === 'beahub') return;
  api.on = true;

  // ---------- colour maths (sRGB <-> OKLCH) ----------
  const lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, gam = v => 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055);
  const lum = ([r, g, b]) => .2126 * r + .7152 * g + .0722 * b;
  const toLch = rgb => { const [r, g, b] = rgb.map(lin), l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    const A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s; return [.2104542553 * l + .793617785 * m - .0040720468 * s, Math.hypot(A, B), Math.atan2(B, A) * 180 / Math.PI]; };
  const toLin = (L, C, H) => { const a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180), l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
    return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]; };
  const fits = c => c.every(v => v > -.0005 && v < 1.0005), rgbOf = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const family = (from, to, a, z) => { const [, CT, HT] = toLch(rgbOf(to)), [, C0, H0] = toLch(rgbOf(from)); return { HT, H0, K: Math.min(1.2, CT / C0), a, z, seen: new Map() }; };
  const ONE = family('#DC3B7F', hex, 285, 352), TWO = family('#7BB441', hex2 || hex, 65, 172);   ONE.dim = Math.max(.42, Math.min(1, lum(rgbOf(hex).map(lin)) / lum(rgbOf('#CE3A7A').map(lin)))); // a client colour deeper than our pink stays deep: the middle tones go down with it (white text on them only gets clearer) // hue range (HSL): violet-plum to rose, and the greens. With one colour only, the second set goes a step deeper so it sits with the main buttons
  TWO.dim = hex2 ? 1 : .6 * Math.sqrt(ONE.dim);
  const at = (Y, C, H) => { let a = 0, b = 1, c; for (let i = 0; i < 22; i++) { const L = (a + b) / 2; c = toLin(L, C, H); lum(c) < Y ? a = L : b = L; } return c; }; // the lightness that gives luminance Y
  const map = (F, r, g, b) => {
    const { HT, H0, K, seen } = F, id = r << 16 | g << 8 | b; if (seen.has(id)) return seen.get(id);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let out = null;
    if (d >= 6) { let h = mx === r ? (g - b) / d : mx === g ? 2 + (b - r) / d : 4 + (r - g) / d; h = (h * 60 + 360) % 360;
      if (h >= F.a && h < F.z) { const Y0 = lum([r, g, b].map(lin)), ramp = Math.max(0, Math.min(1, (Y0 - .06) / .06, (F === TWO ? .6 - Y0 : (.42 - Y0) / .16))), Y = Y0 * (1 - (1 - F.dim) * (F === TWO ? Math.min(1, ramp * 4) : ramp)), [, C, H] = toLch([r, g, b]), t = ((H - H0 + 540) % 360) - 180, H1 = HT + Math.max(-7, Math.min(7, t * .2));
        let lo = 0, hi = C * K, c = at(Y, hi, H1); if (!fits(c)) { for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; fits(at(Y, m, H1)) ? lo = m : hi = m; } c = at(Y, lo, H1); }
        out = c.map(v => Math.max(0, Math.min(255, Math.round(gam(Math.max(0, v)))))); } }
    seen.set(id, out); return out;
  };
  const h2 = c => c.map(v => v.toString(16).padStart(2, '0')).join('');
  const RE = /(#|%23)([0-9a-f]{6}|[0-9a-f]{3})(?=[0-9a-f]{2}(?![\w-])|(?![\w-]))|(rgba?\(\s*)(\d+)([\s,]+)(\d+)([\s,]+)(\d+)(?=[\s,/)])/gi;
  const paint = (F, s) => s.replace(/(data:image\/svg\+xml;base64,)([A-Za-z0-9+/=]+)/g, (a, p, d) => { try { return p + btoa(paint(F, atob(d))); } catch (e) { return a; } }).replace(RE, (all, p, h, fn, r, s1, g, s2, b) => {
    if (h) { if (h.length === 3) h = h.replace(/./g, '$&$&'); const c = map(F, ...rgbOf('#' + h)); return c ? p + h2(c) : all; }
    const c = map(F, +r, +g, +b); return c ? fn + c[0] + s1 + c[1] + s2 + c[2] : all; });
  const conv = s => paint(ONE, s);
  // rules where green is the brand, not a status: the brand layer, chosen options and progress steps
  const SECOND = /th-brand|second-brand|(chip|date|slot|opt|row|of4-v|ship-t|tab|nav|mid)\b[^,{]*\.on\b|(bk|od)-steps|\.pi-(glow|pat|hero|sp)/;
  const sheet = s => conv(s.replace(/([^{}]*)\{([^{}]*)\}/g, (all, sel, b) => SECOND.test(sel) ? `${sel}{${paint(TWO, b)}}` : all));
  api.color = conv; api.hex = hex; api.client = q; api.logoBase = LOGO_BASE;
  // drawn pictures in the brand pink (the gift box and silk on the gift card): <img data-brand="x,y,w,h …"> is repainted pixel by pixel with the
  // same rule, so light and shade stay and only the colour moves. The boxes (fractions of the picture) keep their own colour: the gold sparks.
  const ANY = { ...ONE, a: 0, z: 361, seen: new Map() }, ART = new Map();
  const repaint = async src => { const im = new Image(); im.src = src; await im.decode();
    const c = document.createElement('canvas'), W = c.width = im.naturalWidth, H = c.height = im.naturalHeight, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); return [c, x, W, H]; };
  const brandArt = async img => { const src = img.src, keep = img.dataset.brand; img.style.visibility = 'hidden';
    try { if (!ART.has(src)) ART.set(src, (async () => { const [c, x, W, H] = await repaint(src), px = x.getImageData(0, 0, W, H), d = px.data, K = keep.split(' ').filter(Boolean).map(b => b.split(',').map((v, i) => v * (i % 2 ? H : W)));
        for (let i = 0; i < d.length; i += 4) { const X = i / 4 % W, Y = i / 4 / W | 0; if (K.some(k => X >= k[0] && X < k[0] + k[2] && Y >= k[1] && Y < k[1] + k[3]) && d[i] - d[i + 2] > 26) continue; const n = map(ANY, d[i], d[i + 1], d[i + 2]); if (n) { d[i] = n[0]; d[i + 1] = n[1]; d[i + 2] = n[2]; } }
        x.putImageData(px, 0, 0); return c; })());
      const c = await ART.get(src), k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d').drawImage(c, 0, 0); k.className = img.className; k.setAttribute('aria-hidden', 'true'); img.replaceWith(k);
    } catch (e) { img.style.visibility = ''; } };

  // staff app: "Confirmed" is a status, so in a client theme it is a fixed blue; in the client's colour it would read as an error for a red brand (two of the four clients are red)
  const EXTRA = '.dl-s.s-confirmed.s-confirmed{background:#E7EFFA}.dot-confirmed.dot-confirmed{background:#2F6FC4}'
    // brand-coloured marks on a dark ground: a deep client colour would sink into it, so they take its light tint
    + `html body .hm-who .ini.ini,html body .pq-n.pq-n svg{color:${conv('#F4B8D2')}!important}`;

  // ---------- style sheets ----------
  const root = document.documentElement; root.classList.add('themed'); root.style.opacity = 0;
  const show = () => { root.style.opacity = ''; }, late = setTimeout(show, 4000);
  const css = async l => { let t;
    try { t = await (await fetch(l.href)).text(); t = t.replace(/url\((["']?)(?!data:|https?:|#|%23|["'])([^)"']+)\1\)/g, (a, k, u) => `url("${new URL(u, l.href)}")`); }
    catch (e) { t = [...l.sheet.cssRules].map(r => r.cssText).join('\n'); }
    const s = document.createElement('style'); s.dataset.from = l.getAttribute('href'); s.textContent = sheet(t); l.after(s); l.disabled = true; };
  const links = () => [...document.querySelectorAll('link[rel=stylesheet]')].filter(l => !/fonts/.test(l.href));

  // ---------- markup: inline styles and SVG paint; the logo keeps its own colours ----------
  const AT = ['style', 'fill', 'stroke', 'stop-color', 'flood-color'], SEL = AT.map(a => `[${a}*="#"],[${a}*="rgb"]`).join(',') + ',style';
  const one = e => { const logo = e.closest('[aria-label="BeaHub"]'); if (logo) { for (const a of AT) { const v = e.getAttribute(a); if (v) { const n = paint(TWO, conv(v)); if (n !== v) e.setAttribute(a, n); } } return; } // the logo follows the client colours too: pink part → main colour, green part → second colour (Triet 30 Dec)
    if (e.tagName.toLowerCase() === 'style') { if (!e.dataset.from) { const t = sheet(e.textContent); if (t !== e.textContent) e.textContent = t; } return; }
    for (const a of AT) { const v = e.getAttribute(a); if (v && !/url\(["']?data/.test(v)) { const n = conv(v); if (n !== v) e.setAttribute(a, n); } } };
  // the client's own logo replaces the BeaHub one everywhere it is drawn (Triet 30 Dec: files from Thảo / the clients' sites).
  // size: [height factor against the BeaHub wordmark, white version on dark grounds]
  // header lockup: the client's mark + their name set in type, so it reads at header size (their full logos are too detailed at 30px).
  // [mark, mark on dark, name, line 2] — Kingston's logo is already a wordmark and is used whole.
  // splash: full logo (dark-ground version), line under it, services line — from the clients' own logos and print material (Triet 30 Dec)
  api.splash = { lunhata: ['anim-lunhata.svg', 'Head spa rituals', 'Head spa · Scalp care · Relaxation'], freya: ['anim-freya.svg', 'Find your balance', 'Herbal head spa · Scalp care'],
    handy: ['anim-handy.svg', '', 'Home · Office · Deep clean'], kingston: ['anim-kingston.svg', '', 'Manicure · Pedicure · Nail art'] }[q];
  const LOGOS = { lunhata: ['lunhata-mark.png', 'lunhata-mark.png', 'Lunhata', 'Head Spa'], freya: ['freya-mark.svg', 'freya-mark-light.svg', 'Freya Spa', 'Head Spa'],
    handy: ['handy-mark.png', 'handy-mark.png', 'Handy Fairies', ''], kingston: ['kingston.svg', 'kingston.svg', '', ''] }, LG = LOGOS[q];
  const swapLogo = e => { if (!LG || !e.matches('svg[aria-label="BeaHub"]')) return false; const h = parseFloat(e.style.height) || 28, dark = /^#fff(fff)?$/i.test(e.lastElementChild?.getAttribute('fill') || '') || !!e.closest('.si2-l,.lx-hero,.card.dark,.q-h,.pay,.hero,.obx-top,.apx-top,.ci4-hd,.ab3-top') /* white lettering, or a place that is always dark: the client's name turns white too (Triet 31 Dec: dark red name lost on the Welcome photo) */, x = document.createElement('span');
    x.className = (e.getAttribute('class') || '') + ' cl-logo cl-' + q + (dark ? ' cl-on-dark' : ''); x.setAttribute('role', 'img'); x.setAttribute('aria-label', THEMES[q][0]);
    x.style.setProperty('--lh', h + 'px');
    x.innerHTML = LG[2] ? `<img src="${LOGO_BASE + (dark ? LG[1] : LG[0])}" alt="" decoding="sync"><span class="cl-n"><b>${LG[2]}</b><small>${LG[3]}</small></span>` : `<img class="cl-word" src="${LOGO_BASE + LG[0]}" alt="" decoding="sync">`;
    e.replaceWith(x); return true; };
  const walk = n => { if (n.nodeType !== 1) return; if (LG) { if (swapLogo(n)) return; n.querySelectorAll('svg[aria-label="BeaHub"]').forEach(swapLogo); } (n.matches('img[data-brand]') ? [n] : n.querySelectorAll('img[data-brand]')).forEach(brandArt); if (n.matches(SEL)) one(n); n.querySelectorAll(SEL).forEach(one); };
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(walk))).observe(root, { childList: true, subtree: true });
  walk(root);
  { const P = CanvasRenderingContext2D.prototype, G = CanvasGradient.prototype.addColorStop;
    CanvasGradient.prototype.addColorStop = function (o, c) { return G.call(this, o, conv(String(c))); };
    ['fillStyle', 'strokeStyle', 'shadowColor'].forEach(k => { const d = Object.getOwnPropertyDescriptor(P, k); Object.defineProperty(P, k, { ...d, set(v) { d.set.call(this, typeof v === 'string' ? conv(v) : v); } }); }); }

  addEventListener('DOMContentLoaded', async () => { try { await Promise.all(links().map(css)); const x = document.createElement('style'); x.dataset.from = 'theme'; x.textContent = EXTRA; document.head.append(x); try { Duo.refit(); } catch (e) {} /* js/duo.js edits the media rules of the live sheets, so the new sheets need it again */ } finally { clearTimeout(late); show(); } });
})();
