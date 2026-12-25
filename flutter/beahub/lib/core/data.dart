// Sample data — same content as js/data.js. All names, numbers and addresses are examples.

class Salon {
  final String id, name, addr, km, img;
  final bool open;
  final String until;
  const Salon(this.id, this.name, this.addr, this.km, this.open, this.until, this.img);
}

class Service {
  final String id, name, cat, desc;
  final int min;
  final double price, rate;
  final int n;
  final double? was;
  const Service(this.id, this.name, this.cat, this.min, this.price, this.rate, this.n, this.desc, {this.was});
}

class Staff {
  final String id, name, role, next, img;
  final double rate;
  final int n;
  final List<String> skills;
  const Staff(this.id, this.name, this.role, this.rate, this.n, this.next, this.skills, this.img);
}

class Product {
  final String id, name, size, kind, cat, desc;
  final double price, rate;
  final int n;
  const Product(this.id, this.name, this.price, this.rate, this.n, this.size, this.kind, this.cat, this.desc);
}

class Offer {
  final String id, state, title, desc, badge, tone, img;
  const Offer(this.id, this.state, this.title, this.desc, this.badge, this.tone, this.img);
}

class Voucher {
  final String code, title, val, exp;
  final bool shopOnly, offer;
  const Voucher(this.code, this.title, this.val, this.exp, {this.shopOnly = false, this.offer = false});
}

class Reward {
  final String id, title, unit, note, type;
  final int cost;
  const Reward(this.id, this.title, this.cost, this.unit, this.note, this.type);
}

class Notif {
  final String group, icon, title, desc, at, go;
  final bool unread;
  const Notif(this.group, this.icon, this.title, this.desc, this.at, this.go, {this.unread = false});
}

class Order {
  final String id, items, status;
  final int day, count;
  final String mon;
  final double total;
  const Order(this.id, this.day, this.mon, this.items, this.count, this.total, this.status);
}

class Txn {
  final String title, sub, status, go, kind;
  final double amount;
  const Txn(this.title, this.sub, this.status, this.amount, this.go, this.kind);
}

class D {
  static const userFirst = 'Sarah', userLast = 'Johnson', phone = '(604) 555-0101', email = 'sarah@email.com';
  static const code = 'BH-8842-1170', userImg = 'photo-1438761681033-6461ffad8d80', since = 'March 2024';
  static const points = 1240, bookings = 4, spent = 392;

  static const salons = [
    Salon('dt', 'Downtown', '1188 Robson St, Vancouver', '0.4 km', true, 'Open until 8:00 PM', 'photo-1633681926035-ec1ac984418a'),
    Salon('mt', 'Midtown', '2450 West Broadway, Vancouver', '2.1 km', true, 'Open until 8:00 PM', 'photo-1633681117690-262b94a01378'),
    Salon('wf', 'Waterfront', '55 Canada Place, Vancouver', '3.6 km', false, 'Closed · opens 9:00 AM', 'photo-1621645539688-b4b6a1c3699d'),
  ];
  static const hours = [
    ['Monday – Friday', '9:00 AM – 8:00 PM'],
    ['Saturday', '9:00 AM – 6:00 PM'],
    ['Sunday', '10:00 AM – 5:00 PM'],
  ];
  static const cats = ['Hair', 'Color', 'Skin', 'Nails', 'Grooming', 'Massage'];
  static const catPhoto = {
    'Hair': 'photo-1562322140-8baeececf3df',
    'Color': 'photo-1605980625982-b128a7e7fde2',
    'Skin': 'photo-1570172619644-dfd03ed5d881',
    'Nails': 'photo-1604654894610-df63bc536371',
    'Grooming': 'photo-1503951914875-452162b0f3f1',
    'Massage': 'photo-1600334129128-685c5582fd35',
    'Combo': 'photo-1634449571010-02389ed0f9b0',
  };
  static const services = [
    Service('cut', 'Haircut & Blowdry', 'Hair', 45, 65, 4.9, 128, 'A precise cut shaped to how you live, finished with a smooth, long-lasting blowdry.'),
    Service('col', 'Color Treatment', 'Color', 90, 120, 4.8, 214, 'Full colour, gloss and tone in one calm appointment. Your specialist begins with a patch test and a colour consultation.'),
    Service('fac', 'Glow Facial', 'Skin', 60, 95, 4.9, 96, 'A deep cleanse, gentle exfoliation and a hydrating mask for skin that looks rested.'),
    Service('man', 'Gel Manicure', 'Nails', 45, 55, 4.7, 81, 'Shaping, cuticle care and a high-shine gel finish that lasts up to three weeks.'),
    Service('brd', 'Beard Trim & Shape', 'Grooming', 30, 35, 4.8, 57, 'A clean line-up, trim and hot-towel finish.'),
    Service('mas', 'Relax Massage', 'Massage', 60, 110, 4.9, 142, 'Full-body Swedish massage with warm oils to release tension.'),
  ];
  static const combo = Service('combo', 'Cut, colour & glow', 'Combo', 135, 145, 4.9, 64,
      'Haircut, colour refresh and a glow facial back to back with one specialist.', was: 155);
  static const staff = [
    Staff('er', 'Emily R.', 'Senior Stylist', 4.9, 128, 'Today, 2:30 PM', ['Hair', 'Color'], 'photo-1494790108377-be9c29b29330'),
    Staff('ml', 'Marcus L.', 'Colour Specialist', 4.8, 96, 'Tomorrow, 10:00 AM', ['Color', 'Hair'], 'photo-1500648767791-00dcc994a43e'),
    Staff('ps', 'Priya S.', 'Skin Therapist', 4.9, 74, 'Today, 4:00 PM', ['Skin', 'Massage'], 'photo-1580489944761-15a19d654956'),
    Staff('dk', 'Daniel K.', 'Barber', 4.8, 57, 'Fri, 9:30 AM', ['Grooming', 'Hair'], 'photo-1506794778202-cad84cf45f1d'),
  ];
  static const productPhoto = {
    'sh': 'photo-1597931752949-98c74b5b159f',
    'oil': 'photo-1781344116880-029945a42b75',
    'mask': 'photo-1785581778868-79100f7fe56c',
    'comb': 'photo-1587477444258-096b2d514c12',
    'hc': 'photo-1638609927040-8a7e97cd9d6a',
    'set': '',
  };
  static const products = [
    Product('sh', 'Silk Repair Shampoo', 32, 4.8, 42, '250 ml', 'shampoo', 'Hair', 'A salon-favourite formula for hair that feels soft without weight. Sulfate-free, colour-safe and made for daily use.'),
    Product('oil', 'Botanical Body Oil', 46, 4.9, 31, '100 ml', 'oil', 'Body', 'A light, fast-absorbing oil with camellia and rosehip for skin that glows.'),
    Product('mask', 'Clay Reset Mask', 28, 4.7, 26, '75 ml', 'mask', 'Skin', 'Kaolin clay and green tea draw out impurities without drying.'),
    Product('comb', 'Ceramic Styling Comb', 24, 4.6, 18, 'One size', 'comb', 'Tools', 'Heat-safe, anti-static comb for smooth, frizz-free styling.'),
    Product('hc', 'Calm Hand Cream', 18, 4.8, 54, '50 ml', 'cream', 'Body', 'Shea and oat soothe and protect hands without a greasy feel.'),
    Product('set', 'The Weekend Set', 58, 4.9, 22, '3 pieces', 'set', 'Gifts', 'Shampoo, body oil and mask, boxed and ready to give.'),
  ];
  static const offers = [
    Offer('o1', 'Available', '20% off any colour', 'Save on any colour service booked before 30 April.', 'Valid until 30 Apr', 'ok', 'offer-colour'),
    Offer('o2', 'Birthday only', 'Birthday blowout', 'A complimentary blowdry during your birthday month.', 'Birthday only', 'gold', 'offer-birthday'),
    Offer('o3', '2 visits to unlock', 'Bring a friend', 'Two visits unlock \$15 off your next service.', '2 visits to unlock', '', 'offer-friend'),
  ];
  static const vouchers = [
    Voucher('WELCOME10', 'Welcome offer', '10% off', 'Expires 30 Apr 2026'),
    Voucher('GLOW20', 'Colour refresh', '\$20 off', 'Expires 18 May 2026'),
    Voucher('COLOR20', '20% off any colour', '20% off', 'Valid until 30 Apr 2026', offer: true),
    Voucher('BDAY15', 'Birthday treat', '\$15 off', 'Expires 30 Apr 2026'),
    Voucher('SHOP5', 'Shop welcome', '\$5 off', 'Expires 31 May 2026', shopOnly: true),
  ];
  static const rewards = [
    Reward('r1', '\$10 off any service', 100, 'points', 'One voucher per booking.', 'Points'),
    Reward('r2', 'Free Glow Facial', 500, 'points', 'Issued as a service gift card valid for 365 days.', 'Points'),
    Reward('r3', '20% off colour', 250, 'points', 'Applies to one colour service.', 'Points'),
    Reward('r4', 'Birthday blowout', 0, 'Birthday only', 'Available during your birthday month when your date of birth is on file.', 'Birthday'),
    Reward('r5', 'Visit reward: free trim', 5, 'visits', 'Unlocks after five completed visits at the same salon.', 'Visits'),
  ];
  static const pointsHistory = [
    ['March 2026', [['Color Treatment', '28 Mar · Downtown', 7], ['REWARD10 voucher', '20 Mar · Redeemed', -100]]],
    ['February 2026', [['Glow Facial', '12 Feb · Downtown', 9]]],
    ['January 2026', [['Haircut & Blowdry', '24 Jan · Downtown', 6]]],
  ];
  static const notifs = [
    Notif('Today', 'cal', 'Your visit is tomorrow', 'Color Treatment with Emily R. at 10:00 AM, Downtown.', '9:12 AM', 'c31', unread: true),
    Notif('Today', 'spark', 'You earned 7 points', 'Thanks for visiting Downtown.', '8:40 AM', 'c56', unread: true),
    Notif('Today', 'gift', 'Your birthday gift is here', '15% off any facial until 30 Apr.', '7:05 AM', 'c54'),
    Notif('Earlier', 'receipt', 'Your receipt is ready', 'Color Treatment · 28 Mar · Downtown.', 'Yesterday', 'c33'),
    Notif('Earlier', 'truck', 'Your order is on the way', 'ORD-003 is out for delivery.', 'Tue', 'c42'),
    Notif('Earlier', 'ticket', 'Your voucher expires soon', 'WELCOME10 expires in 3 days.', 'Mon', 'c55'),
  ];
  static const orders = [
    Order('ORD-003', 6, 'APR', '2 × Silk Repair Shampoo, 1 × Calm Hand Cream', 3, 92.66, 'Pending'),
    Order('ORD-001', 14, 'FEB', '2 × Silk Repair Shampoo', 2, 64.00, 'Completed'),
  ];
  static const payments = [
    ['April 2026', [
      Txn('Color Treatment · Downtown', 'Sat, 4 Apr · Visa 4242', 'Paid', 132.04, 'c33', 'Appointments'),
      Txn('ORD-003 · Shop', 'Mon, 6 Apr · Visa 4242', 'Pending', 92.66, 'c42', 'Orders'),
    ]],
    ['February 2026', [
      Txn('Glow Facial · Downtown', 'Thu, 12 Feb · Visa 4242', 'Paid', 107.35, 'c33', 'Appointments'),
      Txn('Gift card purchase', 'Sun, 1 Feb · Visa 4242', 'Paid', 50.00, 'c58', 'Orders'),
    ]],
  ];

  static const tax = 0.13;
  static Service svc(String id) => id == 'combo' ? combo : services.firstWhere((s) => s.id == id);
  static Staff stf(String id) => staff.firstWhere((s) => s.id == id);
  static Product prd(String id) => products.firstWhere((p) => p.id == id);
  static Salon salon(String id) => salons.firstWhere((s) => s.id == id);
}
