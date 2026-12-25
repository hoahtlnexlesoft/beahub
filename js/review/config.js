/* Customer comments for BeaHub. Stored in Supabase project "poscura", table beahub_review_comments (own table, setup in supabase-setup.sql).
   The publishable key is meant to be public; access is limited by the table's row-level security. */
window.REE_REVIEW = { url: 'https://uxbjpjdgtixsvwvsvbfd.supabase.co', key: 'sb_publishable_1baQ9We-LB_XNGloBQqj8w_GZYYMqf7', table: 'beahub_review_comments', noDeviceSwitcher: true };
(() => {
  const me = document.currentScript.src;
  // Comments run on the shared web links. The Claude artifact can't reach the comment store, so there a button opens the same screen on the web link.
  const web = /(^|\.)(github\.io|vercel\.app)$|^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (!web) { const b = document.getElementById('fb'); if (b) { b.style.display = ''; b.onclick = () => window.open('https://hoahtlnexlesoft.github.io/beahub/' + location.hash, '_blank', 'noopener'); } return; }
  const s = document.createElement('script'); s.src = me.replace('config.js', 'review.js'); document.body.appendChild(s);
})();
