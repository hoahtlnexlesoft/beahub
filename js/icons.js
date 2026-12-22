// Icons, 24px grid: a soft fill under an ink line. .t1 rose tint, .t2 logo-green tint; colours come from --t1/--t2 in css
// (brand tints in badges, header, light buttons, active tab; a faint currentColor elsewhere)
const ICONS = {
  home:'<path class="t1" d="M5 9.5 12 4l7 5.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path class="t2" d="M10 15h4v6h-4z"/><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
  cal:'<path class="t1" d="M3 9.5h18V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><path class="t2" d="M3 9.5v-2a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2z"/><rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  bag:'<path class="t1" d="M5 7.5h14l-1.2 12.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3z"/><path class="t2" d="M8.5 7.5V6a3.5 3.5 0 0 1 7 0v1.5z"/><path d="M5 7.5h14l-1.2 12.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M8.5 7.5V6a3.5 3.5 0 0 1 7 0v1.5"/>',
  gift:'<path class="t1" d="M5 12.5h14V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><rect class="t2" x="3" y="8" width="18" height="4.5" rx="1"/><rect x="3" y="8" width="18" height="4.5" rx="1"/><path d="M5 12.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7.5M12 8v13M12 8S10.5 3 7.5 3.5 7 8 12 8zm0 0s1.5-5 4.5-4.5S17 8 12 8z"/>',
  user:'<circle class="t2" cx="12" cy="8" r="4"/><path class="t1" d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6z"/><circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/>',
  search:'<circle class="t1" cx="11" cy="11" r="7"/><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5"/>',
  bell:'<path class="t1" d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path class="t2" d="M9.5 18h5v2a2.5 2.5 0 0 1-5 0z"/><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  right:'<path d="m9 5 7 7-7 7"/>', left:'<path d="m15 5-7 7 7 7"/>', down:'<path d="m5 9 7 7 7-7"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>', check:'<path d="m4.5 12.5 5 5 10-11"/>',
  star:'<path class="t1" d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.8z"/><path d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.8z"/>',
  clock:'<circle class="t1" cx="12" cy="12" r="9"/><path class="t2" d="M12 12V3a9 9 0 0 1 7.7 13.6z"/><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path class="t1" d="M12 21s7-6.1 7-11.5a7 7 0 0 0-14 0C5 14.9 12 21 12 21z"/><circle class="t2" cx="12" cy="9.5" r="2.5"/><path d="M12 21s7-6.1 7-11.5a7 7 0 0 0-14 0C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  phone:'<path class="t1" d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/><path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  scissors:'<circle class="t1" cx="6" cy="6.5" r="2.8"/><circle class="t2" cx="6" cy="17.5" r="2.8"/><circle cx="6" cy="6.5" r="2.8"/><circle cx="6" cy="17.5" r="2.8"/><path d="M8.2 8.2 20 18M8.2 15.8 20 6"/>',
  spark:'<path class="t1" d="M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7z"/><path class="t2" d="M19 16c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5z"/><path d="M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7z"/><path d="M19 16c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5z"/>',
  heart:'<path class="t1" d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  sliders:'<circle class="t1" cx="16" cy="7" r="2"/><circle class="t2" cx="10" cy="17" r="2"/><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  card:'<path class="t1" d="M2.5 10h19v6a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3z"/><path class="t2" d="M2.5 10V8a3 3 0 0 1 3-3h13a3 3 0 0 1 3 3v2z"/><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19M6.5 15h4"/>',
  wallet:'<path class="t1" d="M4 7.5h15a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2z"/><path class="t2" d="M20 12h-4a2 2 0 0 0 0 4h4z"/><path d="M4 7.5V18a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1v-3M4 7.5A2.5 2.5 0 0 1 6.5 5H17v2.5"/><path d="M4 7.5h15a1 1 0 0 1 1 1V12h-4a2 2 0 0 0 0 4h4"/>',
  lock:'<rect class="t1" x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path class="t2" d="M8 10.5v-3a4 4 0 0 1 8 0v3z"/><rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  globe:'<circle class="t1" cx="12" cy="12" r="9"/><path class="t2" d="M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
  help:'<circle class="t1" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.2v.1"/>',
  info:'<circle class="t1" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/>',
  shield:'<path class="t1" d="M12 3 4.5 6v5.5c0 4.7 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.8 7.5-9.5V6z"/><path class="t2" d="M12 3v18c4.3-1.3 7.5-4.8 7.5-9.5V6z"/><path d="M12 3 4.5 6v5.5c0 4.7 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.8 7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  trash:'<path class="t1" d="M6 7l1 13h10l1-13z"/><path d="M4 7h16M9.5 7V4.5h5V7M6 7l1 13h10l1-13"/>',
  edit:'<path class="t1" d="M4 20h4L19 9l-4-4L4 16z"/><path class="t2" d="M13.5 6.5 15 5l4 4-1.5 1.5z"/><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  share:'<path class="t1" d="M5 14h14v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  download:'<path class="t1" d="M4 16h16v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 3v12M7.5 10.5 12 15l4.5-4.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  copy:'<path class="t2" d="M8 16H5.5a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2H14a2 2 0 0 1 2 2V8H8z"/><rect class="t1" x="8" y="8" width="12.5" height="12.5" rx="2.5"/><rect x="8" y="8" width="12.5" height="12.5" rx="2.5"/><path d="M16 8V5.5A2 2 0 0 0 14 3.5H5.5a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2H8"/>',
  nav:'<path class="t1" d="M21 3 3 10.5l7.5 3L13.5 21z"/><path class="t2" d="M21 3 10.5 13.5l3 7.5z"/><path d="M21 3 3 10.5l7.5 3L13.5 21z"/>',
  wifioff:'<path d="M3 3l18 18M8.5 16a5 5 0 0 1 7 0M5 12.5a10 10 0 0 1 5-2.6M14.5 10a10 10 0 0 1 4.5 2.5M2 9a15 15 0 0 1 4.2-2.9M10.5 5.1A15 15 0 0 1 22 9"/><circle cx="12" cy="19.5" r=".6"/>',
  alert:'<path class="t1" d="M12 3.5 2.5 20h19z"/><path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.3v.1"/>',
  store:'<path class="t1" d="M5 11.5h14V20H5z"/><path class="t2" d="M3.5 9 5 4h14l1.5 5a2.8 2.8 0 0 1-5.6 0 2.9 2.9 0 0 1-5.8 0 2.8 2.8 0 0 1-5.6 0z"/><path d="M3.5 9 5 4h14l1.5 5"/><path d="M3.5 9a2.8 2.8 0 0 0 5.6 0 2.9 2.9 0 0 0 5.8 0 2.8 2.8 0 0 0 5.6 0M5 11.5V20h14v-8.5M10 20v-5h4v5"/>',
  camera:'<path class="t1" d="M4 8h3l1.8-2.5h6.4L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle class="t2" cx="12" cy="13.5" r="3.5"/><path d="M4 8h3l1.8-2.5h6.4L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  mail:'<rect class="t1" x="3" y="5" width="18" height="14" rx="2.5"/><path class="t2" d="M3.5 6.5 5 5h14l1.5 1.5L12 13z"/><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  chat:'<path class="t1" d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/>',
  out:'<path class="t1" d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3z"/><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16.5 14.5 12 10 7.5M14.5 12H3.5"/>',
  qr:'<rect class="t1" x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect class="t2" x="14" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect class="t1" x="3.5" y="14" width="6.5" height="6.5" rx="1.2"/><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.2"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 18.5v2M20.5 14v1.5"/>',
  ticket:'<path class="t1" d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path class="t2" d="M14 6h5a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2h-5z"/><path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6.5v11" stroke-dasharray="2 2.5"/>',
  truck:'<path class="t1" d="M2.5 6h11v10h-11z"/><path class="t2" d="M13.5 9.5h4l3 3.5v3h-7z"/><path d="M2.5 6h11v10h-11zM13.5 9.5h4l3 3.5V16h-7"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  refresh:'<circle class="t1" cx="12" cy="12" r="8"/><path d="M20 12a8 8 0 1 1-2.4-5.7L20 8.5"/><path d="M20 3.5v5h-5"/>',
  tag:'<path class="t1" d="M3 12V4.5A1.5 1.5 0 0 1 4.5 3H12l9 9-9 9z"/><circle class="t2" cx="8" cy="8" r="1.5"/><path d="M3 12V4.5A1.5 1.5 0 0 1 4.5 3H12l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
  leaf:'<path class="t2" d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19c3-4 6-7 10-9"/>',
  drop:'<path class="t1" d="M12 3s6.5 6.9 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 9.9 12 3 12 3z"/><path d="M12 3s6.5 6.9 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 9.9 12 3 12 3z"/>',
  hand:'<path class="t1" d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6.5 7-2.5 0-4-1.5-5.5-4l-2-3.5a1.5 1.5 0 0 1 2.6-1.5L8 14z"/><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6.5 7-2.5 0-4-1.5-5.5-4l-2-3.5a1.5 1.5 0 0 1 2.6-1.5L8 14"/>',
  eye:'<path class="t1" d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle class="t2" cx="12" cy="12" r="3"/><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/>',
  arrow:'<path d="M4 12h16M14 6l6 6-6 6"/>',
  grid:'<rect class="t1" x="3" y="3" width="7" height="7" rx="2"/><rect class="t2" x="14" y="14" width="7" height="7" rx="2"/><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  receipt:'<path class="t1" d="M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21l-2.4-1.5L5 21z"/><path d="M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21l-2.4-1.5L5 21z"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
  apple:'<path d="M16.4 12.7c0-2.4 2-3.6 2.1-3.7a4.6 4.6 0 0 0-3.6-2c-1.5-.2-3 .9-3.7.9-.8 0-2-.9-3.3-.9a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.3 0 1.7-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3-2.5a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.8-4.1zM14 5.2a4.3 4.3 0 0 0 1-3.2 4.4 4.4 0 0 0-2.9 1.5A4.1 4.1 0 0 0 11 6.6a3.6 3.6 0 0 0 3-1.4z" fill="currentColor" stroke="none"/>',
  face:'<rect class="t1" x="4" y="4" width="16" height="16" rx="2"/><path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M9 9.5v1M15 9.5v1M12 9.5V13h-1M9.5 15.5a4 4 0 0 0 5 0"/>',
  device:'<rect class="t1" x="6" y="2.5" width="12" height="19" rx="2.5"/><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  laptop:'<rect class="t1" x="4" y="5" width="16" height="10.5" rx="1.5"/><rect x="4" y="5" width="16" height="10.5" rx="1.5"/><path d="M2 19h20"/>',
  parking:'<rect class="t1" x="3.5" y="3.5" width="17" height="17" rx="3"/><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9.5 17V7.5H13a3 3 0 0 1 0 6H9.5"/>',
  access:'<circle class="t1" cx="12" cy="4.5" r="1.7"/><circle cx="12" cy="4.5" r="1.7"/><path d="M5 8.5l7 1 7-1M12 9.5v5l-3 6M12 14.5l3 6"/>',
  wifi:'<path class="t1" d="M8.5 16a5 5 0 0 1 7 0L12 19.5z"/><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".6"/>',
  cup:'<path class="t1" d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path class="t2" d="M17 9.5h1.5a2.5 2.5 0 0 1 0 5H17z"/><path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 9.5h1.5a2.5 2.5 0 0 1 0 5H17M7.5 3.5v2M10.5 3.5v2M13.5 3.5v2"/>',
  moon:'<path class="t1" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  crown:'<path class="t1" d="M3.5 8 7 12l5-7 5 7 3.5-4L19 18H5z"/><path d="M3.5 8 7 12l5-7 5 7 3.5-4L19 18H5z"/><path d="M5 21h14"/>',
  history:'<circle class="t1" cx="12" cy="12" r="8.5"/><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6L3.5 8.5"/><path d="M3.5 4v4.5H8M12 7.5V12l3 2"/>',
  doc:'<path class="t1" d="M6 2.5h8l4.5 4.5V20a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20V4A1.5 1.5 0 0 1 6 2.5z"/><path class="t2" d="M14 2.5V7h4.5z"/><path d="M6 2.5h8l4.5 4.5V20a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20V4A1.5 1.5 0 0 1 6 2.5z"/><path d="M14 2.5V7h4.5M8.5 12.5h7M8.5 16.5h7"/>',
  sun:'<circle class="t1" cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  filter:'<path class="t1" d="M3.5 5h17l-6.5 8v6l-4 2v-8z"/><path d="M3.5 5h17l-6.5 8v6l-4 2v-8z"/>',
  sort:'<path d="M7 4v16M3.5 16.5 7 20l3.5-3.5M17 20V4M13.5 7.5 17 4l3.5 3.5"/>',
  bolt:'<path class="t1" d="M13 2.5 4.5 13.5h6.5L10 21.5l8.5-11H12z"/><path d="M13 2.5 4.5 13.5h6.5L10 21.5l8.5-11H12z"/>'
};
const ic = (n, s) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${s ? ` style="width:${s}px;height:${s}px"` : ''}>${ICONS[n] || ''}</svg>`;
const G_LOGO = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#4285F4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.6a4.8 4.8 0 0 1-2.1 3.1v2.6h3.4c2-1.8 3.1-4.5 3.1-7.6z"/><path fill="#34A853" d="M12 22.5c2.8 0 5.2-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7A10.5 10.5 0 0 0 12 22.5z"/><path fill="#FBBC05" d="M6.2 14.1a6.3 6.3 0 0 1 0-4.2V7.2H2.7a10.5 10.5 0 0 0 0 9.6z"/><path fill="#EA4335" d="M12 5.6c1.5 0 2.9.5 4 1.6l3-3A10.5 10.5 0 0 0 2.7 7.2l3.5 2.7C7 7.4 9.3 5.6 12 5.6z"/></svg>';

// Service category icons, 48px grid, same style: .t1 rose tint, .t2 green tint under an ink line
const CAT_ICONS = {
  Hair:'<path class="t2" d="M17.500 26.700 20 39.200a2 2 0 0 0 2 1.600h3.200a2 2 0 0 0 2-2.400L24.600 26z"/><path class="t1" d="M20 7h1l18 4.500v11L21 27h-1a10 10 0 0 1 0-20z"/><path d="M20 7h1l18 4.500v11L21 27h-1a10 10 0 0 1 0-20z"/><path d="M17.500 26.700 20 39.200a2 2 0 0 0 2 1.600h3.200a2 2 0 0 0 2-2.400L24.600 26M44 13v8"/><circle cx="20" cy="17" r="3.600"/>',
  Color:'<path class="t1" d="M8 26h25a12.500 12.500 0 0 1-25 0z"/><path class="t2" d="M34.500 11.500c1.200-3.500 3.600-5.300 7.500-5.500.4 3.700-1 6.400-4.200 8z"/><path d="M6 26h29M8 26a12.500 12.500 0 0 0 25 0M15.500 42.500h10M24 26l10.500-14.500M28.500 26l9.300-12M34.500 11.500c1.200-3.500 3.600-5.300 7.500-5.500.4 3.700-1 6.400-4.200 8z"/>',
  Skin:'<rect class="t2" x="7" y="17" width="31" height="8" rx="2.500"/><path class="t1" d="M9.500 25h26v11a5 5 0 0 1-5 5h-16a5 5 0 0 1-5-5z"/><rect x="7" y="17" width="31" height="8" rx="2.500"/><path d="M9.500 25v11a5 5 0 0 0 5 5h16a5 5 0 0 0 5-5V25M22.500 29.300s3.200 3.400 3.200 5.400a3.200 3.200 0 0 1-6.400 0c0-2 3.200-5.400 3.200-5.400zM37 4.500c.4 3.300 1.700 4.600 5 5-3.300.4-4.600 1.700-5 5-.4-3.300-1.700-4.600-5-5 3.300-.4 4.600-1.700 5-5z"/>',
  Nails:'<path class="t2" d="M20 17.500 21.200 7a2 2 0 0 1 2-1.800h1.600a2 2 0 0 1 2 1.800L28 17.500z"/><path class="t1" d="M13 31.500c3.700-2.600 7.300-2.600 11 0s7.300 2.600 11 0V37a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5z"/><path d="M20 17.500 21.200 7a2 2 0 0 1 2-1.800h1.600a2 2 0 0 1 2 1.800L28 17.500zM20.500 17.500V22M27.500 17.500V22M13 31.500c3.700-2.600 7.300-2.600 11 0s7.300 2.600 11 0"/><rect x="13" y="22" width="22" height="20" rx="5"/>',
  Grooming:'<rect class="t1" x="9" y="7" width="30" height="11" rx="3"/><path class="t2" d="M21 22.500V39a3 3 0 0 0 6 0V22.500z"/><rect x="9" y="7" width="30" height="11" rx="3"/><path d="M15 12.500h18M12.500 18v2.500a2 2 0 0 0 2 2h19a2 2 0 0 0 2-2V18M21 22.500V39a3 3 0 0 0 6 0V22.500M21 30h6"/>',
  Massage:'<path class="t2" d="M19.800 18.300c-3.300-.5-5.500-2.700-6-6.300 2-.1 3.800.4 5.200 1.400zM28.200 18.300c3.300-.5 5.500-2.700 6-6.300-2-.1-3.800.4-5.200 1.400zM24 20.200c-3.600-3.300-3.600-9 0-13.700 3.600 4.700 3.600 10.400 0 13.700z"/><ellipse class="t1" cx="24" cy="36.500" rx="16" ry="5.500"/><ellipse cx="24" cy="36.500" rx="16" ry="5.500"/><path d="M14.200 32a10.500 4.700 0 1 1 19.600 0M17.800 25.600a6.800 3.500 0 1 1 12.400 0M24 20.200c-3.600-3.300-3.600-9 0-13.700 3.600 4.700 3.600 10.400 0 13.700zM19.800 18.300c-3.300-.5-5.500-2.700-6-6.300 2-.1 3.800.4 5.200 1.400M28.200 18.300c3.300-.5 5.500-2.700 6-6.300-2-.1-3.800.4-5.200 1.400"/>'
};
const catIc = c => `<svg class="cat-ic" viewBox="0 0 48 48" aria-hidden="true">${CAT_ICONS[c] || ''}</svg>`;

// Tab bar icons, 28px grid: ink line with a small resting face; the chosen tab adds an offset fill and sparks (.tf/.ts, shown by css)
const TAB_ICONS = (() => {
  const face = (y, x = 14) => `<path class="tx" d="M${x - 5} ${y}c.6.8 1.9.8 2.500 0M${x + 2.5} ${y}c.6.8 1.900.8 2.500 0M${x - 1.6} ${y + 3.1}c.9.8 2.300.8 3.200 0"/>`;
  const mk = (shape, extra, f) => `<g class="tf">${shape}</g>${shape}${extra}${f}`;
  return {
    home: mk('<path d="M4.500 12.700a2.500 2.500 0 0 1 .9-1.900l7-5.800a2.500 2.500 0 0 1 3.200 0l7 5.800a2.500 2.500 0 0 1 .9 1.900v8.800a2.500 2.500 0 0 1-2.500 2.500H7a2.500 2.500 0 0 1-2.500-2.500z"/>', '', face(14.8)),
    bookings: mk('<rect x="4.500" y="6" width="19" height="18" rx="4.500"/>', '<path d="M9.800 3.800v4M18.200 3.800v4"/>', face(14)),
    shop: mk('<path d="M8 9.500h12a2 2 0 0 1 2 1.800l1 10.200a2.500 2.500 0 0 1-2.500 2.700h-13A2.500 2.500 0 0 1 5 21.500l1-10.200a2 2 0 0 1 2-1.800z"/>', '<path d="M10 9.500V8a4 4 0 0 1 8 0v1.500"/>', face(15.2)),
    rewards: mk('<path d="M6 13.500h16v8.200a2.500 2.500 0 0 1-2.500 2.500h-11a2.500 2.500 0 0 1-2.500-2.500z"/><rect x="4" y="8.600" width="20" height="4.900" rx="1.700"/>', '<path d="M14 8.500c-1-4-5.500-5-6-2.500-.4 1.800 2.500 2.500 6 2.500zM14 8.500c1-4 5.500-5 6-2.500.4 1.800-2.500 2.500-6 2.500z"/>', face(17)),
    profile: mk('<circle cx="14" cy="14.300" r="10"/>', '', face(12.8))
  };
})();
const tabIc = k => `<svg class="tab-ic" viewBox="0 0 28 28" aria-hidden="true">${TAB_ICONS[k] || ''}<g class="ts"><path class="s1" d="M25.300 2v4.400M23.100 4.200h4.400"/><circle class="s2" cx="2.600" cy="7.200" r="1.100"/><circle class="s3" cx="1.700" cy="18.500" r=".9"/></g></svg>`;
