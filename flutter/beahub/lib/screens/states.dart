// C69–C75 · States & system: offline, error, salon closed, permission, loading & empty, success & toast, toasts.
import 'package:flutter/material.dart';
import '../core/data.dart';
import '../core/shell.dart';
import '../core/state.dart';
import '../core/tokens.dart';
import '../core/ui.dart';

const _g = 'States & system';

void registerStates() => register([
      ScreenDef('c69', _g, 'Offline', nav: 'home', crumb: 'Offline', title: 'Home', body: _offline),
      ScreenDef('c70', _g, 'Error', nav: 'home', title: 'Something went wrong', body: _error),
      ScreenDef('c71', _g, 'Salon closed', nav: 'home', title: 'Waterfront', body: _closed),
      ScreenDef('c72', _g, 'Permission', bare: true, body: _permission),
      ScreenDef('c73', _g, 'Loading & empty', nav: 'home', title: 'Loading & empty', body: _loading),
      ScreenDef('c74', _g, 'Success & toast', nav: 'home', title: 'Success & toast', body: _success),
      ScreenDef('c75', _g, 'Toasts', nav: 'home', title: 'Toasts', body: _toasts),
    ]);

/// Bea, the mascot, in a soft pink circle (optionally with a green check badge).
class Bea extends StatelessWidget {
  const Bea(this.pose, {super.key, this.size = 110, this.done = false});
  final String pose;
  final double size;
  final bool done;
  @override
  Widget build(BuildContext context) => SizedBox(
        width: size + 8,
        height: size + 8,
        child: Stack(children: [
          Container(
            width: size,
            height: size,
            margin: const EdgeInsets.all(4),
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              gradient: const RadialGradient(colors: [Color(0xFFFFF6FA), Color(0xFFF7DCE8)]),
              border: Border.all(color: Colors.white, width: 4),
              boxShadow: const [BoxShadow(color: Color(0x40B4245F), blurRadius: 24, spreadRadius: -8, offset: Offset(0, 10))],
            ),
            clipBehavior: Clip.antiAlias,
            child: Image.asset('assets/img/$pose-bust.webp', fit: BoxFit.cover),
          ),
          if (done) Positioned(right: 2, bottom: 6, child: Container(decoration: BoxDecoration(shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 3)), child: Orb(icon: 'check', size: size * .3))),
        ]),
      );
}

Widget _stateCard(BuildContext c, String pose, String t, String d, List<Widget> extra) => Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 460),
        child: Padding(
          padding: EdgeInsets.only(top: Device.tablet(c) ? 40 : 60),
          child: VStack(cross: CrossAxisAlignment.center, gap: 12, [
            Bea(pose, size: 96),
            const SizedBox(height: 4),
            Text(t, textAlign: TextAlign.center, style: sans(22, w: FontWeight.w700)),
            Text(d, textAlign: TextAlign.center, style: sans(14.5, color: C.mut, h: 1.45)),
            const SizedBox(height: 4),
            ...extra,
          ]),
        ),
      ),
    );

// ───────────────────────── C69 Offline
Widget _offline(BuildContext c, AppState s) {
  final tablet = Device.tablet(c);
  final bar = Container(
    padding: const EdgeInsets.fromLTRB(16, 12, 12, 12),
    decoration: BoxDecoration(color: Colors.white.withValues(alpha: .8), borderRadius: BorderRadius.circular(20), border: Border.all(color: C.line), boxShadow: kLift),
    child: Row(children: [
      Stack(clipBehavior: Clip.none, children: [
        Container(width: 40, height: 40, decoration: const BoxDecoration(color: Color(0xFFF1ECEF), shape: BoxShape.circle), child: const Center(child: Ic('wifioff', size: 20, color: Color(0xFF6B5D68)))),
        Positioned(right: 0, top: 0, child: Container(width: 10, height: 10, decoration: BoxDecoration(color: const Color(0xFFE0A13A), shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 2)))),
      ]),
      const SizedBox(width: 12),
      Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text("You're offline", style: sans(15, w: FontWeight.w700)), Text('Saved on this phone · 9:38 AM', style: sans(12.5, color: C.mut))])),
      Tap(
        onTap: () {
          s.root('c09');
          s.toast('Back online', 'Everything is synced', 'wifi');
        },
        child: Container(height: 36, padding: const EdgeInsets.symmetric(horizontal: 14), decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(999), border: Border.all(color: C.line)), child: Row(mainAxisSize: MainAxisSize.min, children: [const Ic('refresh', size: 16), if (tablet) ...[const SizedBox(width: 6), Text('Retry', style: sans(13.5, w: FontWeight.w600))]])),
      ),
    ]),
  );
  final avail = VStack(gap: 12, [
    Eyebrow('Available offline', icon: 'check', color: C.link),
    CardBox(child: VStack(gap: 16, [
      Row(children: [
        const DateBlock(4, 'APR'),
        const SizedBox(width: 16),
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Next appointment'), const SizedBox(height: 2), Text('Color Treatment', style: serif(20, w: FontWeight.w500)), Text('Emily R. · Sat 10:00–11:30', style: sans(13.5, color: C.mut)), Text('Downtown · 1188 Robson St', style: sans(13.5, color: C.mut))])),
      ]),
      Tap(onTap: () => s.go('c32'), child: Container(padding: const EdgeInsets.all(12), decoration: BoxDecoration(color: const Color(0xFFF7F2EE), borderRadius: BorderRadius.circular(16)), child: Row(children: [const Ic('qr', size: 18, color: C.rose), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Check-in pass', style: sans(14.5, w: FontWeight.w600)), Text('Works without signal', style: sans(12.5, color: C.mut))])), const Ic('right', size: 16, color: C.mut)]))),
    ])),
    CardBox(
      onTap: () {
        s.curVoucher = 'WELCOME10';
        s.go('c55');
      },
      child: Row(children: [
        Container(width: 64, height: 64, decoration: BoxDecoration(borderRadius: BorderRadius.circular(16), image: const DecorationImage(image: AssetImage('assets/img/rewards-silk.jpg'), fit: BoxFit.cover)), child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [Text('10%', style: serif(22, color: const Color(0xFF24160E), h: 1)), Text('OFF', style: sans(9.5, w: FontWeight.w700, color: const Color(0xFF5A4126), ls: 1.5))])),
        const SizedBox(width: 16),
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('WELCOME10', style: sans(15, w: FontWeight.w700, ls: 1.2)), Text('Show it at reception', style: sans(13, color: C.mut))])),
        const Ic('right', size: 16, color: C.mut),
      ]),
    ),
  ]);
  final paused = VStack(gap: 12, [
    Eyebrow('Back when you reconnect', icon: 'wifioff'),
    CardBox(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
      child: Column(children: [
        for (final (i, t) in [('cal', 'New bookings'), ('bag', 'Shop & checkout'), ('crown', 'Redeem rewards'), ('star', 'Reviews')]) ...[
          if (t != 'New bookings') const Divider(height: 1, indent: 44, color: C.div),
          Padding(padding: const EdgeInsets.symmetric(vertical: 12), child: Row(children: [Container(width: 32, height: 32, decoration: BoxDecoration(color: C.surf2, borderRadius: BorderRadius.circular(10)), child: Center(child: Ic(i, size: 18, color: C.mut))), const SizedBox(width: 12), Expanded(child: Text(t, style: sans(14.5, w: FontWeight.w600, color: C.ink.withValues(alpha: .7)))), const Tag('Paused')])),
        ],
      ]),
    ),
    Row(crossAxisAlignment: CrossAxisAlignment.start, children: [const Ic('shield', size: 14, color: C.mut), const SizedBox(width: 8), Expanded(child: Text("Payments are never retried on their own — nothing is charged until you're back online.", style: sans(12.5, color: C.mut, h: 1.5)))]),
  ]);
  return VStack(gap: 24, [
    bar,
    Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Good morning, Sarah', style: serif(tablet ? 40 : 30, h: 1.1)), const SizedBox(height: 4), Text('Everything you need for Saturday is saved on this phone.', style: sans(15, color: C.mut))]),
    if (tablet) Row(crossAxisAlignment: CrossAxisAlignment.start, children: [Expanded(child: avail), const SizedBox(width: 24), Expanded(child: paused)]) else ...[avail, paused],
  ]);
}

// ───────────────────────── C70 / C71
Widget _error(BuildContext c, AppState s) => _stateCard(c, 'confused', 'Something went wrong', 'Try again. If it keeps happening, contact support.', [
      Text('Error code E-204', style: sans(12.5, w: FontWeight.w700)),
      Row(mainAxisSize: MainAxisSize.min, children: [Btn('Try again', icon: 'refresh', onTap: () => s.root('c09')), const SizedBox(width: 8), Btn('Contact support', kind: BtnKind.ghost, onTap: () => s.go('c66'))]),
      Text('No technical details are shown. Your data is safe.', style: sans(12, color: C.mut)),
    ]);

Widget _closed(BuildContext c, AppState s) => _stateCard(c, 'sleepy', 'Closed right now', 'Waterfront opens tomorrow at 9:00 AM. You can still book for a future date.', [
      CardBox(child: Column(children: [for (final h in D.hours) PriceRow(h[0], h[1])])),
      Row(mainAxisSize: MainAxisSize.min, children: [Btn('Book for later', onTap: () => s.go('c23')), const SizedBox(width: 8), Btn('Switch location', kind: BtnKind.ghost, onTap: () => s.go('c10'))]),
    ]);

// ───────────────────────── C72 Permission
Widget _permission(BuildContext c, AppState s) {
  final mq = MediaQuery.of(c);
  Widget notif(String t, String d, String at, {bool back = false}) => Container(
        margin: EdgeInsets.symmetric(horizontal: back ? 18 : 0),
        padding: const EdgeInsets.all(10),
        decoration: BoxDecoration(color: Colors.white.withValues(alpha: back ? .7 : 1), borderRadius: BorderRadius.circular(16), boxShadow: kSh),
        child: Row(children: [
          Container(width: 30, height: 30, decoration: BoxDecoration(color: C.rose, borderRadius: BorderRadius.circular(8)), child: const Center(child: Ic('bag', size: 16, color: Colors.white))),
          const SizedBox(width: 10),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(13, w: FontWeight.w700)), Text(d, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(12, color: C.mut))])),
          Text(at, style: sans(11, color: C.mut)),
        ]),
      );
  return Container(
    decoration: const BoxDecoration(gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0xFF8B7B86), Color(0xFF5A3F55), Color(0xFF2A1027)])),
    child: Stack(children: [
      Positioned(right: 16, top: mq.padding.top + 8, child: IconBtn('x', dark: true, size: 40, onTap: () => s.root('c09'))),
      Align(
        alignment: Alignment.bottomCenter,
        child: Container(
          constraints: const BoxConstraints(maxWidth: 440),
          margin: EdgeInsets.fromLTRB(16, 0, 16, 16 + mq.padding.bottom),
          padding: const EdgeInsets.fromLTRB(20, 20, 20, 20),
          decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(32), boxShadow: kSh2),
          child: VStack(gap: 12, [
            Stack(children: [Padding(padding: const EdgeInsets.only(top: 0), child: notif('Order ready', 'Silk Repair Shampoo is waiting at Downtown.', '2h', back: true)), Padding(padding: const EdgeInsets.only(top: 22), child: notif('See you tomorrow, Sarah', 'Color Treatment with Emily R. · 10:00 AM', 'now'))]),
            Center(child: Wrap(crossAxisAlignment: WrapCrossAlignment.center, spacing: 8, children: [Text('NOTIFICATIONS · REMINDERS AND UPDATES', textAlign: TextAlign.center, style: eyebrow(color: C.link).copyWith(fontSize: 10)), const Tag('Suggested', tone: 'ok', dot: true)])),
            Text('Never miss a visit', textAlign: TextAlign.center, style: sans(24, w: FontWeight.w700)),
            Text("Get appointment reminders, order updates and reward alerts. We'll only send what matters.", textAlign: TextAlign.center, style: sans(14, color: C.mut, h: 1.45)),
            const Li(icon: 'cal', title: 'Appointment reminders', sub: 'A day before and two hours before'),
            const Li(icon: 'bag', title: 'Order updates', sub: 'When your products are ready'),
            const Li(icon: 'crown', title: 'Rewards', sub: 'When you unlock a voucher'),
            Btn('Allow notifications', full: true, onTap: () {
              s.root('c09');
              s.toast('Notifications on', "We'll remind you before every visit", 'bell');
            }),
            Center(child: Tap(onTap: () => s.root('c09'), child: Text('Not now', style: sans(15, w: FontWeight.w700)))),
            Text("You can change this anytime in Profile › Notifications. If you decline, we'll show a shortcut to settings instead of asking again.", textAlign: TextAlign.center, style: sans(12, color: C.mut, h: 1.4)),
          ]),
        ),
      ),
    ]),
  );
}

// ───────────────────────── C73 Loading & empty
class _Sk extends StatefulWidget {
  const _Sk({this.h = 14, this.w, this.r = 8});
  final double h, r;
  final double? w;
  @override
  State<_Sk> createState() => _SkState();
}

class _SkState extends State<_Sk> with SingleTickerProviderStateMixin {
  late final AnimationController a = AnimationController(vsync: this, duration: const Duration(milliseconds: 1400))..repeat();
  @override
  void dispose() {
    a.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AnimatedBuilder(
        animation: a,
        builder: (_, __) => Container(
          height: widget.h,
          width: widget.w,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(widget.r),
            gradient: LinearGradient(begin: Alignment(-1 + a.value * 3 - 1, 0), end: Alignment(a.value * 3 - 1, 0), colors: const [Color(0xFFEDEAEC), Color(0xFFF7F5F6), Color(0xFFEDEAEC)]),
          ),
        ),
      );
}

Widget _loading(BuildContext c, AppState s) => VStack([
      Eyebrow('Content loading', color: C.gold),
      Grid(cols: Device.tablet(c) ? 3 : 1, gap: 12, children: [for (var i = 0; i < 3; i++) CardBox(child: VStack(gap: 10, cross: CrossAxisAlignment.start, [const _Sk(h: 120, r: 12), const _Sk(h: 16, w: 160), const _Sk(h: 12, w: 100)]))]),
      Eyebrow('Empty state', color: C.gold),
      CardBox(child: VStack(gap: 10, cross: CrossAxisAlignment.center, [const Bea('sleepy', size: 88), Text('No upcoming visits', style: sans(17, w: FontWeight.w700)), Text('Book your next appointment and it will appear here.', textAlign: TextAlign.center, style: sans(14, color: C.mut)), Btn('Book now', onTap: () => s.go('c21'))])),
      Eyebrow('Button loading', color: C.gold),
      CardBox(child: VStack(gap: 12, [const Btn('Booking…', full: true, disabled: true), Btn('Try a loading button', full: true, kind: BtnKind.ghost, onTap: () => s.toast('Done', 'Loaded in 1.2s'))])),
      Eyebrow('Loading rows', color: C.gold),
      CardBox(child: VStack(gap: 14, [for (var i = 0; i < 3; i++) const Row(children: [_Sk(h: 44, w: 44, r: 14), SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [_Sk(h: 14, w: 180), SizedBox(height: 8), _Sk(h: 12, w: 100)]))])])),
    ]);

// ───────────────────────── C74 / C75
Widget _success(BuildContext c, AppState s) => VStack([
      Text('Success patterns', style: sans(22, w: FontWeight.w700)),
      Text('One clear next step, a quiet check and a short confirmation. Errors appear inline when you need to fix something, not as toasts.', style: sans(15, color: C.mut, h: 1.5)),
      Eyebrow('Toasts · tap to preview', color: C.gold),
      for (final (i, t, d) in [('store', 'Salon changed', 'Downtown is now your salon.'), ('tag', 'Voucher applied', 'WELCOME10 · 10% off'), ('cal', 'Booking moved', 'Sat, 4 Apr · 2:00 PM'), ('star', 'Review posted', 'Thank you for your feedback.')])
        CardBox(padding: const EdgeInsets.all(12), onTap: () => s.toast(t, d, i), child: Row(children: [IcTile(i, size: 38), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(14.5, w: FontWeight.w700)), Text(d, style: sans(12.5, color: C.mut))])), const Ic('bolt', size: 18, color: C.mut)])),
      Eyebrow('Success screen', color: C.gold),
      CardBox(child: VStack(gap: 10, cross: CrossAxisAlignment.center, [const SizedBox(height: 8), const Bea('celebrate', done: true, size: 120), Text('Reward unlocked', style: sans(19, w: FontWeight.w700)), Text('A voucher is in your wallet.', style: sans(14, color: C.mut)), Btn('View', onTap: () => s.go('c54')), Btn('Replay animation', small: true, kind: BtnKind.ghost, onTap: () => s.toast('Reward unlocked', 'A voucher is in your wallet.', 'gift'))])),
    ]);

Widget _toastSpec(String tone, String icon, String t, [String? d, String? action]) {
  final col = switch (tone) { 'ok' => C.leaf, 'warn' => const Color(0xFFE0A13A), 'bad' => const Color(0xFFE5675F), _ => C.rose };
  return Container(
    padding: const EdgeInsets.all(12),
    decoration: BoxDecoration(color: C.ink.withValues(alpha: .92), borderRadius: BorderRadius.circular(18)),
    child: Row(children: [
      Container(width: 32, height: 32, decoration: BoxDecoration(color: col.withValues(alpha: .18), shape: BoxShape.circle), child: Center(child: Ic(icon, size: 16, color: col))),
      const SizedBox(width: 12),
      Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, maxLines: 2, style: sans(13.5, w: FontWeight.w700, color: Colors.white)), if (d != null) Text(d, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(12, color: Colors.white60))])),
      if (action != null) Text(action, style: sans(13, w: FontWeight.w700, color: const Color(0xFFF2B6CF))),
    ]),
  );
}

Widget _toasts(BuildContext c, AppState s) {
  final tones = [
    ('rose', 'Info', 'store', 'Salon changed', 'Downtown is now your salon.', 'Something changed that the customer asked for: salon, language, default address.'),
    ('ok', 'Success', 'check', 'Booking confirmed', 'Sat, 4 Apr · 10:00 AM', 'An action finished: saved, posted, booked, added, copied.'),
    ('warn', 'Warning', 'alert', 'Choose another default first', 'Your default address cannot be deleted', 'The action was blocked and nothing changed; say why in one line.'),
    ('bad', 'Deleted', 'trash', 'Address deleted', 'Work', 'Something was removed after the customer confirmed it.'),
  ];
  Widget card(String tagTone, String name, Widget spec, String use, {VoidCallback? preview}) => CardBox(child: VStack(gap: 12, [
        Row(children: [Tag(name, tone: tagTone, dot: tagTone.isNotEmpty), const Spacer(), if (preview != null) Btn('Preview', small: true, kind: BtnKind.ghost, icon: 'eye', onTap: preview)]),
        Container(padding: const EdgeInsets.all(14), decoration: BoxDecoration(color: C.surf2, borderRadius: BorderRadius.circular(14)), child: spec),
        Text(use, style: sans(13, color: C.mut, h: 1.45)),
      ]));
  final cols = Device.tablet(c) ? 2 : 1;
  return VStack([
    Text('Four tones', style: sans(19, w: FontWeight.w700)),
    Text('The capsule is always the same neutral dark; only the small icon carries the status colour.', style: sans(14, color: C.mut)),
    Grid(cols: cols, gap: 12, children: [for (final (tone, name, icn, t, d, use) in tones) card(tone == 'rose' ? 'rose' : tone, name, _toastSpec(tone, icn, t, d), use, preview: () => s.toast(t, d, icn))]),
    Text('Variants', style: sans(19, w: FontWeight.w700)),
    Grid(cols: cols, gap: 12, children: [
      card('', 'Title only', _toastSpec('ok', 'copy', 'Address copied'), 'When the title already says everything.'),
      card('', 'Title + detail', _toastSpec('rose', 'tag', 'Voucher applied', 'WELCOME10 · 10% off'), 'The detail names what changed. One line, cut with an ellipsis if longer.'),
      card('', 'With action', _toastSpec('bad', 'trash', 'Address deleted', 'Work', 'Undo'), 'Only for a quick reversible step. The action is one short word.'),
      card('', 'Long text', _toastSpec('warn', 'alert', 'Choose another default first', 'Set Work as default, then delete Home from your saved addresses'), 'Title wraps at most to two lines; the detail stays on one line.'),
    ]),
  ]);
}
