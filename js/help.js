// BeaHub Help Centre — renders the synced guides (js/help-data.js) in the app's look.
// Pages are addressed by hash (#h01…#h40) so the Screens viewer can browse them like app screens.
const ORDER = HELP.map(p => p.id);
const SC = Object.fromEntries(HELP.map(p => [p.id, { g: p.g, n: p.n }]));
{
  const m = location.search.match(/[?&]sat=(\d+)/); if (m) document.documentElement.style.setProperty('--sat', m[1] + 'px');
}
const HC = (() => {
  const $ = s => document.querySelector(s);
  const byId = Object.fromEntries(HELP.map(p => [p.id, p]));
  const GI = { 'Getting started': 'spark', Settings: 'sliders', Appointments: 'cal', 'Services & products': 'scissors', 'Customers & orders': 'user', Marketing: 'tag', 'Team & payroll': 'wallet', Warehouse: 'truck', Insights: 'bolt', Billing: 'receipt', Apps: 'device', 'Help & legal': 'help', Home: 'home' };
  const icon = (n, s) => `<svg class="hi" viewBox="0 0 256 256" aria-hidden="true"${s ? ` style="width:${s}px;height:${s}px"` : ''}>${ICONS[n] || ''}</svg>`;
  const groups = [...new Set(HELP.map(p => p.g))].filter(g => g !== 'Home');
  const mins = p => Math.max(2, Math.round(p.text.split(' ').length / 180));
  let cur = null;

  const nav = () => `<nav class="hn" aria-label="Guides">${groups.map(g => `<div class="hn-g"><h4>${icon(GI[g] || 'info')}<span>${g}</span></h4>${HELP.filter(p => p.g === g).map(p => `<a href="#${p.id}" data-h="${p.id}" class="${p.id === cur ? 'on' : ''}">${p.n}</a>`).join('')}</div>`).join('')}</nav>`;

  const top = () => `<header class="htop"><div class="htop-in">
    <a class="hbrand" href="#h01" data-h="h01" aria-label="BeaHub Help Centre home">${ART.logo(24)}<i></i><span>Help Centre</span></a>
    <button class="hsearch" data-act="search" aria-label="Search the guides">${icon('search')}<span>Search guides</span><kbd>⌘K</kbd></button>
    <div class="htop-r"><a class="hbtn ghost" href="#h39" data-h="h39">${icon('chat')}<span>Contact support</span></a><a class="hbtn pri" href="/app" target="_blank" rel="noopener"><span>Open BeaHub</span>${icon('arrow')}</a>
    <button class="hmenu" data-act="menu" aria-label="Browse all guides">${icon('grid')}</button></div></div></header>`;

  // ---------- home ----------
  function home() {
    const p = byId.h01, t = document.createElement('div'); t.innerHTML = p.html;
    const secs = [...t.querySelectorAll('section.hb')];
    const find = h => secs.find(s => (s.querySelector('h2') || {}).textContent === h);
    const start = find('Start here'), what = find('What you can do in BeaHub'), hand = find('Need a hand?');
    const intro = secs[0].querySelector('p');
    const CI = ['spark', 'cal', 'device', 'wallet'];
    const cards = start ? [...start.querySelectorAll('li')].map((li, k) => {
      const b = li.querySelector('b'), links = [...li.querySelectorAll('a')];
      const desc = li.innerHTML.replace(/<b>.*?<\/b>/, '').replace(/<a[\s\S]*$/, '').trim();
      return `<article class="hsc"><span class="hsc-ic">${icon(CI[k] || 'info', 26)}</span><h3>${b ? b.textContent : ''}</h3><p>${desc}</p><div class="hsc-l">${links.map(a => `<a href="${a.getAttribute('href')}" data-h="${a.dataset.h}">${a.textContent}${icon('right', 14)}</a>`).join('')}</div></article>`;
    }).join('') : '';
    const rows = what ? [...what.querySelectorAll('tbody tr')].map(tr => {
      const [a, b] = tr.children; const links = [...b.querySelectorAll('a')];
      return `<a class="hw" href="${links[0].getAttribute('href')}" data-h="${links[0].dataset.h}"><span class="hw-q">${a.textContent}</span><span class="hw-to">${links.map(l => `<em>${l.textContent}</em>`).join('')}</span>${icon('right', 16)}</a>`;
    }).join('') : '';
    const pop = ['h14', 'h15', 'h27', 'h29', 'h35', 'h17'].map(i => `<a href="#${i}" data-h="${i}">${byId[i].n}</a>`).join('');
    return `<main class="hhome">
      <section class="hhero"><div class="hhero-t">
        <p class="hey">Guides for salon owners & teams</p>
        <h1>BeaHub Help Centre</h1>
        <p class="hlead">${p.lead}</p>
        <p class="hsub">${intro ? intro.innerHTML : ''}</p>
        <button class="hbig" data-act="search">${icon('search', 22)}<span>Search for a guide — bookings, payroll, stock…</span><kbd>⌘K</kbd></button>
        <div class="hpop"><span>Popular</span>${pop}</div>
      </div>
      <div class="hhero-v" aria-hidden="true"><figure class="hv-tab"><img src="/assets/help/s02.webp" alt=""></figure><figure class="hv-ph"><img src="/assets/help/c09.webp" alt=""></figure>
        <div class="hv-chip a"><i class="hv-ic">${icon('check', 16)}</i><span><b>Checked in</b><small>Sarah · Color Treatment</small></span></div>
        <div class="hv-chip b"><i class="hv-ic">${icon('star', 16)}</i><span><b>4.9 average</b><small>214 reviews this month</small></span></div></div>
      </section>
      <section class="hsec"><div class="hsec-h"><h2>Start here</h2></div><div class="hsc-g">${cards}</div></section>
      <section class="hsec"><div class="hsec-h"><h2>What you can do in BeaHub</h2><p>I want to…</p></div><div class="hw-g">${rows}</div></section>
      <section class="hsec">${helpBand(hand)}</section>
      ${foot()}
    </main>`;
  }
  function helpBand(hand) {
    return `<div class="hband"><img src="/assets/bea/wave-bust.webp" alt="" class="hband-bea"><div class="hband-t"><p class="hey">Need a hand?</p><h2>Talk to a real person.</h2><p>${hand ? (hand.querySelector('p') || {}).innerHTML || '' : 'Email sales@beahub.com or call +1 951 888 9080.'}</p></div>
      <div class="hband-a"><a class="hbtn lite" href="mailto:sales@beahub.com">${icon('mail')}<span>sales@beahub.com</span></a><a class="hbtn lite" href="tel:+19518889080">${icon('phone')}<span>+1 951 888 9080</span></a><a class="hbtn pri" href="#h39" data-h="h39"><span>All ways to reach us</span>${icon('arrow')}</a></div></div>`;
  }
  const foot = () => `<footer class="hfoot"><span>${ART.logo(18)}</span><span>© 2026 BeaHub · Toronto & Kingston, Canada</span><span class="hfoot-l"><a href="#h40" data-h="h40">Terms & privacy</a><a href="#h39" data-h="h39">Contact support</a></span></footer>`;

  // ---------- guide ----------
  function guide(p) {
    const i = ORDER.indexOf(p.id), prev = byId[ORDER[i - 1]], next = byId[ORDER[i + 1]];
    const toc = p.toc.length > 1 ? `<aside class="htoc"><h4>On this page</h4>${p.toc.map(([h, t]) => `<a href="#${p.id}" data-to="${h}">${t}</a>`).join('')}<a class="htoc-top" href="#${p.id}" data-to="">${icon('arrow', 14)}Back to top</a></aside>` : '<aside class="htoc"></aside>';
    const pn = (q, lb) => q ? `<a class="hpn ${lb === 'Next' ? 'nx' : ''}" href="#${q.id}" data-h="${q.id}"><small>${lb} · ${q.g}</small><b>${q.n}</b></a>` : '<span></span>';
    return `<div class="hgrid">${nav()}<main class="hart">
      <div class="hcrumb"><a href="#h01" data-h="h01">Help Centre</a>${icon('right', 12)}<span>${p.g}</span></div>
      <h1>${p.title}</h1>
      ${p.lead ? `<p class="hlead">${p.lead}</p>` : ''}
      <div class="hmeta"><span>${icon('clock', 15)}${mins(p)} min read</span><span>${icon('cal', 15)}Updated Dec 2026</span></div>
      <div class="hbody">${p.html.replace(/\{IC:(\w+)\}/g, (_, n) => icon(n, 18))}</div>
      <div class="hfb"><span>Was this guide helpful?</span><button data-act="fb">${icon('check', 16)}Yes</button><button data-act="fb">${icon('x', 16)}Not really</button></div>
      <nav class="hpns" aria-label="More guides">${pn(prev, 'Previous')}${pn(next, 'Next')}</nav>
      ${helpBand(null)}
      ${foot()}
    </main>${toc}</div>`;
  }

  // ---------- search ----------
  function search(open) {
    let el = $('#hq');
    if (!open) { if (el) el.remove(); return; }
    if (el) return;
    el = document.createElement('div'); el.id = 'hq'; el.innerHTML = `<div class="hq-bg" data-act="qclose"></div><div class="hq-p" role="dialog" aria-label="Search the guides"><span class="sh-grab"></span><label class="hq-f">${icon('search', 20)}<input type="search" placeholder="Search guides" autocomplete="off"><button data-act="qclose" class="hq-x">Cancel</button></label><div class="hq-r"></div></div>`;
    document.body.append(el);
    const inp = el.querySelector('input'), out = el.querySelector('.hq-r');
    const run = () => {
      const q = inp.value.trim().toLowerCase();
      const hits = q ? HELP.map(p => { const tl = p.title.toLowerCase(), tx = p.text.toLowerCase(); const s = (tl.includes(q) ? 10 : 0) + (p.n.toLowerCase().includes(q) ? 8 : 0) + (tx.split(q).length - 1); return [s, p, tx.indexOf(q)]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 8) : ['h03', 'h14', 'h15', 'h27', 'h29', 'h35'].map(i => [1, byId[i], -1]);
      const snip = (p, k) => { if (k < 0) return p.lead ? p.lead.replace(/<[^>]+>/g, '') : ''; const s = p.text.slice(Math.max(0, k - 50), k + 90); return '…' + s.replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig'), m => `<mark>${m}</mark>`) + '…'; };
      out.innerHTML = (q ? '' : '<h5>Suggested</h5>') + (hits.length ? hits.map(([, p, k]) => `<a href="#${p.id}" data-h="${p.id}" class="hq-i"><span class="hq-ic">${icon(GI[p.g] || 'info', 18)}</span><span><b>${p.title}</b><small>${p.g}</small><em>${snip(p, k)}</em></span>${icon('right', 16)}</a>`).join('') : `<p class="hq-0"><img src="/assets/bea/search-bust.webp" alt="">No guide matches “${inp.value}”. Try another word, or <a href="#h39" data-h="h39">contact support</a>.</p>`);
    };
    inp.addEventListener('input', run); run(); setTimeout(() => inp.focus(), 50);
  }
  function menu(open) {
    let el = $('#hm');
    if (!open) { if (el) el.remove(); return; }
    el = document.createElement('div'); el.id = 'hm'; el.innerHTML = `<div class="hq-bg" data-act="mclose"></div><div class="hm-p" role="dialog" aria-label="All guides"><span class="sh-grab"></span><div class="hm-h"><b>All guides</b><button data-act="mclose" class="hq-x">Done</button></div>${nav()}</div>`;
    document.body.append(el);
  }
  function toast(t) { const d = document.createElement('div'); d.className = 'htoast'; d.innerHTML = icon('check', 18) + t; document.body.append(d); setTimeout(() => d.remove(), 2600); }

  // ---------- router ----------
  function render() {
    const id = (location.hash.match(/h\d\d/) || ['h01'])[0];
    cur = byId[id] ? id : 'h01'; const p = byId[cur];
    document.title = (cur === 'h01' ? '' : p.title + ' · ') + 'BeaHub Help Centre';
    document.body.classList.toggle('is-home', cur === 'h01');
    $('#hc').innerHTML = top() + (cur === 'h01' ? home() : guide(p));
    search(false); menu(false); scrollTo(0, 0); spy();
    const a = document.querySelector('.hn a.on'); if (a) a.scrollIntoView({ block: 'center' });
  }
  function spy() {
    const links = [...document.querySelectorAll('.htoc a[data-to]:not(.htoc-top)')]; if (!links.length) return;
    const hs = links.map(a => document.getElementById(a.dataset.to)).filter(Boolean);
    const on = () => { let k = 0; hs.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) k = i; }); links.forEach((a, i) => a.classList.toggle('on', i === k)); };
    removeEventListener('scroll', HC._spy); HC._spy = on; addEventListener('scroll', on, { passive: true }); on();
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act],[data-to],[data-h]'); if (!t) return;
    if (t.dataset.to !== undefined) { e.preventDefault(); const h = t.dataset.to && document.getElementById(t.dataset.to); scrollTo({ top: h ? h.getBoundingClientRect().top + scrollY - 92 : 0, behavior: 'smooth' }); return; }
    if (t.dataset.h) { e.preventDefault(); if (location.hash.slice(1) !== t.dataset.h) location.hash = t.dataset.h; else render(); return; }
    const a = t.dataset.act;
    if (a === 'search') search(true); else if (a === 'qclose') search(false);
    else if (a === 'menu') menu(true); else if (a === 'mclose') menu(false);
    else if (a === 'fb') { t.parentNode.innerHTML = `<span class="hfb-ok">${icon('heart', 18)}Thanks — your feedback helps us improve these guides.</span>`; }
  });
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search(true); } if (e.key === 'Escape') { search(false); menu(false); } });
  addEventListener('hashchange', render);
  render();
  return { render, toast };
})();
