// Brand + illustrations (inline SVG; remote images are not allowed in artifacts)
const MARK = "M351.78,167.29s0,0,0,0c-18.9-18.9-43.68-30.99-69.95-34.17-3.18-26.28-15.27-51.05-34.17-69.95-22.59-22.59-52.52-35.03-84.27-35.03s-61.67,12.44-84.26,35.03c-22.59,22.59-35.03,52.51-35.03,84.26v223.42h223.42c31.75,0,61.67-12.44,84.26-35.03,22.59-22.59,35.03-52.51,35.03-84.26s-12.44-61.68-35.03-84.27Zm-84.27,173.22H74.43V147.43c0-23.65,9.28-45.95,26.14-62.81,16.86-16.86,39.17-26.14,62.81-26.14s45.95,9.28,62.81,26.14c12.96,12.96,21.71,29.79,24.84,47.64h-7.62c-34.86,0-67.7,13.63-92.46,38.39-24.76,24.76-38.39,57.59-38.39,92.46v39.27h39.27c34.87,0,67.7-13.63,92.46-38.39,21.51-21.5,34.93-49.91,37.79-79.93,.04-.36,.92-8.26,1.11-19.7,19.08,4.19,35.33,12.59,47.13,24.39,16.86,16.86,26.14,39.17,26.14,62.81s-9.28,45.95-26.14,62.81c-16.86,16.86-39.17,26.14-62.81,26.14Zm-115.68-68.47h-8.93v-8.93c0-26.76,10.48-51.98,29.5-71,18.79-18.79,48.76-30.17,80.57-30.69,.03,6.36-.31,10.4-.87,17.13l-.21,2.49c-2.18,23.12-12.5,44.96-29.05,61.51-19.02,19.02-44.24,29.5-71,29.5Z";
const WORD = ["M642.86,215.67c-3.87-13.25-10.84-26.38-20.73-39.01l-.07-.08c-11.81-14-25.74-24.94-41.42-32.51-15.71-7.58-32.47-11.42-49.82-11.42-33.03,0-61.36,11.73-84.21,34.85-22.84,23.11-34.42,51.3-34.42,83.78s11.72,61.48,34.84,84.6c23.12,23.12,51.58,34.84,84.6,34.84,23.99,0,46.62-7.61,67.26-22.61,20.62-14.98,35.13-34.17,43.12-57.03l1.39-3.99h-37.73l-.79,1.8c-6.18,14.17-16.45,25.61-30.52,34-14.15,8.44-29.62,12.72-45.97,12.72-20.17,0-38.82-7.5-55.42-22.29-15.65-13.94-23.99-30.25-24.8-48.53h200.47v-3c0-17.45-1.94-32.96-5.78-46.12h0Zm-166.15-28.77c15.69-12.7,33.89-19.14,54.11-19.14s37.77,6.56,53.04,19.5c14.34,12.16,23.78,27.23,28.11,44.84h-163.24c3.86-18.1,13.26-33.29,27.97-45.21Z", "M896.15,137.5c-9.46,0-17.15,7.69-17.15,17.15v17.39c-8.11-11.48-18.64-20.58-31.41-27.14-15.87-8.13-33.4-12.26-52.11-12.26-16.79,0-32.81,5.15-49.36,10.99-40.37,14.23-58.77,50.41-63.8,63.28-5.77,14.58-8.7,28.96-8.7,42.75,0,15.39,2.78,30.83,8.27,45.92,4.42,11.89,9.24,20.78,14.31,26.41,13.95,15.87,29.93,28.09,47.47,36.31,17.57,8.24,35.27,12.41,52.62,12.41,18.46,0,35.87-4.27,51.74-12.68,12.68-6.72,23.06-15.88,30.97-27.29v17.16c0,9.46,7.69,17.15,17.15,17.15s17.15-7.69,17.15-17.15V154.65c0-9.46-7.69-17.15-17.15-17.15Zm-17.15,115.4c0,22.25-8.27,41.8-24.59,58.12-16.32,16.32-35.87,24.59-58.12,24.59-23.63,0-44.22-8.16-61.21-24.25-16.95-16.04-25.54-35.98-25.54-59.27s8.53-43.39,25.37-59.7c16.86-16.34,37.24-24.62,60.58-24.62s43.92,8.26,59.7,24.56c15.8,16.33,23.82,36.71,23.82,60.58Z", "M1141.6,59.88h0c-9.9,0-17.96,8.06-17.96,17.96v113.84h-149.25V77.84c0-9.9-8.06-17.96-17.96-17.96s-17.96,8.06-17.96,17.96V347.1c0,9.9,8.06,17.96,17.96,17.96s17.96-8.06,17.96-17.96v-122.74h149.25v122.74c0,9.9,8.06,17.96,17.96,17.96s17.96-8.06,17.96-17.96V77.84c0-9.9-8.06-17.96-17.96-17.96Z", "M1381.85,137.5c-10.57,0-19.17,8.6-19.17,19.17v101.08c0,10.22-1.06,19.92-3.15,28.83-2.05,8.69-5.66,16.32-10.77,22.7-13.62,17.48-32.41,26.34-55.85,26.34-12.39,0-23.97-2.74-34.4-8.15-10.37-5.38-18.61-13.03-24.49-22.74l-.07-.11c-4.06-6.09-6.76-12.84-8.03-20.08-1.31-7.45-1.98-16.46-1.98-26.77v-101.08c0-10.57-8.6-19.17-19.17-19.17s-19.17,8.6-19.17,19.17v101.08c0,17.65,1.11,32.33,3.29,43.62,2.25,11.71,6.87,21.12,13.72,27.99,13.67,14.75,27.5,25.44,41.13,31.77,13.68,6.36,28.59,9.58,44.32,9.58,17.88,0,34.23-3.5,48.6-10.4,11.27-5.41,20.53-13.02,27.64-22.68v9.06c0,10.13,8.24,18.36,18.36,18.36s18.36-8.24,18.36-18.36V156.67c0-10.57-8.6-19.17-19.17-19.17Z", "M1630.36,166.62h0c-23.92-22.54-53.04-33.97-86.56-33.97-17.66,0-34.72,4.19-50.7,12.46-12.46,6.44-22.37,14.99-29.58,25.48V77.84c0-9.9-8.06-17.96-17.96-17.96s-17.96,8.06-17.96,17.96V348.31c0,9.23,7.51,16.75,16.75,16.75s16.75-7.51,16.75-16.75v-14.77c8.46,10.57,19.95,19.28,34.3,25.98,16.02,7.43,33.24,11.19,51.19,11.19s33.9-3.08,47.49-9.15c15.47-6.88,30.83-18.83,45.66-35.5,7.53-8.34,13.93-19.33,19.04-32.68,5.12-13.36,7.71-27.8,7.71-42.92,0-33.05-12.15-61.26-36.12-83.85Zm.2,84.66c0,23.06-8.21,43.09-24.41,59.55-16.18,16.44-36.07,24.78-59.11,24.78s-44.42-7.95-61.01-23.64c-16.55-15.64-24.94-35.51-24.94-59.07,0-12.52,1.77-23.66,5.27-33.12,3.47-9.38,9.36-18.27,17.5-26.41,8.17-8.17,17.58-14.56,27.96-18.97,10.36-4.4,21.39-6.63,32.79-6.63,23.88,0,44.4,8.02,61,23.83,16.55,15.78,24.95,35.87,24.95,59.69Z"];
// self.NOPH (set only in the Claude artifact copy, where outside images are blocked) draws the illustrated art instead of photos
// branded default picture: soft rose→leaf wash with the BeaHub mark, used whenever a photo is missing or fails to load
const PH_DEF = '/assets/ph/noimg.jpg'; // the branded "no image yet" picture (Triet 28 Dec): a soft photo tile with a crossed-out picture badge
// default for cards whose text sits on the picture: deep rose-to-plum with a large soft mark, so white text stays crisp
const PH_DEF_DARK = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="a" cx=".85" cy=".1" r="1.1"><stop offset="0" stop-color="#E25A93"/><stop offset=".45" stop-color="#9E2F63"/><stop offset="1" stop-color="#3A1E38"/></radialGradient><radialGradient id="b" cx=".1" cy="1" r=".7"><stop offset="0" stop-color="#8FC25A" stop-opacity=".35"/><stop offset="1" stop-color="#8FC25A" stop-opacity="0"/></radialGradient><pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#fff" fill-opacity=".09"/></pattern></defs><rect width="1000" height="700" fill="url(#a)"/><rect width="1000" height="700" fill="url(#b)"/><rect width="1000" height="700" fill="url(#d)"/><g transform="translate(770 250) scale(1.05) translate(-210 -205)"><path d="${MARK}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="5"/></g></svg>`);
const PHD = () => `<img class="ph ph-dk" src="${PH_DEF_DARK}" alt="">`;
// photos are stored in the repo (assets/ph): <id>.jpg 1400 px wide, <id>-sq.jpg 600 px square face-crop for avatars/tiles
const PH = (id, w = 800, extra = '') => id ? `<img class="ph" src="/assets/ph/${id}${/&h=/.test(extra) ? '-sq' : ''}.jpg" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=PH_DEF">` : `<img class="ph" src="${PH_DEF}" alt="">`;
const ART = {
  // the B mark, built for animation: outer and inner outlines draw in white, the rose fill sweeps up through them,
  // a spark runs once round the heart, then it beats. (Same paths as the logo's mark, split into its three outlines.)
  markAnim(h = 120) {
    const S = ["M 351.78,167.29 C 351.78,167.29 351.78,167.29 351.78,167.29 C 332.88,148.39 308.09999999999997,136.29999999999998 281.83,133.12 C 278.65,106.84 266.56,82.07000000000001 247.65999999999997,63.17 C 225.06999999999996,40.58 195.13999999999996,28.14 163.39,28.14 C 131.64000000000001,28.14 101.71999999999998,40.58 79.12999999999998,63.17 C 56.53999999999998,85.76 44.09999999999998,115.68 44.09999999999998,147.43 L 44.09999999999998,370.85 L 267.52,370.85 C 299.27,370.85 329.19,358.41 351.78,335.82000000000005 C 374.36999999999995,313.2300000000001 386.80999999999995,283.31000000000006 386.80999999999995,251.56000000000006 C 386.80999999999995,219.81000000000006 374.36999999999995,189.88000000000005 351.78,167.29000000000008 L 351.78,167.29", "M 267.51,340.51 L 74.43,340.51 L 74.43,147.43 C 74.43,123.78 83.71000000000001,101.48 100.57000000000001,84.62 C 117.43,67.76 139.74,58.480000000000004 163.38,58.480000000000004 C 187.01999999999998,58.480000000000004 209.32999999999998,67.76 226.19,84.62 C 239.15,97.58000000000001 247.9,114.41 251.03,132.26 L 243.41,132.26 C 208.55,132.26 175.70999999999998,145.89 150.95,170.64999999999998 C 126.18999999999998,195.40999999999997 112.55999999999999,228.23999999999998 112.55999999999999,263.10999999999996 L 112.55999999999999,302.37999999999994 L 151.82999999999998,302.37999999999994 C 186.7,302.37999999999994 219.52999999999997,288.74999999999994 244.28999999999996,263.98999999999995 C 265.79999999999995,242.48999999999995 279.21999999999997,214.07999999999996 282.08,184.05999999999995 C 282.12,183.69999999999993 283.0,175.79999999999995 283.19,164.35999999999996 C 302.27,168.54999999999995 318.52,176.94999999999996 330.32,188.74999999999994 C 347.18,205.60999999999996 356.46,227.91999999999996 356.46,251.55999999999995 C 356.46,275.19999999999993 347.18,297.50999999999993 330.32,314.36999999999995 C 313.46,331.22999999999996 291.15,340.50999999999993 267.51,340.50999999999993 L 267.51,340.51", "M 151.82999999999998,272.03999999999996 L 142.89999999999998,272.03999999999996 L 142.89999999999998,263.10999999999996 C 142.89999999999998,236.34999999999997 153.37999999999997,211.12999999999997 172.39999999999998,192.10999999999996 C 191.18999999999997,173.31999999999996 221.15999999999997,161.93999999999994 252.96999999999997,161.41999999999996 C 252.99999999999997,167.77999999999997 252.65999999999997,171.81999999999996 252.09999999999997,178.54999999999995 L 251.88999999999996,181.03999999999996 C 249.70999999999995,204.15999999999997 239.38999999999996,225.99999999999997 222.83999999999995,242.54999999999995 C 203.81999999999994,261.56999999999994 178.59999999999994,272.04999999999995 151.83999999999995,272.04999999999995 L 151.82999999999998,272.03999999999996"], all = S.join(' ');
    return `<svg class="bm" viewBox="20 10 390 380" style="height:${h}px;width:auto" role="img" aria-label="BeaHub">
      <defs><linearGradient id="bmg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#F06BA6"/><stop offset="1" stop-color="#C92D6F"/></linearGradient>
        <clipPath id="bmc"><rect class="bm-rise" x="0" y="0" width="420" height="420"/></clipPath>
        <filter id="bmglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs>
      <g class="bm-body"><path class="bm-fill" d="${all}" fill="url(#bmg)" clip-path="url(#bmc)"/>
      ${S.map((d, i) => `<path class="bm-line" style="--i:${i}" d="${d}" pathLength="1" fill="none" stroke="url(#bmg)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>
      <circle class="bm-spark" r="11" fill="#fff" filter="url(#bmglow)"><animateMotion dur="1.3s" begin="1.55s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".5 0 .3 1" path="${S[0]}"/></circle>
      <circle class="bm-spark core" r="5" fill="#fff"><animateMotion dur="1.3s" begin="1.55s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".5 0 .3 1" path="${S[0]}"/></circle>
    </svg>`;
  },
  // halftone dot globe: dots on latitude rings of a sphere tilted toward the viewer; bigger and brighter where they face you
  globe(o = {}) {
    // dome: the upper half of the sphere seen from just below the equator, so each latitude row arcs gently down at the sides;
    // dots are largest on the front rows near the equator and fade to pin-points toward the top and edges (like a halftone)
    if (o.dome) {
      const R = 96, cx = 100, cy = 104, tilt = (o.tilt ?? -12) * Math.PI / 180, rmax = o.r || 1.9, out = [];
      for (let la = -16; la <= 86; la += o.step || 4.6) {
        const lat = la * Math.PI / 180, ring = Math.max(6, Math.round((o.per || 92) * Math.cos(lat)));
        for (let j = 0; j < ring; j++) {
          const lon = (j / ring) * 2 * Math.PI + (Math.round(la) % 2 ? Math.PI / ring : 0);
          const x = Math.cos(lat) * Math.sin(lon), y = Math.sin(lat), z = Math.cos(lat) * Math.cos(lon);
          const y2 = y * Math.cos(tilt) - z * Math.sin(tilt), z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
          if (z2 < .04) continue;
          const face = Math.pow(z2, 1.5), low = Math.pow(Math.cos(lat), .9), r = rmax * face * low;
          if (r < .14) continue;
          out.push(`<circle cx="${(cx + x * R).toFixed(1)}" cy="${(cy - y2 * R).toFixed(1)}" r="${r.toFixed(2)}" opacity="${(.25 + .75 * face).toFixed(2)}"/>`);
        }
      }
      return `<svg class="globe ${o.cls || ''}" viewBox="0 0 200 200" aria-hidden="true"><g fill="currentColor">${out.join('')}</g></svg>`;
    }
    const R = 96, cx = 100, cy = 100, tilt = (o.tilt ?? -22) * Math.PI / 180, rmax = o.r || 3.1, out = [];
    for (let la = -84; la <= 84; la += o.step || 7) {
      const lat = la * Math.PI / 180, ring = Math.max(4, Math.round(52 * Math.cos(lat)));
      for (let j = 0; j < ring; j++) {
        const lon = (j / ring) * 2 * Math.PI + (la % 14 ? Math.PI / ring : 0);
        const x = Math.cos(lat) * Math.sin(lon), y = Math.sin(lat), z = Math.cos(lat) * Math.cos(lon);
        const y2 = y * Math.cos(tilt) - z * Math.sin(tilt), z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
        if (z2 < .06) continue;
        out.push(`<circle cx="${(cx + x * R).toFixed(1)}" cy="${(cy - y2 * R).toFixed(1)}" r="${(rmax * Math.pow(z2, 1.6)).toFixed(2)}" opacity="${(.2 + .8 * z2).toFixed(2)}"/>`);
      }
    }
    return `<svg class="globe ${o.cls || ''}" viewBox="0 0 200 200" aria-hidden="true"><g fill="currentColor">${out.join('')}</g></svg>`;
  },
  logo(h = 34, cls = '', word = '#7bb441') {
    return `<svg class="${cls}" viewBox="0 0 1694 420" style="height:${h}px;width:auto" role="img" aria-label="BeaHub"><path d="${MARK}" fill="#dc3b7f" stroke="#dc3b7f" stroke-width="3"/>${WORD.map(d => `<path d="${d}" fill="${word}" stroke="${word}" stroke-width="3"/>`).join('')}</svg>`;
  },
  mark(h = 40, c = '#dc3b7f') { return `<svg viewBox="30 25 360 360" style="height:${h}px;width:${h}px" aria-hidden="true"><path d="${MARK}" fill="${c}"/></svg>`; },
  tones: { Hair: ['#F4DCCF', '#B5664A'], Color: ['#EBD6EA', '#8B3F86'], Skin: ['#DCEBD6', '#4C7A3A'], Nails: ['#F7D8E2', '#C23C70'], Grooming: ['#E2DCD3', '#5E5145'], Massage: ['#EEE3D0', '#8C6A3B'], Combo: ['#F5DDE7', '#B4245F'] },
  service(cat, h) {
    const SP = { Hair: 'photo-1562322140-8baeececf3df', Color: 'photo-1605980625982-b128a7e7fde2', Skin: 'photo-1570172619644-dfd03ed5d881', Nails: 'photo-1604654894610-df63bc536371', Grooming: 'photo-1503951914875-452162b0f3f1', Massage: 'photo-1600334129128-685c5582fd35', Combo: 'photo-1634449571010-02389ed0f9b0' };
    if (SP[cat] && !self.NOPH) return PH(SP[cat]);
    const [bg, fg] = this.tones[cat] || this.tones.Combo;
    const m = {
      Hair: `<path d="M70 30c-30 40 20 60-10 110M90 26c-30 44 22 62-8 118M110 30c-28 40 22 60-6 112" stroke="${fg}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/><rect x="132" y="54" width="18" height="86" rx="6" fill="${fg}" opacity=".9"/><path d="M150 62h16M150 74h16M150 86h16M150 98h16M150 110h16M150 122h16" stroke="${fg}" stroke-width="4" stroke-linecap="round"/>`,
      Color: [0, 1, 2, 3, 4].map(i => `<rect x="96" y="34" width="34" height="104" rx="10" fill="${['#F2B5A0', '#D9739A', '#A24C8F', '#6F3A73', '#3B2340'][i]}" transform="rotate(${-40 + i * 20} 113 130)"/>`).join('') + `<circle cx="113" cy="130" r="7" fill="#fff"/>`,
      Skin: `<path d="M100 40s34 36 34 60a34 34 0 0 1-68 0c0-24 34-60 34-60z" fill="${fg}" opacity=".85"/><path d="M88 96a14 14 0 0 0 14 14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="150" cy="62" r="10" fill="#fff" opacity=".7"/><circle cx="160" cy="92" r="6" fill="#fff" opacity=".6"/><path d="M40 140c10-30 30-44 56-46-6 26-24 42-56 46z" fill="${fg}" opacity=".5"/>`,
      Nails: `<rect x="86" y="70" width="48" height="66" rx="14" fill="${fg}"/><rect x="98" y="40" width="24" height="34" rx="6" fill="#3B2340"/><rect x="94" y="88" width="32" height="20" rx="4" fill="#fff" opacity=".85"/><ellipse cx="150" cy="128" rx="14" ry="20" fill="${fg}" opacity=".5" transform="rotate(20 150 128)"/>`,
      Grooming: `<path d="M60 92c14-14 30-10 40 0 10-10 26-14 40 0-10 4-16 18-40 10-24 8-30-6-40-10z" fill="${fg}"/><circle cx="76" cy="122" r="12" fill="none" stroke="${fg}" stroke-width="5"/><circle cx="124" cy="122" r="12" fill="none" stroke="${fg}" stroke-width="5"/><path d="M84 114 150 46M116 114 50 46" stroke="${fg}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`,
      Massage: `<ellipse cx="100" cy="132" rx="54" ry="13" fill="${fg}" opacity=".9"/><ellipse cx="100" cy="108" rx="40" ry="12" fill="${fg}" opacity=".75"/><ellipse cx="100" cy="87" rx="28" ry="10" fill="${fg}" opacity=".6"/><path d="M118 70c0-22 14-34 34-36-2 22-14 34-34 36z" fill="#6E8F4A"/>`,
      Combo: `<path d="M70 40c-24 36 18 56-8 100M90 36c-24 40 18 58-6 104" stroke="${fg}" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="118" y="60" width="26" height="80" rx="9" fill="#A24C8F" transform="rotate(14 130 130)"/><rect x="118" y="60" width="26" height="80" rx="9" fill="#D9739A"/>`
    };
    return `<svg viewBox="0 0 200 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true"${h ? ` style="height:${h}px"` : ''}><rect width="200" height="170" fill="${bg}"/><circle cx="170" cy="20" r="60" fill="#fff" opacity=".35"/>${m[cat] || m.Combo}</svg>`;
  },
  product(kind, h) {
    // Real product photos (Unsplash License); falls back to the drawn art below
    const PHOTO = {
      shampoo: 'photo-1597931752949-98c74b5b159f', oil: 'photo-1781344116880-029945a42b75',
      mask: 'photo-1785581778868-79100f7fe56c', comb: 'photo-1587477444258-096b2d514c12',
      cream: '', set: '' // the hand cream and the gift set have no photo yet: they show the branded default
    };
    if (kind in PHOTO && !self.NOPH) return PH(PHOTO[kind], 640, '&h=640');
    const P = {
      shampoo: ['#EADFF0', `<rect x="78" y="52" width="44" height="98" rx="14" fill="#fff"/><rect x="90" y="36" width="20" height="18" rx="4" fill="#3B2340"/><path d="M100 36V22h18" stroke="#3B2340" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="84" y="84" width="32" height="40" rx="4" fill="#CE3A7A" opacity=".9"/><path d="M92 98h16M92 108h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
      oil: ['#F3E3CF', `<rect x="76" y="70" width="48" height="80" rx="16" fill="#C98A3E"/><rect x="76" y="70" width="48" height="80" rx="16" fill="#fff" opacity=".18"/><rect x="88" y="50" width="24" height="22" rx="4" fill="#2B1A2B"/><rect x="94" y="28" width="12" height="24" rx="6" fill="#2B1A2B"/><rect x="84" y="96" width="32" height="30" rx="3" fill="#F8EEDD"/><circle cx="100" cy="111" r="6" fill="#7BB441"/>`],
      mask: ['#DCE6DA', `<rect x="62" y="92" width="76" height="56" rx="14" fill="#fff"/><rect x="58" y="78" width="84" height="20" rx="8" fill="#7A8F6E"/><rect x="74" y="112" width="52" height="20" rx="4" fill="#E8EFE4"/><path d="M84 122h32" stroke="#7A8F6E" stroke-width="3" stroke-linecap="round"/>`],
      comb: ['#E7E1DA', `<g transform="rotate(-24 100 100)"><rect x="40" y="82" width="120" height="22" rx="10" fill="#2B1A2B"/>${Array.from({ length: 13 }, (_, i) => `<rect x="${48 + i * 8}" y="102" width="4" height="${i < 6 ? 30 : 22}" rx="2" fill="#2B1A2B"/>`).join('')}</g>`],
      cream: ['#F6DDE6', `<path d="M70 60h60l-8 86H78z" fill="#fff"/><rect x="88" y="146" width="24" height="12" rx="3" fill="#CE3A7A"/><path d="M70 60h60v-8H70z" fill="#E7C7D4"/><rect x="84" y="88" width="32" height="34" rx="3" fill="#FBEAF1"/><circle cx="100" cy="105" r="8" fill="#CE3A7A" opacity=".8"/>`],
      set: ['#EDE3F0', `<rect x="44" y="70" width="34" height="80" rx="11" fill="#fff"/><rect x="52" y="56" width="18" height="16" rx="3" fill="#3B2340"/><rect x="84" y="84" width="34" height="66" rx="12" fill="#C98A3E"/><rect x="93" y="68" width="16" height="18" rx="3" fill="#2B1A2B"/><rect x="124" y="104" width="42" height="46" rx="10" fill="#fff"/><rect x="120" y="94" width="50" height="14" rx="6" fill="#CE3A7A"/>`]
    };
    const [bg, body] = P[kind] || P.shampoo;
    return `<svg viewBox="0 0 200 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"${h ? ` style="height:${h}px"` : ''}><rect width="200" height="190" fill="${bg}"/><circle cx="100" cy="96" r="70" fill="#fff" opacity=".4"/><ellipse cx="100" cy="156" rx="52" ry="8" fill="#000" opacity=".08"/>${body}</svg>`;
  },
  portrait(p) {
    if (p && p.img && !self.NOPH) return PH(p.img, 400, '&h=400&crop=faces');
    const { bg = '#F1D9E2', skin = '#E7B999', hair = '#3B2A25', top = '#2B1A2B', style = 'long' } = p || {};
    const hairs = {
      long: `<path d="M58 70c0-26 18-40 42-40s42 14 42 40v58H58z" fill="${hair}"/>`,
      bob: `<path d="M60 74c0-28 18-42 40-42s40 14 40 42v26c-8 4-14 2-18-2H78c-4 4-10 6-18 2z" fill="${hair}"/>`,
      short: `<path d="M66 64c0-20 14-32 34-32s34 12 34 32c-6-8-18-12-34-12s-28 4-34 12z" fill="${hair}"/>`,
      bun: `<circle cx="100" cy="28" r="16" fill="${hair}"/><path d="M64 70c0-24 16-36 36-36s36 12 36 36c-8-12-20-18-36-18s-28 6-36 18z" fill="${hair}"/>`
    };
    return `<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="${bg}"/>${style === 'long' || style === 'bob' ? hairs[style] : ''}<path d="M40 200c4-38 30-58 60-58s56 20 60 58z" fill="${top}"/><rect x="88" y="116" width="24" height="30" rx="10" fill="${skin}"/><ellipse cx="100" cy="86" rx="32" ry="38" fill="${skin}"/>${style === 'short' || style === 'bun' ? hairs[style] : `<path d="M68 78c4-22 18-34 32-34s28 10 32 30c-14-2-30-8-38-20-6 12-14 20-26 24z" fill="${hair}"/>`}<path d="M88 100c6 5 18 5 24 0" stroke="#9C5D4A" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/></svg>`;
  },
  scene() {
    if (!self.NOPH) return PH('photo-1626383137804-ff908d2753a2', 1100);
    return `<svg viewBox="0 0 520 440" aria-hidden="true" style="width:100%;height:100%">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7C9D9"/><stop offset="1" stop-color="#FBE9DD"/></linearGradient><linearGradient id="mir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9DDE6"/><stop offset="1" stop-color="#BFA9BB"/></linearGradient></defs>
<path d="M60 440V170a110 110 0 0 1 220 0v270z" fill="url(#sky)"/><circle cx="210" cy="180" r="34" fill="#fff" opacity=".7"/>
<path d="M60 300c50-30 90-10 120-30s70-20 100 0v140H60z" fill="#E9A9BE" opacity=".5"/>
<path d="M60 440V170a110 110 0 0 1 220 0v270" fill="none" stroke="#5A3A57" stroke-width="10"/><path d="M170 60v380M60 250h220" stroke="#5A3A57" stroke-width="6"/>
<path d="M330 330V200a60 60 0 0 1 120 0v130z" fill="url(#mir)" stroke="#C9A27C" stroke-width="8"/><path d="M350 230l30-30M352 262l60-60" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>
<path d="M390 0v70" stroke="#C9A27C" stroke-width="3"/><path d="M360 96a30 26 0 0 1 60 0z" fill="#C9A27C"/><ellipse cx="390" cy="98" rx="14" ry="5" fill="#FFF3D6"/>
<rect x="300" y="352" width="170" height="16" rx="8" fill="#C9A27C"/>
<g><path d="M170 330c0-34 20-50 60-50h40c40 0 60 16 60 50v40H170z" fill="#CE3A7A"/><path d="M170 330c0-34 20-50 60-50h40c40 0 60 16 60 50" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/><rect x="160" y="360" width="180" height="34" rx="16" fill="#B4245F"/><rect x="236" y="394" width="28" height="30" fill="#5A3A57"/><rect x="200" y="420" width="100" height="12" rx="6" fill="#5A3A57"/></g>
<g class="float"><path d="M478 440c-6-60 0-110 8-150M478 440c-20-50-40-80-60-96M478 440c12-40 30-70 40-84" stroke="#4F7A2E" stroke-width="4" fill="none"/><ellipse cx="486" cy="290" rx="14" ry="30" fill="#7BB441" transform="rotate(14 486 290)"/><ellipse cx="420" cy="344" rx="12" ry="26" fill="#6AA035" transform="rotate(-50 420 344)"/><ellipse cx="516" cy="356" rx="10" ry="24" fill="#8CC352" transform="rotate(40 516 356)"/></g>
<path d="M448 440h60l-6-40h-48z" fill="#E2D3C4"/></svg>`;
  },
  storefront() {
    if (!self.NOPH) return PH('photo-1695527081827-fdbc4e77be9b', 1200);
    return `<svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="width:100%;height:100%"><rect width="600" height="260" fill="#F3E7EE"/><rect y="210" width="600" height="50" fill="#E6D6DF"/><rect x="120" y="60" width="360" height="160" fill="#2B1A2B"/><rect x="110" y="44" width="380" height="30" rx="6" fill="#3D2540"/><g transform="translate(240 48) scale(.06)"><path d="${MARK}" fill="#dc3b7f"/></g><text x="272" y="66" fill="#F3E7EE" font-family="Noto Serif Display,serif" font-size="18">BeaHub Salon</text><rect x="140" y="92" width="130" height="118" rx="4" fill="#F7C9D9" opacity=".85"/><rect x="330" y="92" width="130" height="118" rx="4" fill="#F7C9D9" opacity=".85"/><rect x="282" y="110" width="36" height="100" rx="3" fill="#B4245F"/><circle cx="310" cy="162" r="3" fill="#F3E7EE"/><path d="M140 92h130M330 92h130" stroke="#fff" stroke-width="2"/><path d="M168 210c0-30 14-46 36-46s36 16 36 46z" fill="#CE3A7A" opacity=".8"/><circle cx="404" cy="150" r="22" fill="#7BB441" opacity=".8"/><rect x="400" y="170" width="8" height="40" fill="#4F7A2E"/><circle cx="60" cy="190" r="30" fill="#7BB441" opacity=".5"/><circle cx="560" cy="180" r="40" fill="#7BB441" opacity=".45"/></svg>`;
  }
};
