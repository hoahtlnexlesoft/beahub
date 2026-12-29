// Staff app sample data — Downtown salon, Saturday 4 April 2026 (all names and numbers are examples)
// the five steps of a visit, in order (Thảo 29 Dec); no-show and cancelled are the two exits
const FLOW = ['confirmed', 'checked', 'service', 'completed', 'paid'];
const STATUS = {
  confirmed: ['Confirmed', 'rose'], checked: ['Check-in', 'gold'], service: ['Serving', 'ink'],
  completed: ['To pay', 'warn'], paid: ['Paid', 'ok'], noshow: ['No-show', 'bad'], cancelled: ['Cancelled', 'bad']
};
const NOW = 9 * 60 + 41; // 9:41 AM
const T = (h, m = 0) => h * 60 + m;
const hm = m => { const h = Math.floor(m / 60), mm = m % 60; return `${(h + 11) % 12 + 1}:${String(mm).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
const CL = [
  ['sj', 'Sarah Johnson', '(604) 555-0101', 'VIP', 1240, 4, 392, '28 Mar', 'Prefers a quiet visit. Patch test done 28 Mar.', '#D6377A'],
  ['lt', 'Linh Tran', '(604) 555-0142', '', 310, 9, 812, '7 Mar', 'Likes a cooler tone. Allergic to lavender oil.', '#7BB441'],
  ['oc', 'Olivia Chen', '(604) 555-0177', 'New', 0, 0, 0, '—', 'First visit — booked through the app.', '#A47A52'],
  ['hp', 'Hannah Park', '(604) 555-0193', '', 520, 6, 640, '14 Feb', 'Bring reference photos (in app).', '#5A3A57'],
  ['ml', 'Mia Lopez', '(604) 555-0118', '', 140, 2, 130, '30 Jan', '', '#B4245F'],
  ['gk', 'Grace Kim', '(604) 555-0126', 'VIP', 980, 12, 1460, '21 Mar', 'Sensitive scalp — use the gentle line.', '#3C7414'],
  ['np', 'Noah Patel', '(604) 555-0161', '', 75, 3, 195, '2 Mar', '', '#8C6A3B'],
  ['an', 'Ava Nguyen', '(604) 555-0135', '', 220, 4, 470, '9 Feb', 'Prefers Vietnamese-speaking staff when possible.', '#D6377A'],
  ['cm', 'Chloe Martin', '(604) 555-0154', '', 405, 7, 690, 'Today', '', '#7BB441'],
  ['ew', 'Emma Wilson', '(604) 555-0189', '', 260, 5, 540, '18 Mar', 'Medium pressure. Warm the table.', '#A47A52'],
  ['za', 'Zoe Adams', '(604) 555-0107', 'New', 0, 0, 0, '—', '', '#5A3A57'],
  ['lb', 'Lily Brown', '(604) 555-0112', '', 330, 6, 610, '1 Mar', '', '#B4245F'],
  ['jl', 'James Lee', '(604) 555-0147', '', 60, 2, 70, '6 Feb', '', '#3C7414'],
  ['et', 'Ethan Wong', '(604) 555-0170', '', 95, 3, 195, '12 Mar', '', '#8C6A3B'],
  ['ls', 'Lucas Silva', '(604) 555-0131', '', 40, 1, 35, '20 Mar', '', '#D6377A'],
  ['oc2', 'Owen Clark', '(604) 555-0199', '', 120, 4, 140, '15 Mar', '', '#5A3A57'],
  ['rg', 'Ruby Green', '(604) 555-0184', '', 180, 5, 385, 'Today', '', '#B4245F']
].map(([id, name, phone, tag, pts, visits, spent, last, note, col]) => ({ id, name, phone, tag, pts, visits, spent, last, note, col }));
const cl = id => CL.find(c => c.id === id);
const ini = n => n.split(' ').map(x => x[0]).join('').slice(0, 2);
const avc = (c, s = 40) => `<span class="ini" style="width:${s}px;height:${s}px;background:${c.col}22;color:${c.col};font-size:${Math.round(s / 2.9)}px">${ini(c.name)}</span>`;

let AP = [
  ['a17', 'er', 'rg', ['cut'], T(8), 'paid'], ['a1', 'er', 'lt', ['cut'], T(9), 'completed'], ['a2', 'er', 'sj', ['col'], T(10), 'confirmed'], ['a3', 'er', 'oc', ['cut'], T(12), 'confirmed'], ['a4', 'er', 'hp', ['combo'], T(13, 30), 'confirmed'], ['a5', 'er', 'ml', ['cut'], T(16), 'confirmed'],
  ['a6', 'ml', 'gk', ['col'], T(9, 30), 'service'], ['a7', 'ml', 'np', ['cut'], T(11, 30), 'confirmed'], ['a8', 'ml', 'an', ['col'], T(14), 'confirmed'],
  ['a9', 'ps', 'cm', ['fac'], T(8, 30), 'completed'], ['a10', 'ps', 'ew', ['mas'], T(10, 30), 'checked'], ['a11', 'ps', 'za', ['fac'], T(12, 30), 'confirmed'], ['a12', 'ps', 'lb', ['mas'], T(15), 'confirmed'],
  ['a13', 'dk', 'jl', ['brd'], T(9), 'noshow'], ['a14', 'dk', 'et', ['cut'], T(10, 30), 'confirmed'], ['a15', 'dk', 'ls', ['brd'], T(13), 'confirmed'], ['a16', 'dk', 'oc2', ['brd'], T(17), 'confirmed']
].map(([id, staff, client, items, start, st]) => ({ id, staff, client, items, start, st, dur: items.reduce((a, i) => a + svc(i).min, 0) }));
const BREAKS = [['er', T(11, 30), 30], ['ml', T(12, 30), 45], ['ps', T(11, 45), 30], ['dk', T(12), 45]];
const ap = id => AP.find(a => a.id === id);
const apTotal = a => a.items.reduce((s, i) => s + svc(i).price, 0);

const SO = [
  { id: 'ORD-003', client: 'sj', items: [['sh', 2], ['hc', 1]], total: 92.66, st: 'Pending', mode: 'Delivery', addr: '88 Pacific Blvd, Vancouver, BC V6B 5A3', at: 'Mon 6 Apr · 8:12 AM' },
  { id: 'ORD-004', client: 'gk', items: [['oil', 1]], total: 51.98, st: 'Pending', mode: 'Pickup', addr: 'Pickup at Downtown', at: 'Today · 7:55 AM' },
  { id: 'ORD-002', client: 'hp', items: [['set', 1]], total: 65.54, st: 'Processing', mode: 'Pickup', addr: 'Pickup at Downtown', at: 'Fri 3 Apr · 4:20 PM' },
  { id: 'ORD-001', client: 'sj', items: [['sh', 2]], total: 72.32, st: 'Completed', mode: 'Delivery', addr: '88 Pacific Blvd, Vancouver, BC V6B 5A3', at: '14 Feb' }
];
const RF = [
  { id: 'RF-12', order: 'ORD-001', client: 'sj', amount: 36.16, reason: 'Product damaged', text: 'The pump on one bottle arrived cracked and leaked in the box.', st: 'Open', at: 'Today · 8:30 AM' },
  { id: 'RF-11', order: 'ORD-0098', client: 'lt', amount: 18.0, reason: 'Wrong item received', text: 'Got the hand cream instead of the mask.', st: 'Approved', at: '28 Mar' }
];
const STOCK = { sh: 24, oil: 6, mask: 3, comb: 15, hc: 31, set: 2 };
const ACTIVITY = [
  ['cal', 'New booking', 'Olivia Chen · Haircut & Blowdry · 12:00 PM', '7:58 AM', 's03', 'a3'],
  ['bag', 'New order ORD-004', 'Grace Kim · Botanical Body Oil · pickup', '7:55 AM', 's10', ''],
  ['refresh', 'Refund requested', 'Sarah Johnson · ORD-001 · $36.16', '8:30 AM', 's11', ''],
  ['star', '5-star review', '“Emily listened to exactly what I wanted.” — Linh T.', '9:52 AM yesterday', 's13', ''],
  ['alert', 'Low stock', 'Clay Reset Mask — 3 left', 'Yesterday', 's14', '']
];
const ST = { user: 'Emily R.', role: 'Specialist', locked: false, sel: 'a2', open: true, filter: 'All', pay: 'card', tip: 15, voucher: null, points: false, checkout: 'a1', extra: {}, newb: { client: null, items: ['cut'], staff: 'er', time: null }, order: 'ORD-003', client: 'sj', orient: 'land' };

// every specialist sees only their own bookings (Thảo 29 Dec)
const ME = () => (D.staff.find(s => s.name === ST.user) || D.staff[0]).id;
const MY = () => AP.filter(a => a.staff === ME());
