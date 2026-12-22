// Splash "stardust": a glowing comet with a rose ribbon tail sweeps in, loops round the logo and leaves sparkle dust;
// a soft burst lights the logo, then warm embers keep drifting. (Recreated in code from the reference video, so it is crisp
// on every screen and costs no download.)
function stardust(host, logoEl, opts = {}) {
  const cv = document.createElement('canvas'); cv.className = 'stardust'; cv.setAttribute('aria-hidden', 'true'); host.prepend(cv);
  const bk = document.createElement('canvas'); bk.className = 'stardust-back'; bk.setAttribute('aria-hidden', 'true'); host.prepend(bk); const bx = bk.getContext('2d');
  const ctx = cv.getContext('2d'); let W = 0, H = 0, D = 1, L = { x: 0, y: 0, w: 200 };
  const size = () => {
    const r = host.getBoundingClientRect(), lr = logoEl.getBoundingClientRect(); D = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; for (const c of [cv, bk]) { c.width = W * D; c.height = H * D; c.style.width = W + 'px'; c.style.height = H + 'px'; }
    L = { x: lr.left - r.left + lr.width / 2, y: lr.top - r.top + lr.height / 2, w: Math.max(160, lr.width), h: Math.max(40, lr.height) };
  };
  size(); const ro = new ResizeObserver(size); ro.observe(host);
  // comet path around the logo (units: logo widths from its centre), Catmull-Rom through these points
  const P = [[-1.6, .75], [-.8, .42], [-.05, .2], [.5, -.18], [.42, -.78], [-.02, -.95], [-.46, -.55], [-.3, .02], [.3, .28], [.62, .62], [.1, .95], [-.6, 1.1], [-.2, 1.55], [1.4, 1.85]];
  const cr = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return .5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); };
  const at = u => { const n = P.length - 1, f = Math.min(n - 1e-6, Math.max(0, u * n)), i = Math.floor(f), t = f - i;
    const g = k => P[Math.max(0, Math.min(n, k))]; const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
    const S = L.w * .72; return { x: L.x + cr(a[0], b[0], c[0], d[0], t) * S, y: L.y + cr(a[1], b[1], c[1], d[1], t) * S }; };
  const parts = [], T0 = performance.now(), CT0 = 350, CT = 2500, BURST = 1650;
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const col = ['255,255,255', '255,214,234', '255,150,200', '255,205,150'];
  const add = (x, y, vx, vy, life, r, c, g = 0) => parts.push({ x, y, vx, vy, life, max: life, r, c, g });
  let burst = false, alive = true, last = T0;
  function frame(now) {
    if (!alive || !cv.isConnected) { ro.disconnect(); return; }
    const t = now - T0, dt = Math.min(50, now - last) / 1000; last = now;
    ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H); bx.setTransform(D, 0, 0, D, 0, 0); bx.clearRect(0, 0, W, H); bx.globalCompositeOperation = 'lighter'; ctx.globalCompositeOperation = 'lighter';
    // comet head + silk ribbon: many fine strands spread across a twisting band, so it reads like a flowing veil of light
    const u = (t - CT0) / CT, TAIL = .3;
    if (u > 0 && u < 1 + TAIL) {
      const hu = ease(Math.min(1, u)), tu = Math.max(0, ease(Math.min(1, Math.max(0, u - TAIL)))), N = 90, pts = [];
      for (let k = 0; k <= N; k++) pts.push(at(tu + (hu - tu) * k / N));
      const fade = u > 1 ? Math.max(0, 1 - (u - 1) / TAIL) : 1;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      // soft wide glow under the ribbon
      for (const [wd, a] of [[46, .05], [24, .09]]) { ctx.strokeStyle = `rgba(240,70,170,${a * fade})`; ctx.lineWidth = wd; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); }
      const S = 22;
      for (let s = 0; s < S; s++) {
        const f = s / (S - 1) - .5, hue = s % 3 === 0 ? '255,235,248' : s % 3 === 1 ? '255,120,200' : '230,90,220';
        ctx.beginPath();
        for (let i = 0; i <= N; i++) {
          const p = pts[i], q = pts[Math.min(N, i + 1)], r = pts[Math.max(0, i - 1)], dx = q.x - r.x, dy = q.y - r.y, l = Math.hypot(dx, dy) || 1;
          const k = i / N, width = 52 * Math.sin(Math.PI * Math.min(1, k * 1.15)) * Math.cos(k * 7 - now / 260 + s * .05);
          const o = f * width + Math.sin(k * 11 + s + now / 200) * 2.5;
          const x = p.x - dy / l * o, y = p.y + dx / l * o; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.strokeStyle = `rgba(${hue},${((s % 3 === 0 ? .32 : .2) * fade).toFixed(3)})`; ctx.lineWidth = s % 3 === 0 ? 1.1 : .8; ctx.stroke();
      }
      if (u < 1) { const h = pts[N];
        for (let k = 0; k < 6; k++) add(h.x + (Math.random() - .5) * 30, h.y + (Math.random() - .5) * 30, (Math.random() - .5) * 60, (Math.random() - .5) * 60, .6 + Math.random() * 1.2, .5 + Math.random() * 1.8, col[(Math.random() * 4) | 0], 16);
        const gr = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, 34);
        gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.18, 'rgba(255,225,200,.75)'); gr.addColorStop(1, 'rgba(255,120,190,0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(h.x, h.y, 34, 0, 6.3); ctx.fill();
        // little horizontal flare on the comet head
        ctx.save(); ctx.translate(h.x, h.y); ctx.scale(1, .06); const hf = ctx.createRadialGradient(0, 0, 0, 0, 0, 90);
        hf.addColorStop(0, 'rgba(255,240,220,.8)'); hf.addColorStop(1, 'rgba(255,200,160,0)'); ctx.fillStyle = hf; ctx.beginPath(); ctx.arc(0, 0, 90, 0, 6.3); ctx.fill(); ctx.restore(); }
    }
    // glow behind the wordmark, as tall as the letters, spreading out sideways and feathering away:
    // rose on the heart side, lime-gold on the 'Hub' side (the logo's own colours), with faint rays fanning out
    if (t > BURST - 200) {
      const k = Math.min(1, (t - BURST + 200) / 600), pulse = t < BURST + 1200 ? 1 + .35 * Math.sin(Math.min(1, (t - BURST + 200) / 1400) * Math.PI) : 1;
      const gh = L.h * .95, gw = L.w * 1.75, x0 = L.x - gw / 2;
      bx.save(); bx.filter = `blur(${Math.round(L.h * .28)}px)`;
      const g = bx.createLinearGradient(x0, 0, x0 + gw, 0);
      g.addColorStop(0, 'rgba(236,80,160,0)'); g.addColorStop(.14, `rgba(236,90,165,${.45 * k * pulse})`); g.addColorStop(.42, `rgba(255,205,225,${.55 * k * pulse})`);
      g.addColorStop(.62, `rgba(225,240,175,${.48 * k * pulse})`); g.addColorStop(.86, `rgba(160,210,80,${.4 * k * pulse})`); g.addColorStop(1, 'rgba(150,200,70,0)');
      bx.fillStyle = g; bx.beginPath(); bx.ellipse(L.x, L.y, gw / 2, gh / 2, 0, 0, 6.3); bx.fill();
      // faint rays fanning sideways from behind the letters
      bx.filter = `blur(${Math.round(L.h * .18)}px)`;
      for (let i = 0; i < 14; i++) {
        const side = i % 2 ? 1 : -1, ang = (Math.floor(i / 2) - 3) * .07 + Math.sin(now / 1400 + i) * .015, len = L.w * (.75 + (i * 37 % 10) / 22);
        const ex = L.x + side * len * Math.cos(ang), ey = L.y + len * Math.sin(ang) * .9, sp = L.h * .1;
        const rg = bx.createLinearGradient(L.x, L.y, ex, ey); const c = side < 0 ? '240,120,185' : '200,225,120';
        rg.addColorStop(0, `rgba(${c},${.24 * k * pulse})`); rg.addColorStop(1, `rgba(${c},0)`);
        bx.fillStyle = rg; bx.beginPath(); bx.moveTo(L.x, L.y - sp); bx.lineTo(ex, ey); bx.lineTo(L.x, L.y + sp); bx.fill();
      }
      bx.restore();
      // soft beam rising above the mark
      bx.save(); bx.filter = 'blur(18px)'; const bm = bx.createLinearGradient(0, L.y - L.w * .7, 0, L.y);
      bm.addColorStop(0, 'rgba(255,190,225,0)'); bm.addColorStop(1, `rgba(255,190,225,${.12 * k})`);
      bx.fillStyle = bm; bx.beginPath(); bx.moveTo(L.x - L.w * .1, L.y - L.w * .7); bx.lineTo(L.x + L.w * .1, L.y - L.w * .7); bx.lineTo(L.x + L.w * .28, L.y); bx.lineTo(L.x - L.w * .28, L.y); bx.fill(); bx.restore();
    }
    // burst of light around the logo
    if (!burst && t > BURST) { burst = true;
      for (let k = 0; k < 140; k++) { const a = Math.random() * 6.283, s = 40 + Math.random() * 220;
        add(L.x + Math.cos(a) * L.w * .15, L.y + Math.sin(a) * L.w * .1, Math.cos(a) * s, Math.sin(a) * s * .8, .8 + Math.random() * 1.4, .5 + Math.random() * 1.8, col[(Math.random() * 4) | 0], 30); } }
    // warm embers drifting up, all the time after the comet arrives
    if (t > 900 && Math.random() < .9) add(Math.random() * W, H + 6, (Math.random() - .5) * 14, -(18 + Math.random() * 40), 3 + Math.random() * 3, .6 + Math.random() * 1.6, Math.random() < .7 ? '255,190,120' : '255,170,210', -4);
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.vx *= .985; p.vy = p.vy * .985 + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      const a = Math.min(1, p.life / p.max * 1.6) * (.6 + .4 * Math.sin(now / 90 + i));
      ctx.fillStyle = `rgba(${p.c},${a.toFixed(3)})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.3); ctx.fill();
      if (p.g < 0) { ctx.fillStyle = `rgba(${p.c},${(a * .25).toFixed(3)})`; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 2.6, p.r * 4.2, 0, 0, 6.3); ctx.fill(); }
      if (p.r > 1.6) { ctx.fillStyle = `rgba(${p.c},${(a * .15).toFixed(3)})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.3); ctx.fill(); } }
    requestAnimationFrame(frame);
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(frame);
  return () => { alive = false; };
}
