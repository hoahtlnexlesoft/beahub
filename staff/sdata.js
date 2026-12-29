// BeaHub Staff — one specialist's own data (Emily R., Downtown). All names and numbers are examples.
// Own scope only: no other staff names, roles, statuses or turns; no customer booking, shop, payments or admin (spec S01–S33).
const ME = { id: 'er', name: 'Emily R.', first: 'Emily', role: 'Senior Stylist', loc: 'Downtown', email: 'emily@beahub.com', since: 'Jan 2025' };
const NEXT = { id: 'sj', name: 'Sarah Johnson', svc: 'Color Treatment', min: 90, price: 120, at: '10:00 AM', room: 'Room 2', col: '#D6377A',
  care: [['alert', 'Allergies', 'Lavender oil'], ['heart', 'Preferences', 'Quiet chair, no small talk'], ['history', 'Past visit', 'Regular every 6 weeks. Prefers a soft gloss finish.'], ['doc', 'Notes', 'Patch test completed 24 Mar 2026.']] };

// shift: off · pending · available · break · serving · rejected
const ST = {
  shift: 'off', pinSet: true, pin: '1234', tries: 0, lockUntil: 0,
  turn: 2, of: 4, arrival: '9:02 AM', approvedAt: '9:05 AM', servedFrom: 0,
  clients: 0, revenue: 0, hours: 0, offline: false,
  pins: {}, step: {}, sflt: 'All', pflt: 'All', month: 10, shift_id: 'n13', slip: 'p1'
};
const SHIFTS = [
  { id: 'n15', d: 'Sat 15 Nov', t: '10:00 AM – 6:00 PM', loc: 'Midtown', st: 'up' },
  { id: 'n14', d: 'Fri 14 Nov', t: '9:00 AM – 5:00 PM', loc: 'Downtown', st: 'up' },
  { id: 'n13', d: 'Thu 13 Nov', t: '9:00 AM – 5:00 PM', loc: 'Downtown', st: 'ok', clients: 6, rev: 540, hrs: '7.5' },
  { id: 'n12', d: 'Wed 12 Nov', t: '8:00 AM – 4:00 PM', loc: 'Westside', st: 'pend' },
  { id: 'n10', d: 'Mon 10 Nov', t: '9:00 AM – 5:00 PM', loc: 'Downtown', st: 'lock', clients: 7, rev: 610, hrs: '8.0' }
];
const SH_ST = { up: ['Upcoming', ''], ok: ['Approved', 'ok'], pend: ['Pending review', 'warn'], lock: ['Payroll locked', 'slate'] };
const SLIPS = [
  { id: 'p1', p: 'Mar 1–15, 2026', gross: 3770, net: 3590, st: 'paid', paid: '16 Mar 2026', ref: 'PAY-20260301', hrs: '80.0' },
  { id: 'p2', p: 'Feb 15–28, 2026', gross: 3820, net: 3640, st: 'paid', paid: '1 Mar 2026', ref: 'PAY-20260215', hrs: '80.0' },
  { id: 'p3', p: 'Feb 1–14, 2026', gross: 3760, net: 3590, st: 'pending', hrs: '78.5' }
];
const ADJ = { id: 'a1', p: 'Mar 16–31', t: 'Commission correction', amt: -4.52, reason: 'Refund on order ORD-001 reduced the commission base.' };
const SL_ST = { paid: ['Paid', 'ok'], pending: ['Pending payment', 'info'], adj: ['Adjusted', 'info'] };
let NOTES = [
  { g: 'Today', ic: 'check', tone: 'ok', t: 'Approved — Turn #2', d: 'Your check-in was approved at 9:05 AM.', at: '2h ago', un: true, go: 's09' },
  { g: 'Today', ic: 'cal', tone: 'info', t: 'Priority appointment', d: 'Sarah Johnson @ 10:00 · Color Treatment · Downtown', at: '15m ago', go: 's14' },
  { g: 'Today', ic: 'bell', tone: 'info', t: 'Next Up', d: 'Sarah Johnson is waiting in Room 2.', at: '45m ago', go: 's14' },
  { g: 'Today', ic: 'refresh', tone: 'warn', t: 'Session reassigned', d: "You're back in the queue at turn #2.", at: '20m ago', go: 's13' },
  { g: 'Today', ic: 'check', tone: 'ok', t: 'Service complete', d: 'Care note saved.', at: '10m ago', go: 's13' },
  { g: 'Today', ic: 'receipt', tone: 'ok', t: 'Payslip ready', d: 'Mar 1–15 payslip is available. Net $3,590.00.', at: '5m ago', un: true, go: 's32' },
  { g: 'Today', ic: 'alert', tone: 'warn', t: 'Payslip adjustment posted', d: 'Mar 16–31 · Commission correction −$4.52 CAD', at: '4m ago', un: true, go: 's31' },
  { g: 'Earlier', ic: 'x', tone: 'bad', t: 'Check-in rejected', d: 'Manager is at capacity.', at: 'Wed', un: true, go: 's10' },
  { g: 'Earlier', ic: 'clock', tone: 'info', t: 'Timesheet approved', d: 'Thu 13 Nov: 7.00h approved for payroll.', at: 'Thu', go: 's20' },
  { g: 'Earlier', ic: 'edit', tone: 'warn', t: 'Timesheet needs correction', d: 'Thu 13 Nov · Add missing break', at: 'Thu', un: true, go: 's20' },
  { g: 'Earlier', ic: 'cal', tone: '', t: 'Shift reminder', d: 'Tomorrow 9:00 AM · Downtown.', at: 'Wed', go: 's19' }
];
const NSET = { push: 1, sound: 1, vib: 1, appr: 1, queue: 1, next: 1, reas: 1, rem: 1, ts: 1, slip: 1, adj: 1, quiet: 0 };
const unread = () => NOTES.filter(n => n.un).length;
const $$ = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ini = n => n.split(' ').map(x => x[0]).join('').slice(0, 2);
const avi = (name, s = 44, col = '#D6377A') => `<span class="sx-av" style="width:${s}px;height:${s}px;font-size:${Math.round(s / 2.8)}px;background:${col}1f;color:${col}">${ini(name)}</span>`;
