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
  ['sj', 'Sarah Johnson', '(604) 555-0101', 'VIP', 1240, 4, 392, '28 Mar', 'Prefers a quiet visit. Patch test done 28 Mar.', '#DC3B7F'],
  ['lt', 'Linh Tran', '(604) 555-0142', '', 310, 9, 812, '7 Mar', 'Likes a cooler tone. Allergic to lavender oil.', '#7BB441'],
  ['oc', 'Olivia Chen', '(604) 555-0177', 'New', 0, 0, 0, '—', 'First visit — booked through the app.', '#7A5A2A'],
  ['hp', 'Hannah Park', '(604) 555-0193', '', 520, 6, 640, '14 Feb', 'Bring reference photos (in app).', '#6B646D'],
  ['ml', 'Mia Lopez', '(604) 555-0118', '', 140, 2, 130, '30 Jan', '', '#B4245F'],
  ['gk', 'Grace Kim', '(604) 555-0126', 'VIP', 980, 12, 1460, '21 Mar', 'Sensitive scalp — use the gentle line.', '#3C7414'],
  ['np', 'Noah Patel', '(604) 555-0161', '', 75, 3, 195, '2 Mar', '', '#8C6A3B'],
  ['an', 'Ava Nguyen', '(604) 555-0135', '', 220, 4, 470, '9 Feb', 'Prefers Vietnamese-speaking staff when possible.', '#DC3B7F'],
  ['cm', 'Chloe Martin', '(604) 555-0154', '', 405, 7, 690, 'Today', '', '#7BB441'],
  ['ew', 'Emma Wilson', '(604) 555-0189', '', 260, 5, 540, '18 Mar', 'Medium pressure. Warm the table.', '#7A5A2A'],
  ['za', 'Zoe Adams', '(604) 555-0107', 'New', 0, 0, 0, '—', '', '#6B646D'],
  ['lb', 'Lily Brown', '(604) 555-0112', '', 330, 6, 610, '1 Mar', '', '#B4245F'],
  ['jl', 'James Lee', '(604) 555-0147', '', 60, 2, 70, '6 Feb', '', '#3C7414'],
  ['et', 'Ethan Wong', '(604) 555-0170', '', 95, 3, 195, '12 Mar', '', '#8C6A3B'],
  ['ls', 'Lucas Silva', '(604) 555-0131', '', 40, 1, 35, '20 Mar', '', '#DC3B7F'],
  ['oc2', 'Owen Clark', '(604) 555-0199', '', 120, 4, 140, '15 Mar', '', '#6B646D'],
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
AP.forEach(a => { a.k = 5; });
const ap = id => AP.find(a => a.id === id) || Object.values(GEN).flat().find(a => a.id === id);

// ---------- the working week: Monday 30 March = day 0, today is Saturday 4 April = day 5 ----------
const TK = 5, dayD = k => new Date(2026, 2, 30 + k);
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], WDL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dS = k => { const d = dayD(k); return `${d.getDate()} ${MO[d.getMonth()]}`; }, dW = k => WD[dayD(k).getDay()], dL = k => WDL[dayD(k).getDay()];
const PLAN = { // Monday to Sunday, null = day off. The manager sets it on the salon's own system
  er: [[9, 17], [9, 17], null, [10, 18], [10, 18], [8, 17], null], ml: [null, [10, 18], [10, 18], [10, 18], [9, 17], [9, 17], null],
  ps: [[9, 17], null, [9, 17], [9, 17], [12, 20], [8, 16], null], dk: [[12, 20], [12, 20], [12, 20], null, null, [9, 18], [10, 17]]
};
const shiftOf = (k, id = ME()) => { const s = PLAN[id][((k % 7) + 7) % 7]; return s && s.map(h => T(h)); };
const shT = s => `${hm(s[0])} – ${hm(s[1])}`;
const hrs = m => `${Math.floor(m / 60)}h ${String(Math.round(m % 60)).padStart(2, '0')}m`;
// bookings on the other days (sample): clients and managers make them, the specialist only receives them
const GEN = {};
function dayAp(k, id = ME()) {
  if (k === TK) return AP.filter(a => a.staff === id).sort((a, b) => a.start - b.start);
  const key = id + k, sh = shiftOf(k, id); if (GEN[key]) return GEN[key]; if (!sh) return GEN[key] = [];
  const sv = D.services.filter(x => stf(id).skills.includes(x.cat)), out = [], n = 3 + Math.abs(k + id.charCodeAt(0)) % 2; let t = sh[0] + (Math.abs(k) % 3) * 30;
  for (let i = 0; i < n; i++) { const v = sv[(i + Math.abs(k)) % sv.length]; if (t + v.min > sh[1]) break; out.push({ id: `g${key}_${i}`, k, staff: id, client: CL[(Math.abs(k) * 5 + i * 3 + id.charCodeAt(1)) % CL.length].id, items: [v.id], start: t, dur: v.min, st: k < TK ? 'paid' : 'confirmed' }); t += v.min + (i === 1 ? 60 : 30); }
  return GEN[key] = out;
}
// ---------- time clock ----------
const T0 = Date.now(), nowS = () => NOW * 60 + Math.floor((Date.now() - T0) / 1000);
const CK = {}; // per person: [what, second of the day]
const ck = () => CK[ME()] || (CK[ME()] = shiftOf(TK) ? [['in', (shiftOf(TK)[0] - 6) * 60]] : []);
const ckSt = () => { const e = ck(), l = e[e.length - 1]; return !l || l[0] === 'out' ? 'out' : l[0] === 'break' ? 'break' : 'in'; };
const ckSum = (on, off) => { let s = 0, from = null; ck().forEach(([w, t]) => { if (on.includes(w)) from = t; else if (off.includes(w) && from != null) { s += t - from; from = null; } }); return from != null ? s + nowS() - from : s; };
const worked = () => ckSum(['in', 'back'], ['break', 'out']), rested = () => ckSum(['break'], ['back', 'out']);
// finished shifts in this pay period (23 March – 5 April)
const SHEET = id => { const r = []; for (let k = -7; k < TK; k++) { const s = shiftOf(k, id); if (!s) continue; const i = s[0] - 3 - Math.abs(k * 3) % 6, o = s[1] + Math.abs(k * 5) % 8, b = 30; r.push({ k, i, o, b, m: o - i - b, ok: k < 2 }); } return r; };
// ---------- pay: hourly pay + 12% of own services + tips, less Canadian deductions (sample figures) ----------
const RATE = { er: 24, ml: 23, ps: 24, dk: 21 }, PF = { er: 1, ml: .94, ps: .9, dk: .82 };
const r2 = n => Math.round(n * 100) / 100;
const payCalc = (id, m, sales, tips) => { const h = m / 60, base = r2(h * RATE[id]), com = r2(sales * .12), gross = r2(base + com + tips), cpp = r2(Math.max(0, gross - 134.62) * .0595), ei = r2(gross * .0163), tax = r2(gross * .142); return { m, h, sales, tips, base, com, gross, cpp, ei, tax, ded: r2(cpp + ei + tax), net: r2(gross - cpp - ei - tax) }; };
const PERIODS = [['9 – 22 Mar', 'Fri 27 Mar', 4530, 4280, 318.5], ['23 Feb – 8 Mar', 'Fri 13 Mar', 4485, 4015, 296], ['9 – 22 Feb', 'Fri 27 Feb', 4260, 3890, 284.25], ['26 Jan – 8 Feb', 'Fri 13 Feb', 4500, 3640, 251.5], ['12 – 25 Jan', 'Fri 30 Jan', 4410, 3425, 239]];
const SLIPS = () => { const id = ME(); return PERIODS.map(([p, on, m, s, t], i) => ({ i, p, on, no: `PS-2026-${String(6 - i).padStart(2, '0')}`, ...payCalc(id, Math.round(m * PF[id] / 15) * 15, Math.round(s * PF[id]), r2(Math.round(t * PF[id] * 4) / 4)) })); };
const THIS = () => { const id = ME(), m = SHEET(id).reduce((s, x) => s + x.m, 0) + worked() / 60; return { p: '23 Mar – 5 Apr', on: 'Fri 10 Apr', ...payCalc(id, m, Math.round(3180 * PF[id]), r2(Math.round(236.5 * PF[id] * 4) / 4)) }; };
const NOTES = () => { const f = MY().filter(a => a.st === 'confirmed'), a = f[1] || f[0], g = f[0]; return [
  a && ['cal', 'New booking', `${cl(a.client).name} · ${svc(a.items[0]).name} · today ${hm(a.start)}`, '7:58 AM', 'sel:' + a.id, 1],
  g && ['doc', 'Care note added', `${cl(g.client).name} · read it before ${hm(g.start)}`, '7:40 AM', 'sel:' + g.id, 1],
  ['clock', 'Hours approved', 'Monday 30 and Tuesday 31 March', 'Yesterday', 'nav:s06', 0],
  ['cal', 'Next week is ready', 'Your shifts for 6 – 12 April', 'Thu 2 Apr', 'week:1', 0],
  ['receipt', 'Payslip ready', '9 – 22 March · paid Friday 27 March', 'Fri 27 Mar', 'slip:0', 0]].filter(Boolean); };
const ST = { user: 'Emily R.', sel: 'a2', filter: 'All', week: 0, day: TK, slip: 0, hide: false, orient: 'land' };
try { const u = (localStorage.getItem('bh-staff') || '').toLowerCase(), f = u && D.staff.find(x => u.startsWith(x.name.split(' ')[0].toLowerCase())); if (f) ST.user = f.name; } catch (e) {}

// every specialist sees only their own bookings (Thảo 29 Dec)
const ME = () => (D.staff.find(s => s.name === ST.user) || D.staff[0]).id;
const MY = () => AP.filter(a => a.staff === ME()).sort((a, b) => a.start - b.start);
