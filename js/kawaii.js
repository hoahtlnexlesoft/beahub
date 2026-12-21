// Soft-3D mascots (drawn SVG, no image requests) for the pastel "aurora" screens: Home, Permission, Profile
const KW = (() => {
  let n = 0;
  const eyes = (cx, cy, gap = 9, r = 5.2, look = 1.4) => [cx - gap, cx + gap].map(x => `<ellipse cx="${x}" cy="${cy}" rx="${r}" ry="${r * 1.15}" fill="#fff"/><circle cx="${x + look}" cy="${cy + 1}" r="${r * .62}" fill="#2B1A2B"/><circle cx="${x + look + 1.3}" cy="${cy - .6}" r="1.1" fill="#fff"/>`).join('');
  const grad = (id, a, b) => `<radialGradient id="${id}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  const shapes = {
    // round blob
    blob: id => `<path d="M50 14c20 0 34 14 34 34 0 22-16 38-34 38S16 70 16 48c0-20 14-34 34-34z" fill="url(#${id})"/>`,
    // five-point soft star
    star: id => `<path d="M50 12c5 0 8 13 13 17s19 1 21 6-11 12-12 18 7 20 2 23-14-8-24-8-19 11-24 8 3-17 2-23S8 40 10 35s16-2 21-6 14-17 19-17z" fill="url(#${id})"/>`,
    // cloud / flower puff
    puff: id => `<path d="M28 40c-2-12 10-22 22-16 6-10 24-8 26 6 12 2 14 18 6 24 4 12-8 22-18 18-6 8-22 8-28-2-12 2-20-12-12-20-6-6-4-12 4-10z" fill="url(#${id})"/>`,
    // flower orb
    flower: id => `${Array.from({ length: 8 }, (_, k) => `<ellipse cx="50" cy="26" rx="12" ry="16" fill="url(#${id})" transform="rotate(${k * 45} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="20" fill="url(#${id}c)"/>`
  };
  const pal = { pink: ['#FFD0DE', '#F0628F'], peach: ['#FFDCC4', '#F2875C'], coral: ['#FFC9C9', '#EE5F6E'], gold: ['#FFF0BF', '#F5B13D'] };
  function mascot(shape = 'blob', tone = 'pink', o = {}) {
    const id = 'kw' + (++n), [a, b] = pal[tone] || pal.pink;
    const face = shape === 'flower' ? `<rect x="43" y="42" width="5" height="12" rx="2.5" fill="#fff"/><rect x="52" y="42" width="5" height="12" rx="2.5" fill="#fff"/>` : eyes(50, shape === 'puff' ? 46 : 44) + (o.smile ? `<path d="M44 58q6 5 12 0" stroke="#2B1A2B" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : '') + `<ellipse cx="36" cy="56" rx="5" ry="3" fill="#FF7FA6" opacity=".5"/><ellipse cx="64" cy="56" rx="5" ry="3" fill="#FF7FA6" opacity=".5"/>`;
    const hands = o.hands ? `<ellipse cx="34" cy="86" rx="7" ry="5" fill="${b}"/><ellipse cx="66" cy="86" rx="7" ry="5" fill="${b}"/>` : '';
    return `<svg viewBox="0 0 100 100" class="kw ${o.cls || ''}" aria-hidden="true"><defs>${grad(id, a, b)}${grad(id + 'c', '#FFF3D6', '#F6A95C')}</defs><g filter="drop-shadow(0 6px 8px rgb(200 60 100 / .25))">${shapes[shape](id)}</g><ellipse cx="38" cy="28" rx="10" ry="6" fill="#fff" opacity=".45"/>${face}${hands}</svg>`;
  }
  const sparks = (k = 12, seed = 3) => Array.from({ length: k }, (_, i) => { const x = (i * 37 + seed * 11) % 100, y = (i * 23 + seed * 7) % 60; return `<i class="kw-spark" style="left:${x}%;top:${y}%;animation-delay:${(i % 6) * .5}s"></i>`; }).join('');
  return { mascot, sparks };
})();
