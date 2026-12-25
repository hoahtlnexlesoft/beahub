// C09–C20 · Home & discovery.
import 'package:flutter/material.dart';
import '../core/cards.dart';
import '../core/data.dart';
import '../core/shell.dart';
import '../core/state.dart';
import '../core/tokens.dart';
import '../core/ui.dart';
import 'states.dart' show Bea;

const _g = 'Home & discovery';

void registerHome() => register([
      ScreenDef('c09', _g, 'Home', nav: 'home', pin: true, title: 'Home', tabletTitle: 'Good morning, Sarah', body: _home, actions: (c, s) => Device.tablet(c) ? [SizedBox(width: 320, child: SearchBox(hint: 'Search services, team, products', onTap: () => s.go('c11')))] : const []),
      ScreenDef('c10', _g, 'Choose salon', crumb: 'Location', title: 'Choose your salon', body: _salons),
      ScreenDef('c11', _g, 'Search', title: 'Search', body: (c, s) => _search(c, s, false)),
      ScreenDef('c11b', _g, 'Search · no results', title: 'Search', body: (c, s) => _search(c, s, true)),
      ScreenDef('c12', _g, 'Notifications', title: 'Notifications', body: _notifs),
      ScreenDef('c13', _g, 'Services', pin: true, title: 'Services', body: _services),
      ScreenDef('c14', _g, 'Service details', title: 'Service', body: _service, side: _svcSide),
      ScreenDef('c15', _g, 'Combo details', title: 'Combo', body: _combo),
      ScreenDef('c16', _g, 'Our team', pin: true, title: 'Our team', body: _team),
      ScreenDef('c17', _g, 'Specialist details', title: 'Specialist', body: _specialist),
      ScreenDef('c18', _g, 'Location details', title: 'Downtown', body: _location),
      ScreenDef('c19', _g, 'Offers', pin: true, title: 'Offers', body: _offers),
      ScreenDef('c20', _g, 'Offer details', title: 'Offer', body: _offer, dock: _offerDock),
    ]);

// ───────────────────────── C09 Home
Widget _home(BuildContext c, AppState s) {
  final tablet = Device.tablet(c);
  final st = D.stf('er');
  final hero = Container(
    decoration: BoxDecoration(
      borderRadius: BorderRadius.circular(28),
      gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF2A1226), Color(0xFF1C1218), Color(0xFF140C12)]),
      boxShadow: const [BoxShadow(color: Color(0x592B1A2B), blurRadius: 40, spreadRadius: -16, offset: Offset(0, 22))],
    ),
    clipBehavior: Clip.antiAlias,
    child: Stack(children: [
      Positioned(right: -60, top: -80, child: Container(width: 320, height: 320, decoration: const BoxDecoration(shape: BoxShape.circle, gradient: RadialGradient(colors: [Color(0x66DC3B7F), Color(0x00DC3B7F)])))),
      Padding(
        padding: EdgeInsets.all(tablet ? 32 : 20),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          if (!tablet) Text('Good morning, ${D.userFirst}', style: sans(14, w: FontWeight.w600, color: Colors.white70)),
          if (!tablet) const SizedBox(height: 6),
          Text(tablet ? 'Your next glow\nis on Saturday.' : 'Your next glow is on Saturday.', style: sans(tablet ? 26 : 20, w: FontWeight.w800, color: Colors.white, ls: -.5, h: 1.15)),
          SizedBox(height: tablet ? 20 : 16),
          Tap(
            onTap: () => s.go('c31'),
            child: Container(
              constraints: BoxConstraints(maxWidth: tablet ? 460 : double.infinity),
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(color: Colors.white.withValues(alpha: .08), borderRadius: BorderRadius.circular(18)),
              child: Row(children: [
                const DateBlock(4, 'APR', dark: false, dow: 'SAT', sansNum: true),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text('Confirmed · in 4 days', style: sans(12, w: FontWeight.w700, color: const Color(0xFFA6D47A))),
                    const SizedBox(height: 2),
                    Text('10:00 – 11:30 AM', style: sans(17, w: FontWeight.w700, color: Colors.white)),
                    const SizedBox(height: 2),
                    Text('Color Treatment', style: sans(13, color: Colors.white70)),
                    Row(children: [Text(st.name, style: sans(12, color: Colors.white60)), const Text('  ·  ', style: TextStyle(color: Colors.white38)), const Ic('pin', size: 12, color: Colors.white60), const SizedBox(width: 3), Text(s.salonObj.name, style: sans(12, color: Colors.white60))]),
                  ]),
                ),
                const Ic('right', size: 18, color: Colors.white60),
              ]),
            ),
          ),
          SizedBox(height: tablet ? 24 : 16),
          Row(children: [
            Btn('View booking', arrow: true, onTap: () => s.go('c31')),
            const SizedBox(width: 16),
            Tap(onTap: () => s.go('c18'), child: Row(children: [const Ic('nav', size: 16, color: Colors.white), const SizedBox(width: 6), Text('Directions', style: sans(14, w: FontWeight.w700, color: Colors.white))])),
          ]),
        ]),
      ),
    ]),
  );

  final points = CardBox(
    padding: const EdgeInsets.all(14),
    onTap: () => s.go('c50'),
    child: Row(children: [
      const IcTile('crown', tone: 'dark'),
      const SizedBox(width: 14),
      Expanded(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text('${_fmt(D.points)} points', style: sans(16, w: FontWeight.w700)),
          Text('Enough for a Free Glow Facial', style: sans(13, color: C.mut)),
        ]),
      ),
      Container(padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9), decoration: BoxDecoration(color: C.ink, borderRadius: BorderRadius.circular(999)), child: Text('Redeem', style: sans(13, w: FontWeight.w700, color: Colors.white))),
    ]),
  );

  final picked = ['col', 'fac', 'cut'].map(D.svc).toList();
  Widget svcTile(Service x, double h) => Tap(
        onTap: () {
          s.curSvc = x.id;
          s.go('c14');
        },
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Photo(D.catPhoto[x.cat], height: h, radius: 18, width: double.infinity),
          const SizedBox(height: 10),
          Text(x.name, style: sans(15, w: FontWeight.w700)),
          Text('${x.min} min · from \$${x.price.toInt()}', style: sans(13, color: C.mut)),
        ]),
      );

  final sellers = ['sh', 'oil', 'mask'].map(D.prd).toList();
  return VStack([
    hero,
    if (!tablet) SearchBox(onTap: () => s.go('c11')),
    points,
    SecHead('Picked for you', action: 'All services', onAction: () => s.go('c13')),
    tablet ? Grid(cols: 3, children: [for (final x in picked) svcTile(x, 200)]) : HScroll(itemWidth: 220, children: [for (final x in picked) svcTile(x, 270)]),
    SecHead('Offers for you', action: 'See all', onAction: () => s.go('c19')),
    tablet
        ? Grid(cols: 3, children: [for (var i = 0; i < 3; i++) OfferCard(D.offers[i], i)])
        : HScroll(itemWidth: 280, children: [for (var i = 0; i < 3; i++) OfferCard(D.offers[i], i)]),
    SecHead('Our team', action: 'See all', onAction: () => s.go('c16')),
    tablet ? Grid(cols: 4, children: [for (final x in D.staff) StaffCard(x, height: 210)]) : HScroll(itemWidth: 150, children: [for (final x in D.staff) StaffCard(x)]),
    SecHead('Bestsellers', action: 'Shop', onAction: () => s.root('c36')),
    tablet ? Grid(cols: 3, children: [for (final p in sellers) ProductCard(p)]) : HScroll(itemWidth: 170, children: [for (final p in sellers) ProductCard(p)]),
  ]);
}

String _fmt(int n) => n.toString().replaceAllMapped(RegExp(r'(\d)(?=(\d{3})+$)'), (m) => '${m[1]},');

// ───────────────────────── C10 Choose salon
Widget _salons(BuildContext c, AppState s) => VStack([
      const SearchBox(hint: 'Search salons'),
      Row(children: [Expanded(child: Eyebrow('Near you', color: C.gold)), Text('3 salons in Vancouver', style: sans(12, color: C.mut))]),
      for (final x in D.salons)
        CardBox(
          selected: s.salon == x.id,
          padding: const EdgeInsets.all(12),
          onTap: () => s.set(() => s.salon = x.id),
          child: Row(children: [
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(children: [
                  Mark(selected: s.salon == x.id, size: 20),
                  const SizedBox(width: 8),
                  Text(x.name, style: sans(16, w: FontWeight.w700)),
                  if (s.salon == x.id) ...[const SizedBox(width: 8), Text('CURRENT', style: eyebrow(color: C.mut).copyWith(fontSize: 10))],
                ]),
                const SizedBox(height: 4),
                Text(x.addr, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(13, color: C.mut)),
                const SizedBox(height: 4),
                Row(children: [
                  const Ic('nav', size: 12, color: C.mut),
                  const SizedBox(width: 4),
                  Text(x.km, style: sans(12, color: C.mut)),
                  const SizedBox(width: 10),
                  Container(width: 6, height: 6, decoration: BoxDecoration(shape: BoxShape.circle, color: x.open ? C.leaf : C.warn)),
                  const SizedBox(width: 5),
                  Flexible(child: Text(x.open ? 'Open now' : 'Closed · opens 9:00 AM', maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(12, w: FontWeight.w700, color: x.open ? C.link : C.warn))),
                ]),
              ]),
            ),
            const SizedBox(width: 10),
            Photo(x.img, square: true, width: 84, height: 76, radius: 12),
          ]),
        ),
      Banner2('Location is off — showing every BeaHub salon.', icon: 'pin', action: Text('Turn on', style: sans(13, w: FontWeight.w700, color: C.rink))),
      Btn('Set as my salon', full: true, icon: 'check', onTap: () {
        s.back();
        s.toast('Salon changed', '${s.salonObj.name} is now your salon.', 'store');
      }),
    ]);

// ───────────────────────── C11 Search
Widget _search(BuildContext c, AppState s, bool empty) {
  final field = Container(
    height: 50,
    padding: const EdgeInsets.symmetric(horizontal: 14),
    decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(14), border: Border.all(color: C.rose, width: 1.6)),
    child: Row(children: [const Ic('search', size: 20, color: C.mut), const SizedBox(width: 10), Text(empty ? 'lash lift' : 'Services, specialists, products', style: sans(15, color: empty ? C.ink : C.mut))]),
  );
  Widget pill(String icon, String t) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(999), border: Border.all(color: C.line)),
        child: Row(mainAxisSize: MainAxisSize.min, children: [Ic(icon, size: 14, color: C.mut), const SizedBox(width: 6), Text(t, style: sans(13, w: FontWeight.w600))]),
      );
  final trend = ListCard(title: 'Trending at Downtown', rows: [
    for (final x in [D.svc('col'), D.svc('fac')])
      Li(leading: Photo(D.catPhoto[x.cat], square: true, width: 44, height: 44, radius: 10), title: x.name, subW: RateLine('${x.min} min · ', x.rate, n: x.n), trailing: Row(mainAxisSize: MainAxisSize.min, children: [Text(money(x.price), style: sans(14, w: FontWeight.w700)), const SizedBox(width: 8), const Ic('right', size: 16, color: C.mut)]), onTap: () {
        s.curSvc = x.id;
        s.go('c14');
      }),
    Li(leading: Avatar(D.staff[0].img, size: 44), title: 'Emily R.', sub: 'Senior Stylist · Today, 2:30 PM', onTap: () => s.go('c17')),
  ]);
  if (empty) {
    return VStack([
      field,
      Column(children: [
        const Bea('search', size: 110),
        const SizedBox(height: 8),
        Text('No results for “lash lift”', style: sans(19, w: FontWeight.w700)),
        const SizedBox(height: 6),
        Text("We couldn't find a service, specialist or product with that name. Check the spelling, or try one of these.", textAlign: TextAlign.center, style: sans(14, color: C.mut, h: 1.45)),
      ]),
      Text('Try instead', style: sans(13, w: FontWeight.w600)),
      Wrap(spacing: 8, runSpacing: 8, children: [pill('spark', 'Colour'), pill('drop', 'Facial'), pill('hand', 'Nails'), pill('leaf', 'Massage'), pill('user', 'Emily')]),
      Text('Popular at Downtown', style: sans(13, w: FontWeight.w600)),
      ListCard(rows: [
        for (final x in ['col', 'fac', 'cut'].map(D.svc))
          Li(leading: Photo(D.catPhoto[x.cat], square: true, width: 44, height: 44, radius: 10), title: x.name, subW: RateLine('${x.min} min · ', x.rate, n: x.n), trailing: Text(money(x.price), style: sans(14, w: FontWeight.w700)), onTap: () => s.go('c14')),
      ]),
      CardBox(color: C.rsoft, border: false, child: Row(children: [
        const Ic('chat', size: 22, color: C.rose),
        const SizedBox(width: 12),
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Still can’t find it?', style: sans(14, w: FontWeight.w700)), Text('Ask the salon — they’ll help you book.', style: sans(13, color: C.mut))])),
        Btn('Ask', kind: BtnKind.ink, small: true, onTap: () => s.toast('Message sent', 'Downtown will reply shortly', 'chat')),
      ])),
    ]);
  }
  final cats = [('scissors', 'Hair', 65), ('drop', 'Color', 120), ('leaf', 'Skin', 95), ('hand', 'Nails', 55), ('scissors', 'Grooming', 35), ('spark', 'Massage', 110)];
  return VStack([
    field,
    Text('Recent searches', style: sans(13, w: FontWeight.w600)),
    Wrap(spacing: 8, runSpacing: 8, children: [pill('history', 'Balayage'), pill('history', 'Gel nails'), pill('history', 'Emily')]),
    Text('Popular categories', style: sans(13, w: FontWeight.w600)),
    Grid(cols: Device.tablet(c) ? 6 : 3, gap: 8, children: [
      for (final (i, t, p) in cats)
        CardBox(
          padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 8),
          onTap: () => s.go('c13'),
          child: Column(children: [Ic(i, size: 30, tint: C.rose), const SizedBox(height: 8), Text(t, style: sans(14, w: FontWeight.w600)), Text('From \$$p', style: sans(12, color: C.mut))]),
        ),
    ]),
    trend,
  ]);
}

// ───────────────────────── C12 Notifications
Widget _notifs(BuildContext c, AppState s) {
  final seg = s.t('notif', 'All');
  Widget item(Notif n) => Tap(
        onTap: () => s.go(n.go),
        scale: .99,
        child: Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(color: n.unread ? const Color(0xFFFDF3F7) : null, borderRadius: BorderRadius.circular(14)),
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            n.icon == 'cal' ? Avatar(D.staff[0].img, size: 40) : IcTile(n.icon, size: 40, tone: n.icon == 'spark' ? 'dark' : ''),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(crossAxisAlignment: CrossAxisAlignment.start, children: [Expanded(child: Text(n.title, style: sans(14.5, w: FontWeight.w700))), Text(n.at, style: sans(12, color: C.mut))]),
                const SizedBox(height: 2),
                Text(n.desc, style: sans(13.5, color: C.mut, h: 1.4)),
                if (n.go == 'c31') ...[
                  const SizedBox(height: 10),
                  Row(children: [Btn('View booking', small: true, onTap: () => s.go('c31')), const SizedBox(width: 8), Btn('Add to calendar', small: true, kind: BtnKind.ghost, onTap: () => s.toast('Added to calendar', 'Sat, 4 Apr · 10:00 AM', 'cal'))]),
                ],
              ]),
            ),
            if (n.unread) Padding(padding: const EdgeInsets.only(left: 8, top: 40), child: Container(width: 8, height: 8, decoration: const BoxDecoration(color: C.rose, shape: BoxShape.circle))),
          ]),
        ),
      );
  final list = D.notifs.where((n) => seg == 'All' || n.unread).toList();
  final groups = <String, List<Notif>>{};
  for (final n in list) {
    groups.putIfAbsent(n.group, () => []).add(n);
  }
  return VStack([
    Row(children: [
      for (final t in ['All', 'Unread'])
        Tap(
          onTap: () => s.set(() => s.tab['notif'] = t),
          child: Padding(
            padding: const EdgeInsets.only(right: 18),
            child: Row(children: [
              Text(t, style: sans(14, w: seg == t ? FontWeight.w700 : FontWeight.w500, color: seg == t ? C.ink : C.mut)),
              if (t == 'Unread') ...[const SizedBox(width: 6), Container(padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1), decoration: BoxDecoration(color: C.rose, borderRadius: BorderRadius.circular(999)), child: Text('2', style: sans(11, w: FontWeight.w700, color: Colors.white)))],
            ]),
          ),
        ),
      const Spacer(),
      Tap(onTap: () => s.toast('All caught up', 'Every notification is marked read'), child: Row(children: [const Ic('check', size: 16), const SizedBox(width: 4), Text('Mark all read', style: sans(13, w: FontWeight.w600))])),
    ]),
    for (final g in groups.entries) ...[
      Text(g.key, style: sans(13, w: FontWeight.w600, color: C.mut)),
      CardBox(padding: const EdgeInsets.all(4), child: Column(children: [for (var i = 0; i < g.value.length; i++) ...[if (i > 0) const Divider(height: 1, color: C.div, indent: 12, endIndent: 12), item(g.value[i])]])),
    ],
    Center(child: Tap(onTap: () => s.go('c63'), child: Row(mainAxisSize: MainAxisSize.min, children: [const Ic('sliders', size: 16, color: C.mut), const SizedBox(width: 6), Text('Notification settings', style: sans(13, w: FontWeight.w600, color: C.mut))]))),
  ]);
}

// ───────────────────────── C13 Services
Widget _services(BuildContext c, AppState s) {
  final seg = s.t('svc', 'Services');
  final cat = s.f('svc', 'All');
  final list = D.services.where((x) => cat == 'All' || x.cat == cat).toList();
  final tablet = Device.tablet(c);
  Widget tile(Service x, {double h = 190, bool big = false}) => PhotoCard(
        img: D.catPhoto[x.cat]!,
        title: x.name,
        rate: x.rate,
        height: h,
        titleSize: big ? 22 : 17,
        topLeft: GlassTag(x.cat),
        onTap: () {
          s.curSvc = x.id;
          s.go('c14');
        },
        bottom: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [
            const Ic('clock', size: 13, color: Colors.white70),
            const SizedBox(width: 4),
            Text('${x.min} min', style: sans(12.5, color: Colors.white70)),
            const Spacer(),
            Container(padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3), decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(999)), child: Text(money(x.price), style: serif(12.5, w: FontWeight.w500))),
          ]),
          if (big) ...[const SizedBox(height: 6), Text(x.desc, maxLines: 2, overflow: TextOverflow.ellipsis, style: sans(13, color: Colors.white.withValues(alpha: .85), h: 1.35))],
        ]),
      );
  return VStack([
    Seg(const ['Services', 'Combos'], value: seg, onSel: (v) => s.set(() => s.tab['svc'] = v)),
    if (seg == 'Combos') ...[
      DarkHero(img: D.catPhoto['Combo'], height: 220, top: Row(children: [GlassTag('Save \$10', dot: true)]), children: [
        Text('Cut, colour & glow', style: sans(24, w: FontWeight.w700, color: Colors.white)),
        Text('135 min with one specialist · \$145.00', style: sans(14, color: Colors.white70)),
      ]),
    ] else ...[
      Row(children: [
        const Expanded(child: SearchBox(hint: 'Search services')),
        const SizedBox(width: 8),
        Container(width: 48, height: 48, decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(14), border: Border.all(color: C.line)), child: const Center(child: Ic('sort', size: 20))),
      ]),
      Chips(['All', ...D.cats], value: cat, onSel: (v) => s.set(() => s.filter['svc'] = v)),
      Text('${list.length} services · Recommended', style: sans(13, color: C.mut)),
      if (list.isNotEmpty) tile(list.first, h: tablet ? 260 : 180, big: true),
      Grid(cols: tablet ? 3 : 2, gap: 8, children: [for (final x in list.skip(1)) tile(x, h: tablet ? 220 : 140)]),
      const Note('All prices in CAD. Pay at the salon. Combos are listed separately.'),
    ],
  ]);
}

// ───────────────────────── C14 Service details
Widget _service(BuildContext c, AppState s) {
  final x = D.svc(s.curSvc);
  return VStack([
    DarkHero(img: D.catPhoto[x.cat], height: 220, children: [
      Row(children: [Text('${x.cat} · ${x.min} MIN'.toUpperCase(), style: eyebrow(color: Colors.white70)), const SizedBox(width: 8), GlassTag(s.salonObj.name, icon: 'pin')]),
      const SizedBox(height: 8),
      Text(x.name, style: sans(24, w: FontWeight.w700, color: Colors.white, ls: -.4)),
      Text(x.desc, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(13.5, color: Colors.white70)),
      const SizedBox(height: 8),
      Row(children: [Stars(x.rate, color: Colors.white), Text('  ${x.n} reviews  ·  ', style: sans(13, color: Colors.white70)), const Ic('clock', size: 13, color: Colors.white70), Text(' ${x.min} min', style: sans(13, color: Colors.white70))]),
      const SizedBox(height: 10),
      Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
        Text(money(x.price), style: serif(34, color: Colors.white, h: 1)),
        const SizedBox(width: 10),
        Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('FROM', style: eyebrow(color: const Color(0xFFF2B6CF))), Text('CAD · pay at the salon', style: sans(11.5, color: Colors.white70))]),
      ]),
      if (!Device.tablet(c)) ...[
        const SizedBox(height: 14),
        Btn('Book now', arrow: true, small: true, onTap: () {
          s.items = {x.id};
          s.go('c21');
        }),
        const SizedBox(height: 10),
        Btn('Add to a booking', kind: BtnKind.lite, small: true, icon: 'plus', onTap: () {
          s.items.add(x.id);
          s.toast('Added to your visit', x.name, 'plus');
        }),
      ],
    ]),
    Facts([('clock', 'Duration', '${x.min} min'), ('star', 'Rating', '${x.rate} (${x.n})'), ('user', 'Specialists', '2 available'), ('shield', 'Cancel', 'Free until 24 h')]),
    const CheckList(['Consultation with your specialist', 'Shampoo, treatment and finish', 'Styling advice for home'], title: "What's included"),
    ListCard(title: 'Good to know', rows: const [
      Li(icon: 'clock', title: 'Arrive 10 minutes early', sub: 'Time for a calm consultation'),
      Li(icon: 'alert', title: 'Patch test required for colour', sub: 'We check before we start'),
      Li(icon: 'shield', title: 'Free cancellation up to 24 hours before', sub: 'Later changes may incur a fee'),
    ]),
    SecHead('Your specialists'),
    Grid(cols: 2, gap: 12, children: [for (final st in D.staff.take(2)) StaffCard(st, height: 190)]),
  ]);
}

Widget _svcSide(BuildContext c, AppState s) {
  if (!Device.tablet(c)) return const SizedBox.shrink();
  final x = D.svc(s.curSvc);
  return CardBox(
    child: VStack(gap: 12, [
      Text('Book this service', style: sans(17, w: FontWeight.w600)),
      PriceRow(x.name, money(x.price)),
      PriceRow('Duration', '${x.min} min'),
      Btn('Book now', full: true, arrow: true, onTap: () {
        s.items = {x.id};
        s.go('c21');
      }),
      Btn('Add to a booking', full: true, kind: BtnKind.ghost, icon: 'plus', onTap: () => s.toast('Added to your visit', x.name, 'plus')),
    ]),
  );
}

// ───────────────────────── C15 Combo
Widget _combo(BuildContext c, AppState s) => VStack([
      DarkHero(img: D.catPhoto['Combo'], height: 200, children: [
        Row(children: [Text('COMBO · 135 MIN', style: eyebrow(color: Colors.white70)), const SizedBox(width: 8), const GlassTag('Save \$10', dot: true)]),
        const SizedBox(height: 8),
        Text('Cut, colour & glow', style: sans(24, w: FontWeight.w700, color: Colors.white, ls: -.4)),
        Text('A haircut, full colour and a finishing gloss with one specialist.', maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(13.5, color: Colors.white70)),
        const SizedBox(height: 6),
        Row(children: [const Stars(4.9, color: Colors.white), Text('  64 reviews  ·  One specialist', style: sans(13, color: Colors.white70))]),
        const SizedBox(height: 8),
        Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
          Text('\$145.00', style: serif(32, color: Colors.white, h: 1)),
          const SizedBox(width: 6),
          Text('\$155.00', style: sans(13, color: Colors.white54).copyWith(decoration: TextDecoration.lineThrough)),
          const Spacer(),
          Column(crossAxisAlignment: CrossAxisAlignment.end, children: [Text('COMBO PRICE', style: eyebrow(color: const Color(0xFFF2B6CF))), Text('CAD · pay at the salon', style: sans(11.5, color: Colors.white70))]),
        ]),
        const SizedBox(height: 12),
        Btn('Book combo', arrow: true, small: true, onTap: () {
          s.items = {'combo'};
          s.go('c22');
        }),
      ]),
      ListCard(title: 'Included services', rows: [
        Li(leading: Photo(D.catPhoto['Hair'], square: true, width: 44, height: 44, radius: 10), title: '01 · Haircut & Blowdry', sub: '45 min · then the next step', trailing: Text('\$65.00', style: sans(14, w: FontWeight.w700))),
        Li(leading: Photo(D.catPhoto['Color'], square: true, width: 44, height: 44, radius: 10), title: '02 · Color Treatment', sub: '90 min · to finish', trailing: Text('\$90.00', style: sans(14, w: FontWeight.w700))),
        Li(title: 'Combo price', titleStyle: sans(17, w: FontWeight.w700), trailing: Text('\$145.00', style: serif(18))),
      ]),
      const Note('Booked with one specialist for the full 135 minutes. Only specialists with both skills are shown.', icon: 'user'),
      const CheckList(['Signature haircut & blowdry', 'Full colour and finishing gloss', 'One specialist, one chair', 'Free cancellation up to 24 hours before. Pay at the salon.'], title: 'Why a combo'),
    ]);

// ───────────────────────── C16 Team
Widget _team(BuildContext c, AppState s) {
  final seg = s.t('team', 'Our team');
  final cat = s.f('team', 'All');
  final list = D.staff.where((x) => cat == 'All' || x.skills.contains(cat)).toList();
  return VStack([
    Seg(const ['Your team', 'Our team'], value: seg, onSel: (v) => s.set(() => s.tab['team'] = v)),
    Text('Everyone at this salon. Choose one, or let us match you with the best available.', style: sans(14, color: C.mut, h: 1.45)),
    Chips(const ['All', 'Hair', 'Color', 'Skin', 'Nails'], value: cat, onSel: (v) => s.set(() => s.filter['team'] = v)),
    const SearchBox(hint: 'Search the team'),
    Tap(
      onTap: () {
        s.staff = 'any';
        s.go('c21');
      },
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), gradient: const LinearGradient(colors: [Color(0xFF3A1534), Color(0xFF1C1218)])),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [
            SizedBox(width: 90, height: 40, child: Stack(children: [for (var i = 0; i < 3; i++) Positioned(left: i * 22.0, child: Avatar(D.staff[i].img, size: 38, ring: true))])),
            const Spacer(),
            Container(width: 32, height: 32, decoration: const BoxDecoration(color: Colors.white, shape: BoxShape.circle), child: const Center(child: Ic('arrow', size: 16))),
          ]),
          const SizedBox(height: 14),
          Text('EASIEST', style: eyebrow(color: const Color(0xFFA6D47A))),
          const SizedBox(height: 4),
          Text('Any available specialist', style: sans(19, w: FontWeight.w700, color: Colors.white)),
          const SizedBox(height: 4),
          Text("We'll match you with the best person free at your time.", style: sans(13.5, color: Colors.white70)),
        ]),
      ),
    ),
    Grid(cols: Device.tablet(c) ? 4 : 2, gap: 8, children: [for (final x in list) StaffCard(x, height: 180)]),
  ]);
}

// ───────────────────────── C17 Specialist
Widget _specialist(BuildContext c, AppState s) {
  final x = D.stf(s.curStaff);
  final first = x.name.split(' ').first;
  return VStack([
    DarkHero(img: x.img, square: true, height: 240, children: [
      Row(children: [Text(x.role.toUpperCase(), style: eyebrow(color: Colors.white70)), const SizedBox(width: 8), GlassTag('Next ${x.next}', dot: true)]),
      const SizedBox(height: 6),
      Text(x.name, style: sans(26, w: FontWeight.w700, color: Colors.white)),
      Text('$first has spent eleven years shaping easy, lived-in colour.', maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(13.5, color: Colors.white70)),
      const SizedBox(height: 6),
      Row(children: [Stars(x.rate, color: Colors.white), Text('  ·  ${x.n} reviews  ·  ', style: sans(13, color: Colors.white70)), const Ic('pin', size: 13, color: Colors.white70), Text(' Downtown', style: sans(13, color: Colors.white70))]),
      const SizedBox(height: 12),
      Row(children: [
        Btn('Book with $first', small: true, arrow: true, onTap: () {
          s.staff = x.id;
          s.go('c21');
        }),
        const SizedBox(width: 10),
        Btn('Call salon', small: true, kind: BtnKind.lite, icon: 'phone', onTap: () => s.toast('Calling Downtown', '(604) 555-0188', 'phone')),
      ]),
    ]),
    Facts([('star', 'Rating', '${x.rate} / 5'), ('chat', 'Reviews', '${x.n}'), ('spark', 'Experience', '11 years'), ('globe', 'Languages', 'English, French')]),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text('Specialties', style: sans(17, w: FontWeight.w600)),
      const SizedBox(height: 12),
      Wrap(spacing: 8, children: [for (final k in x.skills) Tag(k)]),
      const SizedBox(height: 12),
      Text('Languages: English, French', style: sans(13, color: C.mut)),
    ])),
    SecHead('Recent work'),
    HScroll(itemWidth: 140, height: 160, children: [for (final k in ['Hair', 'Color', 'Skin']) Photo(D.catPhoto[k], square: true, radius: 14)]),
    SecHead('Reviews'),
    CardBox(color: const Color(0xFFF8FBF4), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [const Stars(5.0), const Spacer(), Text('Maya T. · verified visit', style: sans(12, color: C.mut))]),
      const SizedBox(height: 10),
      Text('“$first is calm, quick and genuinely good at what they do. I’ve been coming back for two years.”', style: sans(15, h: 1.5)),
    ])),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [Text('Next available', style: sans(17, w: FontWeight.w600)), const Spacer(), const Tag('Live', tone: 'ok', dot: true)]),
      const SizedBox(height: 12),
      for (final (d, sub, times) in [('Today', 'Thu 2 Apr', ['2:30 PM', '4:00 PM']), ('Saturday', '4 Apr', ['10:00 AM', '1:30 PM'])])
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Row(children: [
            SizedBox(width: 80, child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(d, style: sans(15, w: FontWeight.w700)), Text(sub, style: sans(12, color: C.mut))])),
            for (final t in times) ...[Tap(onTap: () => s.go('c21'), child: Container(padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8), decoration: BoxDecoration(borderRadius: BorderRadius.circular(999), border: Border.all(color: C.line)), child: Text(t, style: sans(13, w: FontWeight.w600)))), const SizedBox(width: 8)],
            Container(width: 34, height: 34, alignment: Alignment.center, decoration: BoxDecoration(shape: BoxShape.circle, border: Border.all(color: C.line)), child: Text('+3', style: sans(12, w: FontWeight.w600))),
          ]),
        ),
    ])),
  ]);
}

// ───────────────────────── C18 Location
Widget _location(BuildContext c, AppState s) {
  final x = s.salonObj;
  return VStack([
    DarkHero(img: x.img, height: 200, children: [
      Row(children: [Text('BEAHUB SALON', style: eyebrow(color: Colors.white70)), const SizedBox(width: 8), const GlassTag('Open now', dot: true)]),
      const SizedBox(height: 6),
      Text(x.name, style: sans(26, w: FontWeight.w700, color: Colors.white)),
      Text(x.addr, style: sans(14, color: Colors.white70)),
      const SizedBox(height: 6),
      Row(children: [const Ic('clock', size: 13, color: Colors.white70), Text('  ${x.until}   ', style: sans(13, color: Colors.white70)), const Ic('nav', size: 13, color: Colors.white70), Text('  ${x.km} from you', style: sans(13, color: Colors.white70))]),
      const SizedBox(height: 12),
      Btn('Get directions', small: true, icon: 'nav', onTap: () => s.toast('Opening Maps', x.addr, 'nav')),
      const SizedBox(height: 8),
      Btn('Call the salon', small: true, kind: BtnKind.lite, icon: 'phone', onTap: () => s.toast('Calling ${x.name}', '(604) 555-0188', 'phone')),
    ]),
    CardBox(
      padding: EdgeInsets.zero,
      child: Column(children: [
        SizedBox(
          height: 110,
          child: CustomPaint(painter: _MapPainter(), child: Center(child: Column(mainAxisSize: MainAxisSize.min, children: [const Orb(icon: 'pin', size: 40), const SizedBox(height: 4), Container(padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3), decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(999), boxShadow: kLift), child: Text(x.name, style: sans(11, w: FontWeight.w700)))]))),
        ),
        Padding(
          padding: const EdgeInsets.all(14),
          child: Column(children: [
            Row(children: [const IcTile('pin', size: 36), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(x.addr.split(',').first, style: sans(15, w: FontWeight.w700)), Text('Vancouver · ${x.km} from you', style: sans(13, color: C.mut))]))]),
            const SizedBox(height: 12),
            Row(children: [Expanded(child: Btn('Copy', small: true, kind: BtnKind.ghost, onTap: () => s.toast('Address copied', x.addr, 'copy'))), const SizedBox(width: 8), Expanded(child: Btn('Directions', small: true, kind: BtnKind.ink, icon: 'nav', onTap: () => s.toast('Opening Maps', x.addr, 'nav')))]),
          ]),
        ),
      ]),
    ),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text('Opening hours', style: sans(17, w: FontWeight.w600)),
      const SizedBox(height: 8),
      for (var i = 0; i < D.hours.length; i++)
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Row(children: [
            Text(D.hours[i][0], style: sans(14, w: i == 0 ? FontWeight.w700 : FontWeight.w400)),
            if (i == 0) ...[const SizedBox(width: 8), const Tag('Today', tone: 'ink')],
            const Spacer(),
            Text(D.hours[i][1], style: sans(14, w: i == 0 ? FontWeight.w700 : FontWeight.w400)),
          ]),
        ),
    ])),
    ListCard(title: 'Contact the salon', rows: [
      Li(icon: 'phone', title: '(604) 555-0188', sub: 'Reception · 9 AM – 8 PM', trailing: Btn('Call', small: true, kind: BtnKind.ghost, onTap: () => s.toast('Calling', '(604) 555-0188', 'phone'))),
      Li(icon: 'mail', title: 'downtown@beahub.ca', sub: 'Replies within a day', trailing: Btn('Email', small: true, kind: BtnKind.ghost, onTap: () => s.toast('Opening Mail', 'downtown@beahub.ca', 'mail'))),
    ]),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text('Amenities', style: sans(17, w: FontWeight.w600)),
      const SizedBox(height: 12),
      Grid(cols: 2, gap: 12, children: [
        for (final (i, t, d) in [('parking', 'Parking', '2 hours free'), ('access', 'Accessible', 'Step-free'), ('wifi', 'Wi-Fi', 'Free for guests'), ('cup', 'Drinks', 'Tea & coffee')])
          Row(children: [IcTile(i, size: 36), const SizedBox(width: 10), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(14, w: FontWeight.w700)), Text(d, style: sans(12, color: C.mut))]))]),
      ]),
    ])),
  ]);
}

class _MapPainter extends CustomPainter {
  @override
  void paint(Canvas c, Size s) {
    c.drawRect(Offset.zero & s, Paint()..color = const Color(0xFFEEF0EC));
    final road = Paint()
      ..color = Colors.white
      ..strokeWidth = 10;
    for (final x in [s.width * .2, s.width * .55, s.width * .85]) {
      c.drawLine(Offset(x, 0), Offset(x - 20, s.height), road);
    }
    for (final y in [s.height * .3, s.height * .75]) {
      c.drawLine(Offset(0, y), Offset(s.width, y + 8), road);
    }
    c.drawRect(Rect.fromLTWH(s.width * .62, s.height * .38, 60, 22), Paint()..color = const Color(0xFFDDE8D2));
  }

  @override
  bool shouldRepaint(_) => false;
}

// ───────────────────────── C19 Offers
Widget _offers(BuildContext c, AppState s) {
  final seg = s.t('offers', 'Available');
  return VStack([
    Seg(const ['Available', 'Used', 'Expired'], value: seg, onSel: (v) => s.set(() => s.tab['offers'] = v)),
    if (seg == 'Available')
      Grid(cols: Device.tablet(c) ? 3 : 1, gap: 12, children: [for (var i = 0; i < D.offers.length; i++) OfferCard(D.offers[i], i, height: 150)])
    else
      CardBox(child: Column(children: [
        const SizedBox(height: 12),
        const IcTile('tag', size: 56),
        const SizedBox(height: 12),
        Text(seg == 'Used' ? 'No used offers yet' : 'Nothing has expired', style: sans(17, w: FontWeight.w700)),
        const SizedBox(height: 6),
        Text('Offers you use or miss show up here.', style: sans(14, color: C.mut)),
        const SizedBox(height: 12),
      ])),
    const Note('One voucher per booking or order.'),
  ]);
}

// ───────────────────────── C20 Offer details
Widget _offer(BuildContext c, AppState s) {
  final o = D.offers.firstWhere((x) => x.id == s.curOffer);
  return VStack([
    DarkHero(img: o.img, height: 200, children: [
      Row(children: [Text('MEMBER OFFER', style: eyebrow(color: const Color(0xFFF2B6CF))), const SizedBox(width: 8), GlassTag(o.state, dot: true)]),
      const SizedBox(height: 6),
      Text(o.title, style: sans(24, w: FontWeight.w700, color: Colors.white)),
      Text(o.desc, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(13.5, color: Colors.white70)),
      const SizedBox(height: 6),
      Row(children: [const Ic('cal', size: 13, color: Colors.white70), Text('  ${o.badge}   ', style: sans(13, color: Colors.white70)), const Ic('pin', size: 13, color: Colors.white70), Text('  All BeaHub salons', style: sans(13, color: Colors.white70))]),
      const SizedBox(height: 10),
      Row(children: [Text('20%', style: serif(32, color: Colors.white, h: 1)), const SizedBox(width: 10), Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('YOU SAVE', style: eyebrow(color: const Color(0xFFF2B6CF))), Text('off the full service', style: sans(12, color: Colors.white70))])]),
      const SizedBox(height: 12),
      Btn('Use in booking', small: true, arrow: true, onTap: () => s.go('c21')),
    ]),
    Facts(const [('cal', 'Valid until', '30 Apr 2026'), ('spark', 'Applies to', 'Colour services'), ('pin', 'Where', 'All salons')], cols: 3),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text('How to use', style: sans(17, w: FontWeight.w600)),
      const SizedBox(height: 12),
      for (final (n, t, d) in [('01', 'Book a service', 'Choose an eligible colour service.'), ('02', 'Apply the offer', 'Use it at review or show the code at the salon.'), ('03', 'Enjoy your visit', 'The discount appears on your receipt.')])
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Container(width: 30, height: 30, alignment: Alignment.center, decoration: const BoxDecoration(color: C.rsoft, shape: BoxShape.circle), child: Text(n, style: sans(11, w: FontWeight.w700, color: C.rink))),
            const SizedBox(width: 12),
            Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(15, w: FontWeight.w700)), Text(d, style: sans(13, color: C.mut, h: 1.4))])),
          ]),
        ),
    ])),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text('Terms', style: sans(17, w: FontWeight.w600)),
      const SizedBox(height: 8),
      Text('One voucher per booking. Cannot be combined with another voucher. Valid for colour services over \$60. Not exchangeable for cash.', style: sans(14, color: C.mut, h: 1.5)),
    ])),
    Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(R.card), border: Border.all(color: C.leaf.withValues(alpha: .5), width: 1.4)),
      child: Row(children: [
        const IcTile('qr', tone: 'ok'),
        const SizedBox(width: 12),
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('OFFER CODE', style: eyebrow(color: C.gold)), Text('COLOR20', style: serif(20, ls: 1))])),
        Btn('Copy', small: true, kind: BtnKind.ghost, icon: 'copy', onTap: () => s.toast('Code copied', 'COLOR20', 'copy')),
      ]),
    ),
  ]);
}

Widget _offerDock(BuildContext c, AppState s) => Btn('Use in booking', full: true, arrow: true, onTap: () => s.go('c21'));
