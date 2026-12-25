// Staff tablet app (S01–S18): front desk, clients, orders, team, reports, stock, settings, states.
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import '../core/cards.dart';
import '../core/data.dart';
import '../core/shell.dart';
import '../core/state.dart';
import '../core/tokens.dart';
import '../core/ui.dart';

final Map<String, ScreenDef> kStaffScreens = {};
final List<String> kStaffOrder = [];

void _reg(List<ScreenDef> d) {
  for (final x in d) {
    kStaffScreens[x.id] = x;
    kStaffOrder.add(x.id);
  }
}

// ───────────────────────── data
class _Cl {
  const _Cl(this.id, this.name, this.phone, this.tag, this.pts, this.visits, this.spent, this.last, this.note, this.col);
  final String id, name, phone, tag, last, note;
  final int pts, visits, spent;
  final Color col;
  String get ini => name.split(' ').map((x) => x[0]).join().substring(0, 2);
}

const _cls = [
  _Cl('sj', 'Sarah Johnson', '(604) 555-0101', 'VIP', 1240, 4, 392, '28 Mar', 'Prefers a quiet visit. Patch test done 28 Mar.', Color(0xFFD6377A)),
  _Cl('lt', 'Linh Tran', '(604) 555-0142', '', 310, 9, 812, '7 Mar', 'Likes a cooler tone. Allergic to lavender oil.', Color(0xFF7BB441)),
  _Cl('oc', 'Olivia Chen', '(604) 555-0177', 'New', 0, 0, 0, '—', 'First visit — booked through the app.', Color(0xFFA47A52)),
  _Cl('hp', 'Hannah Park', '(604) 555-0193', '', 520, 6, 640, '14 Feb', 'Bring reference photos (in app).', Color(0xFF5A3A57)),
  _Cl('ml', 'Mia Lopez', '(604) 555-0118', '', 140, 2, 130, '30 Jan', '', Color(0xFFB4245F)),
  _Cl('gk', 'Grace Kim', '(604) 555-0126', 'VIP', 980, 12, 1460, '21 Mar', 'Sensitive scalp — use the gentle line.', Color(0xFF3C7414)),
  _Cl('np', 'Noah Patel', '(604) 555-0161', '', 75, 3, 195, '2 Mar', '', Color(0xFF8C6A3B)),
  _Cl('an', 'Ava Nguyen', '(604) 555-0135', '', 220, 4, 470, '9 Feb', 'Prefers Vietnamese-speaking staff when possible.', Color(0xFFD6377A)),
  _Cl('cm', 'Chloe Martin', '(604) 555-0154', '', 405, 7, 690, 'Today', '', Color(0xFF7BB441)),
  _Cl('ew', 'Emma Wilson', '(604) 555-0189', '', 260, 5, 540, '18 Mar', 'Medium pressure. Warm the table.', Color(0xFFA47A52)),
  _Cl('za', 'Zoe Adams', '(604) 555-0107', 'New', 0, 0, 0, '—', '', Color(0xFF5A3A57)),
  _Cl('lb', 'Lily Brown', '(604) 555-0112', '', 330, 6, 610, '1 Mar', '', Color(0xFFB4245F)),
  _Cl('jl', 'James Lee', '(604) 555-0147', '', 60, 2, 70, '6 Feb', '', Color(0xFF3C7414)),
  _Cl('et', 'Ethan Wong', '(604) 555-0170', '', 95, 3, 195, '12 Mar', '', Color(0xFF8C6A3B)),
  _Cl('ls', 'Lucas Silva', '(604) 555-0131', '', 40, 1, 35, '20 Mar', '', Color(0xFFD6377A)),
  _Cl('oc2', 'Owen Clark', '(604) 555-0199', '', 120, 4, 140, '15 Mar', '', Color(0xFF5A3A57)),
];
_Cl _cl(String id) => _cls.firstWhere((c) => c.id == id);

class _Ap {
  const _Ap(this.id, this.staff, this.client, this.svc, this.start, this.st);
  final String id, staff, client, svc, st;
  final int start;
  int get dur => D.svc(svc).min;
}

int _t(int h, [int m = 0]) => h * 60 + m;
String _hm(int m) {
  final h = m ~/ 60, mm = m % 60;
  return '${(h + 11) % 12 + 1}:${mm.toString().padLeft(2, '0')} ${h < 12 ? 'AM' : 'PM'}';
}

final _aps = [
  _Ap('a1', 'er', 'lt', 'cut', _t(9), 'paid'),
  _Ap('a2', 'er', 'sj', 'col', _t(10), 'confirmed'),
  _Ap('a3', 'er', 'oc', 'cut', _t(12), 'booked'),
  _Ap('a4', 'er', 'hp', 'combo', _t(13, 30), 'confirmed'),
  _Ap('a6', 'ml', 'gk', 'col', _t(9, 30), 'service'),
  _Ap('a7', 'ml', 'np', 'cut', _t(11, 30), 'confirmed'),
  _Ap('a8', 'ml', 'an', 'col', _t(14), 'confirmed'),
  _Ap('a9', 'ps', 'cm', 'fac', _t(8, 30), 'completed'),
  _Ap('a10', 'ps', 'ew', 'mas', _t(10, 30), 'checked'),
  _Ap('a11', 'ps', 'za', 'fac', _t(12, 30), 'booked'),
  _Ap('a13', 'dk', 'jl', 'brd', _t(9), 'noshow'),
  _Ap('a14', 'dk', 'et', 'cut', _t(10, 30), 'confirmed'),
  _Ap('a15', 'dk', 'ls', 'brd', _t(13), 'booked'),
];
const _status = {
  'booked': ('Booked', ''),
  'confirmed': ('Confirmed', 'rose'),
  'checked': ('Checked in', 'gold'),
  'service': ('In service', 'rose'),
  'completed': ('To pay', 'warn'),
  'paid': ('Paid', 'ok'),
  'noshow': ('No-show', 'bad'),
};

const _gD = 'Front desk', _gC = 'Clients', _gO = 'Shop orders', _gM = 'Manage', _gS = 'States';

void registerStaff() => _reg([
      ScreenDef('s01', _gD, 'Staff sign-in', bare: true, body: (c, s) => const _SignIn()),
      ScreenDef('s02', _gD, 'Today', crumb: 'Saturday, 4 April · Downtown', title: 'Today', nav: 'today', body: _today, side: _apptSide),
      ScreenDef('s03', _gD, 'Appointment', crumb: 'Today', title: 'Appointment', nav: 'today', body: _appt, side: _apptSide),
      ScreenDef('s04', _gD, 'Check-in', crumb: 'Front desk', title: 'Check in', nav: 'checkin', body: _checkin),
      ScreenDef('s05', _gD, 'New booking', crumb: 'Front desk', title: 'New booking', nav: 'today', body: _newBooking, side: _nbSide),
      ScreenDef('s06', _gD, 'Checkout', crumb: 'Front desk', title: 'Checkout', nav: 'today', body: _checkout, side: _coSide),
      ScreenDef('s07', _gD, 'Payment complete', crumb: 'Front desk', title: 'Payment complete', nav: 'today', body: _paid),
      ScreenDef('s08', _gC, 'Clients', crumb: 'Downtown · 16 clients', title: 'Clients', nav: 'clients', body: _clients),
      ScreenDef('s09', _gC, 'Client profile', crumb: 'Clients', title: 'Client', nav: 'clients', body: _client),
      ScreenDef('s10', _gO, 'Shop orders', crumb: 'Orders from the BeaHub app', title: 'Shop orders', nav: 'orders', body: _orders, side: _orderSide),
      ScreenDef('s11', _gO, 'Refund requests', crumb: 'Shop orders', title: 'Refund requests', nav: 'orders', body: _refunds),
      ScreenDef('s12', _gM, 'Team & shifts', crumb: 'Week of 30 Mar – 5 Apr', title: 'Team & shifts', nav: 'team', body: _team),
      ScreenDef('s13', _gM, 'Reports', crumb: 'Downtown', title: 'Reports', nav: 'reports', body: _reports),
      ScreenDef('s14', _gM, 'Inventory', crumb: 'Retail stock · Downtown', title: 'Inventory', nav: 'stock', body: _stock),
      ScreenDef('s15', _gM, 'Salon settings', crumb: 'Downtown · Manager access', title: 'Salon settings', nav: 'salon', body: _settings, side: _settingsSide),
      ScreenDef('s16', _gM, 'Activity', crumb: 'Today', title: 'Activity', nav: 'today', body: _activity),
      ScreenDef('s17', _gS, 'Offline', crumb: 'Offline', title: 'Today', nav: 'today', body: _offline),
      ScreenDef('s18', _gS, 'Quiet day', crumb: 'Downtown', title: 'Sunday, 5 April', nav: 'today', body: _quiet),
    ]);

// ───────────────────────── shell
const _nav = [
  ('today', 'cal', 'Today', 's02'),
  ('checkin', 'qr', 'Check-in', 's04'),
  ('clients', 'user', 'Clients', 's08'),
  ('orders', 'bag', 'Orders', 's10'),
  ('team', 'grid', 'Team', 's12'),
  ('reports', 'sliders', 'Reports', 's13'),
  ('stock', 'tag', 'Stock', 's14'),
  ('salon', 'store', 'Salon', 's15'),
];

class StaffHost extends StatelessWidget {
  const StaffHost({super.key});
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    final def = kStaffScreens[s.cur] ?? kStaffScreens['s02']!;
    final mq = MediaQuery.of(context);
    if (def.bare) return Stack(children: [Positioned.fill(child: def.body(context, s)), const ToastLayer()]);
    final side = def.side?.call(context, s);
    return Stack(children: [Positioned.fill(child: Container(
      color: C.bg,
      child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Container(
          width: 76,
          padding: EdgeInsets.only(top: mq.padding.top + 8, bottom: 16),
          decoration: const BoxDecoration(gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0xFF5E1745), Color(0xFF3B0F2D)])),
          child: Column(children: [
            Container(width: 44, height: 44, decoration: BoxDecoration(color: Colors.white.withValues(alpha: .12), borderRadius: BorderRadius.circular(14)), child: Center(child: SvgPicture.asset('assets/img/mark.svg', width: 24, colorFilter: const ColorFilter.mode(Colors.white, BlendMode.srcIn)))),
            const SizedBox(height: 18),
            for (final (k, ic, label, go) in _nav)
              Tap(
                onTap: () => s.root(go),
                child: Container(
                  width: 60,
                  margin: const EdgeInsets.symmetric(vertical: 3),
                  padding: const EdgeInsets.symmetric(vertical: 8),
                  decoration: BoxDecoration(color: def.nav == k ? Colors.white.withValues(alpha: .16) : null, borderRadius: BorderRadius.circular(14)),
                  child: Column(children: [Ic(ic, size: 21, color: Colors.white.withValues(alpha: def.nav == k ? 1 : .75)), const SizedBox(height: 3), Text(label, style: sans(10, w: FontWeight.w600, color: Colors.white.withValues(alpha: def.nav == k ? 1 : .7)))]),
                ),
              ),
            const Spacer(),
            Container(width: 40, height: 40, decoration: const BoxDecoration(color: C.rose, shape: BoxShape.circle), child: Center(child: Text('AB', style: sans(13, w: FontWeight.w700, color: Colors.white)))),
            const SizedBox(height: 8),
            Tap(onTap: () => s.root('s01'), child: const Ic('lock', size: 18, color: Colors.white70)),
          ]),
        ),
        Expanded(
          child: Column(children: [
            Padding(
              padding: EdgeInsets.fromLTRB(24, mq.padding.top + 12, 20, 12),
              child: Row(children: [
                if (s.canBack && !{'s02', 's04', 's08', 's10', 's12', 's13', 's14', 's15'}.contains(def.id)) ...[IconBtn('left', onTap: s.back, size: 40), const SizedBox(width: 12)],
                Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text((def.crumb ?? def.group).toUpperCase(), style: eyebrow()), Text(def.title ?? def.name, style: serif(26, h: 1.15))])),
                Btn('Walk-in', small: true, kind: BtnKind.ghost, icon: 'user', onTap: () => s.go('s05')),
                const SizedBox(width: 8),
                Btn('New booking', small: true, icon: 'plus', onTap: () => s.go('s05')),
                const SizedBox(width: 8),
                IconBtn('refresh', size: 40, onTap: () => s.toast('Synced', 'Schedule is up to date', 'refresh')),
              ]),
            ),
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.fromLTRB(24, 4, 20, 32),
                child: side == null ? def.body(context, s) : Row(crossAxisAlignment: CrossAxisAlignment.start, children: [Expanded(child: def.body(context, s)), const SizedBox(width: 20), SizedBox(width: 300, child: side)]),
              ),
            ),
          ]),
        ),
      ]),
    )), const ToastLayer()]);
  }
}

class StaffApp extends StatefulWidget {
  const StaffApp({super.key});
  @override
  State<StaffApp> createState() => _StaffAppState();
}

class _StaffAppState extends State<StaffApp> {
  final st = AppState(start: 's02');
  @override
  Widget build(BuildContext context) => Scaffold(body: App(state: st, child: const Device(kind: DeviceKind.tablet, child: Stack(children: [Positioned.fill(child: StaffHost())]))));
}

Widget _ini(_Cl c, {double size = 36}) => Container(width: size, height: size, decoration: BoxDecoration(color: c.col.withValues(alpha: .14), shape: BoxShape.circle), child: Center(child: Text(c.ini, style: sans(size / 2.9, w: FontWeight.w700, color: c.col))));

Widget _stTag(String st) {
  final (t, tone) = _status[st]!;
  return Tag(t, tone: tone, dot: true);
}

// ───────────────────────── S01 sign-in
class _SignIn extends StatefulWidget {
  const _SignIn();
  @override
  State<_SignIn> createState() => _SignInState();
}

class _SignInState extends State<_SignIn> {
  String pin = '';
  int who = 0;
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    void key(String k) {
      setState(() {
        if (k == '<') {
          if (pin.isNotEmpty) pin = pin.substring(0, pin.length - 1);
        } else if (pin.length < 4) {
          pin += k;
        }
      });
      if (pin.length == 4) {
        Future.delayed(const Duration(milliseconds: 300), () {
          s.root('s02');
          s.toast('Good morning, Anna', '16 appointments today', 'spark');
        });
      }
    }

    final people = [('AB', 'Anna B.', null), ('', 'Emily R.', D.staff[0].img), ('', 'Marcus L.', D.staff[1].img), ('', 'Priya S.', D.staff[2].img)];
    return Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Expanded(
        child: Container(
          color: const Color(0xFF4A1233),
          child: Stack(children: [
            Positioned(left: 40, right: 40, top: 80, bottom: 200, child: ClipRRect(borderRadius: BorderRadius.circular(20), child: const Photo('photo-1633681926035-ec1ac984418a'))),
            const Positioned(left: 40, top: 32, child: Logo(height: 26)),
            Positioned(left: 40, bottom: 40, child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Downtown · 1188 Robson St', style: sans(13, color: Colors.white70)), const SizedBox(height: 8), Text('Good morning,\nteam.', style: serif(40, color: Colors.white, h: 1.05)), const SizedBox(height: 8), Text('16 appointments today · first at 8:30 AM', style: sans(13, color: Colors.white70))])),
          ]),
        ),
      ),
      Expanded(
        child: Container(
          color: C.surf,
          child: Center(
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              Row(mainAxisSize: MainAxisSize.min, children: [
                for (var i = 0; i < people.length; i++)
                  Tap(
                    onTap: () => setState(() => who = i),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 10),
                      child: Column(children: [
                        Container(
                          width: 52,
                          height: 52,
                          decoration: BoxDecoration(shape: BoxShape.circle, color: C.rose, border: Border.all(color: who == i ? C.rose : Colors.transparent, width: 3)),
                          child: people[i].$3 == null ? Center(child: Text(people[i].$1, style: sans(16, w: FontWeight.w700, color: Colors.white))) : ClipOval(child: Photo(people[i].$3, square: true)),
                        ),
                        const SizedBox(height: 4),
                        Text(people[i].$2, style: sans(11, w: who == i ? FontWeight.w700 : FontWeight.w400, color: who == i ? C.ink : C.mut)),
                      ]),
                    ),
                  ),
              ]),
              const SizedBox(height: 24),
              Text('Enter your PIN', style: serif(26)),
              const SizedBox(height: 12),
              Row(mainAxisSize: MainAxisSize.min, children: [for (var i = 0; i < 4; i++) Container(width: 12, height: 12, margin: const EdgeInsets.symmetric(horizontal: 6), decoration: BoxDecoration(shape: BoxShape.circle, color: i < pin.length ? C.rose : null, border: Border.all(color: i < pin.length ? C.rose : C.mut, width: 1.5)))]),
              const SizedBox(height: 28),
              for (final row in [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['face', '0', '<']])
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 8),
                  child: Row(mainAxisSize: MainAxisSize.min, children: [
                    for (final k in row)
                      Tap(
                        onTap: () => k == 'face' ? key('1234'.substring(pin.length, pin.length + 1)) : key(k),
                        child: Container(width: 64, height: 64, margin: const EdgeInsets.symmetric(horizontal: 14), decoration: BoxDecoration(shape: BoxShape.circle, color: k == 'face' || k == '<' ? null : C.surf2), child: Center(child: k == 'face' ? const Ic('face', size: 24) : (k == '<' ? const Ic('left', size: 22) : Text(k, style: sans(24, w: FontWeight.w500))))),
                      ),
                  ]),
                ),
              const SizedBox(height: 12),
              Text('Demo PIN 1234 · or tap Face ID', style: sans(12, color: C.mut)),
            ]),
          ),
        ),
      ),
    ]);
  }
}

// ───────────────────────── S02 Today
Widget _stat(String k, String v, String d, {Color? dc}) => CardBox(padding: const EdgeInsets.all(14), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(k, style: sans(12, color: C.mut)), const SizedBox(height: 4), Text(v, style: serif(28, h: 1)), const SizedBox(height: 4), Text(d, style: sans(11.5, w: FontWeight.w600, color: dc ?? C.mut))]));

Widget _schedule(BuildContext c, AppState s, {int from = 8, int to = 13}) {
  const rowH = 64.0;
  final cols = D.staff;
  return CardBox(
    padding: const EdgeInsets.all(12),
    child: Column(children: [
      Row(children: [
        const SizedBox(width: 48),
        for (final st in cols) Expanded(child: Row(children: [Avatar(st.img, size: 28), const SizedBox(width: 6), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(st.name, style: sans(12.5, w: FontWeight.w700)), Text('${_aps.where((a) => a.staff == st.id).length} appts', style: sans(11, color: C.mut))]))])),
      ]),
      const SizedBox(height: 10),
      SizedBox(
        height: (to - from) * rowH,
        child: LayoutBuilder(builder: (_, cs) {
          final colW = (cs.maxWidth - 48) / cols.length;
          return Stack(children: [
            for (var h = from; h < to; h++) Positioned(left: 0, right: 0, top: (h - from) * rowH, child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [SizedBox(width: 48, child: Text(_hm(h * 60).replaceAll(':00', ''), style: sans(11, color: C.mut))), Expanded(child: Container(height: 1, color: C.div))])),
            Positioned(left: 40, right: 0, top: (9 * 60 + 41 - from * 60) / 60 * rowH, child: Row(children: [Container(width: 8, height: 8, decoration: const BoxDecoration(color: C.rose, shape: BoxShape.circle)), Expanded(child: Container(height: 1.5, color: C.rose))])),
            for (final a in _aps.where((a) => a.start < to * 60 && a.start + a.dur > from * 60))
              Positioned(
                left: 48 + cols.indexWhere((x) => x.id == a.staff) * colW + 3,
                width: colW - 6,
                top: (a.start - from * 60) / 60 * rowH + 2,
                height: a.dur / 60 * rowH - 4,
                child: Tap(
                  onTap: () {
                    s.tab['sel'] = a.id;
                    s.go('s03');
                  },
                  child: Container(
                    padding: const EdgeInsets.all(6),
                    decoration: BoxDecoration(
                      color: switch (a.st) { 'service' => const Color(0xFF7A2A5E), 'paid' => const Color(0xFFEAF3DE), 'completed' => const Color(0xFFFFF4E5), 'noshow' => const Color(0xFFF4F1F2), _ => const Color(0xFFFDF0F5) },
                      borderRadius: BorderRadius.circular(10),
                      border: Border.all(color: s.t('sel', 'a2') == a.id ? C.rose : Colors.transparent, width: 2),
                    ),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(_cl(a.client).name, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(11.5, w: FontWeight.w700, color: a.st == 'service' ? Colors.white : C.ink)),
                      Text('${_hm(a.start)} · ${D.svc(a.svc).name}', maxLines: 2, overflow: TextOverflow.ellipsis, style: sans(10.5, color: a.st == 'service' ? Colors.white70 : C.mut)),
                    ]),
                  ),
                ),
              ),
          ]);
        }),
      ),
    ]),
  );
}

Widget _today(BuildContext c, AppState s) => VStack(gap: 16, [
      Grid(cols: 4, gap: 12, children: [_stat('Appointments', '15', '1 done · 11 to come'), _stat('In the salon now', '2', '1 waiting'), _stat('Expected revenue', '\$1,310', '+12% vs last Sat', dc: C.link), _stat('To pay', '1', 'Chloe', dc: C.warn)]),
      Row(children: [
        Expanded(child: Chips(const ['All', 'To check in', 'In salon', 'To pay'], value: s.f('st', 'All'), onSel: (v) => s.set(() => s.filter['st'] = v))),
        for (final (t, col) in [('Confirmed', C.rose), ('Checked in', const Color(0xFFB08A4E)), ('In service', const Color(0xFF7A2A5E)), ('To pay', C.warn), ('Paid', C.leaf)]) ...[Container(width: 8, height: 8, decoration: BoxDecoration(color: col, shape: BoxShape.circle)), Text(' $t   ', style: sans(11, color: C.mut))],
      ]),
      _schedule(c, s),
    ]);

Widget _apptSide(BuildContext c, AppState s) {
  final a = _aps.firstWhere((x) => x.id == s.t('sel', 'a2'));
  final cl = _cl(a.client);
  final x = D.svc(a.svc);
  return CardBox(child: VStack(gap: 12, [
    Row(children: [_stTag(a.st), const Spacer(), Text('${_hm(a.start)} – ${_hm(a.start + a.dur)}', style: sans(12, color: C.mut))]),
    Row(children: [_ini(cl), const SizedBox(width: 10), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(cl.name, style: sans(15, w: FontWeight.w700)), Text(cl.phone, style: sans(12, color: C.mut))])), if (cl.tag.isNotEmpty) Tag(cl.tag, tone: cl.tag == 'VIP' ? 'ok' : 'rose')]),
    Row(children: [Photo(D.catPhoto[x.cat], square: true, width: 36, height: 36, radius: 10), const SizedBox(width: 10), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(x.name, style: sans(14, w: FontWeight.w700)), Text('${x.min} min', style: sans(12, color: C.mut))])), Text(money(x.price), style: sans(14, w: FontWeight.w700))]),
    Row(children: [Avatar(D.stf(a.staff).img, size: 28), const SizedBox(width: 8), Text('${D.stf(a.staff).name} · ${D.stf(a.staff).role}', style: sans(12.5, color: C.mut))]),
    if (cl.note.isNotEmpty) Container(padding: const EdgeInsets.all(10), decoration: BoxDecoration(color: C.surf2, borderRadius: BorderRadius.circular(12)), child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [const Ic('doc', size: 14), const SizedBox(width: 6), Expanded(child: Text(cl.note, style: sans(12.5, h: 1.4)))])),
    Row(children: [Text('${_n(cl.pts)} points · ${cl.visits} visits', style: sans(12, color: C.mut)), const Spacer(), Text(money(x.price), style: sans(14, w: FontWeight.w700))]),
    Btn(a.st == 'completed' ? 'Take payment' : 'Check in', full: true, icon: a.st == 'completed' ? 'card' : 'check', onTap: () {
      if (a.st == 'completed') {
        s.go('s06');
      } else {
        s.toast('${cl.name} checked in', '${D.stf(a.staff).name} has been notified', 'check');
      }
    }),
    Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [Text('Reschedule', style: sans(12.5, w: FontWeight.w600)), Text('No-show', style: sans(12.5, w: FontWeight.w600)), Text('Cancel', style: sans(12.5, w: FontWeight.w600, color: C.bad))]),
  ]));
}

String _n(int n) => n.toString().replaceAllMapped(RegExp(r'(\d)(?=(\d{3})+$)'), (m) => '${m[1]},');

// ───────────────────────── S03 Appointment
Widget _appt(BuildContext c, AppState s) {
  final a = _aps.firstWhere((x) => x.id == s.t('sel', 'a2'));
  final cl = _cl(a.client);
  return VStack(gap: 16, [
    Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), gradient: const LinearGradient(colors: [Color(0xFF2A1226), Color(0xFF140C12)]), boxShadow: kSh),
      child: Row(children: [
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [_stTag(a.st), const SizedBox(height: 8), Text(cl.name, style: serif(32, color: Colors.white)), Text('${_hm(a.start)} – ${_hm(a.start + a.dur)} · ${D.svc(a.svc).name} · ${D.stf(a.staff).name}', style: sans(13, color: Colors.white70))])),
        Container(width: 56, height: 56, decoration: BoxDecoration(color: C.rose.withValues(alpha: .25), shape: BoxShape.circle), child: Center(child: Text(cl.ini, style: sans(18, w: FontWeight.w700, color: const Color(0xFFF2B6CF))))),
      ]),
    ),
    ListCard(title: 'History with us', rows: [
      Li(icon: 'cal', title: 'Color Treatment', sub: '28 Mar · Emily R.', trailing: Text('\$132.04', style: sans(14, w: FontWeight.w700))),
      Li(icon: 'cal', title: 'Glow Facial', sub: '12 Feb · Priya S.', trailing: Text('\$107.35', style: sans(14, w: FontWeight.w700))),
      Li(icon: 'cal', title: 'Haircut & Blowdry', sub: '24 Jan · Emily R.', trailing: Text('\$73.45', style: sans(14, w: FontWeight.w700))),
    ]),
    CardBox(child: VStack(gap: 10, [Text('Note for the team', style: sans(16, w: FontWeight.w600)), Field(label: '', value: cl.note, lines: 4), Text('Save note', style: sans(13, w: FontWeight.w700, color: C.rink))])),
  ]);
}

// ───────────────────────── S04 Check-in
Widget _checkin(BuildContext c, AppState s) {
  final code = s.t('code', '');
  void key(String k) => s.set(() {
        if (k == 'Clear') {
          s.tab['code'] = '';
        } else if (k == '<') {
          s.tab['code'] = code.isEmpty ? '' : code.substring(0, code.length - 1);
        } else if (code.length < 4) {
          s.tab['code'] = code + k;
        }
        if ((s.tab['code'] ?? '').length == 4) {
          s.tab['code'] = '';
          s.toast('Sarah Johnson checked in', 'Emily R. has been notified', 'check');
        }
      });
  return Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
    Expanded(
      flex: 3,
      child: CardBox(child: Column(children: [
        const SizedBox(height: 12),
        Text("Enter the client's code", style: serif(28)),
        const SizedBox(height: 6),
        Text('The 4-digit code on their BeaHub app (Bookings → Check-in). Codes refresh every 60 seconds.'.replaceAll('→', '›'), textAlign: TextAlign.center, style: sans(13.5, color: C.mut)),
        const SizedBox(height: 18),
        Row(mainAxisSize: MainAxisSize.min, children: [for (var i = 0; i < 4; i++) Container(width: 52, height: 60, margin: const EdgeInsets.symmetric(horizontal: 6), decoration: BoxDecoration(borderRadius: BorderRadius.circular(14), border: Border.all(color: i == code.length ? C.rose : C.line, width: i == code.length ? 2 : 1)), child: Center(child: Text(i < code.length ? code[i] : '', style: sans(26, w: FontWeight.w700))))]),
        const SizedBox(height: 8),
        Text("Demo: Sarah's code is 5708", style: sans(12, color: C.mut)),
        const SizedBox(height: 16),
        for (final row in [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['Clear', '0', '<']])
          Row(mainAxisSize: MainAxisSize.min, children: [for (final k in row) Tap(onTap: () => key(k), child: Container(width: 64, height: 56, margin: const EdgeInsets.all(6), decoration: BoxDecoration(color: k == 'Clear' || k == '<' ? null : C.surf2, borderRadius: BorderRadius.circular(16)), child: Center(child: k == '<' ? const Ic('left', size: 20) : Text(k, style: sans(k == 'Clear' ? 13 : 22, w: FontWeight.w600)))))]),
      ])),
    ),
    const SizedBox(width: 16),
    Expanded(
      flex: 2,
      child: VStack(gap: 12, [
        CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text('Arriving soon', style: sans(16, w: FontWeight.w600)),
          for (final a in _aps.where((a) => a.st == 'confirmed').take(4))
            Li(leading: _ini(_cl(a.client)), title: _cl(a.client).name, sub: '${_hm(a.start)} · ${D.stf(a.staff).name}', trailing: Btn('Check in', small: true, onTap: () => s.toast('${_cl(a.client).name} checked in', '${D.stf(a.staff).name} has been notified', 'check'))),
        ])),
        Btn('Walk-in client', full: true, kind: BtnKind.ghost, icon: 'plus', onTap: () => s.go('s05')),
      ]),
    ),
  ]);
}

// ───────────────────────── S05 New booking
Widget _newBooking(BuildContext c, AppState s) {
  final sel = (s.tab['nb'] ?? 'cut').split(',').toSet();
  return VStack(gap: 16, [
    Seg(const ['Booking', 'Walk-in'], value: s.t('nbmode', 'Booking'), onSel: (v) => s.set(() => s.tab['nbmode'] = v)),
    CardBox(child: VStack(gap: 10, [
      Text('Client', style: sans(14, w: FontWeight.w700)),
      const SearchBox(hint: 'Search name or phone'),
      Wrap(spacing: 8, runSpacing: 8, children: [for (final cl in _cls.take(5)) Tap(onTap: () => s.set(() => s.tab['nbc'] = cl.id), child: Tag(cl.name, tone: s.tab['nbc'] == cl.id ? 'ink' : '')), const Tag('+ New client', tone: 'rose')]),
    ])),
    CardBox(child: VStack(gap: 10, [
      Text('Services', style: sans(14, w: FontWeight.w700)),
      Grid(cols: 3, gap: 8, children: [
        for (final x in [...D.services, D.combo])
          Tap(
            onTap: () => s.set(() {
              sel.contains(x.id) ? sel.remove(x.id) : sel.add(x.id);
              s.tab['nb'] = sel.join(',');
            }),
            child: Container(padding: const EdgeInsets.all(10), decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(12), border: Border.all(color: sel.contains(x.id) ? C.ink : C.line, width: sel.contains(x.id) ? 1.6 : 1)), child: Row(children: [Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(x.name, style: sans(12.5, w: FontWeight.w700)), Text('${x.min} min · ${money(x.price)}', style: sans(11, color: C.mut))])), if (sel.contains(x.id)) const Ic('check', size: 16)])),
          ),
      ]),
    ])),
    CardBox(child: VStack(gap: 10, [
      Text('Specialist', style: sans(14, w: FontWeight.w700)),
      Row(children: [for (final st in D.staff) Expanded(child: Tap(onTap: () => s.set(() => s.tab['nbs'] = st.id), child: Container(margin: const EdgeInsets.only(right: 8), padding: const EdgeInsets.all(8), decoration: BoxDecoration(borderRadius: BorderRadius.circular(12), border: Border.all(color: s.t('nbs', 'er') == st.id ? C.ink : C.line)), child: Row(children: [Avatar(st.img, size: 28), const SizedBox(width: 6), Expanded(child: Text(st.name, style: sans(12.5, w: FontWeight.w600)))]))))]),
    ])),
  ]);
}

Widget _nbSide(BuildContext c, AppState s) {
  final sel = (s.tab['nb'] ?? 'cut').split(',').where((x) => x.isNotEmpty).map(D.svc).toList();
  final sub = sel.fold(0.0, (a, x) => a + x.price);
  return CardBox(child: VStack(gap: 8, [
    Eyebrow('Summary', color: C.gold),
    Text(s.tab['nbc'] == null ? 'No client yet' : _cl(s.tab['nbc']!).name, style: sans(16, w: FontWeight.w700)),
    for (final x in sel) PriceRow(x.name, money(x.price)),
    PriceRow('Specialist', D.stf(s.t('nbs', 'er')).name),
    const PriceRow('Time', '—'),
    const Divider(color: C.line),
    PriceRow('Estimated total', money(sub * 1.13), total: true),
    Btn('Create booking', full: true, icon: 'check', disabled: s.tab['nbc'] == null, onTap: () {
      s.root('s02');
      s.toast('Booking created', 'The client gets a text confirmation', 'cal');
    }),
    Text('The client gets a text confirmation and the booking shows in their BeaHub app.', style: sans(11.5, color: C.mut)),
  ]));
}

// ───────────────────────── S06 Checkout / S07 Paid
Widget _checkout(BuildContext c, AppState s) => VStack(gap: 16, [
      CardBox(child: Row(children: [_ini(_cl('cm'), size: 44), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Chloe Martin', style: sans(16, w: FontWeight.w700)), Text('8:30 AM – 9:30 AM · Priya S. · 405 points', style: sans(12.5, color: C.mut))])), const Tag('To pay', tone: 'warn', dot: true)])),
      CardBox(child: VStack(gap: 10, [
        Text('Items', style: sans(14, w: FontWeight.w700)),
        const PriceRow('Glow Facial', '\$95.00'),
        Text('Add retail', style: sans(12.5, color: C.mut)),
        Wrap(spacing: 8, runSpacing: 8, children: [for (final p in D.products) Tag('+ ${p.name} · ${money(p.price)}')]),
      ])),
      Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Expanded(child: CardBox(child: VStack(gap: 10, [Text('Voucher', style: sans(14, w: FontWeight.w700)), Wrap(spacing: 8, runSpacing: 8, children: [for (final v in ['WELCOME10', 'GLOW20', 'BDAY15', 'SHOP5']) Tag(v)]), Row(children: [Expanded(child: Text('Use 100 points\n\$10 off · 405 available', style: sans(12.5))), Toggle(value: s.tog('copts', false), onChanged: (v) => s.set(() => s.toggles['copts'] = v))])]))),
        const SizedBox(width: 12),
        Expanded(child: CardBox(child: VStack(gap: 10, [Text('Tip on services', style: sans(14, w: FontWeight.w700)), Seg(const ['None', '10%', '15%', '20%'], value: s.t('tip', '15%'), onSel: (v) => s.set(() => s.tab['tip'] = v)), Text('Tips go 100% to Priya S.', style: sans(12, color: C.mut))]))),
      ]),
      CardBox(child: VStack(gap: 10, [Text('Payment method', style: sans(14, w: FontWeight.w700)), Seg(const ['Card', 'Cash', 'Gift card', 'Link'], value: s.t('pm', 'Card'), onSel: (v) => s.set(() => s.tab['pm'] = v))])),
    ]);

Widget _coSide(BuildContext c, AppState s) => CardBox(child: VStack(gap: 6, [
      const PriceRow('Subtotal', '\$95.00'),
      const PriceRow('Tax (13%)', '\$12.35'),
      const PriceRow('Tip (15%)', '\$14.25'),
      const Divider(color: C.line),
      const PriceRow('Total', '\$121.60', total: true),
      Container(padding: const EdgeInsets.all(8), decoration: BoxDecoration(color: C.lsoft, borderRadius: BorderRadius.circular(10)), child: Row(children: [const Ic('crown', size: 14, color: C.link), const SizedBox(width: 6), Text('Chloe earns 9 points', style: sans(12, w: FontWeight.w600, color: C.link))])),
      const SizedBox(height: 6),
      Btn('Charge \$121.60', full: true, icon: 'card', onTap: () => s.go('s07')),
    ]));

Widget _paid(BuildContext c, AppState s) => Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Expanded(
        child: CardBox(child: Column(children: [
          const SizedBox(height: 12),
          Container(width: 110, height: 110, decoration: const BoxDecoration(shape: BoxShape.circle, color: Color(0xFFFBEAF1)), clipBehavior: Clip.antiAlias, child: Image.asset('assets/img/celebrate-bust.webp', fit: BoxFit.cover)),
          const SizedBox(height: 12),
          Text('\$121.60 paid', style: serif(32)),
          Text('Chloe Martin earned 9 points · Visa •••• 4242', style: sans(13, color: C.mut)),
          const SizedBox(height: 16),
          Wrap(spacing: 8, children: [Btn('Book next visit', small: true, icon: 'cal', onTap: () => s.go('s05')), Btn('Email receipt', small: true, kind: BtnKind.ghost, icon: 'mail', onTap: () => s.toast('Receipt sent', 'chloe@email.com', 'mail')), Btn('Print', small: true, kind: BtnKind.ghost, icon: 'receipt', onTap: () => s.toast('Printing', 'Front desk printer', 'receipt'))]),
          const SizedBox(height: 12),
          Btn('Done', small: true, onTap: () => s.root('s02')),
          const SizedBox(height: 8),
        ])),
      ),
      const SizedBox(width: 16),
      SizedBox(
        width: 320,
        child: CardBox(child: VStack(gap: 6, [
          Row(children: [const Logo(height: 18), const Spacer(), const Tag('Paid', tone: 'ok', dot: true)]),
          Text('Downtown · RCP-2026-0482 · Sat 4 Apr', style: sans(11.5, color: C.mut)),
          const SizedBox(height: 8),
          const PriceRow('Glow Facial', '\$95.00'),
          const PriceRow('Tax (13%)', '\$12.35'),
          const PriceRow('Tip', '\$14.25'),
          const Divider(color: C.line),
          const PriceRow('Total', '\$121.60', total: true),
        ])),
      ),
    ]);

// ───────────────────────── S08 Clients / S09 Client
Widget _clients(BuildContext c, AppState s) => VStack(gap: 16, [
      Row(children: [const Expanded(child: SearchBox(hint: 'Search name or phone')), const SizedBox(width: 12), Chips(const ['All', 'Today', 'VIP', 'New'], value: s.f('cl', 'All'), onSel: (v) => s.set(() => s.filter['cl'] = v)), Btn('Add client', small: true, icon: 'plus', onTap: () => s.toast('New client', 'Add name and phone', 'user'))]),
      CardBox(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        child: Column(children: [
          Padding(padding: const EdgeInsets.symmetric(vertical: 8), child: Row(children: [for (final (t, f) in [('Client', 3), ('Phone', 2), ('Last visit', 1), ('Visits', 1), ('Spent', 1), ('Points', 1)]) Expanded(flex: f, child: Text(t, style: sans(12, w: FontWeight.w600, color: C.mut)))])),
          for (final cl in _cls.where((x) => switch (s.f('cl', 'All')) { 'VIP' => x.tag == 'VIP', 'New' => x.tag == 'New', 'Today' => _aps.any((a) => a.client == x.id), _ => true })) ...[
            const Divider(height: 1, color: C.div),
            Tap(
              onTap: () {
                s.tab['client'] = cl.id;
                s.go('s09');
              },
              scale: 1,
              child: Padding(
                padding: const EdgeInsets.symmetric(vertical: 10),
                child: Row(children: [
                  Expanded(flex: 3, child: Row(children: [_ini(cl, size: 30), const SizedBox(width: 10), Text(cl.name, style: sans(13.5, w: FontWeight.w600)), if (cl.tag.isNotEmpty) ...[const SizedBox(width: 6), Tag(cl.tag, tone: cl.tag == 'VIP' ? 'ok' : 'rose')]])),
                  Expanded(flex: 2, child: Text(cl.phone, style: sans(13, color: C.mut))),
                  Expanded(child: Text(cl.last, style: sans(13))),
                  Expanded(child: Text('${cl.visits}', style: sans(13))),
                  Expanded(child: Text('\$${_n(cl.spent)}', style: sans(13))),
                  Expanded(child: Text(_n(cl.pts), style: sans(13))),
                ]),
              ),
            ),
          ],
        ]),
      ),
    ]);

Widget _client(BuildContext c, AppState s) {
  final cl = _cl(s.t('client', 'sj'));
  return VStack(gap: 16, [
    Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), gradient: const LinearGradient(colors: [Color(0xFF2A1226), Color(0xFF140C12)]), boxShadow: kSh),
      child: Row(children: [
        Container(width: 60, height: 60, decoration: BoxDecoration(color: C.rose.withValues(alpha: .25), shape: BoxShape.circle), child: Center(child: Text(cl.ini, style: sans(20, w: FontWeight.w700, color: const Color(0xFFF2B6CF))))),
        const SizedBox(width: 16),
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Row(children: [if (cl.tag.isNotEmpty) Tag(cl.tag, tone: 'ok', dot: true), Text('  Client since 2024 · Downtown', style: sans(12, color: Colors.white70))]), Text(cl.name, style: serif(32, color: Colors.white)), Text(cl.phone, style: sans(13, color: Colors.white70))])),
        Column(children: [Btn('Book', small: true, kind: BtnKind.white, icon: 'cal', onTap: () => s.go('s05')), const SizedBox(height: 8), Btn('Text', small: true, kind: BtnKind.white, icon: 'chat', onTap: () => s.toast('Message sent', cl.phone, 'chat'))]),
      ]),
    ),
    Grid(cols: 4, gap: 12, children: [_stat('Visits', '${cl.visits}', ''), _stat('Total spent', '\$${_n(cl.spent)}', ''), _stat('Points', _n(cl.pts), ''), _stat('Last visit', cl.last, '')]),
    Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Expanded(child: VStack(gap: 12, [Seg(const ['Visits', 'Purchases', 'Notes'], value: s.t('ctab', 'Visits'), onSel: (v) => s.set(() => s.tab['ctab'] = v)), ListCard(rows: [for (final (t, d, p) in [('Color Treatment', '28 Mar · Emily R.', '\$132.04'), ('Glow Facial', '12 Feb · Priya S.', '\$107.35'), ('Haircut & Blowdry', '24 Jan · Emily R.', '\$73.45')]) Li(icon: 'cal', title: t, sub: d, trailing: Text(p, style: sans(14, w: FontWeight.w700)))])])),
      const SizedBox(width: 16),
      SizedBox(width: 300, child: VStack(gap: 12, [CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Upcoming', style: sans(15, w: FontWeight.w600)), const Li(icon: 'cal', title: 'Today · 10:00 AM', sub: 'Color Treatment · Emily R.', trailing: Tag('Confirmed', tone: 'rose'))])), CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Team notes', color: C.gold), const SizedBox(height: 6), Text(cl.note.isEmpty ? 'No notes yet.' : cl.note, style: sans(13.5, h: 1.45))]))])),
    ]),
  ]);
}

// ───────────────────────── S10 Orders / S11 Refunds
Widget _orders(BuildContext c, AppState s) => VStack(gap: 16, [
      Seg(const ['Pending', 'Processing', 'Ready', 'Completed'], value: s.t('otab', 'Pending'), onSel: (v) => s.set(() => s.tab['otab'] = v)),
      ListCard(rows: [
        Li(leading: _ini(_cl('sj')), title: 'ORD-003 · Sarah Johnson', sub: 'Mon 6 Apr · 8:12 AM · Delivery', trailing: Row(mainAxisSize: MainAxisSize.min, children: [Text('\$92.66', style: sans(14, w: FontWeight.w700)), const SizedBox(width: 8), const Tag('Pending', tone: 'warn', dot: true)]), onTap: () => s.set(() => s.tab['ord'] = 'ORD-003')),
        Li(leading: _ini(_cl('gk')), title: 'ORD-004 · Grace Kim', sub: 'Today · 7:55 AM · Pickup', trailing: Row(mainAxisSize: MainAxisSize.min, children: [Text('\$51.98', style: sans(14, w: FontWeight.w700)), const SizedBox(width: 8), const Tag('Pending', tone: 'warn', dot: true)]), onTap: () => s.set(() => s.tab['ord'] = 'ORD-004')),
      ]),
    ]);

Widget _orderSide(BuildContext c, AppState s) => CardBox(child: VStack(gap: 8, [
      Row(children: [Text(s.t('ord', 'ORD-003').replaceAll('-', ' '), style: serif(24)), const Spacer(), const Tag('Pending', tone: 'warn', dot: true)]),
      Text('Sarah Johnson · Mon 6 Apr · 8:12 AM', style: sans(12, color: C.mut)),
      Li(leading: Photo(D.productPhoto['sh'], square: true, width: 36, height: 36, radius: 8), title: '2 × Silk Repair Shampoo', sub: '24 in stock', trailing: Text('\$64.00', style: sans(13, w: FontWeight.w700))),
      Li(leading: Photo(D.productPhoto['hc'], square: true, width: 36, height: 36, radius: 8), title: '1 × Calm Hand Cream', sub: '31 in stock', trailing: Text('\$18.00', style: sans(13, w: FontWeight.w700))),
      const PriceRow('Total paid', '\$92.66', total: true),
      Row(children: [const Ic('truck', size: 14, color: C.mut), const SizedBox(width: 6), Expanded(child: Text('88 Pacific Blvd, Vancouver, BC V6B 5A3', style: sans(12, color: C.mut)))]),
      const SizedBox(height: 6),
      Btn('Confirm order', full: true, icon: 'check', onTap: () => s.toast('Order confirmed', 'The client sees it in their app', 'check')),
      Btn('Decline & refund', full: true, kind: BtnKind.ghost, onTap: () => s.toast('Order declined', 'Refund issued to Visa 4242', 'refresh')),
      Text("The client sees each step in their app's order tracker.", style: sans(11.5, color: C.mut)),
    ]));

Widget _refunds(BuildContext c, AppState s) => VStack(gap: 16, [
      Grid(cols: 2, gap: 12, children: [
        for (final (cl, ord, st, amt, reason, text) in [('sj', 'ORD-001 · Today · 8:30 AM', 'Open', '\$36.16', 'Product damaged', '“The pump on one bottle arrived cracked and leaked in the box.”'), ('lt', 'ORD-0098 · 28 Mar', 'Approved', '\$18.00', 'Wrong item received', '“Got the hand cream instead of the mask.”')])
          CardBox(child: VStack(gap: 10, [
            Row(children: [_ini(_cl(cl)), const SizedBox(width: 10), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(_cl(cl).name, style: sans(14, w: FontWeight.w700)), Text(ord, style: sans(11.5, color: C.mut))])), Tag(st, tone: st == 'Open' ? 'warn' : 'ok', dot: true)]),
            Row(children: [Text(reason, style: sans(13, w: FontWeight.w700)), const Spacer(), Text(amt, style: serif(22))]),
            Text(text, style: sans(13, color: C.mut, h: 1.4)),
            Row(children: [for (var i = 0; i < 2; i++) Padding(padding: const EdgeInsets.only(right: 8), child: Photo(D.productPhoto['sh'], square: true, width: 48, height: 48, radius: 10)), Text('2 photos from the client', style: sans(11.5, color: C.mut))]),
            if (st == 'Open') Row(children: [Btn('Approve refund', small: true, icon: 'check', onTap: () => s.toast('Refund approved', '\$36.16 back to Visa 4242', 'refresh')), const SizedBox(width: 8), Btn('Decline', small: true, kind: BtnKind.ghost, onTap: () => s.toast('Refund declined', 'The client gets the reason', 'x'))]) else Text('Refunded to Visa •••• 4342 · processed by Anna B.', style: sans(11.5, color: C.mut)),
          ])),
      ]),
      const Note('Refunds go back to the original payment method. The client sees the status in their app.'),
    ]);

// ───────────────────────── S12 Team
Widget _team(BuildContext c, AppState s) {
  final days = ['Mon 30', 'Tue 31', 'Wed 1', 'Thu 2', 'Fri 3', 'Sat 4', 'Sun 5'];
  final shifts = {
    'er': ['9–5', '9–5', 'Off', '10–6', '10–6', '9–5', 'Off'],
    'ml': ['Off', '10–6', '10–6', '10–6', '12–8', '9–5', 'Off'],
    'ps': ['9–5', 'Off', '9–5', '9–5', '12–8', '9–4', '10–5'],
    'dk': ['12–8', '12–8', '9–5', 'Off', 'Off', '9–6', '10–5'],
  };
  return VStack(gap: 16, [
    Grid(cols: 4, gap: 12, children: [
      for (final (i, st) in D.staff.indexed)
        CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [Avatar(st.img, size: 40), const SizedBox(width: 10), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(st.name, style: sans(14, w: FontWeight.w700)), Text(st.role, style: sans(11.5, color: C.mut))]))]),
          const SizedBox(height: 10),
          Tag(i == 1 || i == 2 ? 'In service' : 'Free now', tone: i == 1 || i == 2 ? 'rose' : 'ok', dot: true),
          const SizedBox(height: 8),
          Text('Next ${['10:00 AM', '11:30 AM', '12:30 PM', '10:30 AM'][i]}', style: sans(12, color: C.mut)),
          const SizedBox(height: 8),
          Row(children: [Text('Booked today', style: sans(11.5, color: C.mut)), const Spacer(), Text('${[78, 47, 90, 22][i]}%', style: sans(11.5, w: FontWeight.w700))]),
          const SizedBox(height: 4),
          ClipRRect(borderRadius: BorderRadius.circular(3), child: LinearProgressIndicator(value: [78, 47, 90, 22][i] / 100, minHeight: 5, color: C.rose, backgroundColor: C.rsoft)),
        ])),
    ]),
    CardBox(child: Column(children: [
      Row(children: [SizedBox(width: 140, child: Text('Specialist', style: sans(12, color: C.mut))), for (final d in days) Expanded(child: Text(d, textAlign: TextAlign.center, style: sans(12, color: C.mut)))]),
      for (final st in D.staff)
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Row(children: [
            SizedBox(width: 140, child: Row(children: [Avatar(st.img, size: 28), const SizedBox(width: 8), Text(st.name, style: sans(13, w: FontWeight.w600))])),
            for (var d = 0; d < 7; d++)
              Expanded(child: Container(margin: const EdgeInsets.symmetric(horizontal: 3), height: 30, alignment: Alignment.center, decoration: BoxDecoration(color: d == 5 ? C.rose : (shifts[st.id]![d] == 'Off' ? C.surf2 : C.rsoft), borderRadius: BorderRadius.circular(8)), child: Text(shifts[st.id]![d], style: sans(12, w: FontWeight.w600, color: d == 5 ? Colors.white : (shifts[st.id]![d] == 'Off' ? C.mut : C.rink))))),
          ]),
        ),
    ])),
    Row(children: [Btn('Request time off', small: true, kind: BtnKind.ghost, icon: 'cal', onTap: () => s.toast('Request sent', 'The manager will reply today', 'cal')), const SizedBox(width: 8), Btn('Swap a shift', small: true, kind: BtnKind.ghost, icon: 'refresh', onTap: () => s.toast('Swap requested', 'Waiting for a colleague', 'refresh'))]),
  ]);
}

// ───────────────────────── S13 Reports
Widget _bar(String k, double v, {String? pct}) => Padding(padding: const EdgeInsets.symmetric(vertical: 4), child: Row(children: [SizedBox(width: 120, child: Text(k, style: sans(12))), Expanded(child: ClipRRect(borderRadius: BorderRadius.circular(3), child: LinearProgressIndicator(value: v, minHeight: 7, color: C.rose, backgroundColor: C.surf2))), SizedBox(width: 40, child: Text(pct ?? '', textAlign: TextAlign.right, style: sans(12, w: FontWeight.w600)))]));

Widget _reports(BuildContext c, AppState s) {
  final rev = [1.6, 1.8, 1.3, 1.9, 2.2, 3.4, 1.1];
  return VStack(gap: 16, [
    Row(children: [SizedBox(width: 260, child: Seg(const ['Today', 'Week', 'Month'], value: s.t('rp', 'Week'), onSel: (v) => s.set(() => s.tab['rp'] = v))), const Spacer(), Btn('Export CSV', small: true, kind: BtnKind.ghost, icon: 'download', onTap: () => s.toast('Exported', 'reports-week.csv', 'download'))]),
    Grid(cols: 4, gap: 12, children: [_stat('Revenue', '\$12,560', '+9% vs previous', dc: C.link), _stat('Appointments', '94', '+6%', dc: C.link), _stat('Avg. ticket', '\$135', '+4%', dc: C.link), _stat('No-shows', '3', '2.8% rate', dc: C.warn)]),
    Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Expanded(
        flex: 3,
        child: CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [Text('Revenue', style: sans(16, w: FontWeight.w600)), const Spacer(), Text('Sample data · CAD', style: sans(11, color: C.mut))]),
          const SizedBox(height: 12),
          SizedBox(
            height: 150,
            child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
              for (var i = 0; i < 7; i++)
                Expanded(child: Padding(padding: const EdgeInsets.symmetric(horizontal: 6), child: Column(mainAxisAlignment: MainAxisAlignment.end, children: [Text('${rev[i]}k', style: sans(10, color: C.mut)), const SizedBox(height: 4), Container(height: rev[i] / 3.4 * 110, decoration: BoxDecoration(color: i == 5 ? C.rose : C.rsoft, borderRadius: BorderRadius.circular(6))), const SizedBox(height: 4), Text(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i], style: sans(10.5, color: C.mut))]))),
            ]),
          ),
        ])),
      ),
      const SizedBox(width: 16),
      Expanded(flex: 2, child: CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Service mix', style: sans(16, w: FontWeight.w600)), const SizedBox(height: 8), _bar('Color', .38, pct: '38%'), _bar('Hair', .27, pct: '27%'), _bar('Skin', .16, pct: '16%'), _bar('Massage', .11, pct: '11%'), _bar('Nails', .05, pct: '5%'), _bar('Grooming', .03, pct: '3%')]))),
    ]),
    Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Expanded(child: ListCard(title: 'Team leaderboard', rows: [for (final (i, st) in D.staff.indexed) Li(leading: Avatar(st.img, size: 36), title: st.name, sub: '${[31, 26, 22, 15][i]} appointments · ${st.rate}', trailing: Text('\$${['4,120', '3,560', '2,480', '1,610'][i]}', style: sans(14, w: FontWeight.w700)))])),
      const SizedBox(width: 16),
      Expanded(child: CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Retail', style: sans(16, w: FontWeight.w600)), const SizedBox(height: 8), for (final (p, n) in [('Silk Repair Shampoo', 18), ('Botanical Body Oil', 13), ('Clay Reset Mask', 10), ('Ceramic Styling Comb', 7), ('Calm Hand Cream', 5)]) _bar(p, n / 18, pct: '$n'), Text('Units sold this week', style: sans(11, color: C.mut))]))),
    ]),
  ]);
}

// ───────────────────────── S14 Inventory
Widget _stock(BuildContext c, AppState s) {
  const stock = {'sh': 24, 'oil': 6, 'mask': 3, 'comb': 15, 'hc': 31, 'set': 2};
  return VStack(gap: 16, [
    Banner2('Clay Reset Mask, The Weekend Set running low.', tone: 'warn', icon: 'alert', action: Btn('Reorder all low', small: true, onTap: () => s.toast('Reorder sent', '2 products to the supplier', 'truck'))),
    CardBox(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      child: Column(children: [
        Padding(padding: const EdgeInsets.symmetric(vertical: 8), child: Row(children: [for (final (t, f) in [('Product', 3), ('Size', 1), ('Price', 1), ('In stock', 1), ('Adjust', 1)]) Expanded(flex: f, child: Text(t, style: sans(12, w: FontWeight.w600, color: C.mut)))])),
        for (final p in D.products) ...[
          const Divider(height: 1, color: C.div),
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 10),
            child: Row(children: [
              Expanded(flex: 3, child: Row(children: [Photo(D.productPhoto[p.id], square: true, width: 36, height: 36, radius: 8), const SizedBox(width: 10), Text(p.name, style: sans(13.5, w: FontWeight.w600))])),
              Expanded(child: Text(p.size, style: sans(13, color: C.mut))),
              Expanded(child: Text(money(p.price), style: sans(13))),
              Expanded(child: Align(alignment: Alignment.centerLeft, child: Tag('${int.tryParse(s.tab['stk_${p.id}'] ?? '') ?? stock[p.id]} left', tone: (stock[p.id]! < 5) ? 'bad' : (stock[p.id]! < 10 ? 'warn' : 'ok'), dot: true))),
              Expanded(
                child: Row(children: [
                  Tap(onTap: () => s.set(() => s.tab['stk_${p.id}'] = '${(int.tryParse(s.tab['stk_${p.id}'] ?? '') ?? stock[p.id]!) - 1}'), child: const Ic('minus', size: 16)),
                  const SizedBox(width: 12),
                  Text('${int.tryParse(s.tab['stk_${p.id}'] ?? '') ?? stock[p.id]}', style: sans(13, w: FontWeight.w700)),
                  const SizedBox(width: 12),
                  Tap(onTap: () => s.set(() => s.tab['stk_${p.id}'] = '${(int.tryParse(s.tab['stk_${p.id}'] ?? '') ?? stock[p.id]!) + 1}'), child: const Ic('plus', size: 16)),
                ]),
              ),
            ]),
          ),
        ],
      ]),
    ),
    const Note('Stock updates in the customer app straight away. Orders confirmed in Shop orders take stock off automatically.'),
  ]);
}

// ───────────────────────── S15 Settings
Widget _settings(BuildContext c, AppState s) => VStack(gap: 16, [
      CardBox(child: Row(children: [const IcTile('store'), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Open for bookings', style: sans(14.5, w: FontWeight.w700)), Text('Clients can book and check in from the app.', style: sans(12.5, color: C.mut))])), Toggle(value: s.tog('open'), onChanged: (v) => s.set(() => s.toggles['open'] = v))])),
      CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Opening hours', style: sans(16, w: FontWeight.w600)), for (final h in D.hours) Padding(padding: const EdgeInsets.symmetric(vertical: 8), child: Row(children: [Text(h[0], style: sans(13.5, w: FontWeight.w600)), const Spacer(), Text(h[1], style: sans(13.5)), const SizedBox(width: 12), Text('Edit', style: sans(12.5, w: FontWeight.w700, color: C.rink))]))])),
      ListCard(title: 'Booking rules', rows: const [
        Li(icon: 'shield', title: 'Free cancellation window', sub: '24 hours before the visit', trailing: Tag('24 h')),
        Li(icon: 'hourglass', title: 'Slot hold at review', sub: 'Time held while the client confirms', trailing: Tag('5 min')),
        Li(icon: 'qr', title: 'Check-in opens', sub: 'Before the appointment', trailing: Tag('2 h')),
        Li(icon: 'crown', title: 'Points rate', sub: '1 point per \$10 after tax and discounts', trailing: Tag('1 / \$10')),
      ]),
    ]);

Widget _settingsSide(BuildContext c, AppState s) => VStack(gap: 12, [
      CardBox(child: VStack(gap: 8, [Eyebrow('This device', color: C.gold), Text('Front desk iPad', style: sans(15, w: FontWeight.w700)), Text('Signed in as Anna B. · auto-lock after 5 min', style: sans(12, color: C.mut)), Btn('Lock now', full: true, small: true, icon: 'lock', onTap: () => s.root('s01'))])),
      CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Location', color: C.gold), const SizedBox(height: 8), for (final x in D.salons) ...[Opt(title: x.name, sub: x.addr, selected: x.id == 'dt'), const SizedBox(height: 8)]])),
    ]);

// ───────────────────────── S16 Activity / S17 Offline / S18 Quiet
Widget _activity(BuildContext c, AppState s) => ListCard(rows: [
      for (final (i, t, d, at, go) in [('cal', 'New booking', 'Zoe Adams · Glow Facial with Priya · 12:30 PM', '7:58 AM', 's03'), ('bag', 'New order ORD-004', 'Grace Kim · Botanical Body Oil · pickup', '7:55 AM', 's10'), ('refresh', 'Refund requested', 'Sarah Johnson · ORD-001 · \$36.16', '8:30 AM', 's11'), ('star', '5-star review', '“Emily listened to exactly what I wanted.” — Linh T.', '9:52 AM yesterday', 's13'), ('alert', 'Low stock', 'Clay Reset Mask — 3 left', 'Yesterday', 's14')])
        Li(icon: i, title: t, sub: d, trailing: Row(mainAxisSize: MainAxisSize.min, children: [Text(at, style: sans(12, color: C.mut)), const SizedBox(width: 8), const Ic('right', size: 16, color: C.mut)]), onTap: () => s.go(go)),
    ]);

Widget _offline(BuildContext c, AppState s) => VStack(gap: 16, [
      Banner2('No connection. The schedule is from 9:38 AM. Check-ins are saved on this iPad and sync when you’re back online.', tone: 'warn', icon: 'wifioff', action: Btn('Retry', small: true, icon: 'refresh', onTap: () => s.root('s02'))),
      ListCard(title: 'Waiting to sync', rows: const [
        Li(icon: 'check', title: 'Emma Wilson checked in', sub: '10:24 AM · saved offline', trailing: Tag('Queued', tone: 'warn', dot: true)),
        Li(icon: 'card', title: 'Card payments', sub: 'Paused — take cash or retry when online', trailing: Tag('Paused', tone: 'bad', dot: true)),
      ]),
      Opacity(opacity: .7, child: _schedule(c, s, from: 8, to: 12)),
    ]);

Widget _quiet(BuildContext c, AppState s) => CardBox(
      child: Column(children: [
        const SizedBox(height: 24),
        Container(width: 96, height: 96, decoration: const BoxDecoration(shape: BoxShape.circle, color: Color(0xFFFBEAF1)), clipBehavior: Clip.antiAlias, child: Image.asset('assets/img/sleepy-bust.webp', fit: BoxFit.cover)),
        const SizedBox(height: 12),
        Text('Nothing booked yet', style: sans(19, w: FontWeight.w700)),
        Text('Sunday opens at 10:00 AM. Walk-ins and app bookings will show here.', textAlign: TextAlign.center, style: sans(13.5, color: C.mut)),
        const SizedBox(height: 16),
        Row(mainAxisSize: MainAxisSize.min, children: [Btn('New booking', small: true, icon: 'plus', onTap: () => s.go('s05')), const SizedBox(width: 8), Btn('Back to today', small: true, kind: BtnKind.ghost, onTap: () => s.root('s02'))]),
        const SizedBox(height: 24),
      ]),
    );
