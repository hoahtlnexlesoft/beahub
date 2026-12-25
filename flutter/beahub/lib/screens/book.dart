// C21–C34 · Booking: services, specialist, time, details, review, payment, confirmed, manage, check-in, receipt, review.
import 'dart:async';
import 'package:flutter/material.dart';
import '../core/cards.dart';
import '../core/data.dart';
import '../core/shell.dart';
import '../core/state.dart';
import '../core/tokens.dart';
import '../core/ui.dart';
import 'states.dart' show Bea;

const _g = 'Booking';

void registerBook() => register([
      ScreenDef('c21', _g, 'Your services', crumb: 'Booking · Downtown', title: 'Book a visit', body: _svcStep, side: _visit, dock: (c, s) => _next(c, s, 'Choose specialist', 'c22')),
      ScreenDef('c22', _g, 'Choose specialist', crumb: 'Booking · Downtown', title: 'Book a visit', body: _staffStep, side: _visit, dock: (c, s) => _next(c, s, 'Pick a time', 'c23')),
      ScreenDef('c23', _g, 'Pick a time', title: 'Book a visit', body: _timeStep, side: _visit, dock: (c, s) => _next(c, s, 'Continue', 'c24')),
      ScreenDef('c24', _g, 'A few details', title: 'Book a visit', body: _detailStep, side: _visit, dock: (c, s) => _next(c, s, 'Review booking', 'c25')),
      ScreenDef('c25', _g, 'Review booking', title: 'Book a visit', body: _review, side: _visit, dock: (c, s) => _next(c, s, 'Confirm booking', 'c26', total: true)),
      ScreenDef('c25a', _g, 'Choose payment method', title: 'Payment method', body: _payMethod),
      ScreenDef('c26', _g, 'Confirmed', title: 'Confirmed', body: _confirmed, hideBack: true),
      ScreenDef('c29', _g, 'Reschedule', title: 'Reschedule', body: _reschedule),
      ScreenDef('c30', _g, 'Cancel appointment', title: 'Cancel appointment', body: _cancel),
      ScreenDef('c31', _g, 'Booking details', crumb: 'Appointment', title: 'Booking', body: _detail),
      ScreenDef('c32', _g, 'Check-in', title: 'Check in', body: (c, s) => const _CheckIn()),
      ScreenDef('c33', _g, 'Receipt', crumb: 'Payments', title: 'Receipt', body: _receipt),
      ScreenDef('c34', _g, 'Write review', title: 'Write a review', body: _writeReview),
    ]);

// ───────────────────────── shared
Widget _next(BuildContext c, AppState s, String label, String go, {bool total = false}) {
  if (Device.tablet(c)) return Btn(label, full: true, arrow: true, onTap: () => s.go(go));
  return Container(
    padding: const EdgeInsets.fromLTRB(16, 10, 10, 10),
    decoration: BoxDecoration(color: Colors.white.withValues(alpha: .96), borderRadius: BorderRadius.circular(22), boxShadow: kSh2, border: Border.all(color: C.line)),
    child: Row(children: [
      Expanded(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
          Text('${s.items.length} service${s.items.length == 1 ? '' : 's'} · ${s.bookMinutes} min', style: sans(12, color: C.mut)),
          Text(money(s.bookSubtotal * (total ? 1 + D.tax : 1)), style: sans(17, w: FontWeight.w700)),
        ]),
      ),
      Btn(label, arrow: true, small: true, onTap: () => s.go(go)),
    ]),
  );
}

Widget _step(int i, String eb, String t, String d) => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Steps(i),
      const SizedBox(height: 16),
      Eyebrow(eb, color: C.gold),
      const SizedBox(height: 6),
      Text(t, style: sans(24, w: FontWeight.w700, ls: -.4)),
      const SizedBox(height: 6),
      Text(d, style: sans(15, color: C.mut, h: 1.45)),
    ]);

/// "Your visit" summary — right column on tablet, below the steps on phone.
Widget _visit(BuildContext c, AppState s) {
  if (!Device.tablet(c)) return const SizedBox.shrink();
  final st = s.staff == 'any' ? null : D.stf(s.staff);
  final sub = s.bookSubtotal;
  return Container(
    decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(R.card), border: Border.all(color: C.line), boxShadow: kLift),
    clipBehavior: Clip.antiAlias,
    child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      SizedBox(
        height: 96,
        child: Stack(fit: StackFit.expand, children: [
          Photo(D.catPhoto[s.booked.first.cat]),
          const DecoratedBox(decoration: BoxDecoration(gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0x332A1027), Color(0xE62A1027)]))),
          Positioned(left: 16, right: 12, bottom: 12, child: Row(children: [Text('YOUR VISIT', style: eyebrow(color: const Color(0xFFF2B6CF))), const Spacer(), GlassTag(s.salonObj.name, icon: 'pin')])),
        ]),
      ),
      Padding(
        padding: const EdgeInsets.all(16),
        child: VStack(gap: 12, [
          Row(children: [Eyebrow('${s.items.length} service · ${s.bookMinutes} min', color: C.gold), const Spacer(), Tap(onTap: () => s.go('c21'), child: Text('Edit', style: sans(13, w: FontWeight.w700)))]),
          for (final x in s.booked) Row(children: [Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(x.name, style: sans(15, w: FontWeight.w700)), Text('${x.cat} · ${x.min} min', style: sans(12.5, color: C.mut))])), Text(money(x.price), style: serif(15))]),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: C.surf2, borderRadius: BorderRadius.circular(14)),
            child: Column(children: [
              Row(children: [
                st == null ? const IcTile('user', size: 36) : Avatar(st.img, size: 36),
                const SizedBox(width: 10),
                Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(st?.name ?? 'Any specialist', style: sans(14, w: FontWeight.w700)), Text(st?.role ?? 'Best available', style: sans(12, color: C.mut))])),
              ]),
              const SizedBox(height: 10),
              Row(children: [
                const IcTile('cal', size: 36),
                const SizedBox(width: 10),
                Expanded(
                  child: s.time == null
                      ? Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Time not chosen yet', style: serif(14, style: FontStyle.italic, color: C.mut)), Text("You'll pick it in step 3", style: sans(12, color: C.mut))])
                      : Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Sat, ${s.day} Apr · ${s.time}', style: sans(14, w: FontWeight.w700)), Text(s.salonObj.name, style: sans(12, color: C.mut))]),
                ),
              ]),
            ]),
          ),
          PriceRow('Subtotal', money(sub)),
          PriceRow('Estimated tax (13%)', money(sub * D.tax)),
          const Divider(color: C.line),
          PriceRow('Estimated total', money(sub * (1 + D.tax)), total: true),
          Text('${s.bookMinutes} min · pay at the salon. Tip and surcharges are added at checkout.', style: sans(12, color: C.mut, h: 1.4)),
        ]),
      ),
    ]),
  );
}

// ───────────────────────── C21
Widget _svcStep(BuildContext c, AppState s) {
  final cat = s.f('book', 'All');
  final list = D.services.where((x) => cat == 'All' || x.cat == cat).toList();
  final tablet = Device.tablet(c);
  void toggle(String id) => s.set(() {
        if (s.items.contains(id)) {
          if (s.items.length > 1) s.items.remove(id);
        } else {
          s.items.remove('combo');
          s.items.add(id);
        }
      });
  return VStack([
    _step(0, 'Step 1 of 5', 'Your services', 'Add or remove services. One specialist can do them back to back.'),
    Chips(['All', ...D.cats], value: cat, onSel: (v) => s.set(() => s.filter['book'] = v)),
    Grid(cols: tablet ? 2 : 1, gap: 8, children: [for (final x in list) ServiceRow(x, selected: s.items.contains(x.id), onToggle: () => toggle(x.id), showCat: tablet)]),
    Tap(
      onTap: () => s.go('c15'),
      child: DarkHero(img: D.catPhoto['Combo'], height: 150, children: [
        Row(children: [Text('PREFER A COMBO?', style: eyebrow(color: const Color(0xFFF2B6CF))), const SizedBox(width: 8), const GlassTag('Save \$10', dot: true)]),
        const SizedBox(height: 6),
        Text('Cut, colour & glow', style: sans(24, w: FontWeight.w700, color: Colors.white)),
        Text('135 min with one specialist · \$145.00', style: sans(14, color: Colors.white70)),
      ]),
    ),
  ]);
}

// ───────────────────────── C22
Widget _staffStep(BuildContext c, AppState s) {
  final tablet = Device.tablet(c);
  Widget card(Staff x) => Stack(children: [
        StaffCard(x, height: 190, onTap: () => s.set(() => s.staff = x.id)),
        if (s.staff == x.id) Positioned.fill(child: IgnorePointer(child: Container(decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.card), border: Border.all(color: C.ink, width: 3))))),
        Positioned(left: 10, top: 10, child: IgnorePointer(child: Mark(selected: s.staff == x.id, size: 24))),
      ]);
  return VStack([
    _step(1, 'Step 2 of 5', 'Who would you like?', 'Pick someone you know, or let us match you with the best available specialist.'),
    Tap(
      onTap: () => s.set(() => s.staff = 'any'),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), gradient: const LinearGradient(colors: [Color(0xFF3A1534), Color(0xFF1C1218)]), border: s.staff == 'any' ? Border.all(color: C.leaf, width: 2) : null),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [
            SizedBox(width: 90, height: 40, child: Stack(children: [for (var i = 0; i < 3; i++) Positioned(left: i * 22.0, child: Avatar(D.staff[i].img, size: 38, ring: true))])),
            const Spacer(),
            Mark(selected: s.staff == 'any'),
          ]),
          const SizedBox(height: 14),
          Text('EASIEST', style: eyebrow(color: const Color(0xFFA6D47A))),
          const SizedBox(height: 4),
          Text('Any available specialist', style: sans(19, w: FontWeight.w700, color: Colors.white)),
          Text("We'll match you with the best person free at your time.", style: sans(13.5, color: Colors.white70)),
        ]),
      ),
    ),
    Text('Or choose a specialist', style: sans(13, w: FontWeight.w600)),
    Grid(cols: tablet ? 3 : 2, gap: 8, children: [for (final x in D.staff.where((x) => s.booked.every((b) => b.cat == 'Combo' || x.skills.contains(b.cat)))) card(x)]),
    const Note('Only specialists with the right skills and availability for the full duration are shown.', icon: 'user'),
  ]);
}

// ───────────────────────── C23
Widget _days(AppState s, {int? sel, ValueChanged<int>? onSel}) {
  final days = [('Today', 3), ('Sat', 4), ('Sun', 5), ('Mon', 6), ('Tue', 7), ('Wed', 8), ('Thu', 9)];
  final cur = sel ?? s.day;
  return SingleChildScrollView(
    scrollDirection: Axis.horizontal,
    child: Row(children: [
      for (final (d, n) in days) ...[
        Tap(
          onTap: () => onSel != null ? onSel(n) : s.set(() => s.day = n),
          child: Container(
            width: 52,
            padding: const EdgeInsets.symmetric(vertical: 10),
            decoration: BoxDecoration(gradient: cur == n ? kOrb : null, color: cur == n ? null : C.surf2, borderRadius: BorderRadius.circular(14)),
            child: Column(children: [
              Text(d, style: sans(11, w: FontWeight.w600, color: cur == n ? Colors.white : (d == 'Today' ? C.rink : C.mut))),
              Text('$n', style: sans(19, w: FontWeight.w700, color: cur == n ? Colors.white : C.ink)),
              const SizedBox(height: 2),
              Container(width: 5, height: 5, decoration: BoxDecoration(shape: BoxShape.circle, color: cur == n ? Colors.white : C.leaf)),
            ]),
          ),
        ),
        const SizedBox(width: 8),
      ]
    ]),
  );
}

Widget _slots(AppState s, String title, String icon, List<String> times, {Set<String> gone = const {}, String? sel, ValueChanged<String>? onSel}) {
  final cur = sel ?? s.time;
  return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
    Row(children: [Ic(icon, size: 16), const SizedBox(width: 6), Text(title, style: sans(14, w: FontWeight.w700)), const Spacer(), Text('${times.length - gone.length} free', style: sans(12, color: C.mut))]),
    const SizedBox(height: 10),
    Wrap(spacing: 8, runSpacing: 8, children: [
      for (final t in times)
        Tap(
          onTap: gone.contains(t) ? null : () => onSel != null ? onSel(t) : s.set(() => s.time = t),
          child: Container(
            width: 66,
            height: 40,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              gradient: cur == t ? kOrb : null,
              color: cur == t ? null : (gone.contains(t) ? C.surf2 : C.surf),
              borderRadius: BorderRadius.circular(12),
              border: cur == t || gone.contains(t) ? null : Border.all(color: C.line),
            ),
            child: Text(t.replaceAll(' AM', '').replaceAll(' PM', ''), style: sans(14, w: FontWeight.w600, color: cur == t ? Colors.white : (gone.contains(t) ? const Color(0xFFB7B0B5) : C.ink))),
          ),
        ),
    ]),
  ]);
}

Widget _timeStep(BuildContext c, AppState s) => VStack([
      _step(2, 'Step 3 of 5', 'Pick a time', 'Times shown for ${s.salonObj.name}.'),
      CardBox(
        child: VStack(gap: 16, [
          Row(children: [Text('April ', style: serif(22)), Text('2026', style: serif(22, color: C.mut)), const Spacer(), const IconBtn('left', size: 36), const SizedBox(width: 8), const IconBtn('right', size: 36)]),
          _days(s),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: C.lsoft, borderRadius: BorderRadius.circular(16), border: Border.all(color: C.leaf.withValues(alpha: .4))),
            child: Row(children: [
              const Orb(icon: 'bolt', size: 34),
              const SizedBox(width: 12),
              Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Next available', style: sans(12, w: FontWeight.w600, color: C.link)), Text('Sat 4 Apr · 10:00 AM', style: sans(15, w: FontWeight.w700))])),
              Btn('Take it', small: true, kind: BtnKind.white, onTap: () => s.set(() {
                    s.day = 4;
                    s.time = '10:00 AM';
                  })),
            ]),
          ),
          _slots(s, 'Morning', 'sun', const ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM']),
          _slots(s, 'Afternoon', 'sun', const ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM'], gone: const {'12:00 PM', '12:30 PM'}),
          _slots(s, 'Evening', 'moon', const ['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM'], gone: const {'5:00 PM', '5:30 PM'}),
        ]),
      ),
      const Note('Times shown in America/Vancouver (12-hour). A 5-minute hold starts at review, not when you pick.', icon: 'clock'),
    ]);

// ───────────────────────── C24
Widget _detailStep(BuildContext c, AppState s) {
  final note = s.f('note', 'None');
  return VStack([
    _step(3, 'Step 4 of 5', 'Who is it for?', 'A few details so your specialist can prepare.'),
    Opt(title: 'Me', sub: 'Sarah Johnson · earns points', selected: s.forWho == 'me', onTap: () => s.set(() => s.forWho = 'me')),
    Opt(title: 'Someone else', sub: 'A guest · no account needed', icon: 'user', selected: s.forWho == 'other', onTap: () => s.set(() => s.forWho = 'other')),
    CardBox(child: VStack(gap: 12, [
      Text('Your contact', style: sans(17, w: FontWeight.w600)),
      const Field(label: 'Mobile', value: '+1  (604) 555-0101'),
      Text('Your mobile number is your BeaHub ID.', style: sans(12.5, color: C.mut)),
      const Field(label: 'Email', value: D.email),
    ])),
    CardBox(child: VStack(gap: 12, [
      Text('For your specialist', style: sans(17, w: FontWeight.w600)),
      Text('Anything we should know?', style: sans(13, w: FontWeight.w600)),
      Wrap(spacing: 8, runSpacing: 8, children: [
        for (final t in ['None', 'Sensitive scalp', 'Allergies', 'Prefer a quiet visit'])
          Tap(
            onTap: () => s.set(() => s.filter['note'] = t),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
              decoration: BoxDecoration(gradient: note == t ? kOrb : null, color: note == t ? null : C.surf, borderRadius: BorderRadius.circular(999), border: note == t ? null : Border.all(color: C.line)),
              child: Text(t, style: sans(14, w: FontWeight.w600, color: note == t ? Colors.white : C.ink)),
            ),
          ),
      ]),
      const Field(label: 'Notes for your specialist', hint: 'Allergies, preferences, accessibility needs…', lines: 4),
      Text('This is shared with your specialist. Up to 500 characters.', style: sans(12.5, color: C.mut)),
      Row(children: [
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('First visit for this service?', style: sans(14, w: FontWeight.w700)), Text("We'll add 10 minutes for a consultation.", style: sans(12.5, color: C.mut))])),
        Toggle(value: s.tog('first', false), onChanged: (v) => s.set(() => s.toggles['first'] = v)),
      ]),
    ])),
    CardBox(child: VStack(gap: 12, [
      Text('Reminders', style: sans(17, w: FontWeight.w600)),
      for (final (k, t, tag, d) in [('sms', 'SMS', 'Primary', 'Sent 2 hours before your visit'), ('email', 'Email', 'Backup', 'Sent 24 hours before your visit')])
        Row(children: [
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Row(children: [Text(t, style: sans(14, w: FontWeight.w700)), const SizedBox(width: 8), Tag(tag, tone: k == 'sms' ? 'ok' : '', dot: k == 'sms')]), Text(d, style: sans(12.5, color: C.mut))])),
          Toggle(value: s.tog('rem_$k'), onChanged: (v) => s.set(() => s.toggles['rem_$k'] = v)),
        ]),
    ])),
  ]);
}

// ───────────────────────── C25
class _Hold extends StatefulWidget {
  const _Hold();
  @override
  State<_Hold> createState() => _HoldState();
}

class _HoldState extends State<_Hold> {
  int left = 300;
  Timer? t;
  @override
  void initState() {
    super.initState();
    t = Timer.periodic(const Duration(seconds: 1), (_) {
      if (left > 0) setState(() => left--);
    });
  }

  @override
  void dispose() {
    t?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => CardBox(
        child: Row(children: [
          Container(width: 44, height: 44, decoration: BoxDecoration(shape: BoxShape.circle, border: Border.all(color: C.rose, width: 2)), child: const Center(child: Ic('hourglass', size: 20, color: C.rose))),
          const SizedBox(width: 12),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Your time is held', style: sans(15, w: FontWeight.w700)), Text('Confirm before it runs out.', style: sans(13, color: C.mut))])),
          Text('${left ~/ 60}:${(left % 60).toString().padLeft(2, '0')}', style: sans(24, w: FontWeight.w700, color: C.rink)),
        ]),
      );
}

Widget _review(BuildContext c, AppState s) {
  final st = s.staff == 'any' ? 'Any specialist' : D.stf(s.staff).name;
  return VStack([
    _step(4, 'Step 5 of 5', 'Review booking', 'Check the details, then confirm.'),
    const _Hold(),
    ListCard(rows: [
      Li(icon: 'cal', title: 'When', trailing: Row(mainAxisSize: MainAxisSize.min, children: [Text('Sat, ${s.day} Apr · ${s.time ?? '—'}', style: sans(13.5, color: C.mut)), const Ic('right', size: 16, color: C.mut)]), onTap: () => s.go('c23')),
      Li(icon: 'user', title: 'With', trailing: Row(mainAxisSize: MainAxisSize.min, children: [Text(st, style: sans(13.5, color: C.mut)), const Ic('right', size: 16, color: C.mut)]), onTap: () => s.go('c22')),
      Li(icon: 'heart', title: 'For', trailing: Row(mainAxisSize: MainAxisSize.min, children: [Text(s.forWho == 'me' ? 'Sarah Johnson' : 'A guest', style: sans(13.5, color: C.mut)), const Ic('right', size: 16, color: C.mut)]), onTap: () => s.go('c24')),
      Li(icon: 'pin', title: 'Where', trailing: Row(mainAxisSize: MainAxisSize.min, children: [Text(s.salonObj.name, style: sans(13.5, color: C.mut)), const Ic('right', size: 16, color: C.mut)]), onTap: () => s.go('c10')),
    ]),
    CardBox(child: VStack(gap: 12, [
      Text('Offers and points', style: sans(17, w: FontWeight.w600)),
      Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(color: const Color(0xFFFDF5F8), borderRadius: BorderRadius.circular(14), border: Border.all(color: C.rose.withValues(alpha: .4))),
        child: Row(children: [
          const IcTile('ticket', tone: 'rose', size: 38),
          const SizedBox(width: 12),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(s.voucher ?? 'Add a voucher', style: sans(15, w: FontWeight.w700)), Text('3 available for you', style: sans(12.5, color: C.mut))])),
          Btn('Choose', small: true, kind: BtnKind.ghost, onTap: () => s.set(() => s.voucher = s.voucher == null ? 'WELCOME10' : null)),
        ]),
      ),
      Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(borderRadius: BorderRadius.circular(14), border: Border.all(color: C.line)),
        child: Row(children: [
          const IcTile('crown', size: 38),
          const SizedBox(width: 12),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('100 points = \$10 off', style: sans(15, w: FontWeight.w700)), Text('Balance: 1,240 points', style: sans(12.5, color: C.mut))])),
          Toggle(value: s.usePoints, onChanged: (v) => s.set(() => s.usePoints = v)),
        ]),
      ),
      Text('One voucher per booking. Points can be combined with a voucher.', style: sans(12.5, color: C.mut)),
    ])),
    CardBox(child: Row(children: [
      const IcTile('card'),
      const SizedBox(width: 12),
      Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Payment', style: sans(12, color: C.mut)), Text(_payName(s.pay), style: sans(15, w: FontWeight.w700))])),
      Tap(onTap: () => s.go('c25a'), child: Text('Change', style: sans(14, w: FontWeight.w700, color: C.rink))),
    ])),
    Tap(
      onTap: () => s.set(() => s.agree = !s.agree),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Mark(selected: s.agree, square: true, size: 22),
        const SizedBox(width: 10),
        Expanded(child: Text('I agree to the cancellation policy. Free until 24 hours before; later cancellations may incur a fee.', style: sans(14, h: 1.45))),
      ]),
    ),
  ]);
}

String _payName(String k) => switch (k) { 'card' => 'Visa •••• 4242', 'link' => 'Payment link', 'gift' => 'Gift card', _ => 'Pay at the salon' };

// ───────────────────────── C25a
Widget _payMethod(BuildContext c, AppState s) {
  final sub = s.bookSubtotal;
  Widget opt(String k, String t, String d, String icon, {Widget? tag}) => Opt(title: t, sub: d, selected: s.pay == k, trailing: Row(mainAxisSize: MainAxisSize.min, children: [if (tag != null) ...[tag, const SizedBox(width: 8)], IcTile(icon, size: 34)]), onTap: () => s.set(() => s.pay = k));
  return VStack([
    opt('card', 'Visa •••• 4242', 'Credit or debit card', 'card', tag: const Tag('Default')),
    opt('salon', 'Pay at the salon', 'Pay when you arrive, no charge now', 'store'),
    opt('link', 'Payment link', 'A secure Stripe link by text or email', 'mail'),
    opt('gift', 'Gift card', 'Balance \$25.00 · \$110.60 due', 'gift'),
    CardBox(color: const Color(0xFFFDF5F8), onTap: () => s.go('c48'), child: Row(children: [const Orb(size: 30), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Add a new card', style: sans(15, w: FontWeight.w700, color: C.rink)), Text('Visa, Mastercard, Amex or Apple Pay', style: sans(12.5, color: C.mut))])), const Ic('right', size: 18, color: C.mut)])),
    const Note('You are charged in CAD. Tip and surcharges are added at the salon.'),
    CardBox(child: VStack(gap: 8, [
      Eyebrow('Order summary', color: C.gold),
      Row(children: [const IcTile('spark', size: 36), const SizedBox(width: 10), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(s.booked.first.name, style: sans(14.5, w: FontWeight.w700)), Text('${s.bookMinutes} min · Emily R.', style: sans(12.5, color: C.mut))])), Text(money(sub), style: serif(14))]),
      Container(padding: const EdgeInsets.all(10), decoration: BoxDecoration(color: C.surf2, borderRadius: BorderRadius.circular(12)), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Sat, 4 Apr · 10:00 AM', style: sans(13)), Text(s.salonObj.name, style: sans(13, color: C.mut))])),
      PriceRow('Subtotal', money(sub)),
      PriceRow('Tax', money(sub * D.tax)),
      Row(children: [Text('Total ', style: sans(15, w: FontWeight.w700)), Text('CAD', style: sans(11, color: C.mut)), const Spacer(), Text(money(sub * (1 + D.tax)), style: serif(28))]),
      Btn('Use this method', full: true, onTap: s.back),
    ])),
  ]);
}

// ───────────────────────── C26 Confirmed
Widget _confirmed(BuildContext c, AppState s) => VStack([
      Column(children: [
        const Bea('celebrate', done: true, size: 120),
        const SizedBox(height: 8),
        Text('You’re booked, Sarah.', style: sans(24, w: FontWeight.w700)),
        const SizedBox(height: 6),
        Text('We’ve texted the details to ${D.phone}.', textAlign: TextAlign.center, style: sans(15, color: C.mut)),
      ]),
      Btn('Add to calendar', icon: 'cal', full: true, onTap: () => s.toast('Added to calendar', 'Sat, 4 Apr · 10:00 AM', 'cal')),
      Row(children: [Expanded(child: Btn('Share', kind: BtnKind.ghost, icon: 'share', onTap: () => s.toast('Link copied', 'Share it with a friend', 'share'))), const SizedBox(width: 12), Expanded(child: Btn('Done', kind: BtnKind.ghost, onTap: () => s.root('c09')))]),
      CardBox(child: Column(children: [
        Tap(
          onTap: () => s.go('c31'),
          child: Row(children: [
            Photo(D.catPhoto['Color'], square: true, width: 52, height: 52, radius: 12),
            const SizedBox(width: 12),
            Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [const Tag('Confirmed', tone: 'ok', dot: true), const SizedBox(height: 4), Text('Color Treatment', style: sans(19, w: FontWeight.w700)), Text('Booking #BH-20418', style: sans(12.5, color: C.mut))])),
            const Ic('right', size: 18, color: C.mut),
          ]),
        ),
        const Divider(height: 24, color: C.div),
        Li(icon: 'cal', title: 'Sat, 4 Apr · 10:00 – 11:30 AM', sub: 'Date and time'),
        Li(leading: Avatar(D.staff[0].img, size: 40), title: 'Emily R. · Senior Stylist', sub: 'Specialist'),
        Li(icon: 'pin', title: '1188 Robson St, Vancouver', sub: 'BeaHub Downtown', trailing: Btn('Directions', small: true, kind: BtnKind.ghost, onTap: () => s.go('c18'))),
        Li(icon: 'card', title: 'Pay at the salon', sub: 'Payment', trailing: Text(money(s.bookSubtotal * (1 + D.tax)), style: serif(17))),
        const SizedBox(height: 8),
        Row(children: [const Ic('shield', size: 14, color: C.link), const SizedBox(width: 6), Text('Free cancellation until Fri, 3 Apr · 10:00 AM', style: sans(12.5, color: C.mut))]),
        const SizedBox(height: 10),
        Row(children: [Tap(onTap: () => s.go('c29'), child: Text('Reschedule', style: sans(13, w: FontWeight.w700, color: C.rink))), const SizedBox(width: 20), Tap(onTap: () => s.go('c30'), child: Text('Cancel', style: sans(13, w: FontWeight.w600, color: C.mut)))]),
      ])),
      Center(child: Tap(onTap: () => s.go('c21'), child: Row(mainAxisSize: MainAxisSize.min, children: [const Ic('plus', size: 16, color: C.rink), const SizedBox(width: 6), Text('Book another visit', style: sans(14, w: FontWeight.w700, color: C.rink))]))),
    ]);

// ───────────────────────── C29 Reschedule
Widget _reschedule(BuildContext c, AppState s) {
  final day = int.parse(s.t('rs_day', '6'));
  final time = s.t('rs_time', '2:00 PM');
  return VStack([
    DarkHero(img: D.catPhoto['Color'], height: 140, children: [
      Row(children: [Text('CURRENT BOOKING', style: eyebrow(color: Colors.white70)), const SizedBox(width: 8), const GlassTag('Confirmed', dot: true)]),
      const SizedBox(height: 4),
      Text('Sat, 4 Apr · 10:00 AM', style: sans(22, w: FontWeight.w700, color: Colors.white)),
      Text('Color Treatment · Emily R. · Downtown', style: sans(13.5, color: Colors.white70)),
    ]),
    const Note('You can reschedule up to 24 hours before your appointment. The original specialist will be released if you choose a different one.'),
    CardBox(child: VStack(gap: 14, [
      Row(children: [Text('April ', style: serif(22)), Text('2026', style: serif(22, color: C.mut)), const Spacer(), const IconBtn('left', size: 36), const SizedBox(width: 8), const IconBtn('right', size: 36)]),
      _days(s, sel: day, onSel: (v) => s.set(() => s.tab['rs_day'] = '$v')),
      _slots(s, 'Afternoon', 'sun', const ['1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM'], gone: const {'1:00 PM', '1:30 PM'}, sel: time, onSel: (v) => s.set(() => s.tab['rs_time'] = v)),
    ])),
    const Note('Same service, same duration. Times subject to availability.', icon: 'clock'),
    CardBox(child: VStack(gap: 8, [
      Eyebrow('New time', color: C.gold),
      Text('${['', '', '', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'][day]}, $day Apr\n$time', style: sans(20, w: FontWeight.w700, h: 1.25)),
      Text('Color Treatment · Emily R. · 90 min', style: sans(13, color: C.mut)),
      const SizedBox(height: 4),
      Btn('Confirm new time', full: true, onTap: () {
        s.go('c31');
        s.toast('Booking moved', 'Now $day Apr at $time', 'cal');
      }),
      Center(child: Tap(onTap: s.back, child: Padding(padding: const EdgeInsets.all(8), child: Text('Keep current time', style: sans(14, w: FontWeight.w700, color: C.rink))))),
    ])),
  ]);
}

// ───────────────────────── C30 Cancel
Widget _cancel(BuildContext c, AppState s) {
  final why = s.t('why', 'Change of plans');
  return VStack([
    CardBox(child: Row(children: [
      Photo(D.catPhoto['Color'], square: true, width: 64, height: 64, radius: 12),
      const SizedBox(width: 12),
      Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Downtown', color: C.gold), Text('Color Treatment', style: sans(18, w: FontWeight.w700)), Text('Sat, 4 Apr · 10:00 AM', style: sans(13, color: C.mut)), Text('Emily R.', style: sans(13, color: C.mut))])),
    ])),
    Text('Why are you cancelling?', style: sans(14, w: FontWeight.w600)),
    Grid(cols: 2, gap: 8, children: [
      for (final (i, t) in [('cal', 'Change of plans'), ('clock', 'Found another time'), ('heart', 'Feeling unwell'), ('chat', 'Other')])
        Tap(
          onTap: () => s.set(() => s.tab['why'] = t),
          child: Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(16), border: Border.all(color: why == t ? C.ink : C.line, width: why == t ? 1.6 : 1)),
            child: Row(children: [IcTile(i, size: 34), const SizedBox(width: 8), Expanded(child: Text(t, style: sans(13.5, w: FontWeight.w600))), Mark(selected: why == t, size: 20)]),
          ),
        ),
    ]),
    const Field(label: 'Anything else? (optional)', hint: 'Tell the salon what happened.', lines: 3),
    Row(crossAxisAlignment: CrossAxisAlignment.start, children: [const Ic('alert', size: 16, color: C.warn), const SizedBox(width: 8), Expanded(child: Text("Cancelling is final. It's free until 24 hours before; after that the salon may charge a late fee.", style: sans(13, color: C.mut, h: 1.45)))]),
    CardBox(child: VStack(gap: 12, [
      Tap(
        onTap: () => s.go('c29'),
        child: Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(color: C.lsoft, borderRadius: BorderRadius.circular(14)),
          child: Row(children: [const IcTile('cal', size: 36), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Reschedule instead', style: sans(15, w: FontWeight.w700)), Text('Keep Emily and your points', style: sans(12.5, color: C.link))])), const Ic('right', size: 16, color: C.mut)]),
        ),
      ),
      Row(children: [
        Expanded(child: Tap(onTap: s.back, child: Center(child: Text('Keep booking', style: sans(15, w: FontWeight.w700))))),
        Expanded(child: Btn('Cancel visit', kind: BtnKind.danger, onTap: () {
          s.root('c35');
          s.toast('Visit cancelled', 'No fee was charged', 'check');
        })),
      ]),
    ])),
  ]);
}

// ───────────────────────── C31 Booking detail
Widget _detail(BuildContext c, AppState s) {
  Widget act(String icon, String t, String d, String go) => CardBox(
        padding: const EdgeInsets.all(12),
        onTap: () => s.go(go),
        child: Row(children: [IcTile(icon, size: 36), const SizedBox(width: 10), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(14.5, w: FontWeight.w700)), Text(d, style: sans(12, color: C.mut))]))]),
      );
  Widget statusRow(String t, String d, bool done, bool cur, bool last) => IntrinsicHeight(
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Column(children: [
            done ? const Mark(selected: true, size: 22) : Container(width: 22, height: 22, decoration: BoxDecoration(shape: BoxShape.circle, border: Border.all(color: cur ? C.rose : C.line, width: 2))),
            if (!last) Expanded(child: Container(width: 2, color: done ? C.leaf : C.line)),
          ]),
          const SizedBox(width: 12),
          Expanded(child: Padding(padding: const EdgeInsets.only(bottom: 14), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(14.5, w: FontWeight.w700)), Text(d, style: sans(12.5, color: C.mut))]))),
        ]),
      );
  return VStack([
    DarkHero(img: D.catPhoto['Color'], height: 190, children: [
      Row(children: [Text('BOOKING · DOWNTOWN', style: eyebrow(color: Colors.white70)), const Spacer(), const GlassTag('Confirmed', dot: true)]),
      const SizedBox(height: 6),
      Text('Sat, 4 Apr', style: sans(26, w: FontWeight.w700, color: Colors.white)),
      Text('10:00 – 11:30 AM · Color Treatment with Emily R.', style: sans(14, color: Colors.white70)),
      const SizedBox(height: 6),
      Row(children: [const Ic('pin', size: 13, color: Colors.white70), Text(' 1188 Robson St, Vancouver   ', style: sans(13, color: Colors.white70)), const Ic('clock', size: 13, color: Colors.white70), Text(' 90 min', style: sans(13, color: Colors.white70))]),
      const SizedBox(height: 12),
      Row(children: [Btn('Show check-in code', small: true, icon: 'qr', onTap: () => s.go('c32')), const SizedBox(width: 8), IconBtn('nav', dark: true, size: 40, onTap: () => s.go('c18')), const SizedBox(width: 8), IconBtn('cal', dark: true, size: 40, onTap: () => s.toast('Added to calendar', 'Sat, 4 Apr', 'cal'))]),
    ]),
    Grid(cols: 2, gap: 8, children: [act('cal', 'Reschedule', 'Change time', 'c29'), act('x', 'Cancel', 'Free until 24 h', 'c30'), act('receipt', 'Receipt', 'After the visit', 'c33'), act('star', 'Review', 'Rate your visit', 'c34')]),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text('Services', style: sans(17, w: FontWeight.w600)),
      const SizedBox(height: 8),
      const PriceRow('Color Treatment · 90 min', '\$120.00'),
      const PriceRow('Estimated tax', '\$15.60'),
      const Divider(color: C.line),
      const PriceRow('Estimated total', '\$135.60', total: true),
    ])),
    CardBox(child: Row(children: [Avatar(D.staff[0].img, size: 52), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Specialist', color: C.gold), Text('Emily R.', style: sans(16, w: FontWeight.w700)), Text('Senior Stylist · Downtown', style: sans(13, color: C.mut))]))])),
    CardBox(child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [const IcTile('card'), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Payment', color: C.gold), Text('Pay at the salon · \$135.60', style: sans(15, w: FontWeight.w700)), Text('No payment has been taken. Your receipt will be available after the visit.', style: sans(13, color: C.mut, h: 1.4))]))])),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Policy', style: sans(17, w: FontWeight.w600)), const SizedBox(height: 8), Text('Free cancellation until 24 hours before your visit. Late cancellations may incur a fee set by the salon.', style: sans(14, color: C.mut, h: 1.5))])),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text('Status', style: sans(17, w: FontWeight.w600)),
      const SizedBox(height: 12),
      statusRow('Booked', 'Confirmed by the salon', true, false, false),
      statusRow('Confirmed', 'Sat, 4 Apr at 10:00', true, false, false),
      statusRow('Checked in', 'At reception on the day', false, true, false),
      statusRow('Completed', 'Receipt and points arrive', false, false, true),
    ])),
  ]);
}

// ───────────────────────── C32 Check-in
class _CheckIn extends StatefulWidget {
  const _CheckIn();
  @override
  State<_CheckIn> createState() => _CheckInState();
}

class _CheckInState extends State<_CheckIn> {
  int left = 60;
  String code = '5708';
  Timer? t;
  @override
  void initState() {
    super.initState();
    t = Timer.periodic(const Duration(seconds: 1), (_) => setState(() {
          left--;
          if (left <= 0) {
            left = 60;
            code = (1000 + DateTime.now().millisecond * 9 % 9000).toString();
          }
        }));
  }

  @override
  void dispose() {
    t?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    final st = s.t('ci', 'Ready');
    return VStack([
      Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), gradient: const LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0xFF2A1226), Color(0xFF140C12)]), boxShadow: kSh),
        child: Column(children: [
          Row(children: [const Logo(height: 18, white: true), const Spacer(), const GlassTag('Check-in open', dot: true)]),
          const SizedBox(height: 12),
          SizedBox(
            width: 170,
            height: 170,
            child: Stack(alignment: Alignment.center, children: [
              SizedBox(width: 170, height: 170, child: CircularProgressIndicator(value: left / 60, strokeWidth: 3, color: const Color(0xFFE9C988), backgroundColor: Colors.white12)),
              Column(mainAxisSize: MainAxisSize.min, children: [Text(code, style: serif(54, color: Colors.white, h: 1, ls: 2)), Text('refreshes in ${left}s', style: sans(12, color: Colors.white60))]),
            ]),
          ),
          const SizedBox(height: 12),
          Text('One-time code · refreshes every 60 seconds', style: sans(13, color: Colors.white70)),
          const SizedBox(height: 12),
          Btn("I'm at reception", small: true, icon: 'check', onTap: () => s.toast('Checked in', 'Emily will be with you shortly', 'check')),
          const SizedBox(height: 16),
          const Divider(color: Colors.white12),
          Row(children: [
            for (final (k, v) in [('GUEST', 'Sarah Johnson'), ('TIME', '10:00 AM'), ('WITH', 'Emily R.')])
              Expanded(child: Column(children: [Text(k, style: eyebrow(color: Colors.white54).copyWith(fontSize: 10)), const SizedBox(height: 2), Text(v, style: sans(13, w: FontWeight.w700, color: Colors.white))])),
          ]),
        ]),
      ),
      ListCard(rows: [
        const Li(icon: 'cal', title: 'Sat, 4 Apr · 10:00 – 11:30 AM', sub: 'Color Treatment'),
        Li(icon: 'pin', title: '1188 Robson St, Vancouver', sub: 'BeaHub Downtown', trailing: Btn('Directions', small: true, kind: BtnKind.ghost, onTap: () => s.go('c18'))),
      ]),
      const Note('Turn up your brightness for a faster scan. Each code works once.', icon: 'sun'),
      CardBox(color: C.surf2, border: false, child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Check-in states (preview)', style: sans(13, w: FontWeight.w700)), const SizedBox(height: 10), Seg(const ['Ready', 'Checked in', 'Expired', 'Too early'], value: st, onSel: (v) => s.set(() => s.tab['ci'] = v))])),
      Btn('Back to booking', kind: BtnKind.ghost, full: true, onTap: () => s.go('c31')),
    ]);
  }
}

// ───────────────────────── C33 Receipt
Widget _receipt(BuildContext c, AppState s) {
  Widget kv(String k, String v, {Color? col, bool bold = false}) => Padding(padding: const EdgeInsets.symmetric(vertical: 4), child: Row(children: [Text(k, style: sans(14, color: C.mut)), const Spacer(), Text(v, style: sans(14, w: bold ? FontWeight.w700 : FontWeight.w500, color: col ?? C.ink))]));
  return VStack([
    Container(
      padding: const EdgeInsets.fromLTRB(20, 24, 20, 24),
      decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(R.card), boxShadow: kLift),
      child: Column(children: [
        const Logo(height: 30),
        const SizedBox(height: 8),
        Text('Downtown · 1188 Robson St, Vancouver\n(604) 555-0101', textAlign: TextAlign.center, style: sans(12.5, color: C.mut)),
        const SizedBox(height: 8),
        const Tag('Paid', tone: 'ok', dot: true),
        const Divider(height: 32, color: C.div),
        Text('Receipt no.', style: sans(12, color: C.mut)),
        Text('RCP-2026-0481', style: const TextStyle(fontFamily: 'monospace', fontSize: 20, fontWeight: FontWeight.w700, letterSpacing: 1)),
        Text('Sat, 4 Apr 2026 · 11:34 AM', style: sans(12, color: C.mut)),
        const SizedBox(height: 16),
        kv('Customer', 'Sarah Johnson', bold: true),
        kv('Phone', D.phone, bold: true),
        kv('Specialist', 'Emily R.', bold: true),
        const Divider(height: 24, color: C.div),
        kv('Color Treatment · 90 min', '\$120.00'),
        kv('Voucher WELCOME10', '–\$12.00', col: C.link),
        kv('Tax (13%)', '\$14.04'),
        kv('Tip', '\$10.00'),
        const Divider(height: 24, color: C.div),
        Row(children: [Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Total paid', style: sans(16, w: FontWeight.w700)), Text('CAD · Visa •••• 4242', style: sans(12, color: C.mut))]), const Spacer(), Text('\$132.04', style: sans(26, w: FontWeight.w700))]),
        const SizedBox(height: 24),
        Text('RCP-2026-0481', style: const TextStyle(fontFamily: 'monospace', fontSize: 11, letterSpacing: 2, color: C.mut)),
        const SizedBox(height: 12),
        Text('Thank you for visiting BeaHub.', style: sans(16, w: FontWeight.w700)),
        Text('Stored snapshot · America/Vancouver · tax is never recalculated', textAlign: TextAlign.center, style: sans(11.5, color: C.mut)),
      ]),
    ),
    Grid(cols: 2, gap: 8, children: [
      Btn('Download PDF', small: true, icon: 'download', onTap: () => s.toast('Receipt saved', 'RCP-2026-0481.pdf', 'download')),
      Btn('Email PDF', small: true, kind: BtnKind.ghost, icon: 'mail', onTap: () => s.toast('Receipt sent', D.email, 'mail')),
      Btn('Write a review', small: true, kind: BtnKind.ghost, icon: 'star', onTap: () => s.go('c34')),
      Btn('All payments', small: true, kind: BtnKind.ghost, icon: 'receipt', onTap: () => s.go('c49')),
    ]),
  ]);
}

// ───────────────────────── C34 Write review
Widget _writeReview(BuildContext c, AppState s) {
  final r = s.rating['visit'] ?? 0;
  final tags = s.filter['rv'] ?? '';
  return VStack([
    DarkHero(img: D.catPhoto['Color'], height: 130, children: [
      Text('YOUR VISIT · 4 APR 2026', style: eyebrow(color: Colors.white70)),
      const SizedBox(height: 4),
      Text('How was your visit?', style: sans(22, w: FontWeight.w700, color: Colors.white)),
      Text('Color Treatment with Emily R. · Downtown', style: sans(13.5, color: Colors.white70)),
    ]),
    CardBox(child: VStack(gap: 12, [
      Text('Your rating', style: sans(14, w: FontWeight.w700)),
      Row(children: [
        for (var i = 1; i <= 5; i++) Tap(onTap: () => s.set(() => s.rating['visit'] = i), child: Padding(padding: const EdgeInsets.only(right: 8), child: Ic(i <= r ? 'starf' : 'star', size: 34, color: i <= r ? const Color(0xFFE8A93B) : const Color(0xFFD5CFD3)))),
      ]),
      Text(r == 0 ? 'Choose a rating to post.' : ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'][r], style: sans(13, color: C.mut)),
      Text('What stood out?', style: sans(14, w: FontWeight.w700)),
      Wrap(spacing: 8, runSpacing: 8, children: [
        for (final t in ['Great service', 'On time', 'Friendly', 'Clean', 'Good value'])
          Tap(
            onTap: () => s.set(() => s.filter['rv'] = tags.contains(t) ? tags.replaceAll('$t|', '') : '$tags$t|'),
            child: Container(padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9), decoration: BoxDecoration(gradient: tags.contains(t) ? kOrb : null, color: tags.contains(t) ? null : C.surf, borderRadius: BorderRadius.circular(999), border: tags.contains(t) ? null : Border.all(color: C.line)), child: Text(t, style: sans(14, w: FontWeight.w600, color: tags.contains(t) ? Colors.white : C.ink))),
          ),
      ]),
      const Field(label: 'Tell us more (optional)', hint: 'What did you love? What could be better?', lines: 4),
      Text('Up to 500 characters. Reviews are public with your first name and last initial.', style: sans(12.5, color: C.mut)),
      Row(children: [Text('Add photos', style: sans(14, w: FontWeight.w700)), Text(' · up to 3', style: sans(12, color: C.mut))]),
      Row(children: [
        for (var i = 0; i < 3; i++) ...[
          Expanded(
            child: AspectRatio(
              aspectRatio: 1,
              child: Container(
                decoration: BoxDecoration(color: const Color(0xFFFFF7FA), borderRadius: BorderRadius.circular(16), border: Border.all(color: C.rose.withValues(alpha: .5), width: 1.4)),
                child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [Container(width: 40, height: 40, decoration: const BoxDecoration(color: C.rsoft, shape: BoxShape.circle), child: const Center(child: Ic('camera', size: 20, color: C.rink))), const SizedBox(height: 6), Text(i == 0 ? 'Add photo' : 'Add', style: sans(12.5, w: FontWeight.w700, color: C.rink))]),
              ),
            ),
          ),
          if (i < 2) const SizedBox(width: 8),
        ]
      ]),
    ])),
    const Note('You can edit or delete your review within 24 hours of posting.'),
    CardBox(child: VStack(gap: 12, [
      Row(children: [Avatar(D.staff[0].img, size: 40), const SizedBox(width: 10), Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Your review for', style: sans(12, color: C.mut)), Text('Emily R. · Senior Stylist', style: sans(14.5, w: FontWeight.w700))])]),
      Btn('Post review', full: true, disabled: r == 0, onTap: () {
        s.go('c31');
        s.toast('Review posted', 'Thanks for helping others choose', 'star');
      }),
      if (r == 0) Center(child: Row(mainAxisSize: MainAxisSize.min, children: [const Ic('star', size: 13, color: C.link), const SizedBox(width: 4), Text('Tap a star rating above to post', style: sans(12, color: C.mut))])),
    ])),
  ]);
}
