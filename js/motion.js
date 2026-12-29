// Page motion shared by the customer app, the staff app and the Help Centre (Triet 29 Dec):
// 1. every new page first shows a skeleton drawn from that page's own layout, so nothing shifts when the content arrives.
//    It stays until the photos on the first screen have loaded (at least MIN, at most MAX) and goes away at once on a tap or scroll.
// 2. then blocks rise into place one after another, and the ones further down do so when they are scrolled into view.
// Animations run through the Web Animations API: no class or style is left on the page, so redraws are never affected.
const Motion = (() => {
  const MIN = 420, MAX = 1800, EASE = 'cubic-bezier(.2,.75,.2,1)';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let live = null, io = null, held = [];
  const clear = c => !c || c === 'transparent' || /,\s*0\)$|\/\s*0\)$/.test(c);
  const lum = c => { const n = (c.match(/[\d.]+/g) || []).map(Number); if (/^color\(/.test(c)) return (n[0] * .3 + n[1] * .59 + n[2] * .11); return (n[0] * .3 + n[1] * .59 + n[2] * .11) / 255; };

  // ---------- skeleton ----------
  function draw(host, top) {
    const hr = host.getBoundingClientRect(), T = Math.max(hr.top, top || 0, 0), B = Math.min(hr.bottom, innerHeight), L = Math.max(hr.left, 0), R = Math.min(hr.right, innerWidth);
    if (B - T < 80 || R - L < 80) return null;
    const box = document.createElement('div'); box.className = 'mo-sk'; box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'left:0;top:0;width:100px;height:1px'; host.parentElement.append(box);
    const o = box.getBoundingClientRect(), z = o.width / 100 || 1; // the Duo page is zoomed: measure the scale instead of guessing it
    const out = [], darks = []; let n = 0, clip = null;
    { let e = host, c; while (e && clear(c = getComputedStyle(e).backgroundColor)) e = e.parentElement; if (e) box.dataset.bg = c; }
    const cut = r => { if (!clip) return r; const c = clip, q = { left: Math.max(r.left, c.left), top: Math.max(r.top, c.top), right: Math.min(r.right, c.right), bottom: Math.min(r.bottom, c.bottom) }; q.width = q.right - q.left; q.height = q.bottom - q.top; return q; };
    const put = (r, rad, k) => { r = cut(r);
      if (n > 340 || r.bottom < T || r.top > B || r.right < L || r.left > R || r.width < 3 || r.height < 3) return; n++;
      out.push(`<i class="${k}" style="left:${((r.left - L) / z).toFixed(1)}px;top:${((r.top - T) / z).toFixed(1)}px;width:${(r.width / z).toFixed(1)}px;height:${(r.height / z).toFixed(1)}px;border-radius:${rad}"></i>`); };
    const onDark = r => darks.some(d => r.left >= d.left - 2 && r.right <= d.right + 2 && r.top >= d.top - 2 && r.bottom <= d.bottom + 2);
    const text = e => { const g = document.createRange(), lines = [];
      e.childNodes.forEach(c => { if (c.nodeType !== 3 || !c.textContent.trim()) return; g.selectNodeContents(c); for (const r of g.getClientRects()) { const l = lines.find(x => Math.abs(x.top - r.top) < 4); if (l) { l.left = Math.min(l.left, r.left); l.right = Math.max(l.right, r.right); } else if (r.width > 2) lines.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom }); } });
      lines.forEach(l => { const h = Math.min((l.bottom - l.top) * .52, 22 * z), y = (l.top + l.bottom) / 2 - h / 2; put({ left: l.left, right: l.right, width: l.right - l.left, top: y, bottom: y + h, height: h }, '99px', onDark(l) ? 'l' : 't'); }); };
    const walk = e => {
      if (n > 340 || e.matches('script,style,template,.h1-dup,.mo-sk')) return;
      const cs = getComputedStyle(e), r = cut(e.getBoundingClientRect());
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      if (cs.display !== 'contents') {
        if (r.top > B || (r.bottom < T && r.height)) return;
        if (onDark(r) && !e.matches('button,a,img,svg') && !e.textContent.trim() && r.width > 60 * z) return; // shapes that only decorate a dark card
        if (cs.opacity === '0' && cs.animationName === 'none' && !e.matches('.rv')) return;
        const rad = cs.borderRadius || '0';
        if (e.matches('img,video,canvas,iframe')) { if (onDark(r)) return; if (r.width * r.height > 24000 * z * z) darks.push(r); return put(r, rad === '0px' ? '4px' : rad, 'p'); }
        if (e.matches('svg')) return onDark(r) && Math.max(r.width, r.height) > 90 * z ? 0 : put(r, Math.max(r.width, r.height) < 60 * z ? '30%' : '12px', onDark(r) ? 'l' : 't');
        if (e.matches('input,textarea,select')) { if (r.width > 24) put(r, rad, 'c'); return; }
        const pic = /url\(/.test(cs.backgroundImage), grad = !pic && /gradient/.test(cs.backgroundImage), fill = !clear(cs.backgroundColor);
        if (r.width > 20 && r.height > 14 && (pic || grad || fill || (parseFloat(cs.borderTopWidth) && parseFloat(cs.borderRadius)))) {
          const deep = onDark(r); if (deep && !e.textContent.trim() && !e.querySelector('img,svg')) return; // glows and shapes that only decorate a dark card
          const small = r.height < 66 * z && (e.matches('button,a,[role=button],.tag,.chip,.btn,.ini,.av') || r.width < 66 * z);
          if (small) return put(r, rad, deep ? 'l' : 'b');
          const g = grad && cs.backgroundImage.match(/(rgba?|color)\([^)]*\)/), dark = pic || (g ? lum(g[0]) < .42 && !clear(g[0]) : fill && lum(cs.backgroundColor) < .42);
          if (dark) { darks.push(r); if (!deep) put(r, rad, 'p'); } else if (deep) put(r, rad, 'g'); else if (parseFloat(cs.borderRadius) || r.width < (R - L) * .9) put(r, rad, 'c');
        }
      }
      const was = clip; if (cs.overflowX !== 'visible' && cs.display !== 'contents') clip = r;

      text(e); for (const c of e.children) walk(c); clip = was;
    };
    [...host.children].forEach(walk);
    box.style.cssText = `left:${(L - o.left) / z}px;top:${(T - o.top) / z}px;width:${(R - L) / z}px;height:${(B - T) / z}px;background:${box.dataset.bg || ''}`;
    box.innerHTML = out.join('');
    return n > 2 ? box : (box.remove(), null);
  }
  const photos = (host, top) => [...host.querySelectorAll('img')].filter(i => { if (i.complete || !i.src) return false; const r = i.getBoundingClientRect(); return r.bottom > (top || 0) && r.top < innerHeight && r.width > 2; });

  // ---------- blocks that come in while scrolling ----------
  const plain = cs => clear(cs.backgroundColor) && cs.backgroundImage === 'none' && !parseFloat(cs.borderTopWidth) && cs.boxShadow === 'none';
  function blocks(root) {
    const out = [], H = innerHeight;
    const scan = (el, d) => { for (const c of el.children) {
      if (c.matches('script,style,template,.mo-sk')) continue;
      const cs = getComputedStyle(c); if (cs.display === 'none') continue;
      if (cs.display === 'contents') { scan(c, d); continue; }
      if (/fixed|absolute/.test(cs.position)) continue; // docked buttons and overlays keep their place
      const r = c.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
      if (cs.overflowX !== 'visible' && c.scrollWidth > c.clientWidth + 8) { out.push(c); continue; } // a sideways strip rises as one piece: moving its cards would upset its snapping
      const kids = [...c.children].filter(k => k.offsetWidth !== 0).length;
      if (d < 9 && kids && (cs.position === 'sticky' || (plain(cs) && (kids > 1 || r.height > H * .5) && !c.matches('p,h1,h2,h3,h4,button,a,li,label,svg,figure,table,.sech,.seg,.chips')))) { scan(c, d + 1); continue; }
      out.push(c); if (out.length > 260) return;
    } };
    scan(root, 0); return out;
  }
  function drop() { if (io) io.disconnect(); io = null; held.forEach(a => { try { a.cancel(); } catch (e) {} }); held = []; }
  function reveal(root) {
    if (calm.matches || !root.animate || !('IntersectionObserver' in window)) return;
    const map = new Map();
    blocks(root).forEach(e => {
      const a = e.animate([{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }], { duration: 680, easing: EASE, fill: 'both' }); a.pause();
      const set = [a];
      const im = [...(e.matches('img') ? [e] : e.querySelectorAll('img'))].find(i => i.offsetWidth > 110 && i.parentElement && getComputedStyle(i.parentElement).overflow !== 'visible');
      if (im) { const b = im.animate([{ scale: '1.08' }, { scale: '1' }], { duration: 1200, easing: EASE, fill: 'both' }); b.pause(); set.push(b); }
      set.forEach(x => { x.onfinish = () => x.cancel(); }); held.push(...set); map.set(e, set);
    });
    let last = 0, k = 0;
    const me = io = new IntersectionObserver(list => {
      const t = performance.now(); if (t - last > 90) k = 0; last = t;
      list.filter(x => x.isIntersecting || x.boundingClientRect.bottom < 0).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left).forEach(x => {
        me.unobserve(x.target); const d = Math.min(k++, 9) * 55; map.get(x.target).forEach(a => { a.effect.updateTiming({ delay: d }); a.play(); }); });
    }, { root: document, threshold: 0 });
    map.forEach((_, e) => me.observe(e));
  }

  // ---------- one call per page ----------
  function stop() { if (!live) return; const l = live; live = null; clearTimeout(l.t); l.off(); l.box && l.box.remove(); l.host.classList.remove('mo-wait'); l.host.removeAttribute('aria-busy'); }
  function enter(host, o = {}) {
    stop(); drop(); if (!host) return;
    const done = o.then || (() => reveal(host)); host.classList.add('mo');
    let box = null; try { box = draw(host, o.top); } catch (e) { console.error(e); }
    if (!box) { done(); return; }
    host.classList.add('mo-wait'); host.setAttribute('aria-busy', 'true');
    const born = performance.now(), me = live = { host, box, t: 0, off() { ['pointerdown', 'wheel', 'touchmove', 'keydown'].forEach(k => removeEventListener(k, end, true)); } };
    function end() { if (live !== me) return; live = null; clearTimeout(me.t); me.off();
      host.classList.remove('mo-wait'); host.removeAttribute('aria-busy');
      if (!host.isConnected || !box.isConnected) { box.remove(); return; } // the page was redrawn meanwhile: it is already on screen
      done();
      if (calm.matches || !box.animate) box.remove(); else box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out', fill: 'forwards' }).onfinish = () => box.remove(); }
    setTimeout(() => { if (live === me) ['pointerdown', 'wheel', 'touchmove', 'keydown'].forEach(k => addEventListener(k, end, { capture: true, passive: true })); }, 0);
    const wait = () => { if (live !== me) return; const t = performance.now() - born; if (t >= MAX || (t >= MIN && !photos(host, o.top).length)) end(); else me.t = setTimeout(wait, t < MIN ? MIN - t : 60); };
    wait();
  }
  return { enter, reveal, stop };
})();
