// "How BeaHub works" — a looping 4-step story for the sign-in / sign-up side pane.
// Pure HTML + CSS keyframes (12 s loop), no video or network needed.
ART.hiw = () => {
  const step = (n, t, body) => `<div class="hw-s hw-s${n}" aria-hidden="${n > 1}"><span class="hw-k">${t}</span>${body}</div>`;
  const s1 = step(1, 'Pick a service', `<div class="hw-list">${[['Haircut & Blowdry', '45 min', '$65', '#F4DCCF'], ['Color Treatment', '90 min', '$120', '#EBD6EA'], ['Glow Facial', '60 min', '$95', '#DCEBD6']].map(([n, m, p, c], i) => `<div class="hw-row${i === 1 ? ' hw-pick' : ''}"><i style="background:${c}"></i><span><b>${n}</b><small>${m}</small></span><em>${p}</em>${i === 1 ? '<span class="hw-tick"></span>' : ''}</div>`).join('')}</div><span class="hw-tap"></span>`);
  const s2 = step(2, 'Choose a time', `<div class="hw-days">${[['Fri', 3], ['Sat', 4], ['Sun', 5], ['Mon', 6]].map(([d, n], i) => `<span class="${i === 1 ? 'on' : ''}"><small>${d}</small><b>${n}</b></span>`).join('')}</div><div class="hw-slots">${['9:30', '10:00', '10:30', '11:00', '11:30', '12:00'].map((t, i) => `<span class="${i === 1 ? 'hw-slot' : ''}${i === 4 ? ' off' : ''}">${t}</span>`).join('')}</div><div class="hw-who"><i>ER</i><span><b>Emily R.</b><small>Senior Stylist · ★ 4.9</small></span></div>`);
  const s3 = step(3, 'Check in with a tap', `<div class="hw-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg"/></svg><b>5708</b><small>Show at reception</small></div><div class="hw-ok"><span></span>Checked in · Emily knows you're here</div>`);
  const s4 = step(4, 'Glow & earn', `<div class="hw-pts"><span class="hw-plus">+7</span><b>1,247</b><small>points</small></div><div class="hw-bar"><i></i></div><p class="hw-note">Free Glow Facial unlocked</p><div class="hw-spark">${[0, 1, 2, 3, 4, 5].map(k => `<i style="--a:${k * 60}deg"></i>`).join('')}</div>`);
  return `<div class="hw-flow" role="img" aria-label="How BeaHub works: pick a service, choose a time, check in with a tap, then earn points.">
    <div class="hw-stage">
      <span class="hw-chip c1">${'★'} 4.9 · 2,400 reviews</span><span class="hw-chip c2">Free cancellation</span><span class="hw-chip c3">Downtown · open now</span>
      <div class="hw-fit"><div class="hw-card">${s1}${s2}${s3}${s4}</div></div>
    </div>
    <div class="hw-steps">${['Book', 'Choose', 'Check in', 'Earn'].map((t, i) => `<span class="hw-st hw-st${i + 1}">${t}<i></i></span>`).join('')}</div>
  </div>`;
};
ART.hiwBg = () => `<div class="hiw" aria-hidden="true"><i class="hw-orb a"></i><i class="hw-orb b"></i><i class="hw-orb c"></i></div>`;
// scale the 272×330 card to whatever height the pane leaves between the logo and the headline
{
  const fit = el => { const r = el.getBoundingClientRect(); const k = Math.max(.5, Math.min(1, (r.height - 8) / 330, (r.width - 20) / 272)); el.style.setProperty('--k', k.toFixed(3)); };
  const ro = new ResizeObserver(es => es.forEach(e => fit(e.target)));
  new MutationObserver(() => document.querySelectorAll('.hw-stage:not([data-fit])').forEach(el => { el.dataset.fit = 1; ro.observe(el); fit(el); })).observe(document.documentElement, { childList: true, subtree: true });
}
