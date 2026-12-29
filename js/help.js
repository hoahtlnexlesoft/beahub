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
  let cur = null;

  const handH = (() => { const t = document.createElement('div'); t.innerHTML = byId.h01.html; const h = [...t.querySelectorAll('section.hb h2')].find(x => x.textContent === 'Need a hand?'); return h ? h.textContent : ''; })();
  const nav = side => `<nav class="hn${side ? ' hn-side' : ''}" aria-label="Guides">${groups.map(g => { const ps = HELP.filter(p => p.g === g), open = !side || ps.some(p => p.id === cur);
    return `<div class="hn-g${open ? ' op' : ''}"><button class="hn-gh" data-act="grp" aria-expanded="${open}">${icon(GI[g] || 'info')}<span>${g}</span><em>${ps.length}</em>${icon('down', 14)}</button><div class="hn-l"><div>${ps.map(p => `<a href="#${p.id}" data-h="${p.id}" class="${p.id === cur ? 'on' : ''}">${p.n}</a>`).join('')}</div></div></div>`; }).join('')}${side && handH ? `<div class="hn-help"><span class="hn-bea"><img src="/assets/bea/wave-bust.webp" alt=""></span><b>${handH}</b><a href="mailto:sales@beahub.com">${icon('mail', 16)}<span>sales@beahub.com</span></a><a href="tel:+19518889080">${icon('phone', 16)}<span>+1 951 888 9080</span></a></div>` : ''}</nav>`;

  const top = () => `<header class="htop"><div class="htop-in">
    <a class="hbrand" href="#h01" data-h="h01" aria-label="BeaHub Help Centre home">${ART.logo(24)}<i></i><span>Help Centre</span></a>
    <button class="hsearch" data-act="search" aria-label="Search">${icon('search')}<span>Search</span><kbd>⌘K</kbd></button>
    <div class="htop-r"><a class="hcta" href="#h39" data-h="h39">${icon('mail', 16)}<span>${byId.h39.n}</span></a><button class="hmenu" data-act="menu" aria-label="Browse all guides">${icon('grid')}</button></div></div></header>`;

  // ---------- home: a landing page built only from the wireframe's home content ----------
  function home() {
    const p = byId.h01, t = document.createElement('div'); t.innerHTML = p.html;
    const secs = [...t.querySelectorAll('section.hb')];
    const find = h => secs.find(s => (s.querySelector('h2') || {}).textContent === h);
    const start = find('Start here'), what = find('What you can do in BeaHub'), hand = find('Need a hand?');
    const intro = secs[0].querySelector('p'), fig = secs[0].querySelector('figure');
    const CI = ['spark', 'cal', 'device', 'wallet'];
    const rows = start ? [...start.querySelectorAll('li')].map((li, k) => {
      const b = li.querySelector('b'), links = [...li.querySelectorAll('a')];
      const desc = li.innerHTML.replace(/<b>.*?<\/b>/, '').replace(/<a[\s\S]*$/, '').trim();
      return `<article class="st"><span class="st-ic">${icon(CI[k] || 'info', 28)}</span><h3>${b ? b.textContent : ''}</h3><p>${desc}</p>
        <div class="st-l">${links.map(a => `<a href="${a.getAttribute('href')}" data-h="${a.dataset.h}"><span>${a.textContent}</span>${icon('right', 14)}</a>`).join('')}</div></article>`;
    }).join('') : '';
    const head = what ? [...what.querySelectorAll('thead th')].map(x => x.textContent) : ['', ''];
    const tasks = what ? [...what.querySelectorAll('tbody tr')].map(tr => {
      const [a, b] = tr.children; const links = [...b.querySelectorAll('a')];
      const pg = byId[links[0].dataset.h] || {};
      return `<a class="tk" href="${links[0].getAttribute('href')}" data-h="${links[0].dataset.h}"><span class="tk-ic">${icon(GI[pg.g] || 'info', 18)}</span><span class="tk-q">${a.textContent}</span><span class="tk-to"><span>${links.map(l => l.textContent).join(' · ')}</span>${icon('right', 14)}</span></a>`;
    }).join('') : '';
    return `<main class="lnd">
      <section class="hx"><div class="hx-t">
        <h1>BeaHub <em>Help Centre</em></h1>
        <p class="hx-lead">${p.lead}</p>
        <p class="hx-sub">${intro ? intro.innerHTML : ''}</p>
        <button class="hx-q" data-act="search" aria-label="Search">${icon('search', 20)}<span>Search</span><kbd>⌘K</kbd></button>
      </div>
      <figure class="hx-v"><div class="hx-stage">
        <div class="hx-tab"><img src="${fig ? fig.querySelector('img').getAttribute('src') : '/assets/help/t-c09.webp'}" alt="${fig ? fig.querySelector('img').alt : ''}"></div>
        <div class="hx-ph" aria-hidden="true"><img src="/assets/help/c26.webp" alt=""></div>
      </div>${fig ? `<figcaption>${fig.querySelector('img').alt}</figcaption>` : ''}</figure></section>
      <section class="ls"><div class="ls-h"><h2>${start ? start.querySelector('h2').textContent : ''}</h2></div><div class="st-g">${rows}</div></section>
      <section class="ls"><div class="ls-h"><h2>${what ? what.querySelector('h2').textContent : ''}</h2></div><p class="tk-hd"><span>${head[0]}</span>${icon('right', 12)}<span>${head[1]}</span></p><div class="tk-card tk-v2"><div class="tk-g">${tasks}</div></div></section>
      ${hand ? `<section class="ls">${helpBand(hand)}</section>` : ''}
      ${foot()}
    </main>`;
  }
  function helpBand(hand) {
    return `<div class="hband"><span class="hband-bea"><img src="/assets/bea/wave-bust.webp" alt=""></span><div class="hband-t"><h2>${hand.querySelector('h2').textContent}</h2><p>${(hand.querySelector('p') || {}).innerHTML || ''}</p></div>
      <div class="hband-a"><a class="hbtn lite" href="mailto:sales@beahub.com">${icon('mail')}<span>sales@beahub.com</span></a><a class="hbtn lite" href="tel:+19518889080">${icon('phone')}<span>+1 951 888 9080</span></a></div></div>`;
  }
  const foot = () => `<footer class="hfoot"><span>${ART.logo(18)}</span><span class="hfoot-l"><a href="#h40" data-h="h40">${byId.h40.n}</a><a href="#h39" data-h="h39">${byId.h39.n}</a></span></footer>`;

  // ---------- contact support (H39): the same content, laid out as contact cards ----------
  function contactBody(p) {
    const t = document.createElement('div'); t.innerHTML = p.html;
    const sec = id => t.querySelector('#' + id).closest('section');
    const rows = id => [...sec(id).querySelectorAll('tbody tr')].map(tr => [tr.children[0].textContent.trim(), tr.children[1]]);
    const ways = rows('ways-to-reach-us'), get = k => (ways.find(r => r[0] === k) || [])[1];
    const formNote = sec('ways-to-reach-us').querySelector('p').innerHTML;
    const email = get('Email').textContent.trim(), ph = get('Phone').textContent.trim(), ph2 = get('Phone (Kingston office)').textContent.trim(), form = get('Contact form').textContent.trim();
    const tel = n => 'tel:' + n.replace(/[^+\d]/g, '');
    const card = (ic, lb, v, sub, href, ext) => `<${href ? `a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}` : 'div'} class="cx-c rv${ic === 'phone' ? ' ring' : ''}"><span class="cx-ic">${icon(ic, 22)}</span><small>${lb}</small>${v ? `<b>${v}</b>` : ''}${sub ? `<p>${sub}</p>` : ''}${href ? `<span class="cx-go">${icon('arrow', 16)}</span>` : ''}</${href ? 'a' : 'div'}>`;
    const offices = rows('our-offices').map(([c, a]) => { const [city, country] = c.split(', '); const addr = a.textContent.trim();
      return `<a class="cx-o rv" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}" target="_blank" rel="noopener"><span class="cx-ic">${icon('pin', 22)}</span><div><small>${country}</small><h3>${city}</h3><p>${addr}</p></div><span class="cx-go">${icon('arrow', 16)}</span></a>`; }).join('');
    const faster = sec('help-us-help-you-faster'), wait = [...sec('while-you-wait').querySelectorAll('li')];
    const WI = [['search', 'search', null], ['alert', null, 'h04'], ['receipt', null, 'h34']];
    const waitCards = wait.map((li, k) => { const [ic, act, h] = WI[k] || ['info']; const txt = li.innerHTML.replace(/<a [^>]*>(.*?)<\/a>/, '<b>$1</b>');
      return `<button class="cx-w rv" ${act ? `data-act="${act}"` : `data-h="${h}"`}><span class="cx-ic sm">${icon(ic, 18)}</span><span>${txt}</span>${icon('right', 16)}</button>`; }).join('');
    const fig = t.querySelector('figure.tb'), phf = t.querySelector('figure.ph');
    return `<section class="hb lv2 cx"><h2 id="ways-to-reach-us">Ways to reach us</h2>
      <div class="cx-mail rv"><span class="cx-av"><img src="/assets/bea/mail-bust.webp" alt=""></span><a class="cx-mt" href="mailto:${email}"><small>Email</small><b>${email}</b></a>
        <button class="cx-copy" data-act="copy" data-v="${email}" aria-label="Copy ${email}">${icon('copy', 20)}</button></div>
      <div class="cx-g">
        ${card('phone', 'Phone', ph, '', tel(ph))}
        ${card('phone', 'Phone (Kingston office)', ph2, '', tel(ph2))}
        ${card('doc', 'Contact form', `<span class="cx-url">${form}</span>`, '', form, 1)}
        ${card('chat', 'In the app', '', get('In the app').innerHTML)}
      </div><p class="cx-note">${formNote}</p>${fig ? fig.outerHTML : ''}</section>
      <section class="hb lv2"><h2 id="our-offices">Our offices</h2><div class="cx-og">${offices}</div></section>
      <section class="hb lv2 has-ph"><div class="hb-t"><h2 id="help-us-help-you-faster">Help us help you faster</h2><div class="cx-chk rv">${[...faster.children].filter(e => e.tagName !== 'H2').map(e => e.outerHTML).join('')}</div></div><div class="hb-f">${phf ? phf.outerHTML : ''}</div></section>
      <section class="hb lv2"><h2 id="while-you-wait">While you wait</h2><div class="cx-wg">${waitCards}</div></section>`;
  }

  const cxHero = p => `<header class="cx-hero"><img class="cx-ph" src="/assets/ph/photo-1633681926035-ec1ac984418a.jpg" alt=""><div class="cx-hin">
      <div class="hcrumb"><a href="#h01" data-h="h01">Help Centre</a>${icon('right', 12)}<span>${p.g}</span></div>
      <h1>${p.title}</h1><p>${p.lead}</p></div></header>`;

  // ---------- guide ----------
  function guide(p) {
    const i = ORDER.indexOf(p.id), prev = byId[ORDER[i - 1]], next = byId[ORDER[i + 1]];
    const toc = p.toc.length > 1 ? `<aside class="htoc"><h4>Table of contents</h4><div class="htoc-l"><i class="htoc-bar"></i>${p.toc.map(([h, t]) => `<a href="#${p.id}" data-to="${h}">${t}</a>`).join('')}</div><a class="htoc-top" href="#${p.id}" data-to="">${icon('arrow', 14)}Back to top</a></aside>` : '<aside class="htoc"></aside>';
    const pn = (q, lb) => q ? `<a class="hpn ${lb === 'Next' ? 'nx' : 'pv'}" href="#${q.id}" data-h="${q.id}"><span class="hpn-ar">${icon(lb === 'Next' ? 'right' : 'left', 18)}</span><span class="hpn-t"><small>${lb}</small><b>${q.n}</b></span></a>` : '<span class="hpn-x"></span>';
    return `<div class="hgrid">${nav(true)}<main class="hart">
      ${p.id === 'h39' ? cxHero(p) : `<div class="hcrumb"><a href="#h01" data-h="h01">Help Centre</a>${icon('right', 12)}<span>${p.g}</span></div>
      <h1>${p.title}</h1>
      ${p.lead ? `<p class="hlead">${p.lead}</p>` : ''}`}
      <span class="hrule" aria-hidden="true"></span>
      <div class="hbody${p.id === 'h39' ? ' is-cx' : ''}">${(p.id === 'h39' ? contactBody(p) : p.html).replace(/\{IC:(\w+)\}/g, (_, n) => icon(n, 18))}</div>
      <nav class="hpns" aria-label="More guides">${pn(prev, 'Previous')}${pn(next, 'Next')}</nav>
      ${foot()}
    </main>${toc}</div>`;
  }

  // ---------- search ----------
  function search(open) {
    let el = $('#hq');
    if (!open) { if (el) el.remove(); return; }
    if (el) return;
    el = document.createElement('div'); el.id = 'hq'; el.innerHTML = `<div class="hq-bg" data-act="qclose"></div><div class="hq-p" role="dialog" aria-label="Search the guides"><span class="sh-grab"></span><label class="hq-f">${icon('search', 20)}<input type="search" placeholder="Search" autocomplete="off"><button data-act="qclose" class="hq-x">Cancel</button></label><div class="hq-r"></div></div>`;
    document.body.append(el);
    const inp = el.querySelector('input'), out = el.querySelector('.hq-r');
    const run = () => {
      const q = inp.value.trim().toLowerCase();
      const hits = q ? HELP.map(p => { const tl = p.title.toLowerCase(), tx = p.text.toLowerCase(); const s = (tl.includes(q) ? 10 : 0) + (p.n.toLowerCase().includes(q) ? 8 : 0) + (tx.split(q).length - 1); return [s, p, tx.indexOf(q)]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 8) : ['h03', 'h14', 'h15', 'h27', 'h29', 'h35'].map(i => [1, byId[i], -1]);
      const snip = (p, k) => { if (k < 0) return p.lead ? p.lead.replace(/<[^>]+>/g, '') : ''; const s = p.text.slice(Math.max(0, k - 50), k + 90); return '…' + s.replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig'), m => `<mark>${m}</mark>`) + '…'; };
      out.innerHTML = (q ? '' : '') + (hits.length ? hits.map(([, p, k]) => `<a href="#${p.id}" data-h="${p.id}" class="hq-i"><span class="hq-ic">${icon(GI[p.g] || 'info', 18)}</span><span><b>${p.title}</b><small>${p.g}</small><em>${snip(p, k)}</em></span>${icon('right', 16)}</a>`).join('') : `<p class="hq-0"><img src="/assets/bea/search-bust.webp" alt="">“${inp.value}”</p>`);
    };
    inp.addEventListener('input', run); run(); setTimeout(() => inp.focus(), 50);
  }
  function menu(open) {
    let el = $('#hm');
    if (!open) { if (el) el.remove(); return; }
    el = document.createElement('div'); el.id = 'hm'; el.innerHTML = `<div class="hq-bg" data-act="mclose"></div><div class="hm-p" role="dialog" aria-label="All guides"><span class="sh-grab"></span><div class="hm-h"><b>All guides</b><button data-act="mclose" class="hq-x">Done</button></div>${nav()}</div>`;
    document.body.append(el);
  }
  function toast(t) {
    document.querySelectorAll('.htoast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'htoast'; d.innerHTML = icon('check', 18) + t; document.body.append(d); setTimeout(() => d.remove(), 2600); }

  // ---------- router ----------
  function render() {
    const id = (location.hash.match(/h\d\d/) || ['h01'])[0];
    cur = byId[id] ? id : 'h01'; const p = byId[cur];
    document.title = (cur === 'h01' ? '' : p.title + ' · ') + 'BeaHub Help Centre';
    document.body.classList.toggle('is-home', cur === 'h01'); document.body.classList.toggle('is-cx', cur === 'h39');
    $('#hc').innerHTML = top() + (cur === 'h01' ? home() : guide(p));
    search(false); menu(false); scrollTo(0, 0); spy(); Motion.enter($('.hart') || $('.lnd'), { top: $('.htop').getBoundingClientRect().bottom, then: reveal });
    const a = document.querySelector('.hgrid>.hn a.on'), nv = a && a.closest('.hn'); if (nv) nv.scrollTop = a.offsetTop - nv.clientHeight / 2;
  }
  // Scroll reveal on every page: blocks fade and rise into place as they enter the screen, siblings one after another.
  const RV = '.ls-h,.st,.hband,.tk-card,.hbody .hb>h2,.hbody .hb>h3,.hbody .hb>p,.hbody .hb>.ht,.hbody .hb>.hc,.hbody .hb>.hchips,.hbody .hb>.hf,.hb-t>:not(ul):not(ol),.hb-f>.hf,.hl>li,.hs>li,.hpn,.hfoot,.cx-hero,.cx-g>*,.cx-og>*,.cx-wg>*,.cx-mail';
  function reveal() {
    document.querySelectorAll(RV).forEach(e => { if (!e.closest('.rv') || e.classList.contains('rv')) e.classList.add('rv'); });
    document.querySelectorAll('.hf.rv').forEach(e => e.classList.add('rv-z'));
    document.querySelectorAll('.hs>li.rv,.hl>li.rv').forEach(e => e.classList.add('rv-x'));
    const els = [...document.querySelectorAll('.rv:not(.in)')]; if (!els.length) return;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(e => e.classList.add('in')); return; }
    // one check per frame while scrolling: anything whose top has reached the lower 92% of the screen, or that was scrolled past, comes in
    let pend = [...els], raf = 0;
    const check = () => { raf = 0; const lim = innerHeight * .92; let k = 0;
      pend = pend.filter(e => { const r = e.getBoundingClientRect(); if (r.top < lim) { e.style.setProperty('--d', (r.bottom > 0 ? Math.min(k++, 6) * 70 : 0) + 'ms'); e.classList.add('in'); return false; } return true; });
      if (!pend.length) removeEventListener('scroll', onS); };
    const onS = () => { if (!raf) raf = requestAnimationFrame(check); };
    if (reveal.off) reveal.off(); reveal.off = () => removeEventListener('scroll', onS);
    addEventListener('scroll', onS, { passive: true }); addEventListener('resize', onS, { passive: true }); requestAnimationFrame(check);
  }
  let spyFn = null;
  function spy() {
    const links = [...document.querySelectorAll('.htoc a[data-to]:not(.htoc-top)')]; if (!links.length) return;
    const hs = links.map(a => document.getElementById(a.dataset.to)).filter(Boolean);
    const bar = document.querySelector('.htoc-bar'), art = document.querySelector('.hart');
    const on = () => { let k = 0; hs.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) k = i; }); links.forEach((a, i) => a.classList.toggle('on', i === k));
      if (bar && art) { const r = art.getBoundingClientRect(), f = Math.min(1, Math.max(0, (innerHeight * .35 - r.top) / Math.max(1, r.height - innerHeight * .5))); bar.style.transform = `scaleY(${f})`; } };
    let rq = 0; const tick = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; on(); }); };
    removeEventListener('scroll', spyFn); spyFn = tick; addEventListener('scroll', tick, { passive: true }); on();
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act],[data-to],[data-h]'); if (!t) return;
    if (t.dataset.to !== undefined) { e.preventDefault(); const h = t.dataset.to && document.getElementById(t.dataset.to); scrollTo({ top: h ? h.getBoundingClientRect().top + scrollY - 92 : 0, behavior: 'smooth' }); return; }
    if (t.dataset.h) { e.preventDefault(); if (location.hash.slice(1) !== t.dataset.h) location.hash = t.dataset.h; else render(); return; }
    const a = t.dataset.act;
    if (a === 'search') search(true); else if (a === 'qclose') search(false);
    else if (a === 'menu') menu(true); else if (a === 'mclose') menu(false);
    else if (a === 'grp') { const g = t.closest('.hn-g'), o = !g.classList.contains('op'); if (o) g.parentNode.querySelectorAll('.hn-g.op').forEach(x => { x.classList.remove('op'); x.querySelector('.hn-gh').setAttribute('aria-expanded', 'false'); }); g.classList.toggle('op', o); t.setAttribute('aria-expanded', o); }
    else if (a === 'copy') { try { navigator.clipboard.writeText(t.dataset.v); } catch (err) {} toast(t.dataset.v); }
  });
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search(true); } if (e.key === 'Escape') { search(false); menu(false); } });
  { const sc = () => document.body.classList.toggle('is-scrolled', scrollY > 8); addEventListener('scroll', sc, { passive: true }); sc(); }
  addEventListener('hashchange', render);
  render();
  return { render, toast };
})();
