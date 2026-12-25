// C01–C08 · Getting started: splash, onboarding, welcome, sign in, sign up, verify, reset, setup.
import 'dart:async';
import 'package:flutter/material.dart';
import '../core/data.dart';
import '../core/shell.dart';
import '../core/state.dart';
import '../core/tokens.dart';
import '../core/ui.dart';

const _g = 'Getting started';
const _photo = {
  'book': 'photo-1600334129128-685c5582fd35',
  'team': 'photo-1562322140-8baeececf3df',
  'rewards': 'photo-1570172619644-dfd03ed5d881',
  'welcome': 'photo-1626383137804-ff908d2753a2',
};
const _authPhoto = {
  'c04': 'photo-1626383137804-ff908d2753a2',
  'c05': 'photo-1562322140-8baeececf3df',
  'c06': 'photo-1600334129128-685c5582fd35',
  'c07': 'photo-1570172619644-dfd03ed5d881',
  'c08': 'photo-1604654894610-df63bc536371',
};

void registerStart() => register([
      ScreenDef('c01', _g, 'Splash', bare: true, body: (c, s) => const _Splash()),
      ScreenDef('c02', _g, 'Onboarding', bare: true, body: (c, s) => const _Onboarding()),
      ScreenDef('c03', _g, 'Welcome', bare: true, body: (c, s) => const _Welcome()),
      ScreenDef('c04', _g, 'Sign in', bare: true, body: (c, s) => _signIn(c, s)),
      ScreenDef('c05', _g, 'Create account', bare: true, body: (c, s) => _signUp(c, s)),
      ScreenDef('c06', _g, 'Verify email', bare: true, body: (c, s) => _verify(c, s)),
      ScreenDef('c07', _g, 'Reset password', bare: true, body: (c, s) => _reset(c, s)),
      ScreenDef('c08', _g, 'Make it yours', bare: true, body: (c, s) => _setup(c, s)),
    ]);

// ───────────────────────── C01 Splash
class _Splash extends StatefulWidget {
  const _Splash();
  @override
  State<_Splash> createState() => _SplashState();
}

class _SplashState extends State<_Splash> with SingleTickerProviderStateMixin {
  late final AnimationController a = AnimationController(vsync: this, duration: const Duration(milliseconds: 2600))..forward();
  Timer? t;
  @override
  void initState() {
    super.initState();
    t = Timer(const Duration(milliseconds: 4300), () {
      if (mounted) App.read(context).go('c02', replace: true);
    });
  }

  @override
  void dispose() {
    a.dispose();
    t?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final logo = CurvedAnimation(parent: a, curve: const Interval(0, .55, curve: Curves.easeOutCubic));
    final tag = CurvedAnimation(parent: a, curve: const Interval(.45, .85, curve: Curves.easeOut));
    final cats = CurvedAnimation(parent: a, curve: const Interval(.65, 1, curve: Curves.easeOut));
    return Container(
      decoration: const BoxDecoration(
        gradient: RadialGradient(center: Alignment(0, -.1), radius: .9, colors: [Color(0xFF5A2350), Color(0xFF34142F), Color(0xFF220C1F)], stops: [0, .55, 1]),
      ),
      child: Center(
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          FadeTransition(opacity: logo, child: ScaleTransition(scale: Tween(begin: .92, end: 1.0).animate(logo), child: const Logo(height: 52))),
          const SizedBox(height: 14),
          FadeTransition(opacity: tag, child: Text('Beauty, on your time.', style: serif(19, color: const Color(0xFFFBF1EC), style: FontStyle.italic, w: FontWeight.w500))),
          const SizedBox(height: 16),
          FadeTransition(opacity: cats, child: Text('HAIR  ·  COLOUR  ·  SKIN  ·  NAILS', style: sans(10.5, w: FontWeight.w600, color: const Color(0xFFD9C3D0), ls: 2.2))),
        ]),
      ),
    );
  }
}

// ───────────────────────── C02 Onboarding / C03 Welcome
class _Obx extends StatelessWidget {
  const _Obx({super.key, required this.kind, required this.top, required this.body});
  final String kind;
  final Widget top;
  final List<Widget> body;
  @override
  Widget build(BuildContext context) {
    final mq = MediaQuery.of(context);
    final tablet = Device.tablet(context);
    return Container(
      color: const Color(0xFF2A1027),
      child: Stack(fit: StackFit.expand, children: [
        _KenBurns(child: Photo(_photo[kind], fit: BoxFit.cover)),
        const DecoratedBox(
          decoration: BoxDecoration(
            gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0x33000000), Color(0x00000000), Color(0x9930112B), Color(0xF22A1027)], stops: [0, .3, .62, .9]),
          ),
        ),
        Positioned(left: 20, right: 20, top: mq.padding.top + 10, child: top),
        Positioned(
          left: tablet ? 40 : 20,
          right: tablet ? null : 20,
          width: tablet ? 420 : null,
          bottom: mq.padding.bottom + 20,
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: body),
        ),
      ]),
    );
  }
}

class _KenBurns extends StatefulWidget {
  const _KenBurns({required this.child});
  final Widget child;
  @override
  State<_KenBurns> createState() => _KenBurnsState();
}

class _KenBurnsState extends State<_KenBurns> with SingleTickerProviderStateMixin {
  late final AnimationController a = AnimationController(vsync: this, duration: const Duration(seconds: 14))..repeat(reverse: true);
  @override
  void dispose() {
    a.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AnimatedBuilder(animation: a, builder: (_, c) => Transform.scale(scale: 1.04 + .05 * a.value, child: c), child: widget.child);
}

TextStyle _obH(BuildContext c) => sans(Device.tablet(c) ? 34 : 30, w: FontWeight.w700, color: Colors.white, h: 1.12, ls: -.6);
TextStyle _obEm(BuildContext c) => serif(Device.tablet(c) ? 32 : 29, color: const Color(0xFFF6DCE8), style: FontStyle.italic, h: 1.1);

const _slides = [
  ('book', 'Book', 'Beauty, booked', 'in seconds.', 'Pick a service, choose a time that suits you, and you’re in. No calls, no waiting.'),
  ('team', 'Specialists', 'The hands', 'you trust.', 'See who’s free next, read real reviews, and book the specialist who knows you.'),
  ('rewards', 'Rewards', 'Every visit', 'glows a little more.', 'Earn a point for every \$10 and turn points into vouchers, facials and birthday treats.'),
];

class _Onboarding extends StatelessWidget {
  const _Onboarding();
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    final i = s.obStep;
    final (kind, eb, h1, em, d) = _slides[i];
    return GestureDetector(
      onHorizontalDragEnd: (e) {
        final v = e.primaryVelocity ?? 0;
        if (v < -200) _next(s);
        if (v > 200 && i > 0) s.set(() => s.obStep--);
      },
      child: _Obx(
        key: ValueKey(i),
        kind: kind,
        top: Row(children: [
          for (var k = 0; k < 3; k++) ...[
            Expanded(
              child: Container(
                height: 3,
                decoration: BoxDecoration(color: Colors.white.withValues(alpha: k <= i ? .95 : .3), borderRadius: BorderRadius.circular(2)),
              ),
            ),
            const SizedBox(width: 6),
          ],
          const SizedBox(width: 6),
          _GlassPill('Skip', onTap: () => s.go('c03')),
        ]),
        body: [
          Text('0${i + 1} — ${eb.toUpperCase()}', style: sans(12, w: FontWeight.w700, color: Colors.white70, ls: 2)),
          const SizedBox(height: 12),
          Text(h1, style: _obH(context)),
          Text(em, style: _obEm(context)),
          const SizedBox(height: 16),
          Text(d, style: sans(15, color: Colors.white.withValues(alpha: .82), h: 1.45)),
          const SizedBox(height: 24),
          Row(children: [
            if (i > 0) ...[
              Tap(
                onTap: () => s.set(() => s.obStep--),
                child: Container(width: 52, height: 52, decoration: BoxDecoration(shape: BoxShape.circle, color: Colors.white.withValues(alpha: .14), border: Border.all(color: Colors.white.withValues(alpha: .3))), child: const Center(child: Ic('left', size: 20, color: Colors.white))),
              ),
              const SizedBox(width: 12),
            ],
            Expanded(child: Btn(i < 2 ? 'Next' : 'Get started', full: true, onTap: () => _next(s))),
          ]),
          const SizedBox(height: 16),
          Center(
            child: Tap(
              onTap: () => s.go('c04'),
              child: Text.rich(TextSpan(style: sans(14, color: Colors.white70), children: [
                const TextSpan(text: 'Already have an account? '),
                TextSpan(text: 'Log in', style: sans(14, w: FontWeight.w700, color: Colors.white).copyWith(decoration: TextDecoration.underline, decorationColor: Colors.white)),
              ])),
            ),
          ),
        ],
      ),
    );
  }

  void _next(AppState s) {
    if (s.obStep >= 2) {
      s.obStep = 0;
      s.go('c03');
    } else {
      s.set(() => s.obStep++);
    }
  }
}

class _GlassPill extends StatelessWidget {
  const _GlassPill(this.label, {required this.onTap});
  final String label;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => Tap(
        onTap: onTap,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
          decoration: BoxDecoration(color: Colors.white.withValues(alpha: .18), borderRadius: BorderRadius.circular(999), border: Border.all(color: Colors.white.withValues(alpha: .3))),
          child: Text(label, style: sans(13, w: FontWeight.w700, color: Colors.white)),
        ),
      );
}

class _Welcome extends StatelessWidget {
  const _Welcome();
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    void social(String who) {
      s.go('c09');
      s.toast('Signed in with $who', 'Welcome back, Sarah', 'spark');
    }

    Widget glass(Widget icon, String t, String who) => Expanded(
          child: Tap(
            onTap: () => social(who),
            child: Container(
              height: 52,
              decoration: BoxDecoration(color: Colors.white.withValues(alpha: .14), borderRadius: BorderRadius.circular(999), border: Border.all(color: Colors.white.withValues(alpha: .3))),
              child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [icon, const SizedBox(width: 10), Text(t, style: sans(15, w: FontWeight.w700, color: Colors.white))]),
            ),
          ),
        );

    return _Obx(
      kind: 'welcome',
      top: Row(children: [const Logo(height: 26, white: true), const Spacer(), _GlassPill('Intro', onTap: () => s.go('c02'))]),
      body: [
        Text('SALON · SPA · REWARDS', style: sans(12, w: FontWeight.w700, color: const Color(0xFFF2B6CF), ls: 2.4)),
        const SizedBox(height: 12),
        Text('Your salon,', style: _obH(context)),
        Text('on your time.', style: _obEm(context)),
        const SizedBox(height: 14),
        Text('Book, shop and earn rewards at the salon you love.', style: sans(15, color: Colors.white.withValues(alpha: .82), h: 1.45)),
        const SizedBox(height: 24),
        Btn('Continue with mobile or email', full: true, arrow: true, onTap: () => s.go('c04')),
        const SizedBox(height: 12),
        Row(children: [
          glass(const Ic('apple', size: 20, color: Colors.white), 'Apple', 'Apple'),
          const SizedBox(width: 12),
          glass(const _GLogo(), 'Google', 'Google'),
        ]),
        const SizedBox(height: 16),
        Center(child: Tap(onTap: () => s.go('c09'), child: Text('Continue without an account', style: sans(14, w: FontWeight.w700, color: Colors.white).copyWith(decoration: TextDecoration.underline, decorationColor: Colors.white)))),
        const SizedBox(height: 8),
        Center(child: Text('Browsing only — points, vouchers and visit history need a customer account.', textAlign: TextAlign.center, style: sans(12, color: Colors.white60, h: 1.45))),
        const SizedBox(height: 8),
        Center(child: Text('By continuing you agree to our Terms and Privacy Policy.', textAlign: TextAlign.center, style: sans(12, color: Colors.white60))),
      ],
    );
  }
}

class _GLogo extends StatelessWidget {
  const _GLogo();
  @override
  Widget build(BuildContext context) => const SizedBox(width: 20, height: 20, child: CustomPaint(painter: _GPainter()));
}

class _GPainter extends CustomPainter {
  const _GPainter();
  @override
  void paint(Canvas c, Size s) {
    final r = Rect.fromLTWH(2, 2, s.width - 4, s.height - 4);
    final p = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 3.4;
    const sweep = 3.14159 / 2;
    for (final (start, col) in [(-0.2, const Color(0xFF4285F4)), (sweep - .2, const Color(0xFF34A853)), (2 * sweep - .2, const Color(0xFFFBBC05)), (3 * sweep - .2, const Color(0xFFEA4335))]) {
      c.drawArc(r, start, sweep - .05, false, p..color = col);
    }
    c.drawLine(Offset(s.width / 2, s.height / 2), Offset(s.width - 2, s.height / 2), p..color = const Color(0xFF4285F4));
  }

  @override
  bool shouldRepaint(_) => false;
}

// ───────────────────────── auth layout (photo header + sheet on phone, split on tablet)
Widget _auth(BuildContext c, String id, {required String eb, required String t, required String em, required String d, required List<Widget> form}) {
  final mq = MediaQuery.of(c);
  final tablet = Device.tablet(c);
  final sheet = Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: form);
  if (tablet) {
    return Container(
      color: C.bg,
      child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Expanded(
          child: Stack(fit: StackFit.expand, children: [
            Photo(_authPhoto[id], fit: BoxFit.cover),
            const DecoratedBox(decoration: BoxDecoration(gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0x33000000), Color(0x00000000), Color(0xE62A1027)], stops: [0, .4, 1]))),
            Positioned(left: 28, top: mq.padding.top + 8, child: const Logo(height: 26, white: true)),
            Positioned(
              left: 28,
              right: 28,
              bottom: 32,
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(eb.toUpperCase(), style: sans(11, w: FontWeight.w700, color: const Color(0xFFF2B6CF), ls: 2)),
                const SizedBox(height: 10),
                Text(t, style: serif(34, color: Colors.white, h: 1.1)),
                Text(em, style: serif(34, color: const Color(0xFFF6DCE8), style: FontStyle.italic, h: 1.1)),
                const SizedBox(height: 12),
                Text(d, style: sans(14, color: Colors.white70, h: 1.5)),
              ]),
            ),
          ]),
        ),
        Expanded(
          child: Center(
            child: SingleChildScrollView(
              padding: EdgeInsets.fromLTRB(40, mq.padding.top + 24, 40, 32),
              child: ConstrainedBox(constraints: const BoxConstraints(maxWidth: 440), child: sheet),
            ),
          ),
        ),
      ]),
    );
  }
  final ph = 220.0 + mq.padding.top;
  return Container(
    color: C.bg,
    child: Stack(children: [
      Positioned(left: 0, right: 0, top: 0, height: ph + 40, child: Photo(_authPhoto[id], fit: BoxFit.cover)),
      Positioned.fill(
        child: SingleChildScrollView(
          padding: EdgeInsets.only(top: ph - 28),
          child: Container(
            constraints: BoxConstraints(minHeight: mq.size.height - ph + 28),
            decoration: const BoxDecoration(
              color: C.bg,
              borderRadius: BorderRadius.vertical(top: Radius.circular(40)),
              boxShadow: [BoxShadow(color: Color(0x33000000), blurRadius: 30, spreadRadius: -14, offset: Offset(0, -10))],
            ),
            padding: EdgeInsets.fromLTRB(Device.sp(c) + 4, 10, Device.sp(c) + 4, 32 + mq.padding.bottom),
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              Center(child: Container(width: 36, height: 4, decoration: BoxDecoration(color: const Color(0xFFD9D2D6), borderRadius: BorderRadius.circular(2)))),
              const SizedBox(height: 18),
              sheet,
            ]),
          ),
        ),
      ),
    ]),
  );
}

List<Widget> _head(AppState s, String t, String? d, {String? back}) => [
      if (back != null) ...[
        Align(
          alignment: Alignment.centerLeft,
          child: Tap(onTap: () => s.go(back), child: Row(mainAxisSize: MainAxisSize.min, children: [const Ic('left', size: 18, color: C.rose), const SizedBox(width: 8), Text('Back', style: sans(15, w: FontWeight.w600, color: C.rink))])),
        ),
        const SizedBox(height: 18),
      ],
      Text(t, style: sans(26, w: FontWeight.w700, ls: -.6)),
      if (d != null) ...[const SizedBox(height: 8), Text(d, style: sans(15, color: C.mut, h: 1.45))],
      const SizedBox(height: 20),
    ];

Widget _hint(String t) => Padding(padding: const EdgeInsets.only(top: 6), child: Text(t, style: sans(12.5, color: C.mut, h: 1.4)));

Widget _phone(String label, {String value = '', String hint = '(604) 555-0101'}) => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text(label, style: sans(13, w: FontWeight.w600)),
      const SizedBox(height: 8),
      Container(
        height: 54,
        decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(14), border: Border.all(color: C.line)),
        child: Row(children: [
          Container(width: 52, alignment: Alignment.center, decoration: const BoxDecoration(border: Border(right: BorderSide(color: C.line))), child: Text('+1', style: sans(15, w: FontWeight.w600, color: C.mut))),
          Expanded(
            child: TextFormField(
              initialValue: value,
              style: sans(15),
              keyboardType: TextInputType.phone,
              decoration: InputDecoration(border: InputBorder.none, hintText: hint, hintStyle: sans(15, color: C.mut), contentPadding: const EdgeInsets.symmetric(horizontal: 14)),
            ),
          ),
        ]),
      ),
    ]);

Widget _orRow(String t) => Padding(
      padding: const EdgeInsets.symmetric(vertical: 16),
      child: Row(children: [const Expanded(child: Divider(color: C.line)), Padding(padding: const EdgeInsets.symmetric(horizontal: 12), child: Text(t, style: sans(11, w: FontWeight.w600, color: C.mut, ls: 1))), const Expanded(child: Divider(color: C.line))]),
    );

Widget _socialRow(AppState s) {
  Widget b(Widget ic, String t) => Expanded(
        child: Tap(
          onTap: () {
            s.go('c09');
            s.toast('Signed in with $t', 'Welcome back, Sarah', 'spark');
          },
          child: Container(
            height: 50,
            decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(999), border: Border.all(color: C.line), boxShadow: kLift),
            child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [ic, const SizedBox(width: 10), Text(t, style: sans(15, w: FontWeight.w600))]),
          ),
        ),
      );
  return Row(children: [b(const _GLogo(), 'Google'), const SizedBox(width: 12), b(const Ic('apple', size: 20), 'Apple')]);
}

Widget _link(String lead, String link, VoidCallback onTap) => Padding(
      padding: const EdgeInsets.only(top: 16),
      child: Tap(onTap: onTap, child: Text.rich(TextSpan(style: sans(14, color: C.mut), children: [TextSpan(text: lead), TextSpan(text: link, style: sans(14, w: FontWeight.w700, color: C.rink))]))),
    );

class _Check extends StatefulWidget {
  const _Check(this.label, {this.value = false});
  final String label;
  final bool value;
  @override
  State<_Check> createState() => _CheckState();
}

class _CheckState extends State<_Check> {
  late bool v = widget.value;
  @override
  Widget build(BuildContext context) => Tap(
        onTap: () => setState(() => v = !v),
        scale: 1,
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Mark(selected: v, square: true, size: 22),
          const SizedBox(width: 10),
          Expanded(child: Padding(padding: const EdgeInsets.only(top: 2), child: Text(widget.label, style: sans(14, h: 1.4)))),
        ]),
      );
}

class _Busy extends StatefulWidget {
  const _Busy(this.label, this.busyLabel, {required this.after, this.ms = 1000});
  final String label, busyLabel;
  final VoidCallback after;
  final int ms;
  @override
  State<_Busy> createState() => _BusyState();
}

class _BusyState extends State<_Busy> {
  bool busy = false;
  @override
  Widget build(BuildContext context) => Btn(busy ? widget.busyLabel : widget.label, full: true, disabled: busy, onTap: () {
        setState(() => busy = true);
        Future.delayed(Duration(milliseconds: widget.ms), () {
          if (mounted) widget.after();
        });
      });
}

Widget _signIn(BuildContext c, AppState s) => _auth(c, 'c04', eb: 'Salon · Spa · Rewards', t: 'Good to see', em: 'you again.', d: 'Your next visit, rewards and saved services are waiting.', form: [
      ..._head(s, 'Sign in', 'Sign in to see your next visit, rewards and saved services.', back: 'c03'),
      _phone('Mobile number', value: D.phone),
      _hint('Your mobile number is your BeaHub ID. Email also works.'),
      const SizedBox(height: 16),
      const Field(label: 'Password', hint: 'Your password', obscure: true, trailing: Ic('eye', size: 20, color: C.mut)),
      const SizedBox(height: 16),
      Row(children: [const Expanded(child: _Check('Remember me', value: true)), Tap(onTap: () => s.go('c07'), child: Text('Forgot password?', style: sans(13, w: FontWeight.w700, color: C.rink)))]),
      const SizedBox(height: 20),
      _Busy('Sign in', 'Signing in…', after: () {
        s.go('c09');
        s.toast('Welcome back, Sarah', 'Your next visit is Sat, 4 Apr', 'spark');
      }),
      _orRow('OR'),
      _socialRow(s),
      _link('New to BeaHub? ', 'Create an account', () => s.go('c05')),
    ]);

Widget _signUp(BuildContext c, AppState s) => _auth(c, 'c05', eb: 'Join BeaHub', t: 'A birthday treat', em: 'is waiting.', d: 'Book, shop and earn rewards at the salon you love.', form: [
      ..._head(s, 'Make an account', 'It takes a minute. Your mobile number is your customer ID and a birthday reward is waiting.', back: 'c03'),
      Row(children: const [Expanded(child: Field(label: 'First name', hint: 'Sarah')), SizedBox(width: 12), Expanded(child: Field(label: 'Last name', hint: 'Johnson'))]),
      const SizedBox(height: 16),
      _phone('Mobile number'),
      _hint('This is your BeaHub ID. We use it for reminders and sign-in.'),
      const SizedBox(height: 16),
      const Field(label: 'Email (optional)', hint: 'sarah@email.com'),
      _hint('For receipts and confirmations. You can add it later.'),
      const SizedBox(height: 16),
      const Field(label: 'Password', hint: '8+ characters, letters and numbers', obscure: true),
      const SizedBox(height: 8),
      Row(children: [for (var i = 0; i < 4; i++) ...[Expanded(child: Container(height: 4, decoration: BoxDecoration(color: C.surf2, borderRadius: BorderRadius.circular(2)))), if (i < 3) const SizedBox(width: 6)]]),
      _hint('At least 8 characters with one letter and one number.'),
      const SizedBox(height: 16),
      const Field(label: 'Date of birth (optional)', hint: 'Select your birthday', icon: 'cal'),
      _hint('Unlocks a free blowdry in your birthday month.'),
      const SizedBox(height: 16),
      Text('Preferred location', style: sans(13, w: FontWeight.w600)),
      const SizedBox(height: 8),
      Chips(D.salons.map((x) => x.name).toList(), value: s.f('loc', 'Downtown'), onSel: (v) => s.set(() => s.filter['loc'] = v)),
      const SizedBox(height: 16),
      const _Check('I agree to the Terms and Privacy Policy.'),
      const SizedBox(height: 12),
      const _Check('Send me offers and salon news. You can change this anytime.', value: true),
      const SizedBox(height: 20),
      _Busy('Create account', 'Creating…', after: () => s.go('c06')),
      _orRow('OR SIGN UP WITH'),
      _socialRow(s),
      _link('Already have an account? ', 'Sign in', () => s.go('c04')),
    ]);

class _Otp extends StatefulWidget {
  const _Otp({this.onDone});
  final VoidCallback? onDone;
  @override
  State<_Otp> createState() => _OtpState();
}

class _OtpState extends State<_Otp> {
  final ctl = List.generate(6, (_) => TextEditingController());
  final fn = List.generate(6, (_) => FocusNode());
  @override
  void dispose() {
    for (final x in ctl) {
      x.dispose();
    }
    for (final x in fn) {
      x.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Row(children: [
        for (var i = 0; i < 6; i++) ...[
          Expanded(
            child: SizedBox(
              height: 56,
              child: TextField(
                controller: ctl[i],
                focusNode: fn[i],
                autofocus: i == 0,
                textAlign: TextAlign.center,
                keyboardType: TextInputType.number,
                maxLength: 1,
                style: sans(22, w: FontWeight.w700),
                cursorColor: C.rose,
                onChanged: (v) {
                  if (v.isNotEmpty && i < 5) fn[i + 1].requestFocus();
                  if (v.isEmpty && i > 0) fn[i - 1].requestFocus();
                  if (ctl.every((x) => x.text.isNotEmpty)) widget.onDone?.call();
                },
                decoration: InputDecoration(
                  counterText: '',
                  filled: true,
                  fillColor: C.surf,
                  contentPadding: EdgeInsets.zero,
                  enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: C.line)),
                  focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: C.rose, width: 1.8)),
                ),
              ),
            ),
          ),
          if (i < 5) const SizedBox(width: 8),
        ]
      ]);
}

class _Resend extends StatefulWidget {
  const _Resend();
  @override
  State<_Resend> createState() => _ResendState();
}

class _ResendState extends State<_Resend> {
  int t = 30;
  Timer? timer;
  @override
  void initState() {
    super.initState();
    timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (t > 0) setState(() => t--);
    });
  }

  @override
  void dispose() {
    timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Text.rich(TextSpan(style: sans(13, color: C.mut), children: [
        const TextSpan(text: "Didn't get it? "),
        t > 0
            ? TextSpan(text: 'Resend code · ${t}s')
            : WidgetSpan(
                child: Tap(
                    onTap: () {
                      setState(() => t = 30);
                      App.read(context).toast('New code sent', 'Check your messages', 'mail');
                    },
                    child: Text('Resend code', style: sans(13, w: FontWeight.w700, color: C.rink)))),
      ]));
}

Widget _note(String t, String icon) => Padding(
      padding: const EdgeInsets.only(top: 16),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [Ic(icon, size: 16, color: C.mut), const SizedBox(width: 8), Expanded(child: Text(t, style: sans(13, color: C.mut, h: 1.45)))]),
    );

Widget _verify(BuildContext c, AppState s) {
  void done() {
    s.go('c08');
    s.toast('Phone verified', 'Your BeaHub ID is ready', 'shield');
  }

  return _auth(c, 'c06', eb: 'One last step', t: 'Almost', em: 'there.', d: 'Enter your code and your BeaHub ID is ready.', form: [
    ..._head(s, 'Check your messages', 'Enter the 6-digit code we texted to ${D.phone}.', back: 'c05'),
    _Otp(onDone: done),
    const SizedBox(height: 14),
    const _Resend(),
    const SizedBox(height: 20),
    Row(children: [Expanded(child: Btn('Verify', onTap: done)), const SizedBox(width: 12), Expanded(child: Btn('Use a different number', kind: BtnKind.ghost, onTap: () => s.go('c05')))]),
    _note('Codes expire after 10 minutes. We sent this one by SMS.', 'clock'),
  ]);
}

Widget _reset(BuildContext c, AppState s) {
  final st = int.parse(s.t('reset', '1'));
  final titles = ['Find your account', 'Enter the code', 'Choose a new password'];
  final subs = [
    "We'll send a code if an account exists. We never reveal whether a number or email is registered.",
    'We sent a 6-digit code to the number or email you entered.',
    'Use something you have not used here before.',
  ];
  void step(String v) => s.set(() => s.tab['reset'] = v);
  final body = switch (st) {
    1 => <Widget>[
        const Field(label: 'Mobile number or email', hint: '(604) 555-0101 or you@email.com'),
        const SizedBox(height: 16),
        Btn('Send code', full: true, onTap: () => step('2')),
        const SizedBox(height: 16),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(color: C.lsoft, borderRadius: BorderRadius.circular(16)),
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            const Ic('shield', size: 20, color: C.link),
            const SizedBox(width: 12),
            Expanded(child: Text("If an account exists, we've sent a code. For your security, this message stays the same either way.", style: sans(14, w: FontWeight.w500, color: C.link, h: 1.45))),
          ]),
        ),
      ],
    2 => <Widget>[const _Otp(), const SizedBox(height: 14), const _Resend(), const SizedBox(height: 20), Btn('Continue', full: true, onTap: () => step('3'))],
    _ => <Widget>[
        const Field(label: 'New password', obscure: true),
        _hint('At least 8 characters with one letter and one number.'),
        const SizedBox(height: 16),
        const Field(label: 'Confirm password', obscure: true),
        const SizedBox(height: 20),
        Btn('Save new password', full: true, onTap: () {
          s.tab['reset'] = '1';
          s.go('c04');
          s.toast('Password updated', 'Sign in with your new password', 'lock');
        }),
      ],
  };
  return _auth(c, 'c07', eb: 'Account help', t: 'Let’s get you', em: 'back in.', d: 'Three short steps to a new password.', form: [
    ..._head(s, titles[st - 1], subs[st - 1], back: 'c04'),
    Eyebrow('Step $st of 3', color: C.gold),
    const SizedBox(height: 8),
    Row(children: [for (var k = 1; k <= 3; k++) ...[Expanded(child: Container(height: 4, decoration: BoxDecoration(color: k <= st ? C.rose : C.surf2, borderRadius: BorderRadius.circular(2)))), if (k < 3) const SizedBox(width: 6)]]),
    const SizedBox(height: 20),
    ...body,
  ]);
}

Widget _setup(BuildContext c, AppState s) => _auth(c, 'c08', eb: 'Make it yours', t: 'Your salon,', em: 'your way.', d: 'Pick the salon you visit most. You can switch anytime.', form: [
      ..._head(s, 'Make it yours', 'Choose your usual salon. You can switch anytime.'),
      Text('Preferred salon', style: sans(13, w: FontWeight.w600)),
      const SizedBox(height: 8),
      for (final x in D.salons) ...[
        Opt(
          title: x.name,
          sub: x.addr,
          selected: s.salon == x.id,
          trailing: Tag(x.open ? 'Open now' : 'Closed · opens 9:00 AM', tone: x.open ? 'ok' : 'warn', dot: true),
          onTap: () {
            s.set(() => s.salon = x.id);
            s.toast('Salon changed', '${x.name} is now your salon.', 'store');
          },
        ),
        const SizedBox(height: 8),
      ],
      const SizedBox(height: 8),
      Text('Language', style: sans(13, w: FontWeight.w600)),
      const SizedBox(height: 8),
      Chips(const ['English', 'Français', 'Tiếng Việt'], value: s.f('lang', 'English'), onSel: (v) => s.set(() => s.filter['lang'] = v)),
      _hint("Your preference is saved. This version's screens stay in English."),
      const SizedBox(height: 16),
      CardBox(
        color: C.surf2,
        border: false,
        child: Column(children: const [
          Li(icon: 'wallet', title: 'Currency · CAD', sub: 'Prices are charged in Canadian dollars'),
          Li(icon: 'clock', title: 'Timezone · America/Vancouver', sub: 'Appointment times are shown in America/Vancouver · 12-hour'),
        ]),
      ),
      const SizedBox(height: 20),
      Row(children: [Expanded(child: Btn('Continue', arrow: true, onTap: () => s.go('c72'))), const SizedBox(width: 12), Expanded(child: Btn('Skip for now', kind: BtnKind.soft, onTap: () => s.go('c09')))]),
      _note("We'll ask about notifications once, so you never miss a visit.", 'bell'),
    ]);
