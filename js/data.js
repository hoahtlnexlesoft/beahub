// Sample data (from the original prototype). All names, numbers and addresses are examples.
const D = {
  user: { first: 'Sarah', last: 'Johnson', phone: '(604) 555-0101', email: 'sarah@email.com', code: 'BH-8842-1170', img: 'photo-1438761681033-6461ffad8d80', since: 'March 2024', points: 1240, bookings: 4, spent: 392 },
  salons: [
    { id: 'dt', name: 'Downtown', addr: '1188 Robson St, Vancouver', km: '0.4 km', open: true, until: 'Open until 8:00 PM', img: 'photo-1633681926035-ec1ac984418a' },
    { id: 'mt', name: 'Midtown', addr: '2450 West Broadway, Vancouver', km: '2.1 km', open: true, until: 'Open until 8:00 PM', img: 'photo-1633681117690-262b94a01378' },
    { id: 'wf', name: 'Waterfront', addr: '55 Canada Place, Vancouver', km: '3.6 km', open: false, until: 'Closed · opens 9:00 AM', img: 'photo-1621645539688-b4b6a1c3699d' }
  ],
  hours: [['Monday – Friday', '9:00 AM – 8:00 PM'], ['Saturday', '9:00 AM – 6:00 PM'], ['Sunday', '10:00 AM – 5:00 PM']],
  cats: ['Hair', 'Color', 'Skin', 'Nails', 'Grooming', 'Massage'],
  services: [
    { id: 'cut', name: 'Haircut & Blowdry', cat: 'Hair', min: 45, price: 65, rate: 4.9, n: 128, desc: 'A precise cut shaped to how you live, finished with a smooth, long-lasting blowdry.' },
    { id: 'col', name: 'Color Treatment', cat: 'Color', min: 90, price: 120, rate: 4.8, n: 214, desc: 'Full colour, gloss and tone in one calm appointment. Your specialist begins with a patch test and a colour consultation.' },
    { id: 'fac', name: 'Glow Facial', cat: 'Skin', min: 60, price: 95, rate: 4.9, n: 96, desc: 'A deep cleanse, gentle exfoliation and a hydrating mask for skin that looks rested.' },
    { id: 'man', name: 'Gel Manicure', cat: 'Nails', min: 45, price: 55, rate: 4.7, n: 81, desc: 'Shaping, cuticle care and a high-shine gel finish that lasts up to three weeks.' },
    { id: 'brd', name: 'Beard Trim & Shape', cat: 'Grooming', min: 30, price: 35, rate: 4.8, n: 57, desc: 'A clean line-up, trim and hot-towel finish.' },
    { id: 'mas', name: 'Relax Massage', cat: 'Massage', min: 60, price: 110, rate: 4.9, n: 142, desc: 'Full-body Swedish massage with warm oils to release tension.' }
  ],
  combo: { id: 'combo', name: 'Cut, colour & glow', cat: 'Combo', min: 135, price: 145, was: 155, rate: 4.9, n: 64 },
  staff: [
    { id: 'er', name: 'Emily R.', role: 'Senior Stylist', rate: 4.9, n: 128, next: 'Today, 2:30 PM', skills: ['Hair', 'Color'], p: { img: 'photo-1494790108377-be9c29b29330', bg: '#F4DCCF', hair: '#4A2C22', skin: '#EBC3A4', top: '#2B1A2B', style: 'long' } },
    { id: 'ml', name: 'Marcus L.', role: 'Colour Specialist', rate: 4.8, n: 96, next: 'Tomorrow, 10:00 AM', skills: ['Color', 'Hair'], p: { img: 'photo-1500648767791-00dcc994a43e', bg: '#E3DCEB', hair: '#1E1A1F', skin: '#B98563', top: '#5A3A57', style: 'short' } },
    { id: 'ps', name: 'Priya S.', role: 'Skin Therapist', rate: 4.9, n: 74, next: 'Today, 4:00 PM', skills: ['Skin', 'Massage'], p: { img: 'photo-1580489944761-15a19d654956', bg: '#DCEBD6', hair: '#20141A', skin: '#A86F4F', top: '#B4245F', style: 'bun' } },
    { id: 'dk', name: 'Daniel K.', role: 'Barber', rate: 4.8, n: 57, next: 'Fri, 9:30 AM', skills: ['Grooming', 'Hair'], p: { img: 'photo-1506794778202-cad84cf45f1d', bg: '#EEE3D0', hair: '#5B3B24', skin: '#E2B08E', top: '#3D2540', style: 'short' } }
  ],
  // who can be booked: names only, no photos (Thảo 29 Dec). The first four are also the team with a profile above
  crew: [
    ['er', 'Emily R.', 'Hair Color Nails Massage'], ['ml', 'Marcus L.', 'Color Hair Grooming Skin'], ['ps', 'Priya S.', 'Skin Massage Nails Color'], ['dk', 'Daniel K.', 'Grooming Hair Color Massage'], ['gl', 'Grace L.', 'Hair Color Skin Nails'],
    ['ht', 'Hannah T.', 'Hair Color Skin Massage Nails'], ['om', 'Olivia M.', 'Hair Color Nails Skin Grooming'], ['kn', 'Kevin N.', 'Hair Color Grooming Massage'], ['sr', 'Sofia R.', 'Hair Color Skin Nails Massage Grooming'], ['lc', 'Lily C.', 'Hair Color Skin Nails Massage Grooming']
  ].map(([id, name, k]) => ({ id, name, skills: k.split(' ') })),
  products: [
    { id: 'sh', name: 'Silk Repair Shampoo', price: 32, rate: 4.8, n: 42, size: '250 ml', kind: 'shampoo', cat: 'Hair', desc: 'A salon-favourite formula for hair that feels soft without weight. Sulfate-free, colour-safe and made for daily use.' },
    { id: 'oil', name: 'Botanical Body Oil', price: 46, rate: 4.9, n: 31, size: '100 ml', kind: 'oil', cat: 'Body', desc: 'A light, fast-absorbing oil with camellia and rosehip for skin that glows.' },
    { id: 'mask', name: 'Clay Reset Mask', price: 28, rate: 4.7, n: 26, size: '75 ml', kind: 'mask', cat: 'Skin', desc: 'Kaolin clay and green tea draw out impurities without drying.' },
    { id: 'comb', name: 'Ceramic Styling Comb', price: 24, rate: 4.6, n: 18, size: 'One size', kind: 'comb', cat: 'Tools', desc: 'Heat-safe, anti-static comb for smooth, frizz-free styling.' },
    { id: 'hc', name: 'Calm Hand Cream', price: 18, rate: 4.8, n: 54, size: '50 ml', kind: 'cream', cat: 'Body', desc: 'Shea and oat soothe and protect hands without a greasy feel.' },
    { id: 'set', name: 'The Weekend Set', price: 58, rate: 4.9, n: 22, size: '3 pieces', kind: 'set', cat: 'Gifts', desc: 'Shampoo, body oil and mask, boxed and ready to give.' }
  ],
  offers: [
    { id: 'o1', state: 'Available', title: '20% off any colour', desc: 'Save on any colour service booked before 30 April.', badge: 'Valid until 30 Apr', tone: 'ok' },
    { id: 'o2', state: 'Birthday only', title: 'Birthday blowout', desc: 'A complimentary blowdry during your birthday month.', badge: 'Birthday only', tone: 'gold' },
    { id: 'o3', state: '2 visits to unlock', title: 'Bring a friend', desc: 'Two visits unlock $15 off your next service.', badge: '2 visits to unlock', tone: '' }
  ],
  vouchers: [
    { code: 'WELCOME10', title: 'Welcome offer', val: '10% off', exp: 'Expires 30 Apr 2026', pct: 10 },
    { code: 'GLOW20', title: 'Colour refresh', val: '$20 off', exp: 'Expires 18 May 2026', amt: 20 },
    { code: 'COLOR20', title: '20% off any colour', val: '20% off', exp: 'Valid until 30 Apr 2026', pct: 20, offer: true },
    { code: 'BDAY15', title: 'Birthday treat', val: '$15 off', exp: 'Expires 30 Apr 2026', amt: 15 },
    { code: 'SHOP5', title: 'Shop welcome', val: '$5 off', exp: 'Expires 31 May 2026', amt: 5, shopOnly: true }
  ],
  rewards: [
    { id: 'r1', title: '$10 off any service', cost: 100, unit: 'points', note: 'One voucher per booking.', type: 'Points' },
    { id: 'r2', title: 'Free Glow Facial', cost: 500, unit: 'points', note: 'Issued as a service gift card valid for 365 days.', type: 'Points' },
    { id: 'r3', title: '20% off colour', cost: 250, unit: 'points', note: 'Applies to one colour service.', type: 'Points' },
    { id: 'r4', title: 'Birthday blowout', cost: 0, unit: 'Birthday only', note: 'Available during your birthday month when your date of birth is on file.', type: 'Birthday' },
    { id: 'r5', title: 'Visit reward: free trim', cost: 5, unit: 'visits', note: 'Unlocks after five completed visits at the same salon.', type: 'Visits' }
  ],
  points: [
    { m: 'March 2026', rows: [['Color Treatment', '28 Mar · Downtown', 7], ['REWARD10 voucher', '20 Mar · Redeemed', -100]] },
    { m: 'February 2026', rows: [['Glow Facial', '12 Feb · Downtown', 9]] },
    { m: 'January 2026', rows: [['Haircut & Blowdry', '24 Jan · Downtown', 6]] }
  ],
  notifs: [
    { g: 'Today', ic: 'cal', t: 'Your visit is tomorrow', d: 'Color Treatment with Emily R. at 10:00 AM, Downtown.', at: '9:12 AM', unread: true, go: 'c31' },
    { g: 'Today', ic: 'spark', t: 'You earned 7 points', d: 'Thanks for visiting Downtown.', at: '8:40 AM', unread: true, go: 'c56' },
    { g: 'Today', ic: 'gift', t: 'Your birthday gift is here', d: '15% off any facial until 30 Apr.', at: '7:05 AM', go: 'c54' },
    { g: 'Earlier', ic: 'receipt', t: 'Your receipt is ready', d: 'Color Treatment · 28 Mar · Downtown.', at: 'Yesterday', go: 'c33' },
    { g: 'Earlier', ic: 'truck', t: 'Your order is on the way', d: 'ORD-003 is out for delivery.', at: 'Tue', go: 'c42' },
    { g: 'Earlier', ic: 'ticket', t: 'Your voucher expires soon', d: 'WELCOME10 expires in 3 days.', at: 'Mon', go: 'c55' }
  ],
  orders: [
    { id: 'ORD-003', date: [6, 'APR'], items: '2 × Silk Repair Shampoo, 1 × Calm Hand Cream', n: 3, total: 92.66, st: 'Pending' },
    { id: 'ORD-001', date: [14, 'FEB'], items: '2 × Silk Repair Shampoo', n: 2, total: 64.00, st: 'Completed' }
  ],
  // one line per transaction, named by its Order ID: [Order ID, what, date · card, status, amount, kind, receipt]
  payments: [
    { m: 'April 2026', rows: [['ORD-003', 'Shop order · 3 items', 'Mon, 6 Apr · Visa 4242', 'Pending', 92.66, 'Orders', 'o3']] },
    { m: 'March 2026', rows: [['BH-20377', 'Color Treatment', 'Sat, 28 Mar · Visa 4242', 'Paid', 132.04, 'Visits', 'ct']] },
    { m: 'February 2026', rows: [['ORD-001', 'Shop order · 2 items', 'Sat, 14 Feb · Visa 4242', 'Paid', 64.00, 'Orders', 'o1'], ['BH-20316', 'Glow Facial', 'Thu, 12 Feb · Visa 4242', 'Paid', 107.35, 'Visits', 'gf'], ['GC-8842-0192', 'Gift card', 'Sun, 1 Feb · Visa 4242', 'Paid', 75.00, 'Gift cards', 'gc']] },
    { m: 'January 2026', rows: [['BH-20254', 'Haircut & Blowdry', 'Sat, 24 Jan · Visa 4242', 'Paid', 73.45, 'Visits', 'hb']] }
  ],
  // reviews this customer has posted, newest first; ap / ord name the visit or order it belongs to
  reviews: [
    { k: 'Services', t: 'Color Treatment', by: 'Emily R. · Downtown', d: '29 Mar 2026', n: 5, x: 'The tone is exactly what I asked for and it still looks fresh. Emily took her time with the patch test and the gloss.', tags: ['Great service', 'On time'], ap: 'h1', ref: 'BH-20377' },
    { k: 'Products', t: 'Silk Repair Shampoo', by: '250 ml', d: '20 Feb 2026', n: 4, x: 'Soft hair without the weight. I would love a bigger bottle.', tags: ['Great quality'], ord: 'ORD-001', kind: 'shampoo', ref: 'ORD-001' },
    { k: 'Services', t: 'Glow Facial', by: 'Priya S. · Downtown', d: '13 Feb 2026', n: 5, x: 'So calm. My skin looked rested for days.', tags: ['Friendly', 'Clean'], ap: 'h2', ref: 'BH-20316' }
  ]
};

// Live app state
const S = {
  salon: 'dt', signedIn: true,
  book: { items: ['col'], staff: 'er', by: {}, day: 4, time: '10:00 AM', voucher: null, usePoints: false, pay: 'salon', agree: true },
  bag: { sh: 1 }, ship: 'std', mode: 'delivery', shopVoucher: null,
  booked: true, filter: {}, tab: {}, rating: {}, theme: null
};
const TAX = 0.13;
const money = n => (n < 0 ? '–' : '') + '$' + Math.abs(n).toFixed(2);
const svc = id => id === 'combo' ? D.combo : D.services.find(s => s.id === id);
const stf = id => D.staff.find(s => s.id === id);
const prd = id => D.products.find(p => p.id === id);
const salon = () => D.salons.find(s => s.id === S.salon);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// which row of D.hours is today: 0 = Monday–Friday, 1 = Saturday, 2 = Sunday (follows the device's real date)
function todayRow(d = new Date()) { const w = d.getDay(); return w === 0 ? 2 : w === 6 ? 1 : 0; }
function todayClose() { return D.hours[todayRow()][1].split('–')[1].trim(); }
D.salons.forEach(x => { if (x.open) x.until = 'Open until ' + todayClose(); });
