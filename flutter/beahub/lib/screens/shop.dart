// C35–C49 · Appointments, shop, orders, refunds, addresses, payment methods, payments.
import 'package:flutter/material.dart';
import '../core/cards.dart';
import '../core/data.dart';
import '../core/shell.dart';
import '../core/state.dart';
import '../core/tokens.dart';
import '../core/ui.dart';
import 'states.dart' show Bea;

const _g = 'Bookings & shop';

void registerShop() => register([
      ScreenDef('c35', _g, 'Appointment', nav: 'bookings', crumb: 'Your visits', title: 'Appointment', body: _appts),
      ScreenDef('c36', _g, 'Shop', nav: 'shop', crumb: 'Ships from Downtown', title: 'Shop', body: _shop),
      ScreenDef('c37', _g, 'All products', title: 'All products', body: _all),
      ScreenDef('c38', _g, 'Product details', title: 'Product', body: _product),
      ScreenDef('c39', _g, 'Your bag', title: 'Your bag', body: _bag, side: _bagSide),
      ScreenDef('c40', _g, 'Checkout', title: 'Checkout', body: _checkout, side: _checkoutSide),
      ScreenDef('c40a', _g, 'Choose payment method · shop', title: 'Payment method', body: _shopPay),
      ScreenDef('c41', _g, 'Order placed', title: 'Order placed', body: _placed, hideBack: true),
      ScreenDef('c42', _g, 'Order details', crumb: 'Orders', title: 'ORD-003', body: _order),
      ScreenDef('c43', _g, 'Orders', title: 'Orders', body: _orders),
      ScreenDef('c44', _g, 'Cancel order', crumb: 'Orders', title: 'Cancel order', body: _cancelOrder),
      ScreenDef('c45', _g, 'Refunds', crumb: 'Orders', title: 'Request a refund', body: _refund),
      ScreenDef('c46', _g, 'Review product', crumb: 'Orders', title: 'Review product', body: _reviewProduct),
      ScreenDef('c47', _g, 'Addresses', crumb: 'Profile', title: 'Addresses', body: _addresses),
      ScreenDef('c48', _g, 'Payment methods', crumb: 'Profile', title: 'Payment methods', body: _cards),
      ScreenDef('c49', _g, 'Payments & receipts', crumb: 'Profile', title: 'Payments & receipts', body: _payments),
    ]);

Widget _dateCol(int d, String m, {bool tint = false}) => Container(
      width: 48,
      padding: const EdgeInsets.symmetric(vertical: 8),
      decoration: BoxDecoration(color: tint ? Colors.white : C.surf2, borderRadius: BorderRadius.circular(12)),
      child: Column(children: [Text('$d', style: sans(20, w: FontWeight.w700, h: 1.1)), Text(m, style: sans(10.5, w: FontWeight.w700, color: C.mut, ls: 1))]),
    );

// ───────────────────────── C35 Appointments
Widget _appts(BuildContext c, AppState s) {
  final loc = s.f('appt', 'All');
  Widget hist(int d, String m, String t, String sub, String price, String st, String tone) => CardBox(
        padding: const EdgeInsets.all(12),
        onTap: () => s.go('c31'),
        child: Row(children: [
          _dateCol(d, m),
          const SizedBox(width: 12),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(15, w: FontWeight.w700)), Text(sub, style: sans(12.5, color: C.mut, h: 1.35)), const SizedBox(height: 6), Tag(st, tone: tone, dot: true)])),
          Text(price, style: serif(15)),
          const SizedBox(width: 6),
          const Ic('right', size: 16, color: C.mut),
        ]),
      );
  return VStack([
    Row(children: [Expanded(child: Chips(const ['All', 'Downtown', 'Midtown'], value: loc, onSel: (v) => s.set(() => s.filter['appt'] = v))), const IconBtn('filter', size: 40)]),
    Row(children: [Text('Incoming', style: sans(18, w: FontWeight.w700)), const SizedBox(width: 8), const Tag('2')]),
    Tap(
      onTap: () => s.go('c31'),
      child: Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(color: C.lsoft, borderRadius: BorderRadius.circular(R.card), border: Border.all(color: C.leaf.withValues(alpha: .45))),
        child: Column(children: [
          Row(children: [
            _dateCol(4, 'APR', tint: true),
            const SizedBox(width: 12),
            Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Sat, 4 Apr · In 4 days', style: sans(12.5, w: FontWeight.w700, color: C.link)), Text('Color Treatment', style: sans(20, w: FontWeight.w700)), Text('10:00 – 11:30 AM · Emily R.', style: sans(13, color: C.mut))])),
            const Ic('right', size: 18, color: C.mut),
          ]),
          const Divider(height: 24, color: Color(0x33000000)),
          Row(children: [const Ic('pin', size: 14), const SizedBox(width: 4), Text('Downtown', style: sans(13, w: FontWeight.w600)), const SizedBox(width: 12), const Tag('Confirmed', tone: 'ok', dot: true), const Spacer(), Text('\$135.60', style: serif(18))]),
        ]),
      ),
    ),
    Eyebrow('April 2026'),
    hist(24, 'APR', 'Glow Facial', '2:00 – 3:00 PM · Priya S. · Midtown', '\$95.00', 'Awaiting confirmation', 'warn'),
    const Note('Check-in opens 2 hours before your visit.', icon: 'clock'),
    Row(children: [Text('History', style: sans(18, w: FontWeight.w700)), const SizedBox(width: 8), const Tag('5')]),
    Eyebrow('April 2026'),
    hist(18, 'APR', 'Haircut & Blowdry', 'Was scheduled for Sat, 18 Apr · 1:00 PM · Midtown', '\$65.00', 'Cancelled', ''),
    Eyebrow('March 2026'),
    hist(28, 'MAR', 'Color Treatment', '10:00 – 11:30 AM · Emily R. · Downtown', '\$132.04', 'Completed', 'ok'),
    Eyebrow('February 2026'),
    hist(12, 'FEB', 'Glow Facial', '3:00 – 4:00 PM · Priya S. · Downtown', '\$107.35', 'Completed', 'ok'),
    hist(2, 'FEB', 'Gel Manicure', '11:00 – 11:45 AM · Priya S. · Midtown', '\$42.00', 'No-show', 'bad'),
    Eyebrow('January 2026'),
    hist(24, 'JAN', 'Haircut & Blowdry', '9:30 – 10:30 AM · Emily R. · Downtown', '\$73.45', 'Completed', 'ok'),
  ]);
}

// ───────────────────────── C36 Shop
Widget _shop(BuildContext c, AppState s) {
  final cat = s.f('shop', 'All');
  final tablet = Device.tablet(c);
  final list = D.products.where((p) => cat == 'All' || p.cat == cat).toList();
  return VStack([
    Container(
      height: tablet ? 260 : 220,
      decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), boxShadow: kSh, color: C.night),
      clipBehavior: Clip.antiAlias,
      child: Stack(fit: StackFit.expand, children: [
        const Photo('photo-1633681926035-ec1ac984418a'),
        const DecoratedBox(decoration: BoxDecoration(gradient: LinearGradient(colors: [Color(0xE62A1027), Color(0x992A1027), Color(0x332A1027)]))),
        Padding(
          padding: const EdgeInsets.all(18),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [Text('MEMBERS ONLY', style: eyebrow(color: const Color(0xFFF2B6CF))), const SizedBox(width: 8), const GlassTag('Birthday month', dot: true)]),
            const Spacer(),
            Text('Your birthday, your glow.', style: sans(tablet ? 28 : 24, w: FontWeight.w800, color: Colors.white, ls: -.5)),
            Text('A free blowdry and 10% off the shop, all month.', style: sans(13.5, color: Colors.white70)),
            const SizedBox(height: 14),
            Row(children: [Btn('Shop gifts', small: true, arrow: true, onTap: () => s.go('c37')), const SizedBox(width: 8), Btn('Orders', small: true, kind: BtnKind.lite, icon: 'truck', onTap: () => s.go('c43'))]),
          ]),
        ),
      ]),
    ),
    SearchBox(hint: 'Search products', onTap: () => s.go('c37')),
    Row(children: [Expanded(child: Chips(const ['All', 'Hair', 'Skin', 'Body'], value: cat, onSel: (v) => s.set(() => s.filter['shop'] = v))), Tap(onTap: () => s.go('c37'), child: Row(children: [Text('All products', style: sans(14, w: FontWeight.w700)), const Ic('right', size: 16)]))]),
    SecHead('Bestsellers', action: 'See all', onAction: () => s.go('c37')),
    Grid(cols: tablet ? 4 : 2, gap: 8, children: [for (final p in list.take(4)) ProductCard(p)]),
    Facts(const [('truck', 'Delivery', '2–4 business days'), ('store', 'Pickup', 'Free at Downtown'), ('crown', 'Points', '1 per \$10 spent'), ('refresh', 'Returns', 'Within 30 days')], cols: tablet ? 4 : 2),
    SecHead('New arrivals', action: 'See all', onAction: () => s.go('c37')),
    Grid(cols: tablet ? 4 : 2, gap: 8, children: [for (final p in D.products.skip(2).take(tablet ? 4 : 2)) ProductCard(p)]),
  ]);
}

// ───────────────────────── C37 All products
Widget _all(BuildContext c, AppState s) {
  final cat = s.f('all', 'All');
  final list = D.products.where((p) => cat == 'All' || p.cat == cat).toList();
  return VStack([
    Row(children: [const Expanded(child: SearchBox(hint: 'Search products')), const SizedBox(width: 8), Container(width: 48, height: 48, decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(14), border: Border.all(color: C.line)), child: const Center(child: Ic('sort', size: 20)))]),
    Chips(const ['All', 'Hair', 'Skin', 'Body', 'Tools', 'Gifts'], value: cat, onSel: (v) => s.set(() => s.filter['all'] = v)),
    Text('${list.length} products · Most popular', style: sans(13, color: C.mut)),
    Grid(cols: Device.tablet(c) ? 4 : 2, gap: 8, children: [for (final p in list) ProductCard(p)]),
    Center(child: Btn('Load more', kind: BtnKind.ghost, small: true, onTap: () => s.toast('All products shown', 'More arrive every month', 'bag'))),
  ]);
}

// ───────────────────────── C38 Product
Widget _product(BuildContext c, AppState s) {
  final p = D.prd(s.curProd);
  final size = s.t('size', p.size);
  final qty = int.parse(s.t('qty', '1'));
  final tablet = Device.tablet(c);
  final gallery = Column(children: [
    Stack(children: [
      Photo(D.productPhoto[p.id], square: true, height: tablet ? 420 : 300, width: double.infinity, radius: R.panel),
      const Positioned(left: 12, top: 12, child: Tag('In stock', tone: 'ok', dot: true)),
      Positioned(right: 12, bottom: 12, child: Container(padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3), decoration: BoxDecoration(color: Colors.black45, borderRadius: BorderRadius.circular(999)), child: Text('1 / 3', style: sans(11, w: FontWeight.w700, color: Colors.white)))),
    ]),
    const SizedBox(height: 10),
    Row(children: [
      for (var i = 0; i < 3; i++) ...[
        Container(width: 58, height: 58, decoration: BoxDecoration(borderRadius: BorderRadius.circular(12), border: Border.all(color: i == 0 ? C.ink : C.line, width: i == 0 ? 2 : 1)), child: Opacity(opacity: i == 0 ? 1 : .55, child: Photo(D.productPhoto[p.id], square: true, radius: 10))),
        const SizedBox(width: 8),
      ]
    ]),
  ]);
  final info = VStack([
    Eyebrow('${p.cat} · ${p.size}', color: C.gold),
    Text(p.name, style: sans(24, w: FontWeight.w700, ls: -.4)),
    Row(children: [Stars(p.rate), Text('  (${p.n} reviews)   ${p.size}', style: sans(13, color: C.mut))]),
    Text(p.desc, style: sans(15, color: C.mut, h: 1.5)),
    Row(crossAxisAlignment: CrossAxisAlignment.end, children: [Text(money(p.price), style: serif(38, h: 1)), const SizedBox(width: 8), Text('CAD · earn 3 points', style: sans(12.5, color: C.mut))]),
    Text('Size', style: sans(14, w: FontWeight.w700)),
    Row(children: [
      for (final (k, pr) in [(p.size, p.price), ('Refill', p.price - 6)]) ...[
        Tap(
          onTap: () => s.set(() => s.tab['size'] = k),
          child: Container(
            width: 100,
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(14), border: Border.all(color: size == k ? C.ink : C.line, width: size == k ? 1.8 : 1)),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(k, style: sans(14, w: FontWeight.w700)), Text(money(pr), style: sans(12.5, color: C.mut))]),
          ),
        ),
        const SizedBox(width: 8),
      ]
    ]),
    Row(children: [
      _Qty(qty, (v) => s.set(() => s.tab['qty'] = '$v')),
      const SizedBox(width: 10),
      Expanded(child: Btn('Add to bag', icon: 'bag', onTap: () {
        s.set(() => s.bag[p.id] = (s.bag[p.id] ?? 0) + qty);
        s.toast('Added to bag', '$qty × ${p.name}', 'bag');
      })),
      const SizedBox(width: 10),
      const IconBtn('heart', size: 44),
    ]),
    const Note('Free pickup at Downtown. Standard delivery estimated 2–4 days.', icon: 'truck'),
    Facts(const [('leaf', 'Formula', 'Sulfate-free'), ('drop', 'Colour', 'Colour-safe'), ('sun', 'Routine', 'Daily use'), ('store', 'Pickup', 'Free at Downtown')]),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text('How to use', style: sans(17, w: FontWeight.w600)),
      const SizedBox(height: 8),
      for (final (n, t, d) in [('01', 'Massage', 'Into wet hair and scalp.'), ('02', 'Rinse', 'Rinse well, then condition.'), ('03', 'Repeat', 'Use daily or as needed.')])
        Padding(padding: const EdgeInsets.symmetric(vertical: 6), child: Row(children: [Container(width: 30, height: 30, alignment: Alignment.center, decoration: const BoxDecoration(color: C.rsoft, shape: BoxShape.circle), child: Text(n, style: sans(11, w: FontWeight.w700, color: C.rink))), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(14.5, w: FontWeight.w700)), Text(d, style: sans(13, color: C.mut))]))])),
    ])),
  ]);
  return tablet ? Row(crossAxisAlignment: CrossAxisAlignment.start, children: [Expanded(child: gallery), const SizedBox(width: 24), Expanded(child: info)]) : VStack([gallery, info]);
}

class _Qty extends StatelessWidget {
  const _Qty(this.v, this.on);
  final int v;
  final ValueChanged<int> on;
  @override
  Widget build(BuildContext context) => Container(
        height: 44,
        decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(999), border: Border.all(color: C.line)),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          Tap(onTap: () => on(v > 1 ? v - 1 : 1), child: const SizedBox(width: 38, child: Center(child: Ic('minus', size: 16)))),
          Text('$v', style: sans(15, w: FontWeight.w700)),
          Tap(onTap: () => on(v + 1), child: const SizedBox(width: 38, child: Center(child: Ic('plus', size: 16)))),
        ]),
      );
}

// ───────────────────────── C39 Bag
Widget _summary(AppState s, {String? cta, VoidCallback? onTap, bool shipping = true}) {
  final sub = s.bagSubtotal;
  final ship = s.ship == 'exp' ? 12.0 : 0.0;
  final tax = (sub + ship) * D.tax;
  return CardBox(child: VStack(gap: 4, [
    Eyebrow('Order summary', color: C.gold),
    const SizedBox(height: 8),
    PriceRow('Subtotal', money(sub)),
    PriceRow(shipping ? 'Estimated shipping' : 'Shipping', ship == 0 ? (s.mode == 'pickup' ? 'Free pickup' : 'Free') : money(ship)),
    PriceRow('Estimated tax (13%)', money(tax)),
    const Divider(color: C.line),
    PriceRow('Total', money(sub + ship + tax), total: true),
    const SizedBox(height: 8),
    Container(padding: const EdgeInsets.all(10), decoration: BoxDecoration(color: const Color(0xFFF7EEDC), borderRadius: BorderRadius.circular(12)), child: Row(children: [const Ic('crown', size: 16, color: Color(0xFF8C6614)), const SizedBox(width: 8), Text.rich(TextSpan(style: sans(13, color: const Color(0xFF6E5216)), children: [const TextSpan(text: "You'll earn "), TextSpan(text: '${(sub / 10).floor()} points', style: sans(13, w: FontWeight.w700, color: const Color(0xFF6E5216))), const TextSpan(text: ' after payment.')]))])),
    if (cta != null) ...[const SizedBox(height: 12), Btn(cta, full: true, arrow: true, onTap: onTap)],
  ]));
}

Widget _bag(BuildContext c, AppState s) {
  if (s.bag.isEmpty) {
    return VStack([
      CardBox(child: Column(children: [
        const SizedBox(height: 16),
        const IcTile('bag', size: 64),
        const SizedBox(height: 12),
        Text('Your bag is empty', style: sans(19, w: FontWeight.w700)),
        Text('Salon favourites, ready for pickup or delivery.', style: sans(14, color: C.mut)),
        const SizedBox(height: 16),
        Btn('Browse the shop', arrow: true, onTap: () => s.root('c36')),
        const SizedBox(height: 8),
      ])),
    ]);
  }
  return VStack([
    for (final e in s.bag.entries)
      CardBox(child: Column(children: [
        Row(children: [
          Photo(D.productPhoto[e.key], square: true, width: 60, height: 60, radius: 12),
          const SizedBox(width: 12),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(D.prd(e.key).name, style: sans(15, w: FontWeight.w700)),
            Row(children: [Text('${D.prd(e.key).size} · In stock · ', style: sans(12.5, color: C.mut)), Tap(onTap: () => s.set(() => s.bag.remove(e.key)), child: Text('Remove', style: sans(12.5, w: FontWeight.w700, color: C.rink)))]),
          ])),
        ]),
        const SizedBox(height: 10),
        Row(children: [const SizedBox(width: 72), _Qty(e.value, (v) => s.set(() => s.bag[e.key] = v)), const Spacer(), Text(money(D.prd(e.key).price * e.value), style: sans(16, w: FontWeight.w700))]),
      ])),
    Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: const Color(0xFFFDF5F8), borderRadius: BorderRadius.circular(16), border: Border.all(color: C.rose.withValues(alpha: .4))),
      child: Row(children: [
        const IcTile('ticket', tone: 'rose', size: 38),
        const SizedBox(width: 12),
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(s.shopVoucher ?? 'Add a voucher', style: sans(15, w: FontWeight.w700)), Text('3 available for you', style: sans(12.5, color: C.mut))])),
        Btn('Choose', small: true, kind: BtnKind.ghost, onTap: () => s.set(() => s.shopVoucher = s.shopVoucher == null ? 'SHOP5' : null)),
      ]),
    ),
    const Note('Quantity is limited by stock. Shipping and tax are estimates until checkout.'),
    if (!Device.tablet(c)) _summary(s, cta: 'Checkout', onTap: () => s.go('c40')),
  ]);
}

Widget _bagSide(BuildContext c, AppState s) => Device.tablet(c) && s.bag.isNotEmpty ? _summary(s, cta: 'Checkout', onTap: () => s.go('c40')) : const SizedBox.shrink();

// ───────────────────────── C40 Checkout
Widget _checkout(BuildContext c, AppState s) => VStack([
      Seg(const ['Delivery', 'Pickup'], value: s.mode == 'pickup' ? 'Pickup' : 'Delivery', onSel: (v) => s.set(() => s.mode = v.toLowerCase())),
      CardBox(child: Row(children: [
        IcTile(s.mode == 'pickup' ? 'store' : 'pin'),
        const SizedBox(width: 12),
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Eyebrow(s.mode == 'pickup' ? 'Pick up at' : 'Ship to', color: C.gold),
          Text(s.mode == 'pickup' ? 'BeaHub Downtown' : 'Sarah Johnson · Home', style: sans(15, w: FontWeight.w700)),
          Text(s.mode == 'pickup' ? '1188 Robson St · ready in 2 hours' : '88 Pacific Blvd, Vancouver, BC V6B 5A3', style: sans(13, color: C.mut)),
        ])),
        Btn('Edit', small: true, kind: BtnKind.ghost, onTap: () => s.go('c47')),
      ])),
      if (s.mode != 'pickup') ...[
        Text('Shipping', style: sans(14, w: FontWeight.w700)),
        Opt(title: 'Standard', sub: '2–4 business days · Free', selected: s.ship == 'std', onTap: () => s.set(() => s.ship = 'std')),
        Opt(title: 'Express', sub: 'Next business day · \$12.00', selected: s.ship == 'exp', onTap: () => s.set(() => s.ship = 'exp')),
      ],
      CardBox(child: Row(children: [const IcTile('card'), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Payment', color: C.gold), Text('Credit or debit card', style: sans(15, w: FontWeight.w700)), Text('Visa ending 4242 · default', style: sans(13, color: C.mut))])), Tap(onTap: () => s.go('c40a'), child: Text('Change', style: sans(14, w: FontWeight.w700, color: C.rink)))])),
      CardBox(child: VStack(gap: 10, [
        Eyebrow('Offers', color: C.gold),
        Row(children: [const Expanded(child: Field(label: 'Promo or voucher', hint: 'Promo or voucher')), const SizedBox(width: 8), Padding(padding: const EdgeInsets.only(top: 26), child: Btn('Apply', kind: BtnKind.ghost, onTap: () => s.toast('Voucher applied', 'WELCOME10 · 10% off', 'ticket')))]),
        const Align(alignment: Alignment.centerLeft, child: Tag('WELCOME10 · 10% off')),
      ])),
      Tap(onTap: () => s.set(() => s.agree = !s.agree), child: Row(children: [Mark(selected: s.agree, square: true, size: 22), const SizedBox(width: 10), Expanded(child: Text('I agree to the terms of sale and return policy.', style: sans(14)))])),
      const Note('Charged in CAD. Payment does not advance your order. It stays pending until the salon confirms.'),
      if (!Device.tablet(c)) _summary(s, cta: 'Place order & pay', onTap: () => s.go('c41'), shipping: false),
    ]);

Widget _checkoutSide(BuildContext c, AppState s) => Device.tablet(c) ? _summary(s, cta: 'Place order & pay', onTap: () => s.go('c41'), shipping: false) : const SizedBox.shrink();

// ───────────────────────── C40a
Widget _shopPay(BuildContext c, AppState s) {
  final sel = s.t('spay', 'visa');
  Widget card(String k, Widget lead, String t, String d) => CardBox(padding: const EdgeInsets.all(14), selected: sel == k, onTap: () => s.set(() => s.tab['spay'] = k), child: Row(children: [lead, const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(15, w: FontWeight.w700)), Text(d, style: sans(12.5, color: C.mut))])), Mark(selected: sel == k)]));
  Widget chip(Color a, Color b) => Container(width: 40, height: 28, decoration: BoxDecoration(borderRadius: BorderRadius.circular(6), gradient: LinearGradient(colors: [a, b])));
  return VStack([
    card('visa', chip(const Color(0xFF6B1B49), const Color(0xFF2A1027)), 'Visa •••• 4242', 'Expires 08/28 · Default'),
    card('mc', chip(const Color(0xFFD8B57A), const Color(0xFFA07A3C)), 'Mastercard •••• 1881', 'Expires 02/27'),
    card('gift', const IcTile('gift', size: 34), 'Gift card', 'GC-8842-0192 · \$75.00 balance'),
    CardBox(onTap: () => s.go('c48'), child: Row(children: [const Orb(size: 30), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Add a new card', style: sans(15, w: FontWeight.w700, color: C.rink)), Text('Visa, Mastercard, Amex or Apple Pay', style: sans(12.5, color: C.mut))])), const Ic('right', size: 18, color: C.mut)])),
    const Note('Cards are charged in CAD when the salon confirms your order.'),
    CardBox(child: Column(children: [Row(children: [Text('Total ', style: sans(15, w: FontWeight.w700)), Text('CAD', style: sans(11, color: C.mut)), const Spacer(), Text(money(s.bagSubtotal * (1 + D.tax)), style: serif(28))]), const SizedBox(height: 12), Btn('Use this method', full: true, onTap: s.back)])),
  ]);
}

// ───────────────────────── C41 Order placed
Widget _placed(BuildContext c, AppState s) => VStack([
      Column(children: [
        const Bea('celebrate', done: true, size: 120),
        const SizedBox(height: 8),
        Text('Thank you, Sarah.', style: sans(24, w: FontWeight.w700)),
        Text('Your order is waiting for the salon to confirm.', textAlign: TextAlign.center, style: sans(15, color: C.mut)),
      ]),
      Row(children: [Expanded(child: Btn('View order', arrow: true, onTap: () => s.go('c42'))), const SizedBox(width: 10), Expanded(child: Btn('Keep shopping', kind: BtnKind.ghost, onTap: () => s.root('c36')))]),
      CardBox(child: Column(children: [
        Tap(onTap: () => s.go('c42'), child: Row(children: [Photo(D.productPhoto['sh'], square: true, width: 52, height: 52, radius: 12), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [const Tag('Pending', tone: 'warn', dot: true), Text('Order ORD-003', style: sans(19, w: FontWeight.w700)), Text('3 items · 6 Apr 2026', style: sans(12.5, color: C.mut))])), const Ic('right', size: 18, color: C.mut)])),
        const Divider(height: 24, color: C.div),
        Li(leading: Photo(D.productPhoto['sh'], square: true, width: 40, height: 40, radius: 10), title: 'Silk Repair Shampoo', sub: '2 × \$32.00 · 250 ml', trailing: Text('\$64.00', style: serif(15))),
        Li(leading: Photo(D.productPhoto['hc'], square: true, width: 40, height: 40, radius: 10), title: 'Calm Hand Cream', sub: '1 × \$18.00 · 50 ml', trailing: Text('\$18.00', style: serif(15))),
        const Li(icon: 'truck', title: '88 Pacific Blvd, Vancouver', sub: 'Delivery · 2–4 business days'),
        Li(icon: 'card', title: 'Visa •••• 4242', sub: 'Payment · charged on confirmation', trailing: Column(crossAxisAlignment: CrossAxisAlignment.end, children: [Text('\$92.66', style: serif(16)), Text('+8 points', style: sans(11, w: FontWeight.w700, color: C.link))])),
        const SizedBox(height: 8),
        Row(children: [const Ic('mail', size: 14, color: C.mut), const SizedBox(width: 6), Text('Receipt sent to ${D.email}', style: sans(12.5, color: C.mut))]),
      ])),
    ]);

// ───────────────────────── C42 Order detail
Widget _order(BuildContext c, AppState s) {
  Widget stepDot(String t, bool on) => Expanded(child: Column(children: [Container(width: 22, height: 22, decoration: BoxDecoration(shape: BoxShape.circle, color: on ? C.rose : C.surf, border: Border.all(color: on ? C.rose : C.line, width: 2)), child: on ? Center(child: Container(width: 8, height: 8, decoration: const BoxDecoration(color: Colors.white, shape: BoxShape.circle))) : null), const SizedBox(height: 6), Text(t, style: sans(11.5, w: FontWeight.w600, color: on ? C.ink : C.mut))]));
  return VStack([
    CardBox(child: VStack(gap: 10, [
      Row(children: [Eyebrow('Order · 6 Apr 2026', color: C.gold), const Spacer(), const Tag('Pending', tone: 'warn', dot: true)]),
      Text('Waiting for the salon', style: sans(22, w: FontWeight.w700)),
      Text("The salon will confirm your order shortly. We'll keep you posted.", style: sans(14, color: C.mut, h: 1.45)),
      const SizedBox(height: 6),
      Row(children: [stepDot('Placed', true), stepDot('Packed', false), stepDot('On the way', false), stepDot('Delivered', false)]),
      const SizedBox(height: 6),
      Row(children: [Btn('Contact salon', small: true, kind: BtnKind.ghost, icon: 'phone', onTap: () => s.toast('Calling Downtown', '(604) 555-0188', 'phone')), const SizedBox(width: 12), Tap(onTap: () => s.go('c44'), child: Text('Cancel order', style: sans(14, w: FontWeight.w700, color: C.bad)))]),
    ])),
    ListCard(title: 'Items', rows: [
      Li(leading: Photo(D.productPhoto['sh'], square: true, width: 52, height: 52, radius: 12), title: 'Silk Repair Shampoo', sub: '2 × \$32.00 · 250 ml', trailing: Text('\$64.00', style: serif(15))),
      Li(leading: Photo(D.productPhoto['hc'], square: true, width: 52, height: 52, radius: 12), title: 'Calm Hand Cream', sub: '1 × \$18.00 · 50 ml', trailing: Text('\$18.00', style: serif(15))),
      Li(title: 'Total paid', titleStyle: sans(17, w: FontWeight.w700), trailing: Text('\$92.66', style: sans(18, w: FontWeight.w700))),
    ]),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Delivery', style: sans(17, w: FontWeight.w600)), const SizedBox(height: 8), Text('Sarah Johnson\n88 Pacific Blvd\nVancouver, BC V6B 5A3', style: sans(14, h: 1.5))])),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Payment', style: sans(17, w: FontWeight.w600)), const SizedBox(height: 8), Text('Visa •••• 4242', style: sans(14, w: FontWeight.w700)), Text('\$92.66 · charged on confirmation', style: sans(14)), const SizedBox(height: 6), Text("You'll earn 8 points after delivery.", style: sans(12.5, color: C.mut))])),
    ListCard(title: 'Need help?', rows: [
      Li(icon: 'x', title: 'Cancel order', sub: 'Before the salon ships it', onTap: () => s.go('c44')),
      Li(icon: 'refresh', title: 'Request refund', sub: 'After delivery', onTap: () => s.go('c45')),
      Li(icon: 'star', title: 'Write a product review', sub: 'Help others choose', onTap: () => s.go('c46')),
    ]),
  ]);
}

// ───────────────────────── C43 Orders
Widget _orders(BuildContext c, AppState s) {
  final seg = s.t('orders', 'All');
  Widget row(Order o) => CardBox(
        padding: const EdgeInsets.all(12),
        onTap: () => s.go('c42'),
        child: Row(children: [
          Photo(D.productPhoto['sh'], square: true, width: 52, height: 52, radius: 12),
          const SizedBox(width: 12),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(o.id, style: sans(15, w: FontWeight.w700)), Text('${o.count} items · ${o.day} ${o.mon[0]}${o.mon.substring(1).toLowerCase()}', style: sans(12.5, color: C.mut))])),
          Column(crossAxisAlignment: CrossAxisAlignment.end, children: [Text(money(o.total), style: serif(15)), const SizedBox(height: 4), Tag(o.status == 'Completed' ? 'Delivered' : o.status, tone: o.status == 'Pending' ? 'warn' : 'ok', dot: true)]),
          const SizedBox(width: 6),
          const Ic('right', size: 16, color: C.mut),
        ]),
      );
  final list = D.orders.where((o) => seg == 'All' || (seg == 'Active' && o.status == 'Pending') || (seg == 'Completed' && o.status == 'Completed')).toList();
  return VStack([
    Seg(const ['All', 'Active', 'Completed', 'Cancelled'], value: seg, onSel: (v) => s.set(() => s.tab['orders'] = v)),
    if (list.isEmpty) CardBox(child: Column(children: [const SizedBox(height: 8), const IcTile('bag', size: 56), const SizedBox(height: 10), Text('No orders here', style: sans(17, w: FontWeight.w700)), const SizedBox(height: 8)])),
    for (final o in list) ...[Eyebrow(o.mon == 'APR' ? 'April 2026' : 'February 2026', color: C.gold), row(o)],
  ]);
}

// ───────────────────────── C44 Cancel order
Widget _cancelOrder(BuildContext c, AppState s) {
  final why = s.t('cwhy', 'Changed my mind');
  return VStack([
    CardBox(child: Row(children: [Photo(D.productPhoto['sh'], square: true, width: 64, height: 64, radius: 12), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Order · ORD-003', color: C.gold), Text('2 × Silk Repair Shampoo', style: sans(16, w: FontWeight.w700)), Text('Delivered · refund window open until 16 Mar\n1 × Calm Hand Cream · \$92.66', style: sans(12.5, color: C.mut))]))])),
    Text('Reason', style: sans(14, w: FontWeight.w700)),
    for (final t in ['Changed my mind', 'Ordered by mistake', 'Found better price', 'Other']) Opt(title: t, selected: why == t, onTap: () => s.set(() => s.tab['cwhy'] = t)),
    const Field(label: 'Note (optional)', hint: 'Anything the salon should know?', lines: 3),
    const Note("If you've already paid, the salon will process your refund after the order is cancelled."),
    Btn('Cancel order', kind: BtnKind.danger, full: true, onTap: () {
      s.root('c36');
      s.toast('Order cancelled', 'ORD-003 · refund on its way', 'check');
    }),
    Center(child: Tap(onTap: s.back, child: Padding(padding: const EdgeInsets.all(8), child: Text('Keep order', style: sans(15, w: FontWeight.w600))))),
  ]);
}

// ───────────────────────── C45 Refund
Widget _refund(BuildContext c, AppState s) {
  final why = s.t('rwhy', 'Product damaged');
  return VStack([
    CardBox(child: Row(children: [Photo(D.productPhoto['sh'], square: true, width: 64, height: 64, radius: 12), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('ORD-001 · 14 Feb', color: C.gold), const SizedBox(height: 4), const Tag('Eligible', tone: 'ok', dot: true), const SizedBox(height: 4), Text('2 × Silk Repair Shampoo', style: sans(19, w: FontWeight.w700))]))])),
    Text('Tell us what went wrong. The salon reviews the request and processes the refund if approved.', style: sans(14, color: C.mut, h: 1.45)),
    Text('Reason', style: sans(14, w: FontWeight.w700)),
    for (final t in ['Product damaged', 'Not as described', 'Wrong item received', 'Other']) Opt(title: t, selected: why == t, onTap: () => s.set(() => s.tab['rwhy'] = t)),
    const Field(label: 'Tell us more', hint: 'A short note helps the salon resolve this faster.', lines: 3),
    const Note('The app creates the request; the salon executes the refund. The method follows the salon’s policy.'),
    Btn('Submit request', full: true, onTap: () {
      s.go('c42');
      s.toast('Refund requested', 'The salon replies within 2 days', 'refresh');
    }),
  ]);
}

// ───────────────────────── C46 Review product
Widget _reviewProduct(BuildContext c, AppState s) {
  final r = s.rating['prod'] ?? 0;
  return VStack([
    CardBox(child: Row(children: [Photo(D.productPhoto['sh'], square: true, width: 64, height: 64, radius: 12), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Delivered 14 Feb · ORD-001', color: C.gold), Text('Silk Repair Shampoo', style: sans(20, w: FontWeight.w700))]))])),
    CardBox(child: VStack(gap: 12, [
      Text('Your rating', style: sans(14, w: FontWeight.w700)),
      Row(children: [for (var i = 1; i <= 5; i++) Tap(onTap: () => s.set(() => s.rating['prod'] = i), child: Padding(padding: const EdgeInsets.only(right: 8), child: Ic(i <= r ? 'starf' : 'star', size: 32, color: i <= r ? const Color(0xFFE8A93B) : const Color(0xFFD5CFD3))))]),
      Text('Choose a rating to post.', style: sans(13, color: C.mut)),
      Text('What stood out?', style: sans(14, w: FontWeight.w700)),
      Wrap(spacing: 8, runSpacing: 8, children: [for (final t in ['Great quality', 'As described', 'Fast delivery', 'Good value']) Tag(t)]),
      const Field(label: 'Tell us more (optional)', hint: 'How does it feel? Would you buy it again?', lines: 3),
    ])),
    Btn('Post review', full: true, disabled: r == 0, onTap: () {
      s.go('c42');
      s.toast('Review posted', 'Thanks for your feedback', 'star');
    }),
  ]);
}

// ───────────────────────── C47 Addresses
Widget _addresses(BuildContext c, AppState s) {
  Widget addr(String t, String a, bool def) => CardBox(
        selected: def,
        padding: const EdgeInsets.all(12),
        child: Column(children: [
          Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Container(width: 64, height: 64, decoration: BoxDecoration(borderRadius: BorderRadius.circular(12)), clipBehavior: Clip.antiAlias, child: Stack(fit: StackFit.expand, children: [CustomPaint(painter: _MiniMap()), Center(child: Orb(icon: t == 'Home' ? 'home' : 'store', size: 26))])),
            const SizedBox(width: 12),
            Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Row(children: [Text(t, style: sans(15, w: FontWeight.w700)), if (def) ...[const SizedBox(width: 8), const Tag('Default', tone: 'ok', dot: true)]]), Text(a, style: sans(13.5, h: 1.4)), Text('Sarah Johnson · (604) 555-0101', style: sans(12, color: C.mut))])),
          ]),
          const SizedBox(height: 10),
          Row(children: [
            const Ic('nav', size: 14),
            Text(' Map', style: sans(13, w: FontWeight.w600)),
            const SizedBox(width: 16),
            const Ic('edit', size: 14),
            Text(' Edit', style: sans(13, w: FontWeight.w600)),
            if (!def) ...[const SizedBox(width: 16), const Ic('check', size: 14), Text(' Set default', style: sans(13, w: FontWeight.w600))],
            const Spacer(),
            const Ic('trash', size: 16, color: C.mut),
          ]),
        ]),
      );
  return VStack([
    addr('Home', '88 Pacific Blvd\nVancouver, BC V6B 5A3', true),
    addr('Work', '1055 West Georgia St\nVancouver, BC V6E 3P3', false),
    CardBox(color: const Color(0xFFFDF5F8), onTap: () => s.toast('New address', 'Add a home, work or gift address', 'pin'), child: Row(children: [const Orb(size: 30), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Add a new address', style: sans(15, w: FontWeight.w700, color: C.rink)), Text('Home, work or a gift recipient', style: sans(12.5, color: C.mut))])), const Ic('right', size: 18, color: C.mut)])),
    const Note('At least one address is needed for delivery at checkout.'),
  ]);
}

class _MiniMap extends CustomPainter {
  @override
  void paint(Canvas c, Size s) {
    c.drawRect(Offset.zero & s, Paint()..color = const Color(0xFFEEF0EC));
    final p = Paint()
      ..color = Colors.white
      ..strokeWidth = 5;
    c.drawLine(Offset(s.width * .3, 0), Offset(s.width * .2, s.height), p);
    c.drawLine(Offset(0, s.height * .6), Offset(s.width, s.height * .5), p);
  }

  @override
  bool shouldRepaint(_) => false;
}

// ───────────────────────── C48 Payment methods
Widget _cards(BuildContext c, AppState s) {
  Widget card(String brand, String last, String exp, List<Color> g, bool def) => Container(
        height: 180,
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: g), boxShadow: kSh),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [Text(brand, style: sans(18, w: FontWeight.w800, color: Colors.white, ls: 1)), const Spacer(), if (def) const GlassTag('Default', dot: true), const SizedBox(width: 8), Container(width: 30, height: 30, decoration: BoxDecoration(shape: BoxShape.circle, color: Colors.white.withValues(alpha: .2)), child: const Center(child: Ic('edit', size: 14, color: Colors.white)))]),
          const SizedBox(height: 14),
          Container(width: 38, height: 28, decoration: BoxDecoration(borderRadius: BorderRadius.circular(6), gradient: const LinearGradient(colors: [Color(0xFFF2D58A), Color(0xFFC9A04E)]))),
          const Spacer(),
          Row(children: [Text('••••  ', style: sans(16, color: Colors.white)), Text(last, style: serif(24, color: Colors.white))]),
          Row(children: [Text('Sarah Johnson', style: sans(13, w: FontWeight.w600, color: Colors.white)), const Spacer(), Text('EXP $exp', style: sans(12, color: Colors.white70))]),
        ]),
      );
  return VStack([
    Text('Only one default card. Removing it will ask you to choose another.', style: sans(14, color: C.mut, h: 1.45)),
    Grid(cols: Device.tablet(c) ? 2 : 1, gap: 12, children: [
      card('VISA', '4242', '08/28', const [Color(0xFF8A2A5E), Color(0xFF3A1534)], true),
      card('Mastercard', '1881', '02/27', const [Color(0xFFD8B57A), Color(0xFF9C7537)], false),
    ]),
    CardBox(color: const Color(0xFFFDF5F8), onTap: () => s.toast('Add a card', 'Visa, Mastercard, Amex or Apple Pay', 'card'), child: Row(children: [const Orb(size: 30), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Add a new card', style: sans(15, w: FontWeight.w700, color: C.rink)), Text('Visa, Mastercard, Amex or Apple Pay', style: sans(12.5, color: C.mut))])), const Ic('right', size: 18, color: C.mut)])),
    CardBox(onTap: () => s.go('c57'), child: Row(children: [Photo('offer-gift', width: 48, height: 36, radius: 8), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Gift cards', style: sans(15, w: FontWeight.w700)), Text('Use at checkout · \$25.00', style: sans(12.5, color: C.mut))])), const Tag('2 active', tone: 'ok'), const SizedBox(width: 6), const Ic('right', size: 18, color: C.mut)])),
  ]);
}

// ───────────────────────── C49 Payments & receipts
Widget _payments(BuildContext c, AppState s) {
  final seg = s.t('pay', 'All');
  return VStack([
    Seg(const ['All', 'Appointments', 'Orders'], value: seg, onSel: (v) => s.set(() => s.tab['pay'] = v)),
    Facts(const [('wallet', 'Spent this year', '\$392.00'), ('receipt', 'Receipts', '4 stored'), ('crown', 'Points earned', '+22')], cols: 3),
    for (final m in D.payments)
      CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(m[0] as String, style: sans(17, w: FontWeight.w600)),
        const SizedBox(height: 4),
        for (final t in (m[1] as List<Txn>).where((t) => seg == 'All' || t.kind == seg))
          Li(
            icon: t.kind == 'Orders' ? (t.title.startsWith('Gift') ? 'gift' : 'bag') : 'receipt',
            title: t.title,
            sub: t.sub,
            onTap: () => s.go(t.go),
            trailing: Column(crossAxisAlignment: CrossAxisAlignment.end, children: [Tag(t.status, tone: t.status == 'Paid' ? 'ok' : 'warn', dot: true), const SizedBox(height: 4), Text(money(t.amount), style: sans(15, w: FontWeight.w700))]),
          ),
      ])),
    const Note('Receipts are stored snapshots. Taxes are never recalculated.'),
  ]);
}
