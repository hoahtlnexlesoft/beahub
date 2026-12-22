// Splash "stardust": a glowing comet with a rose ribbon tail sweeps in, loops round the logo and leaves sparkle dust;
// a soft burst lights the logo, then warm embers keep drifting. (Recreated in code from the reference video, so it is crisp
// on every screen and costs no download.)
function stardust(host, logoEl, opts = {}) {
  const cv = document.createElement('canvas'); cv.className = 'stardust'; cv.setAttribute('aria-hidden', 'true'); host.prepend(cv);
  const ctx = cv.getContext('2d'); let W = 0, H = 0, D = 1, L = { x: 0, y: 0, w: 200 };
  const size = () => {
    const r = host.getBoundingClientRect(), lr = logoEl.getBoundingClientRect(); D = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; cv.width = W * D; cv.height = H * D; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    L = { x: lr.left - r.left + lr.width / 2, y: lr.top - r.top + lr.height / 2, w: Math.max(160, lr.width) };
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
    ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
    // comet head + ribbon: the tail is sampled straight from the path, so it is smooth at any frame rate
    const u = (t - CT0) / CT, TAIL = .2;
    if (u > 0 && u < 1 + TAIL) {
      const hu = ease(Math.min(1, u)), tu = Math.max(0, ease(Math.min(1, Math.max(0, u - TAIL)))), N = 70, pts = [];
      for (let k = 0; k <= N; k++) pts.push(at(tu + (hu - tu) * k / N));
      ctx.lineCap = 'round';
      for (const [wd, a, c, off] of [[28, .07, '255,80,165', 0], [13, .17, '255,110,185', 0], [2.4, .85, '255,236,246', 0], [1.2, .5, '255,170,215', 5], [1, .4, '255,200,150', -5]]) {
        for (let i = 1; i < pts.length; i++) {
          const k = i / pts.length, w = Math.sin(i * .25 + now / 160) * off * k;
          ctx.strokeStyle = `rgba(${c},${(a * k * k).toFixed(3)})`; ctx.lineWidth = wd * k + .3;
          ctx.beginPath(); ctx.moveTo(pts[i - 1].x + w, pts[i - 1].y - w); ctx.lineTo(pts[i].x + w, pts[i].y - w); ctx.stroke();
        }
      }
      if (u < 1) { const h = pts[N];
        for (let k = 0; k < 4; k++) add(h.x, h.y, (Math.random() - .5) * 70, (Math.random() - .5) * 70, .5 + Math.random() * .9, .5 + Math.random() * 1.6, col[(Math.random() * 3) | 0], 20);
        const gr = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, 28);
        gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.22, 'rgba(255,205,232,.65)'); gr.addColorStop(1, 'rgba(255,120,190,0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(h.x, h.y, 28, 0, 6.3); ctx.fill(); }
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
      if (p.r > 1.6) { ctx.fillStyle = `rgba(${p.c},${(a * .15).toFixed(3)})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.3); ctx.fill(); } }
    requestAnimationFrame(frame);
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(frame);
  return () => { alive = false; };
}
