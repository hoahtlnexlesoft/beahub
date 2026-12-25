// C60–C68b · Profile, personal info, verify, notifications, security, language, help, about, delete account.
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import '../core/cards.dart';
import '../core/data.dart';
import '../core/shell.dart';
import '../core/state.dart';
import '../core/tokens.dart';
import '../core/ui.dart';
import 'states.dart' show Bea;

const _g = 'Profile';

void registerProfile() => register([
      ScreenDef('c60', _g, 'Profile', nav: 'profile', title: 'Profile', body: _profile),
      ScreenDef('c61', _g, 'Personal info', title: 'Personal info', body: _personal),
      ScreenDef('c62', _g, 'Verify contact', title: 'Verify contact', body: _verify),
      ScreenDef('c63', _g, 'Notifications settings', title: 'Notifications', body: _notif),
      ScreenDef('c64', _g, 'Security', title: 'Security', body: _security),
      ScreenDef('c65', _g, 'Language & region', title: 'Language & region', body: _lang),
      ScreenDef('c66', _g, 'Help & support', title: 'Help & support', body: _help),
      ScreenDef('c67', _g, 'About & legal', title: 'About & legal', body: _about),
      ScreenDef('c68', _g, 'Delete account', title: 'Security', body: _security, sheet: (c, s) => _deleteSheet(c, s, false)),
      ScreenDef('c68b', _g, "Delete account · can't delete", title: 'Security', body: _security, sheet: (c, s) => _deleteSheet(c, s, true)),
    ]);

// ───────────────────────── C60
Widget _profile(BuildContext c, AppState s) {
  final tablet = Device.tablet(c);
  Widget stat(String icon, String k, String v, String go) => CardBox(
        padding: const EdgeInsets.all(12),
        onTap: () => s.go(go),
        child: Row(children: [
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow(k, icon: icon), const SizedBox(height: 6), Text(v, style: sans(22, w: FontWeight.w700))])),
          Container(width: 28, height: 28, decoration: BoxDecoration(color: C.surf2, shape: BoxShape.circle), child: const Center(child: Ic('right', size: 14))),
        ]),
      );
  final member = Container(
    decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), boxShadow: kSh, color: C.night),
    clipBehavior: Clip.antiAlias,
    child: Stack(children: [
      const Positioned.fill(child: Photo('photo-1633681926035-ec1ac984418a')),
      const Positioned.fill(child: DecoratedBox(decoration: BoxDecoration(gradient: LinearGradient(colors: [Color(0xF22A1027), Color(0xB32A1027)])))),
      Padding(
        padding: const EdgeInsets.all(16),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [const Ic('crown', size: 14, color: Color(0xFFE9C988)), const SizedBox(width: 6), Text('GOLD MEMBER · SINCE ${D.since.toUpperCase()}', style: eyebrow(color: const Color(0xFFE9C988)).copyWith(fontSize: 10.5)), const Spacer(), const Ic('sliders', size: 18, color: Colors.white70)]),
          const SizedBox(height: 14),
          Row(children: [
            Container(width: 56, height: 56, decoration: BoxDecoration(shape: BoxShape.circle, color: const Color(0xFFFBF3E6), border: Border.all(color: const Color(0xFFD6B08A), width: 2)), child: Center(child: Text('SJ', style: serif(22, color: const Color(0xFF7A5A1E))))),
            const SizedBox(width: 12),
            Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('${D.userFirst} ${D.userLast}', style: sans(22, w: FontWeight.w700, color: Colors.white)), Text('${D.phone} · ${D.email}', maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(13, color: Colors.white70))])),
          ]),
          const SizedBox(height: 14),
          Row(children: [Btn('Edit profile', small: true, kind: BtnKind.lite, icon: 'edit', onTap: () => s.go('c61')), const SizedBox(width: 8), Btn('Rewards', small: true, kind: BtnKind.lite, icon: 'crown', onTap: () => s.root('c50'))]),
        ]),
      ),
    ]),
  );
  final code = Container(
    padding: const EdgeInsets.all(16),
    decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), image: const DecorationImage(image: AssetImage('assets/img/rewards-silk.jpg'), fit: BoxFit.cover), boxShadow: kLift),
    child: Column(children: [
      Text('CUSTOMER CODE', style: eyebrow(color: const Color(0xFF5A4126))),
      const SizedBox(height: 10),
      SizedBox(width: 150, height: 40, child: CustomPaint(painter: _Bars())),
      const SizedBox(height: 6),
      Text('BH 8842 1170', style: serif(24, color: const Color(0xFF24160E), ls: 1)),
      Row(mainAxisAlignment: MainAxisAlignment.center, children: [const Ic('eye', size: 14, color: Color(0xFF5E4A38)), const SizedBox(width: 6), Text('Show at reception to check in', style: sans(12.5, color: const Color(0xFF5E4A38)))]),
    ]),
  );
  return VStack([
    if (tablet) Row(crossAxisAlignment: CrossAxisAlignment.start, children: [Expanded(child: member), const SizedBox(width: 24), Expanded(child: code)]) else ...[member, code],
    Grid(cols: tablet ? 4 : 2, gap: 8, children: [stat('star', 'Points', _n(D.points), 'c56'), stat('cal', 'Bookings', '04', 'c35'), stat('ticket', 'Vouchers', '03', 'c54'), stat('receipt', 'Total spent', '\$${D.spent}', 'c49')]),
    SecHead('Account'),
    ListCard(rows: [
      Li(icon: 'user', title: 'Personal info', sub: 'Name, email, phone, birthday', onTap: () => s.go('c61')),
      Li(icon: 'pin', title: 'Addresses', sub: 'Delivery addresses', onTap: () => s.go('c47')),
      Li(icon: 'card', title: 'Payment methods', sub: 'Visa ending 4242', onTap: () => s.go('c48')),
    ]),
    SecHead('Activity'),
    ListCard(rows: [
      Li(icon: 'cal', title: 'Appointments', sub: 'Active and history', onTap: () => s.root('c35')),
      Li(icon: 'bag', title: 'Orders', sub: 'Shop orders and refunds', onTap: () => s.go('c43')),
      Li(icon: 'crown', title: 'Rewards', sub: '1,240 points · 3 vouchers', onTap: () => s.root('c50')),
      Li(icon: 'gift', title: 'Gift cards', sub: '2 active cards', onTap: () => s.go('c57')),
      Li(icon: 'receipt', title: 'Payments & receipts', sub: 'All transactions', onTap: () => s.go('c49')),
    ]),
    SecHead('Preferences'),
    ListCard(rows: [
      Li(icon: 'bell', title: 'Notifications', sub: 'Push, email and SMS', onTap: () => s.go('c63')),
      Li(icon: 'globe', title: 'Language & region', sub: 'English · CAD · Vancouver', onTap: () => s.go('c65')),
      Li(icon: 'lock', title: 'Security', sub: 'Password and devices', onTap: () => s.go('c64')),
    ]),
    SecHead('Support'),
    ListCard(rows: [
      Li(icon: 'help', title: 'Help & support', sub: 'Articles and contact', onTap: () => s.go('c66')),
      Li(icon: 'info', title: 'About & legal', sub: 'Version, terms and privacy', onTap: () => s.go('c67')),
    ]),
    Btn('Sign out', full: true, kind: BtnKind.ghost, icon: 'out', onTap: () => s.root('c03')),
  ]);
}

String _n(int n) => n.toString().replaceAllMapped(RegExp(r'(\d)(?=(\d{3})+$)'), (m) => '${m[1]},');

class _Bars extends CustomPainter {
  @override
  void paint(Canvas c, Size s) {
    final p = Paint()..color = const Color(0xFF24160E);
    var x = 0.0;
    var seed = 11;
    while (x < s.width) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      final w = 1.0 + seed % 3;
      if (seed % 2 == 0) c.drawRect(Rect.fromLTWH(x, 0, w, s.height), p);
      x += w + 1;
    }
  }

  @override
  bool shouldRepaint(_) => false;
}

// ───────────────────────── C61
Widget _personal(BuildContext c, AppState s) {
  Widget row(String icon, String k, String v, {Widget? badge}) => Li(icon: icon, title: k, trailing: Row(mainAxisSize: MainAxisSize.min, children: [Text(v, style: sans(13.5, color: C.mut)), if (badge != null) ...[const SizedBox(width: 6), badge], const SizedBox(width: 6), const Ic('right', size: 16, color: C.mut)]), onTap: () => s.toast('Edit $k', 'Changes save when you tap Done', 'edit'));
  return VStack([
    Container(
      decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(R.card), border: Border.all(color: C.line), boxShadow: kLift),
      clipBehavior: Clip.antiAlias,
      child: Column(children: [
        SizedBox(height: 90, width: double.infinity, child: Photo('rewards-silk')),
        Transform.translate(
          offset: const Offset(0, -46),
          child: Column(children: [
            Stack(children: [
              Container(width: 96, height: 96, decoration: BoxDecoration(shape: BoxShape.circle, color: const Color(0xFFFBF3E6), border: Border.all(color: const Color(0xFFD6B08A), width: 3), boxShadow: kSh), child: Center(child: Text('SJ', style: serif(34, color: const Color(0xFF7A5A1E))))),
              Positioned(right: 0, bottom: 2, child: Container(width: 30, height: 30, decoration: BoxDecoration(color: C.ink, shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 2)), child: const Center(child: Ic('camera', size: 14, color: Colors.white)))),
            ]),
            const SizedBox(height: 8),
            Text('Sarah Johnson', style: sans(24, w: FontWeight.w700)),
            Row(mainAxisAlignment: MainAxisAlignment.center, children: [const Ic('crown', size: 14, color: Color(0xFFB08A4E)), const SizedBox(width: 6), Text('Gold member since March 2024', style: sans(13, color: C.mut))]),
          ]),
        ),
        Transform.translate(
          offset: const Offset(0, -30),
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Row(children: [Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('One step left', style: sans(15, w: FontWeight.w700)), Text('Verify your phone for 50 bonus points', style: sans(12.5, color: C.mut))])), Btn('Verify', small: true, kind: BtnKind.ink, onTap: () => s.go('c62'))]),
          ),
        ),
      ]),
    ),
    Eyebrow('About you'),
    ListCard(rows: [row('user', 'Your name', 'Sarah Johnson'), row('gift', 'Date of birth', '12 Jun 1994'), row('face', 'Gender', 'Prefer not to say')]),
    Eyebrow('Contact'),
    ListCard(rows: [
      row('mail', 'Email', D.email, badge: Container(width: 16, height: 16, decoration: const BoxDecoration(color: C.leaf, shape: BoxShape.circle), child: const Center(child: Ic('check', size: 10, color: Colors.white)))),
      row('phone', 'Phone', D.phone, badge: Container(width: 16, height: 16, decoration: const BoxDecoration(color: Color(0xFFE0A13A), shape: BoxShape.circle), child: Center(child: Text('!', style: sans(10, w: FontWeight.w800, color: Colors.white))))),
    ]),
    Text('Used to sign in and for booking reminders.', style: sans(12.5, color: C.mut)),
    Eyebrow('Preferences'),
    ListCard(rows: [row('pin', 'Home salon', s.salonObj.name), row('globe', 'Language', 'English')]),
  ]);
}

// ───────────────────────── C62
Widget _verify(BuildContext c, AppState s) => CardBox(
      child: VStack(gap: 16, [
        Center(
          child: SvgPicture.string(
              '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EC6AA0"/><stop offset=".55" stop-color="#CE3A7A"/><stop offset="1" stop-color="#9E2160"/></linearGradient><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'
              '<circle cx="60" cy="60" r="56" fill="#FBEAF1"/><circle cx="60" cy="60" r="44" fill="#F7D9E6"/><ellipse cx="60" cy="98" rx="20" ry="4" fill="#9E2160" fill-opacity=".2"/>'
              '<path d="M60 24c9 6 18 9 27 9.5v22c0 18-11 30-27 37-16-7-27-19-27-37v-22c9-.5 18-3.5 27-9.5Z" fill="url(#g)"/><path d="M60 28c8 5.2 16 8 23.5 8.6V46c-12 1-28-4-47 3V36.6C44 36 52 33.2 60 28Z" fill="url(#h)"/>'
              '<path d="m48 59 8.5 8.5L73 51" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="38" r="2.6" fill="#E7A3C2"/><circle cx="98" cy="30" r="2" fill="#E7A3C2"/><circle cx="100" cy="78" r="2.8" fill="#E7A3C2"/><path d="M92 46l1.6 3.4L97 51l-3.4 1.6L92 56l-1.6-3.4L87 51l3.4-1.6Z" fill="#E9B65A"/></svg>',
              width: Device.tablet(c) ? 120 : 104),
        ),
        Text.rich(TextSpan(style: sans(16, color: C.mut, h: 1.4), children: [const TextSpan(text: 'Enter the 6-digit code we sent to\n'), TextSpan(text: D.email, style: sans(16, w: FontWeight.w700, color: C.ink)), const TextSpan(text: '.')]), textAlign: TextAlign.center),
        Row(children: [for (var i = 0; i < 6; i++) ...[Expanded(child: Container(height: 52, decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(14), border: Border.all(color: i == 0 ? C.rose : C.line, width: i == 0 ? 1.8 : 1)))), if (i < 5) const SizedBox(width: 8)]]),
        Center(child: Text('Resend code · 24s', style: sans(13, color: C.mut))),
        Btn('Verify', full: true, onTap: () {
          s.go('c61');
          s.toast('Email verified', 'You earned 50 bonus points', 'shield');
        }),
        Center(child: Tap(onTap: s.back, child: Text('Use a different contact', style: sans(14, w: FontWeight.w700)))),
      ]),
    );

// ───────────────────────── C63
Widget _notif(BuildContext c, AppState s) {
  Widget row(String k, String icon, String t, String d, [bool def = true]) => Li(icon: icon, title: t, sub: d, trailing: Toggle(value: s.tog('n_$k', def), onChanged: (v) => s.set(() => s.toggles['n_$k'] = v)));
  return VStack([
    ListCard(title: 'Channels', rows: [row('push', 'bell', 'Push notifications', 'Reminders, order updates and rewards'), row('email', 'mail', 'Email', 'Booking and order confirmations'), row('sms', 'chat', 'SMS', 'Day-of reminders')]),
    ListCard(title: 'Choose what you get', rows: [row('appt', 'cal', 'Appointment reminders', '24 hours and 2 hours before'), row('order', 'truck', 'Order updates', 'Processing and delivery'), row('rew', 'crown', 'Rewards', 'Points and vouchers'), row('promo', 'tag', 'Offers and promotions', 'Salon news and seasonal offers', false)]),
    const Note('Booking confirmations and order updates may still arrive by email even when marketing is off.'),
    CardBox(child: VStack(gap: 12, [const Li(icon: 'check', title: 'System permissions', sub: 'Notifications are allowed for BeaHub'), Btn('Save preferences', full: true, onTap: () => s.toast('Preferences saved', 'We’ll only send what you chose', 'bell'))])),
  ]);
}

// ───────────────────────── C64
Widget _security(BuildContext c, AppState s) => VStack([
      ListCard(rows: [
        Li(icon: 'lock', title: 'Change password', sub: 'Last changed 3 months ago', onTap: () => s.go('c07')),
        Li(icon: 'face', title: 'Biometric unlock', sub: 'Use Face ID on this device', trailing: Toggle(value: s.tog('bio'), onChanged: (v) => s.set(() => s.toggles['bio'] = v))),
      ]),
      ListCard(title: 'Active devices', rows: [
        const Li(icon: 'device', title: 'iPad Air · this device', sub: 'Vancouver, BC · now', trailing: Tag('Current', tone: 'ok', dot: true)),
        Li(icon: 'laptop', title: 'MacBook Air', sub: 'Vancouver, BC · 2 days ago', trailing: Btn('Sign out', small: true, kind: BtnKind.ghost, onTap: () => s.toast('Signed out', 'MacBook Air', 'out'))),
        Li(title: 'Sign out all other devices', titleStyle: sans(14, w: FontWeight.w700, color: C.rink), onTap: () => s.toast('Signed out', 'All other devices', 'out'), chevron: false),
      ]),
      Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(color: const Color(0xFFFDF3F2), borderRadius: BorderRadius.circular(R.card), border: Border.all(color: C.bad.withValues(alpha: .25))),
        child: VStack(gap: 12, [
          Eyebrow('Danger zone', color: C.bad),
          Row(children: [Container(width: 36, height: 36, decoration: BoxDecoration(color: C.badSoft, borderRadius: BorderRadius.circular(10)), child: const Center(child: Ic('trash', size: 18, color: C.bad))), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Delete account', style: sans(15, w: FontWeight.w700)), Text("Permanently removes your account and data. This can't be undone.", style: sans(13, color: C.mut))]))]),
          Tap(onTap: () => s.go('c68'), child: Container(height: 46, decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(R.btn), border: Border.all(color: C.bad.withValues(alpha: .5))), child: Center(child: Text('Delete account', style: sans(15, w: FontWeight.w700, color: C.bad))))),
        ]),
      ),
    ]);

Widget _deleteSheet(BuildContext c, AppState s, bool blocked) {
  final why = s.t('dwhy', "I don't use it anymore");
  return VStack([
    const Center(child: Bea('confused', size: 96)),
    Text('Delete your account?', textAlign: TextAlign.center, style: sans(22, w: FontWeight.w700)),
    Text("This can't be undone. Your profile and access to BeaHub are removed for good.", textAlign: TextAlign.center, style: sans(14, color: C.mut, h: 1.45)),
    if (blocked)
      Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(color: C.warnSoft, borderRadius: BorderRadius.circular(16), border: Border.all(color: C.warn.withValues(alpha: .4))),
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [const Ic('lock', size: 20, color: C.warn), const SizedBox(width: 10), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text("You can't delete it yet", style: sans(15, w: FontWeight.w700, color: C.warn)), Text('You have an active booking on Sat, 4 Apr. Cancel it or contact support first.', style: sans(13, color: C.warn, h: 1.4))]))]),
      )
    else ...[
      Text("What you'll lose", style: sans(15, w: FontWeight.w700)),
      Grid(cols: 2, gap: 8, children: [
        for (final (i, t, d) in [('cal', 'Bookings', 'Your visit history'), ('crown', 'Points', '1,240 points and vouchers'), ('receipt', 'Order history', 'Receipts and refunds'), ('gift', 'Gift cards', 'Remaining balance')])
          CardBox(padding: const EdgeInsets.all(12), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [IcTile(i, size: 34, tone: 'rose'), const SizedBox(height: 8), Text(t, style: sans(14, w: FontWeight.w700)), Text(d, style: sans(12, color: C.mut))])),
      ]),
      Row(children: [Text('Why are you leaving?', style: sans(15, w: FontWeight.w700)), Text('  Optional', style: sans(12, color: C.mut))]),
      for (final (i, t) in [('moon', "I don't use it anymore"), ('lock', 'Privacy concerns'), ('chat', 'Something else')]) Opt(title: t, icon: i, selected: why == t, onTap: () => s.set(() => s.tab['dwhy'] = t)),
    ],
    Btn(blocked ? 'View booking' : 'Delete account', full: true, kind: blocked ? BtnKind.primary : BtnKind.danger, onTap: () {
      if (blocked) {
        s.go('c31');
      } else {
        s.root('c03');
        s.toast('Account deleted', 'Sorry to see you go', 'check');
      }
    }),
    Center(child: Tap(onTap: s.back, child: Padding(padding: const EdgeInsets.all(6), child: Text('Keep my account', style: sans(15, w: FontWeight.w700))))),
  ]);
}

// ───────────────────────── C65
Widget _lang(BuildContext c, AppState s) {
  final lang = s.t('lang', 'English');
  final fmt = s.t('fmt', '12-hour');
  Widget opt(String code, String t, String d) => Tap(
        onTap: () => s.set(() => s.tab['lang'] = t),
        child: CardBox(
          selected: lang == t,
          padding: const EdgeInsets.all(14),
          child: Row(children: [
            Container(width: 38, height: 38, decoration: BoxDecoration(color: lang == t ? C.ink : C.surf2, borderRadius: BorderRadius.circular(10)), child: Center(child: Text(code, style: sans(12, w: FontWeight.w700, color: lang == t ? Colors.white : C.mut)))),
            const SizedBox(width: 12),
            Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(15, w: FontWeight.w700)), Text(d, style: sans(12.5, color: C.mut))])),
            lang == t ? Container(width: 24, height: 24, decoration: const BoxDecoration(color: C.ink, shape: BoxShape.circle), child: const Center(child: Ic('check', size: 14, color: Colors.white))) : const Mark(selected: false),
          ]),
        ),
      );
  return VStack([
    Row(children: [Text('Language', style: sans(19, w: FontWeight.w700)), const Spacer(), Text('App text and messages', style: sans(12.5, color: C.mut))]),
    opt('EN', 'English', 'English · Canada'),
    opt('FR', 'Français', 'French · Canada'),
    opt('VI', 'Tiếng Việt', 'Vietnamese'),
    const Note('This preview stays in English for now.'),
    Row(children: [Text('Region', style: sans(19, w: FontWeight.w700)), const Spacer(), Text('Set by your salon', style: sans(12.5, color: C.mut))]),
    ListCard(rows: [
      const Li(icon: 'wallet', title: 'Currency', sub: 'Prices are never converted at checkout', trailing: Tag('CAD \$')),
      const Li(icon: 'globe', title: 'Time zone', sub: 'A 10:00 AM slot means 10:00 AM at Downtown', trailing: Tag('Vancouver')),
      Li(icon: 'clock', title: 'Time format', sub: 'e.g. 2:30 PM', trailing: SizedBox(width: 160, child: Seg(const ['12-hour', '24-hour'], value: fmt, onSel: (v) => s.set(() => s.tab['fmt'] = v)))),
    ]),
    Btn('Save changes', full: true, onTap: () => s.toast('Saved', '$lang · CAD · Vancouver', 'globe')),
  ]);
}

// ───────────────────────── C66
Widget _help(BuildContext c, AppState s) => VStack([
      const SearchBox(hint: 'Search help articles'),
      Grid(cols: Device.tablet(c) ? 4 : 2, gap: 8, children: [
        for (final (i, t) in [('cal', 'Bookings'), ('card', 'Payments'), ('crown', 'Rewards'), ('user', 'Account')])
          CardBox(onTap: () => s.toast(t, 'Opening articles', i), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [IcTile(i, size: 40), const SizedBox(height: 12), Text(t, style: sans(16, w: FontWeight.w700)), Text('Browse articles', style: sans(12.5, color: C.mut))])),
      ]),
      ListCard(title: 'Contact', rows: [
        const Li(icon: 'phone', title: 'Call Downtown', sub: '(604) 555-0101'),
        const Li(icon: 'mail', title: 'Email the salon', sub: 'hello@beahub.ca'),
        Li(icon: 'nav', title: 'Directions', sub: '1188 Robson St', onTap: () => s.go('c18')),
      ]),
      CardBox(child: VStack(gap: 12, [
        Btn('Chat with support', full: true, icon: 'chat', onTap: () => s.toast('Chat opened', 'A specialist replies in minutes', 'chat')),
        Btn('Report a problem', full: true, kind: BtnKind.ghost, icon: 'alert', onTap: () => s.toast('Thanks', 'We’ll look into it', 'alert')),
        Center(child: Text('BeaHub 1.0.0 · build 742', style: sans(12, color: C.mut))),
      ])),
    ]);

// ───────────────────────── C67
Widget _about(BuildContext c, AppState s) {
  Widget tile(String icon, String t, String d, String go, Color tint) => CardBox(
        padding: const EdgeInsets.all(12),
        onTap: () => s.root(go),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Container(width: 36, height: 36, decoration: BoxDecoration(color: tint, borderRadius: BorderRadius.circular(10)), child: Center(child: Ic(icon, size: 18, tint: C.rose))), const SizedBox(height: 10), Text(t, style: sans(15, w: FontWeight.w700)), Text(d, style: sans(12, color: C.mut))]),
      );
  return VStack([
    Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF8A2A5E), Color(0xFF4A1233)]), boxShadow: kSh),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [const Logo(height: 26, white: true), const Spacer(), const GlassTag('Up to date', dot: true)]),
        const SizedBox(height: 26),
        Text('Beauty, booked\nbeautifully.', style: serif(30, color: Colors.white, h: 1.15)),
        const SizedBox(height: 8),
        Text('Your salon concierge for booking, shopping and rewards.', style: sans(14, color: Colors.white70)),
        const SizedBox(height: 16),
        Text('Version 1.0.0  ·  Build 742  ·  Dec 2026', style: sans(12.5, w: FontWeight.w600, color: Colors.white70)),
      ]),
    ),
    Grid(cols: 3, gap: 8, children: [tile('cal', 'Book', 'Any service, any specialist', 'c09', C.rsoft), tile('bag', 'Shop', 'Salon-grade care at home', 'c36', C.lsoft), tile('gift', 'Rewards', 'Points on every visit', 'c50', const Color(0xFFFBF1D9))]),
    SecHead("What's new in 1.0"),
    ListCard(rows: const [
      Li(icon: 'spark', title: 'Book in three taps', sub: 'Pick a service, a time, done.'),
      Li(icon: 'wallet', title: 'Wallet & gift cards', sub: 'Pay faster and send a treat.'),
      Li(icon: 'crown', title: 'Gold member perks', sub: 'Priority times and birthday gifts.'),
    ]),
    SecHead('Legal'),
    ListCard(rows: [
      Li(icon: 'doc', title: 'Terms of service', sub: 'Updated 1 Dec 2026', onTap: () => s.toast('Terms of service', 'Opening document', 'doc')),
      Li(icon: 'shield', title: 'Privacy policy', sub: 'What we collect and why', onTap: () => s.toast('Privacy policy', 'Opening document', 'shield')),
      Li(icon: 'lock', title: 'Data & permissions', sub: 'Location, photos, notifications', onTap: () => s.go('c72')),
      Li(icon: 'info', title: 'Open-source licenses', sub: 'Credits for the tools we use', onTap: () => s.toast('Licenses', 'Opening list', 'info')),
    ]),
    SecHead('Get in touch'),
    ListCard(rows: const [
      Li(icon: 'mail', title: 'hello@beahub.ca', sub: 'We reply within a day'),
      Li(icon: 'globe', title: 'beahub.ca', sub: 'Salons, gift cards and careers'),
    ]),
    Center(child: Text('© 2026 BeaHub Salons', style: sans(12, color: C.mut))),
  ]);
}
