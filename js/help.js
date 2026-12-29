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
    // Start here: four story rows, each with the real screens it talks about
    const VIS = [
      `<figure class="lv-tab"><img src="/assets/help/t-c09.webp" alt="" loading="lazy"></figure><div class="lv-chip c1"><i>${icon('check', 16)}</i><span><b>Set up your business</b><small>Follow the checklist in order</small></span></div>`,
      `<figure class="lv-tab"><img src="/assets/help/t-c23.webp" alt="" loading="lazy"></figure><figure class="lv-ph r"><img src="/assets/help/s02.webp" alt="" loading="lazy"></figure>`,
      `<figure class="lv-ph p1"><img src="/assets/help/c09.webp" alt="" loading="lazy"></figure><figure class="lv-ph p2"><img src="/assets/help/s02.webp" alt="" loading="lazy"></figure><figure class="lv-ph p3"><img src="/assets/help/c50.webp" alt="" loading="lazy"></figure>`,
      `<figure class="lv-tab"><img src="/assets/help/t-c57.webp" alt="" loading="lazy"></figure><figure class="lv-ph r"><img src="/assets/help/s07.webp" alt="" loading="lazy"></figure>`];
    const CI = ['spark', 'cal', 'device', 'wallet'];
    const rows = start ? [...start.querySelectorAll('li')].map((li, k) => {
      const b = li.querySelector('b'), links = [...li.querySelectorAll('a')];
      const desc = li.innerHTML.replace(/<b>.*?<\/b>/, '').replace(/<a[\s\S]*$/, '').trim();
      return `<article class="lf${k % 2 ? ' flip' : ''}"><div class="lf-t"><span class="lf-n"><i>${icon(CI[k] || 'info', 22)}</i>0${k + 1}</span><h3>${b ? b.textContent.replace(/\?$/, '?') : ''}</h3><p>${desc}</p>
        <div class="lf-l">${links.map((a, i) => `<a class="${i ? 'lf-s' : 'hbtn pri'}" href="${a.getAttribute('href')}" data-h="${a.dataset.h}">${a.textContent}${icon('arrow', i ? 14 : 18)}</a>`).join('')}</div></div>
        <div class="lf-v" aria-hidden="true">${VIS[k] || ''}</div></article>`;
    }).join('') : '';
    const tasks = what ? [...what.querySelectorAll('tbody tr')].map(tr => {
      const [a, b] = tr.children; const links = [...b.querySelectorAll('a')];
      return `<a class="hw" href="${links[0].getAttribute('href')}" data-h="${links[0].dataset.h}"><span class="hw-q">${a.textContent}</span><span class="hw-to">${links.map(l => `<em>${l.textContent}</em>`).join('')}</span>${icon('right', 16)}</a>`;
    }).join('') : '';
    const topics = groups.map(g => { const ps = HELP.filter(x => x.g === g);
      return `<a class="tp" href="#${ps[0].id}" data-h="${ps[0].id}"><span class="tp-ic">${icon(GI[g] || 'info', 22)}</span><b>${g}</b><small>${ps.length} guide${ps.length > 1 ? 's' : ''}</small><span class="tp-l">${ps.slice(0, 3).map(x => x.n).join(' · ')}</span></a>`; }).join('');
    const pop = ['h14', 'h15', 'h27', 'h29', 'h35', 'h17'].map(i => `<a href="#${i}" data-h="${i}">${byId[i].n}</a>`).join('');
    return `<main class="lnd">
      <section class="lh"><div class="lh-in">
        <p class="hey lh-e">BeaHub Help Centre</p>
        <h1>Run your salon on BeaHub,<br><em>step by step.</em></h1>
        <p class="lh-lead">${p.lead}</p>
        <button class="hbig" data-act="search">${icon('search', 22)}<span>Search for a guide — bookings, payroll, stock…</span><kbd>⌘K</kbd></button>
        <div class="hpop"><span>Popular</span>${pop}</div>
      </div>
      <div class="lh-v" aria-hidden="true">
        <figure class="lh-tab"><img src="/assets/help/t-c09.webp" alt=""></figure>
        <figure class="lh-ph a"><img src="/assets/help/s02.webp" alt=""></figure>
        <figure class="lh-ph b"><img src="/assets/help/c26.webp" alt=""></figure>
        <div class="hv-chip a"><i class="hv-ic">${icon('check', 16)}</i><span><b>Checked in</b><small>Sarah · Color Treatment</small></span></div>
        <div class="hv-chip b"><i class="hv-ic">${icon('star', 16)}</i><span><b>1,240 points</b><small>Rewards · Sarah</small></span></div>
      </div></section>
      <section class="ls lstat"><div class="lstat-in">
        <div><b>${HELP.length}</b><span>step-by-step guides</span></div><div><b>${groups.length}</b><span>topics, from setup to stock</span></div><div><b>3</b><span>apps: customer, staff and tablet</span></div><div><b>0</b><span>technical knowledge needed</span></div>
      </div><p class="lstat-p">${intro ? intro.innerHTML : ''}</p></section>
      <section class="ls"><div class="ls-h"><p class="hey">Start here</p><h2>Four ways into BeaHub</h2></div>${rows}</section>
      <section class="ls"><div class="ls-h"><p class="hey">Browse by topic</p><h2>Every part of your business</h2></div><div class="tp-g">${topics}</div></section>
      <section class="ls"><div class="ls-h"><p class="hey">What you can do in BeaHub</p><h2>I want to…</h2></div><div class="hw-g">${tasks}</div></section>
      <section class="ls">${helpBand(hand)}</section>
      ${foot()}
    </main>`;
  }
  function helpBand(hand) {
    return `<div class="hband"><span class="hband-bea"><img src="/assets/bea/wave-bust.webp" alt=""></span><div class="hband-t"><p class="hey">Need a hand?</p><h2>Talk to a real person.</h2><p>${hand ? (hand.querySelector('p') || {}).innerHTML || '' : 'Email sales@beahub.com or call +1 951 888 9080.'}</p></div>
      <div class="hband-a"><a class="hbtn lite" href="mailto:sales@beahub.com">${icon('mail')}<span>sales@beahub.com</span></a><a class="hbtn lite" href="tel:+19518889080">${icon('phone')}<span>+1 951 888 9080</span></a><a class="hbtn pri" href="#h39" data-h="h39"><span>All ways to reach us</span>${icon('arrow')}</a></div></div>`;
  }
  const foot = () => `<footer class="hfoot"><span>${ART.logo(18)}</span><span>© 2026 BeaHub · Toronto & Kingston, Canada</span><span class="hfoot-l"><a href="#h40" data-h="h40">Terms & privacy</a><a href="#h39" data-h="h39">Contact support</a></span></footer>`;

  // ---------- contact support (H39): the same content, laid out as contact cards ----------
  function contactBody(p) {
    const t = document.createElement('div'); t.innerHTML = p.html;
    const sec = id => t.querySelector('#' + id).closest('section');
    const rows = id => [...sec(id).querySelectorAll('tbody tr')].map(tr => [tr.children[0].textContent.trim(), tr.children[1]]);
    const ways = rows('ways-to-reach-us'), get = k => (ways.find(r => r[0] === k) || [])[1];
    const formNote = sec('ways-to-reach-us').querySelector('p').innerHTML;
    const email = get('Email').textContent.trim(), ph = get('Phone').textContent.trim(), ph2 = get('Phone (Kingston office)').textContent.trim(), form = get('Contact form').textContent.trim();
    const tel = n => 'tel:' + n.replace(/[^+\d]/g, '');
    const card = (ic, lb, v, sub, act) => `<article class="cx-c rv${ic === 'phone' ? ' ring' : ''}"><span class="cx-ic">${icon(ic, 22)}</span><small>${lb}</small><b>${v}</b>${sub ? `<p>${sub}</p>` : ''}<div class="cx-a">${act}</div></article>`;
    const offices = rows('our-offices').map(([c, a]) => { const [city, country] = c.split(', '); const addr = a.textContent.trim();
      return `<article class="cx-o rv"><span class="cx-ic">${icon('pin', 22)}</span><div><small>${country}</small><h3>${city}</h3><p>${addr}</p><a class="cx-l" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}" target="_blank" rel="noopener">Get directions${icon('arrow', 14)}</a></div></article>`; }).join('');
    const faster = sec('help-us-help-you-faster'), wait = [...sec('while-you-wait').querySelectorAll('li')];
    const WI = [['search', 'search', null], ['alert', null, 'h04'], ['receipt', null, 'h34']];
    const waitCards = wait.map((li, k) => { const [ic, act, h] = WI[k] || ['info']; const txt = li.innerHTML.replace(/<a [^>]*>(.*?)<\/a>/, '<b>$1</b>');
      return `<button class="cx-w rv" ${act ? `data-act="${act}"` : `data-h="${h}"`}><span class="cx-ic sm">${icon(ic, 18)}</span><span>${txt}</span>${icon('right', 16)}</button>`; }).join('');
    const fig = t.querySelector('figure[data-s="s02"]'), phf = t.querySelector('figure[data-s="c66"]');
    return `<section class="hb lv2 cx"><h2 id="ways-to-reach-us">Ways to reach us</h2>
      <article class="cx-mail rv"><span class="cx-av"><img src="/assets/bea/mail-bust.webp" alt=""></span><div class="cx-mt"><small>Email</small><b>${email}</b></div>
        <div class="cx-a"><a class="hbtn pri" href="mailto:${email}">${icon('mail')}<span>Send an email</span></a><button class="hbtn lite" data-act="copy" data-v="${email}">${icon('copy')}<span>Copy</span></button></div></article>
      <div class="cx-g">
        ${card('phone', 'Phone', ph, '', `<a class="cx-l" href="${tel(ph)}">Call now${icon('arrow', 14)}</a>`)}
        ${card('phone', 'Phone (Kingston office)', ph2, '', `<a class="cx-l" href="${tel(ph2)}">Call Kingston${icon('arrow', 14)}</a>`)}
        ${card('doc', 'Contact form', form.replace(/^https?:\/\//, ''), formNote, `<a class="cx-l" href="${form}" target="_blank" rel="noopener">Open the form${icon('arrow', 14)}</a>`)}
        ${card('chat', 'In the app', 'The Support button', get('In the app').innerHTML, `<a class="cx-l" href="/app" target="_blank" rel="noopener">Open BeaHub${icon('arrow', 14)}</a>`)}
      </div>${fig ? fig.outerHTML : ''}</section>
      <section class="hb lv2"><h2 id="our-offices">Our offices</h2><div class="cx-og">${offices}</div></section>
      <section class="hb lv2 has-ph"><div class="hb-t"><h2 id="help-us-help-you-faster">Help us help you faster</h2><div class="cx-chk rv">${[...faster.children].filter(e => e.tagName !== 'H2').map(e => e.outerHTML).join('')}</div></div><div class="hb-f">${phf ? phf.outerHTML : ''}</div></section>
      <section class="hb lv2"><h2 id="while-you-wait">While you wait</h2><div class="cx-wg">${waitCards}</div></section>`;
  }

  const cxHero = p => `<header class="cx-hero"><img class="cx-ph" src="/assets/ph/photo-1633681926035-ec1ac984418a.jpg" alt=""><div class="cx-hin">
      <div class="hcrumb"><a href="#h01" data-h="h01">Help Centre</a>${icon('right', 12)}<span>${p.g}</span></div>
      <h1>${p.title}</h1><p>${p.lead}</p>
      <div class="cx-q"><a href="mailto:sales@beahub.com">${icon('mail', 16)}Email</a><a href="tel:+19518889080">${icon('phone', 16)}Call</a><a href="https://agent.beahub.com/contact-us" target="_blank" rel="noopener">${icon('doc', 16)}Contact form</a></div></div>
      <div class="cx-float" aria-hidden="true"><div class="cx-fc a"><span class="cx-av sm"><img src="/assets/bea/mail-bust.webp" alt=""></span><span><small>Email us</small><b>sales@beahub.com</b></span></div><div class="cx-fc b"><span class="cx-av sm"><img src="/assets/bea/phone-bust.webp" alt=""></span><span><small>Call us</small><b>+1 951 888 9080</b></span></div></div></header>`;

  // ---------- guide ----------
  function guide(p) {
    const i = ORDER.indexOf(p.id), prev = byId[ORDER[i - 1]], next = byId[ORDER[i + 1]];
    const toc = p.toc.length > 1 ? `<aside class="htoc"><h4>On this page</h4>${p.toc.map(([h, t]) => `<a href="#${p.id}" data-to="${h}">${t}</a>`).join('')}<a class="htoc-top" href="#${p.id}" data-to="">${icon('arrow', 14)}Back to top</a></aside>` : '<aside class="htoc"></aside>';
    const pn = (q, lb) => q ? `<a class="hpn ${lb === 'Next' ? 'nx' : ''}" href="#${q.id}" data-h="${q.id}"><small>${lb} · ${q.g}</small><b>${q.n}</b></a>` : '<span></span>';
    return `<div class="hgrid">${nav()}<main class="hart">
      ${p.id === 'h39' ? cxHero(p) : `<div class="hcrumb"><a href="#h01" data-h="h01">Help Centre</a>${icon('right', 12)}<span>${p.g}</span></div>
      <h1>${p.title}</h1>
      ${p.lead ? `<p class="hlead">${p.lead}</p>` : ''}`}
      <div class="hmeta"${p.id === 'h39' ? ' hidden' : ''}><span>${icon('clock', 15)}${mins(p)} min read</span><span>${icon('cal', 15)}Updated Dec 2026</span></div>
      <div class="hbody${p.id === 'h39' ? ' is-cx' : ''}">${(p.id === 'h39' ? contactBody(p) : p.html).replace(/\{IC:(\w+)\}/g, (_, n) => icon(n, 18))}</div>
      <div class="hfb"><span>Was this guide helpful?</span><button data-act="fb">${icon('check', 16)}Yes</button><button data-act="fb">${icon('x', 16)}Not really</button></div>
      <nav class="hpns" aria-label="More guides">${pn(prev, 'Previous')}${pn(next, 'Next')}</nav>
      ${p.id === 'h39' ? '' : helpBand(null)}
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
  function toast(t) {
    document.querySelectorAll('.htoast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'htoast'; d.innerHTML = icon('check', 18) + t; document.body.append(d); setTimeout(() => d.remove(), 2600); }

  // ---------- router ----------
  function render() {
    const id = (location.hash.match(/h\d\d/) || ['h01'])[0];
    cur = byId[id] ? id : 'h01'; const p = byId[cur];
    document.title = (cur === 'h01' ? '' : p.title + ' · ') + 'BeaHub Help Centre';
    document.body.classList.toggle('is-home', cur === 'h01');
    $('#hc').innerHTML = top() + (cur === 'h01' ? home() : guide(p));
    search(false); menu(false); scrollTo(0, 0); spy(); reveal();
    const a = document.querySelector('.hgrid>.hn a.on'), nv = a && a.closest('.hn'); if (nv) nv.scrollTop = a.offsetTop - nv.clientHeight / 2;
  }
  // Scroll reveal on every page: blocks fade and rise into place as they enter the screen, siblings one after another.
  const RV = '.lh-in>*,.ls-h,.lstat-in>div,.lstat-p,.lf-t>*,.lf-v,.tp,.hhero-t>*,.hhero-v,.hsec-h,.hsc,.hw,.hband,.hbody .hb>h2,.hbody .hb>h3,.hbody .hb>p,.hbody .hb>.ht,.hbody .hb>.hc,.hbody .hb>.hchips,.hbody .hb>.hf,.hb-t>:not(ul):not(ol),.hb-f>.hf,.hl>li,.hs>li,.hfb,.hpn,.hfoot,.cx-hero,.cx-g>*,.cx-og>*,.cx-wg>*,.cx-mail';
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
    const on = () => { let k = 0; hs.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) k = i; }); links.forEach((a, i) => a.classList.toggle('on', i === k)); };
    removeEventListener('scroll', spyFn); spyFn = on; addEventListener('scroll', on, { passive: true }); on();
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act],[data-to],[data-h]'); if (!t) return;
    if (t.dataset.to !== undefined) { e.preventDefault(); const h = t.dataset.to && document.getElementById(t.dataset.to); scrollTo({ top: h ? h.getBoundingClientRect().top + scrollY - 92 : 0, behavior: 'smooth' }); return; }
    if (t.dataset.h) { e.preventDefault(); if (location.hash.slice(1) !== t.dataset.h) location.hash = t.dataset.h; else render(); return; }
    const a = t.dataset.act;
    if (a === 'search') search(true); else if (a === 'qclose') search(false);
    else if (a === 'menu') menu(true); else if (a === 'mclose') menu(false);
    else if (a === 'copy') { try { navigator.clipboard.writeText(t.dataset.v); } catch (err) {} toast('Email address copied'); }
    else if (a === 'fb') { t.parentNode.innerHTML = `<span class="hfb-ok">${icon('heart', 18)}Thanks — your feedback helps us improve these guides.</span>`; }
  });
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search(true); } if (e.key === 'Escape') { search(false); menu(false); } });
  addEventListener('hashchange', render);
  render();
  return { render, toast };
})();
