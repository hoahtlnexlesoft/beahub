// C50–C59 · Rewards, vouchers, points and gift cards.
import 'package:flutter/material.dart';
import '../core/cards.dart';
import '../core/data.dart';
import '../core/shell.dart';
import '../core/state.dart';
import '../core/tokens.dart';
import '../core/ui.dart';

const _g = 'Rewards';
const _rwImg = 'photo-1695527081827-fdbc4e77be9b';

void registerRewards() => register([
      ScreenDef('c50', _g, 'Rewards', nav: 'rewards', title: 'Rewards', body: _rewards),
      ScreenDef('c51', _g, 'Rewards catalog', title: 'Rewards catalog', body: _catalog),
      ScreenDef('c52', _g, 'Reward details', title: 'Reward', body: _reward),
      ScreenDef('c53', _g, 'Redeem reward', title: 'Redeem reward', body: _redeem),
      ScreenDef('c54', _g, 'My vouchers', title: 'My vouchers', body: _vouchers),
      ScreenDef('c55', _g, 'Voucher details', title: 'Voucher', body: _voucher, side: _voucherSide),
      ScreenDef('c56', _g, 'Points history', title: 'Points history', body: _points),
      ScreenDef('c57', _g, 'Gift cards', title: 'Gift cards', body: _gifts),
      ScreenDef('c58', _g, 'Gift card details', title: 'Gift card', body: _gift),
      ScreenDef('c59', _g, 'Buy a gift card', title: 'Buy a gift card', body: _buyGift),
    ]);

String _n(int n) => n.toString().replaceAllMapped(RegExp(r'(\d)(?=(\d{3})+$)'), (m) => '${m[1]},');

/// The satin champagne points card.
Widget _satin(BuildContext c, AppState s, {required String sub, required String cta, required VoidCallback onTap, bool name = true}) => Container(
      decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), boxShadow: kSh, color: const Color(0xFFEFE3D3)),
      clipBehavior: Clip.antiAlias,
      child: Stack(children: [
        const Positioned.fill(child: Photo('rewards-silk')),
        const Positioned.fill(child: DecoratedBox(decoration: BoxDecoration(gradient: LinearGradient(colors: [Color(0xD9FAF3E9), Color(0x73FAF3E9), Color(0x00FAF3E9)])))),
        Padding(
          padding: const EdgeInsets.all(18),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [const Ic('crown', size: 15, color: Color(0xFFB08A4E)), const SizedBox(width: 6), Text('BEAHUB REWARDS · DOWNTOWN', style: eyebrow(color: const Color(0xFF5A4126)).copyWith(fontSize: 10.5)), const Spacer(), Container(width: 32, height: 32, decoration: BoxDecoration(color: Colors.white.withValues(alpha: .7), shape: BoxShape.circle), child: const Center(child: Ic('gift', size: 16, color: Color(0xFF5A4126))))]),
            const SizedBox(height: 16),
            Row(crossAxisAlignment: CrossAxisAlignment.baseline, textBaseline: TextBaseline.alphabetic, children: [Text(_n(D.points), style: serif(44, color: const Color(0xFF24160E), h: 1)), const SizedBox(width: 8), Text('POINTS', style: sans(12, w: FontWeight.w700, color: const Color(0xFF5A4126), ls: 2))]),
            const SizedBox(height: 6),
            Text(sub, style: serif(15, color: const Color(0xFF3B2A1C), h: 1.35)),
            const SizedBox(height: 14),
            if (name) ...[Container(height: 1, color: const Color(0x33B08A4E)), const SizedBox(height: 10), Text('Sarah Johnson · ${D.code}', style: sans(12, color: const Color(0xFF5E4A38))), const SizedBox(height: 12)],
            Btn(cta, small: true, arrow: true, onTap: onTap),
          ]),
        ),
      ]),
    );

Widget _rewardCard(BuildContext c, AppState s, Reward r, {double h = 170}) => PhotoCard(
      img: _rwImg,
      square: true,
      title: r.title,
      height: h,
      titleSize: 17,
      topLeft: GlassTag(r.type),
      onTap: () {
        s.curReward = r.id;
        s.go('c52');
      },
      bottom: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(r.type == 'Points' ? 'Ready to redeem' : 'Unlocks automatically', style: sans(12.5, color: Colors.white70)),
        const SizedBox(height: 8),
        Container(width: 34, height: 24, decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(999)), child: const Center(child: Ic('right', size: 14))),
      ]),
    );

Widget _voucherRow(AppState s, Voucher v) => CardBox(
      padding: const EdgeInsets.all(12),
      onTap: () {
        s.curVoucher = v.code;
        s.go('c55');
      },
      child: Row(children: [
        Container(
          width: 60,
          height: 60,
          decoration: BoxDecoration(borderRadius: BorderRadius.circular(14), image: const DecorationImage(image: AssetImage('assets/img/rewards-silk.jpg'), fit: BoxFit.cover)),
          child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [Text(v.val.split(' ').first, style: serif(20, color: const Color(0xFF24160E), h: 1)), Text('OFF', style: sans(9, w: FontWeight.w700, color: const Color(0xFF5A4126), ls: 1.5))]),
        ),
        const SizedBox(width: 12),
        Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow(v.code, color: C.gold), Text(v.title, style: sans(17, w: FontWeight.w700)), Text(v.exp, style: sans(12.5, color: C.mut))])),
        const Ic('right', size: 18, color: C.mut),
      ]),
    );

// ───────────────────────── C50
Widget _rewards(BuildContext c, AppState s) {
  final tablet = Device.tablet(c);
  final visits = CardBox(child: VStack(gap: 12, [
    Row(children: [Eyebrow('Visit reward', color: C.gold), const Spacer(), Text.rich(TextSpan(style: sans(12.5, color: C.mut), children: [TextSpan(text: '3', style: sans(13, w: FontWeight.w700, color: C.ink)), const TextSpan(text: ' of 5 visits')]))]),
    Text('Two more visits unlock a free trim.', style: sans(17, w: FontWeight.w600)),
    Row(children: [
      for (var i = 0; i < 5; i++) ...[
        if (i > 0) Expanded(child: Container(height: 2, color: i <= 3 ? C.rose.withValues(alpha: .4) : C.line)),
        Container(
          width: 40,
          height: 40,
          alignment: Alignment.center,
          decoration: BoxDecoration(shape: BoxShape.circle, gradient: i < 3 ? const LinearGradient(colors: [Color(0xFFE65A95), Color(0xFFC22E6C)]) : null, color: i == 4 ? const Color(0xFFF6EEDD) : (i == 3 ? C.surf : null), border: i == 3 ? Border.all(color: C.line, width: 1.5) : (i == 4 ? Border.all(color: const Color(0xFFD8C39A)) : null)),
          child: i < 3 ? const Ic('check', size: 16, color: Colors.white) : (i == 4 ? const Ic('gift', size: 18, color: Color(0xFF8C6614)) : Text('4', style: sans(14, w: FontWeight.w700))),
        ),
      ]
    ]),
    Tap(onTap: () => s.go('c56'), child: Row(children: [Text('Points history', style: sans(14, w: FontWeight.w700, color: C.rink)), const Ic('right', size: 14, color: C.rink)])),
  ]));
  final bday = Container(
    height: 170,
    decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.card), color: const Color(0xFFFBF2F0), border: Border.all(color: C.line), boxShadow: kLift),
    clipBehavior: Clip.antiAlias,
    child: Stack(children: [
      Positioned(right: 0, top: 0, bottom: 0, width: 190, child: ShaderMask(shaderCallback: (r) => const LinearGradient(colors: [Color(0x00FFFFFF), Colors.white], stops: [0, .4]).createShader(r), blendMode: BlendMode.dstIn, child: const Photo('offer-birthday'))),
      Padding(
        padding: const EdgeInsets.all(16),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Eyebrow('Birthday reward', color: C.gold),
          const SizedBox(height: 6),
          Text('A free blowdry, on us.', style: sans(20, w: FontWeight.w700)),
          SizedBox(width: 170, child: Text('Yours all through your birthday month.', style: sans(13.5, color: C.mut))),
          const Spacer(),
          Btn('Add birthday', small: true, icon: 'gift', onTap: () => s.go('c61')),
        ]),
      ),
    ]),
  );
  final avail = D.rewards.where((r) => r.type != 'Visits').take(3).toList();
  return VStack([
    _satin(c, s, sub: 'Enough for a Free Glow Facial — 2 rewards ready to redeem.', cta: 'Browse rewards', onTap: () => s.go('c51')),
    tablet ? Grid(cols: 2, children: [visits, bday]) : visits,
    if (!tablet) bday,
    SecHead('Available rewards', action: 'See all', onAction: () => s.go('c51')),
    Grid(cols: tablet ? 3 : 2, gap: 8, children: [for (final r in avail.take(tablet ? 3 : 2)) _rewardCard(c, s, r)]),
    if (!tablet) _rewardCard(c, s, avail[2], h: 180),
    SecHead('Your vouchers', action: 'See all', onAction: () => s.go('c54')),
    Grid(cols: tablet ? 2 : 1, gap: 8, children: [for (final v in D.vouchers.take(2)) _voucherRow(s, v)]),
  ]);
}

// ───────────────────────── C51
Widget _catalog(BuildContext c, AppState s) {
  final f = s.f('cat', 'All');
  final list = D.rewards.where((r) => f == 'All' || r.type == f).toList();
  return VStack([
    Chips(const ['All', 'Points', 'Visits', 'Birthday'], value: f, onSel: (v) => s.set(() => s.filter['cat'] = v)),
    Grid(cols: Device.tablet(c) ? 3 : 2, gap: 8, children: [for (final r in list.where((r) => r.type != 'Visits')) _rewardCard(c, s, r)]),
    for (final r in list.where((r) => r.type == 'Visits')) _rewardCard(c, s, r, h: 150),
    const Note('Vouchers and gift cards are issued instantly where eligible.', icon: 'bolt'),
  ]);
}

// ───────────────────────── C52
Widget _reward(BuildContext c, AppState s) {
  final r = D.rewards.firstWhere((x) => x.id == s.curReward);
  return VStack([
    DarkHero(img: _rwImg, square: true, height: 230, children: [
      Row(children: [Text('${r.type.toUpperCase()} REWARD', style: eyebrow(color: const Color(0xFFF2B6CF))), const SizedBox(width: 8), GlassTag(r.cost > 0 ? '${r.cost} ${r.unit == 'points' ? 'pts' : r.unit}' : r.unit, icon: 'crown')]),
      const SizedBox(height: 6),
      Text(r.title, style: sans(23, w: FontWeight.w700, color: Colors.white)),
      Text(r.note, style: sans(13.5, color: Colors.white70)),
      const SizedBox(height: 8),
      Row(children: [Text('\$10', style: serif(32, color: Colors.white, h: 1)), const SizedBox(width: 10), Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('VALUE', style: eyebrow(color: const Color(0xFFF2B6CF))), Text('Balance 1,240 pts', style: sans(12, color: Colors.white70))])]),
      const SizedBox(height: 12),
      Btn('Redeem for ${r.cost} points', small: true, arrow: true, onTap: () => s.go('c53')),
    ]),
    Facts(const [('wallet', 'Value', '\$10.00'), ('clock', 'Validity', '90 days'), ('pin', 'Where', 'All BeaHub salons'), ('user', 'Eligibility', 'Earning at this salon')]),
    const CheckList(['One voucher per booking.', 'One reward per redemption', 'Not combinable with other vouchers', 'Valid for 90 days after redemption'], title: 'Terms'),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Good to know', style: sans(17, w: FontWeight.w600)), const SizedBox(height: 8), Text('Your points are deducted only after you confirm. If anything fails, your balance stays unchanged.', style: sans(14, color: C.mut, h: 1.5))])),
  ]);
}

// ───────────────────────── C53
Widget _redeem(BuildContext c, AppState s) {
  final r = D.rewards.firstWhere((x) => x.id == s.curReward);
  return VStack([
    DarkHero(img: _rwImg, square: true, height: 240, children: [
      Row(children: [const Ic('crown', size: 14, color: Color(0xFFE9C988)), const SizedBox(width: 6), Text('BEAHUB REWARDS', style: eyebrow(color: const Color(0xFFE9C988)))]),
      const SizedBox(height: 6),
      Text(r.title, style: sans(23, w: FontWeight.w700, color: Colors.white)),
      Text('Worth \$10.00 · One voucher, ready in your wallet', style: sans(13.5, color: Colors.white70)),
      const SizedBox(height: 12),
      GlassTag('${r.cost} points'),
    ]),
    CardBox(child: VStack(gap: 10, [
      Row(children: [Text('Your balance', style: sans(14, color: C.mut)), const Spacer(), Text('1,240 points', style: sans(16, w: FontWeight.w700))]),
      ClipRRect(borderRadius: BorderRadius.circular(4), child: LinearProgressIndicator(value: .92, minHeight: 6, color: C.rose, backgroundColor: C.rsoft)),
      Row(children: [Text('—  This reward', style: sans(14, color: C.mut)), const Spacer(), Text('-${r.cost} points', style: sans(14, color: C.mut))]),
      const Divider(color: C.line),
      Row(children: [Text('Balance after', style: sans(15, w: FontWeight.w700)), const Spacer(), Text('${_n(D.points - r.cost)} points', style: sans(20, w: FontWeight.w700))]),
    ])),
    const Note('Points are taken only once. If anything goes wrong, your balance stays the same.'),
    Btn('Redeem for ${r.cost} points', full: true, onTap: () {
      s.go('c54');
      s.toast('Reward redeemed', '${r.title} is in your vouchers', 'gift');
    }),
    Center(child: Tap(onTap: s.back, child: Padding(padding: const EdgeInsets.all(8), child: Text('Not now', style: sans(15, w: FontWeight.w700, color: C.mut))))),
  ]);
}

// ───────────────────────── C54
Widget _vouchers(BuildContext c, AppState s) {
  final seg = s.t('vch', 'Available');
  return VStack([
    Seg(const ['Available', 'Used', 'Expired'], value: seg, onSel: (v) => s.set(() => s.tab['vch'] = v)),
    const SearchBox(hint: 'Search vouchers'),
    if (seg == 'Available') Grid(cols: Device.tablet(c) ? 2 : 1, gap: 8, children: [for (final v in D.vouchers.where((v) => !v.offer)) _voucherRow(s, v)]) else CardBox(child: Column(children: [const SizedBox(height: 8), const IcTile('ticket', size: 56), const SizedBox(height: 10), Text('Nothing here yet', style: sans(17, w: FontWeight.w700)), const SizedBox(height: 8)])),
    const Note('One voucher per booking or order. Vouchers are validated before they’re applied.'),
  ]);
}

// ───────────────────────── C55 Voucher pass
Widget _voucher(BuildContext c, AppState s) {
  final v = D.vouchers.firstWhere((x) => x.code == s.curVoucher, orElse: () => D.vouchers.first);
  final until = v.exp.replaceFirst(RegExp(r'^(Expires|Valid until)\s*'), '');
  final scope = v.shopOnly ? 'Shop products' : (v.title.toLowerCase().contains('colour') ? 'Colour services' : 'All services');
  Widget step(String n, String t, String d) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 8),
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [Container(width: 28, height: 28, alignment: Alignment.center, decoration: const BoxDecoration(shape: BoxShape.circle, gradient: kOrb), child: Text(n, style: sans(13, w: FontWeight.w700, color: Colors.white))), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(t, style: sans(15, w: FontWeight.w600)), Text(d, style: sans(14, color: C.mut, h: 1.45))]))]),
      );
  return VStack([
    Container(
      decoration: BoxDecoration(borderRadius: BorderRadius.circular(24), boxShadow: const [BoxShadow(color: Color(0x8C503219), blurRadius: 44, spreadRadius: -30, offset: Offset(0, 24))]),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(24),
        child: Column(children: [
          Container(
            decoration: const BoxDecoration(image: DecorationImage(image: AssetImage('assets/img/rewards-silk.jpg'), fit: BoxFit.cover)),
            child: Container(
              padding: const EdgeInsets.fromLTRB(20, 20, 20, 24),
              decoration: const BoxDecoration(gradient: LinearGradient(colors: [Color(0xD1FAF3E9), Color(0x73FAF3E9), Color(0x00FAF3E9)])),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(children: [const Ic('crown', size: 15, color: Color(0xFFB08A4E)), const SizedBox(width: 6), Text('BEAHUB · VOUCHER', style: eyebrow(color: const Color(0xFF5A4126))), const Spacer(), Container(padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4), decoration: BoxDecoration(color: Colors.white.withValues(alpha: .75), borderRadius: BorderRadius.circular(999)), child: Row(children: [Container(width: 7, height: 7, decoration: const BoxDecoration(color: C.leaf, shape: BoxShape.circle)), const SizedBox(width: 6), Text('Active', style: sans(12, w: FontWeight.w600, color: const Color(0xFF2F5A17)))]))]),
                const SizedBox(height: 12),
                Row(crossAxisAlignment: CrossAxisAlignment.baseline, textBaseline: TextBaseline.alphabetic, children: [Text(v.val.split(' ').first, style: serif(Device.tablet(c) ? 88 : 72, color: const Color(0xFF24160E), h: .95, ls: -2)), const SizedBox(width: 8), Text('OFF', style: sans(13, w: FontWeight.w700, color: const Color(0xFF5A4126), ls: 2.6))]),
                const SizedBox(height: 10),
                Text(v.title, style: serif(26, w: FontWeight.w500, color: const Color(0xFF24160E))),
                Text(v.shopOnly ? 'On your next order in the BeaHub shop' : 'On any eligible service · one per booking', style: sans(14, color: const Color(0xFF5E4A38))),
              ]),
            ),
          ),
          Container(
            color: C.surf,
            height: 24,
            child: Stack(clipBehavior: Clip.none, children: [
              Positioned.fill(left: 24, right: 24, child: LayoutBuilder(builder: (_, cs) => Center(child: Text('-' * (cs.maxWidth / 7).floor(), maxLines: 1, overflow: TextOverflow.clip, style: sans(12, color: const Color(0xFFD9D2CE)))))),
              Positioned(left: -12, top: 0, child: Container(width: 24, height: 24, decoration: const BoxDecoration(color: C.bg, shape: BoxShape.circle))),
              Positioned(right: -12, top: 0, child: Container(width: 24, height: 24, decoration: const BoxDecoration(color: C.bg, shape: BoxShape.circle))),
            ]),
          ),
          Container(
            color: C.surf,
            padding: const EdgeInsets.fromLTRB(20, 4, 20, 20),
            child: VStack(gap: 16, [
              Row(children: [
                Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Valid until'), const SizedBox(height: 4), Text(until, style: sans(15, w: FontWeight.w600))])),
                Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Applies to'), const SizedBox(height: 4), Text(scope, style: sans(15, w: FontWeight.w600))])),
              ]),
              Container(
                padding: const EdgeInsets.fromLTRB(16, 12, 12, 12),
                decoration: BoxDecoration(color: const Color(0xFFF7F2EE), borderRadius: BorderRadius.circular(16)),
                child: Row(children: [
                  Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Eyebrow('Voucher code'), Text(v.code, style: serif(22, ls: 3))])),
                  Btn('Copy', small: true, kind: BtnKind.ghost, icon: 'copy', onTap: () => s.toast('Code copied', v.code, 'copy')),
                ]),
              ),
              Column(children: [SizedBox(height: 52, width: 260, child: CustomPaint(painter: _Barcode(v.code))), const SizedBox(height: 8), Text('Or show this at reception', style: sans(12.5, color: C.mut))]),
            ]),
          ),
        ]),
      ),
    ),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text('How to use', style: sans(17, w: FontWeight.w600)),
      const SizedBox(height: 8),
      step('1', v.shopOnly ? 'Add products to your bag' : 'Book a service', v.shopOnly ? 'Anything in the BeaHub shop qualifies.' : 'Pick any eligible service, stylist and time.'),
      step('2', 'Applied at review', 'We add the voucher before you confirm — no code to type.'),
      step('3', 'Or show it in salon', 'Reception scans the barcode at checkout.'),
    ])),
    CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Terms', style: sans(17, w: FontWeight.w600)), const SizedBox(height: 8), Text('One voucher per ${v.shopOnly ? 'order' : 'booking'}. ${v.title} cannot be exchanged for cash or combined with other vouchers. Valid at all BeaHub salons until $until.', style: sans(14, color: C.mut, h: 1.55))])),
    if (!Device.tablet(c)) _voucherSide(c, s),
  ]);
}

Widget _voucherSide(BuildContext c, AppState s) => CardBox(child: VStack(gap: 12, [
      Btn('Use in booking', full: true, arrow: true, onTap: () => s.go('c21')),
      Btn('Shop now', full: true, kind: BtnKind.ghost, onTap: () => s.root('c36')),
    ]));

class _Barcode extends CustomPainter {
  _Barcode(this.code);
  final String code;
  @override
  void paint(Canvas c, Size s) {
    final bars = <(double, double)>[];
    double x = 0;
    final seq = [2, 1, 1, 2, 3, 2];
    final chars = '*$code*'.codeUnits;
    for (var i = 0; i < chars.length; i++) {
      final n = chars[i] * 7 + i * 13;
      for (var k = 0; k < 6; k++) {
        final w = 1 + ((n >> k) + seq[k]) % 3;
        if (k.isEven) bars.add((x, w.toDouble()));
        x += w;
      }
      x += 1;
    }
    final scale = s.width / x;
    final p = Paint()..color = const Color(0xFF24160E);
    for (final (bx, bw) in bars) {
      c.drawRect(Rect.fromLTWH(bx * scale, 0, bw * scale, s.height), p);
    }
  }

  @override
  bool shouldRepaint(_) => false;
}

// ───────────────────────── C56 Points history
Widget _points(BuildContext c, AppState s) {
  final seg = s.t('pts', 'All');
  return VStack([
    _satin(c, s, sub: 'Earn 1 point for every \$10 spent at BeaHub.', cta: 'Redeem', onTap: () => s.go('c51')),
    Row(children: [Text('Activity', style: sans(19, w: FontWeight.w700)), const Spacer(), SizedBox(width: 230, child: Seg(const ['All', 'Earned', 'Redeemed'], value: seg, onSel: (v) => s.set(() => s.tab['pts'] = v)))]),
    for (final m in D.pointsHistory)
      if ((m[1] as List).any((r) => seg == 'All' || (seg == 'Earned' ? (r as List)[2] as int > 0 : (r as List)[2] as int < 0)))
        CardBox(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(m[0] as String, style: sans(17, w: FontWeight.w600)),
          for (final r in (m[1] as List).cast<List>().where((r) => seg == 'All' || (seg == 'Earned' ? r[2] as int > 0 : r[2] as int < 0)))
            Li(icon: (r[2] as int) > 0 ? 'spark' : 'ticket', title: r[0] as String, sub: r[1] as String, trailing: Text('${(r[2] as int) > 0 ? '+' : ''}${r[2]}', style: sans(16, w: FontWeight.w700, color: (r[2] as int) > 0 ? C.link : C.ink))),
        ])),
    const Note('Points expire 24 months after they’re earned.', icon: 'clock'),
  ]);
}

// ───────────────────────── C57/C58/C59 Gift cards
Widget _giftCard(String amt, String code, String exp, {bool gold = false, String state = 'Active', String? mid}) => Container(
      height: 170,
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(R.panel),
        gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: gold ? const [Color(0xFFE6C995), Color(0xFFB48A4C)] : const [Color(0xFF9B2E68), Color(0xFF4A1233)]),
        boxShadow: kSh,
      ),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [const Logo(height: 20, white: true), const Spacer(), GlassTag(state, dot: true)]),
        const Spacer(),
        Text(amt, style: serif(38, color: Colors.white, h: 1)),
        const SizedBox(height: 6),
        Row(children: [Text(mid ?? code, style: sans(12.5, w: FontWeight.w600, color: Colors.white)), const Spacer(), Text(exp, style: sans(12.5, w: FontWeight.w600, color: Colors.white))]),
      ]),
    );

Widget _gifts(BuildContext c, AppState s) => VStack([
      Tap(onTap: () => s.go('c58'), child: _giftCard('\$75.00', 'GC-8842-0192', 'Expires 12 Feb 2027')),
      Tap(onTap: () => s.go('c58'), child: _giftCard('\$25.00', 'GC-1120-4471', 'Expires 1 Jan 2027', gold: true, state: 'Partly used')),
      Btn('Buy a gift card', full: true, icon: 'gift', onTap: () => s.go('c59')),
      Center(child: Text('Gift cards can be used at the salon or online at checkout.', textAlign: TextAlign.center, style: sans(13, color: C.mut))),
    ]);

Widget _gift(BuildContext c, AppState s) => VStack([
      _giftCard('\$75.00', 'GC-8842-0192', 'Expires 12 Feb 2027', mid: 'Full balance available'),
      CardBox(child: Column(children: [
        Row(children: [Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Code', style: sans(12, color: C.mut)), Text('GC-8842-0192', style: const TextStyle(fontFamily: 'monospace', fontSize: 18, fontWeight: FontWeight.w700, letterSpacing: 1))]), const Spacer(), Tap(onTap: () => s.toast('Code copied', 'GC-8842-0192', 'copy'), child: Row(children: [const Ic('copy', size: 16, color: C.rink), const SizedBox(width: 4), Text('Copy', style: sans(14, w: FontWeight.w700, color: C.rink))]))]),
        const SizedBox(height: 16),
        SizedBox(width: 150, height: 150, child: CustomPaint(painter: _Qr())),
        const SizedBox(height: 12),
        Text('Show this at the salon or use the code at checkout.', textAlign: TextAlign.center, style: sans(13, color: C.mut)),
      ])),
      ListCard(title: 'Transactions', rows: [Li(icon: 'gift', title: 'Gift card purchased', sub: '1 Feb 2026', trailing: Text('+\$75.00', style: sans(15, w: FontWeight.w700, color: C.link)))]),
      Btn('Add to Apple Wallet', full: true, kind: BtnKind.ghost, icon: 'wallet', onTap: () => s.toast('Added to Wallet', 'GC-8842-0192', 'wallet')),
      Center(child: Text('Treat this code like cash.', style: sans(13, color: C.mut))),
      CardBox(onTap: () => s.go('c67'), child: Row(children: [const IcTile('doc'), const SizedBox(width: 12), Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Gift card terms', style: sans(15, w: FontWeight.w700)), Text('Version 1.0 · Accepted 1 Feb 2026', style: sans(12.5, color: C.mut))])), const Ic('right', size: 18, color: C.mut)])),
    ]);

class _Qr extends CustomPainter {
  @override
  void paint(Canvas c, Size s) {
    const n = 25;
    final cell = s.width / n;
    final p = Paint()..color = C.ink;
    var seed = 7;
    bool finder(int x, int y) {
      for (final (ox, oy) in [(0, 0), (n - 7, 0), (0, n - 7)]) {
        final dx = x - ox, dy = y - oy;
        if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) return true;
      }
      return false;
    }

    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        seed = (seed * 1103515245 + 12345) & 0x7fffffff;
        if (finder(x, y)) continue;
        if (seed % 100 < 45) c.drawRRect(RRect.fromRectAndRadius(Rect.fromLTWH(x * cell, y * cell, cell * .92, cell * .92), Radius.circular(cell * .3)), p);
      }
    }
    for (final (ox, oy) in [(0, 0), (n - 7, 0), (0, n - 7)]) {
      final r = Rect.fromLTWH(ox * cell, oy * cell, cell * 7, cell * 7);
      c.drawRRect(RRect.fromRectAndRadius(r.deflate(cell * .5), Radius.circular(cell * 1.6)), Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = cell
        ..color = C.ink);
      c.drawRRect(RRect.fromRectAndRadius(r.deflate(cell * 2), Radius.circular(cell)), p);
    }
  }

  @override
  bool shouldRepaint(_) => false;
}

Widget _buyGift(BuildContext c, AppState s) {
  final amt = s.t('gamt', '\$50');
  final design = s.t('gdesign', 'Blush');
  return VStack([
    Container(
      height: 180,
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.panel), gradient: LinearGradient(colors: design == 'Midnight' ? const [Color(0xFF3A1534), Color(0xFF1C1218)] : (design == 'Salon' ? const [Color(0xFFD8B57A), Color(0xFF9C7537)] : const [Color(0xFFFBE3EC), Color(0xFFF4C9DA)])), boxShadow: kSh),
      child: Stack(children: [
        const Positioned(right: -10, bottom: -20, child: Opacity(opacity: .9, child: Photo('offer-gift', width: 150, height: 150, radius: 20))),
        Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [Logo(height: 20, white: design != 'Blush'), const Spacer(), Text('GIFT CARD', style: eyebrow(color: design == 'Blush' ? C.rink : Colors.white))]),
          const Spacer(),
          Text(amt, style: serif(40, color: design == 'Blush' ? C.ink : Colors.white, h: 1)),
          Text('For someone lovely', style: sans(13, color: design == 'Blush' ? C.mut : Colors.white70)),
        ]),
      ]),
    ),
    Row(children: [
      for (final (k, col) in [('Blush', const Color(0xFFF4C9DA)), ('Midnight', const Color(0xFF3A1534)), ('Salon', const Color(0xFFC9A46A))]) ...[
        Expanded(child: Tap(onTap: () => s.set(() => s.tab['gdesign'] = k), child: Container(padding: const EdgeInsets.symmetric(vertical: 10), decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(12), border: Border.all(color: design == k ? C.ink : C.line, width: design == k ? 1.8 : 1)), child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [Container(width: 16, height: 16, decoration: BoxDecoration(color: col, borderRadius: BorderRadius.circular(4))), const SizedBox(width: 6), Text(k, style: sans(13, w: FontWeight.w600))])))),
        if (k != 'Salon') const SizedBox(width: 8),
      ]
    ]),
    Text('Amount', style: sans(14, w: FontWeight.w700)),
    Row(children: [
      for (final a in ['\$25', '\$50', '\$100', '\$150']) ...[
        Expanded(child: Tap(onTap: () => s.set(() => s.tab['gamt'] = a), child: Container(height: 52, alignment: Alignment.center, decoration: BoxDecoration(color: amt == a ? C.rsoft : C.surf, borderRadius: BorderRadius.circular(14), border: Border.all(color: amt == a ? C.rose : C.line, width: amt == a ? 1.6 : 1)), child: Text(a, style: serif(19))))),
        if (a != '\$150') const SizedBox(width: 8),
      ]
    ]),
    CardBox(child: VStack(gap: 12, [const Field(label: 'Name', hint: 'Alex Morgan'), const Field(label: 'Email', hint: 'alex@email.com'), const Field(label: 'Add a note · optional', hint: 'A little treat, just because.', lines: 3)])),
    CardBox(child: Row(children: [const Ic('cal', size: 18), const SizedBox(width: 8), Text('Send on', style: sans(14, w: FontWeight.w700)), const Spacer(), Text('Thu, 2 Apr 2026', style: sans(14, w: FontWeight.w600)), const Ic('right', size: 16, color: C.mut)])),
    CardBox(child: VStack(gap: 10, [
      Row(children: [Text('Gift card', style: sans(14, color: C.mut)), const Spacer(), Text('$amt.00', style: serif(20))]),
      Row(children: [Text('Pay with', style: sans(14, color: C.mut)), const Spacer(), const Ic('card', size: 16), Text(' Visa ·· 4242', style: sans(14, w: FontWeight.w700))]),
      Btn('Pay $amt & send', full: true, icon: 'gift', onTap: () {
        s.go('c57');
        s.toast('Gift card sent', '$amt to Alex', 'gift');
      }),
      Text('The recipient gets an email with the code. Valid for 12 months at every BeaHub salon.', textAlign: TextAlign.center, style: sans(12, color: C.mut)),
    ])),
  ]);
}
