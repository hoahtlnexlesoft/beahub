// Screen registry and the app shell (header, phone tab bar, tablet/Duo rail, docked CTA, toast).
import 'dart:ui';
import 'package:flutter/material.dart';
import 'state.dart';
import 'tokens.dart';
import 'ui.dart';

typedef WB = Widget Function(BuildContext c, AppState s);

class ScreenDef {
  const ScreenDef(this.id, this.group, this.name,
      {required this.body, this.title, this.tabletTitle, this.crumb, this.nav, this.bare = false, this.side, this.dock, this.pin = false, this.hideBack = false, this.actions, this.sheet});
  final String id, group, name;
  final String? title, tabletTitle, crumb, nav;
  final bool bare, pin, hideBack;
  final WB body;
  final WB? side, dock, sheet;
  final List<Widget> Function(BuildContext c, AppState s)? actions;
}

final Map<String, ScreenDef> kScreens = {};
final List<String> kOrder = [];

void register(List<ScreenDef> defs) {
  for (final d in defs) {
    kScreens[d.id] = d;
    kOrder.add(d.id);
  }
}

const kTabs = [
  ('home', 'Home', 'c09'),
  ('bookings', 'Appointment', 'c35'),
  ('shop', 'Shop', 'c36'),
  ('rewards', 'Rewards', 'c50'),
  ('profile', 'Profile', 'c60'),
];
const kTabRoots = {'c09', 'c35', 'c36', 'c50', 'c60'};

/// Renders the current screen inside the right shell for the device.
class ScreenHost extends StatelessWidget {
  const ScreenHost({super.key});
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    final def = kScreens[s.cur] ?? kScreens['c09']!;
    Widget page = def.bare ? def.body(context, s) : _Shell(def: def);
    if (def.sheet != null) page = Stack(children: [Positioned.fill(child: page), Positioned.fill(child: _SheetLayer(child: def.sheet!(context, s)))]);
    return Stack(children: [
      Positioned.fill(
        child: AnimatedSwitcher(
          duration: const Duration(milliseconds: 220),
          switchInCurve: Curves.easeOutCubic,
          transitionBuilder: (w, a) => FadeTransition(opacity: a, child: SlideTransition(position: Tween(begin: const Offset(0, .012), end: Offset.zero).animate(a), child: w)),
          child: KeyedSubtree(key: ValueKey(s.cur), child: page),
        ),
      ),
      const ToastLayer(),
    ]);
  }
}

class _Shell extends StatelessWidget {
  const _Shell({required this.def});
  final ScreenDef def;

  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    final kind = Device.of(context);
    final sp = Device.sp(context);
    final mq = MediaQuery.of(context);
    final top = mq.padding.top;
    final isRoot = kTabRoots.contains(def.id);
    final showBack = !def.hideBack && (!isRoot || s.canBack) && s.canBack;

    final header = _Header(def: def, showBack: showBack);
    var side = def.side?.call(context, s);
    if (side is SizedBox && side.width == 0 && side.height == 0) side = null;
    final dock = def.dock?.call(context, s);

    if (kind == DeviceKind.tablet) {
      return Container(
        color: C.bg,
        child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Expanded(
            child: Column(children: [
              Padding(padding: EdgeInsets.fromLTRB(32, top + 16, 16, 8), child: header),
              Expanded(
                child: SingleChildScrollView(
                  padding: const EdgeInsets.fromLTRB(32, 8, 16, 40),
                  child: side == null
                      ? def.body(context, s)
                      : Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Expanded(child: def.body(context, s)),
                          const SizedBox(width: 24),
                          SizedBox(width: 340, child: Column(children: [side, if (dock != null) ...[const SizedBox(height: 16), dock]])),
                        ]),
                ),
              ),
            ]),
          ),
          Padding(padding: EdgeInsets.fromLTRB(4, top + 12, 16, 16), child: _Rail(nav: def.nav)),
        ]),
      );
    }

    final duo = kind == DeviceKind.duo;
    final bottomPad = (duo ? 24 : 120) + mq.padding.bottom + (dock != null ? 72 : 0);
    final content = Column(children: [
      Padding(padding: EdgeInsets.fromLTRB(sp, top + 8, sp, 8), child: header),
      Expanded(
        child: SingleChildScrollView(
          padding: EdgeInsets.fromLTRB(sp, 4, sp, bottomPad),
          child: VStack([def.body(context, s), if (side != null) side]),
        ),
      ),
    ]);

    return Container(
      color: C.bg,
      child: Stack(children: [
        if (duo)
          Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Expanded(child: content),
            Padding(padding: EdgeInsets.fromLTRB(0, top + 8, 8, 12), child: _Rail(nav: def.nav, compact: true)),
          ])
        else
          Positioned.fill(child: content),
        if (dock != null)
          Positioned(
            left: sp,
            right: duo ? 70 : sp,
            bottom: (duo ? 12 : 100) + mq.padding.bottom,
            child: dock,
          ),
        if (!duo) Positioned(left: 12, right: 12, bottom: 12 + mq.padding.bottom, child: _TabBar(nav: def.nav)),
      ]),
    );
  }
}

class _Header extends StatelessWidget {
  const _Header({required this.def, required this.showBack});
  final ScreenDef def;
  final bool showBack;
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    final tablet = Device.tablet(context);
    final duo = Device.duo(context);
    final crumb = def.pin ? s.salonObj.name : (def.crumb ?? def.group);
    return Row(crossAxisAlignment: CrossAxisAlignment.center, children: [
      if (showBack) ...[IconBtn('left', onTap: s.back), const SizedBox(width: 12)],
      Expanded(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
          if (crumb != null)
            Tap(
              onTap: def.pin ? () => s.go('c10') : null,
              child: Row(mainAxisSize: MainAxisSize.min, children: [
                if (def.pin) ...[const Ic('pin', size: 13, color: C.rose), const SizedBox(width: 4)],
                Text(crumb.toUpperCase(), style: eyebrow(color: C.mut)),
                if (def.pin) ...[const SizedBox(width: 2), const Ic('down', size: 13, color: C.mut)],
              ]),
            ),
          Text((tablet ? def.tabletTitle : null) ?? def.title ?? def.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: serif(tablet ? 30 : (duo ? 22 : 26), h: 1.15, ls: -.2)),
        ]),
      ),
      if (def.actions != null) ...def.actions!(context, s),
      if (!tablet && !duo) ...[
        const SizedBox(width: 8),
        IconBtn('bell', dot: true, onTap: () => s.go('c12')),
        const SizedBox(width: 12),
        IconBtn('bag', badge: s.bagCount, onTap: () => s.go('c39')),
      ],
    ]);
  }
}

class _TabBar extends StatelessWidget {
  const _TabBar({this.nav});
  final String? nav;
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    return ClipRRect(
      borderRadius: BorderRadius.circular(34),
      clipBehavior: Clip.none,
      child: Container(
        height: 76,
        decoration: BoxDecoration(
          gradient: const LinearGradient(colors: [Color(0xF0FFFFFF), Color(0xE6FFFCFD)]),
          borderRadius: BorderRadius.circular(34),
          border: Border.all(color: Colors.white),
          boxShadow: const [BoxShadow(color: Color(0x4D2B1A2B), blurRadius: 34, spreadRadius: -14, offset: Offset(0, 14)), BoxShadow(color: Color(0x122B1A2B), spreadRadius: 1)],
        ),
        padding: const EdgeInsets.symmetric(horizontal: 6),
        child: Row(children: [
          for (final (k, label, go) in kTabs)
            Expanded(
              child: k == 'shop'
                  ? _MidTab(on: nav == k, onTap: () => s.root(go))
                  : Tap(
                      onTap: () => s.root(go),
                      child: Center(
                        child: AnimatedContainer(
                          duration: const Duration(milliseconds: 200),
                          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 8),
                          decoration: BoxDecoration(color: nav == k ? C.rsoft : null, borderRadius: BorderRadius.circular(22)),
                          child: Column(mainAxisSize: MainAxisSize.min, children: [
                            Ic(k == 'bookings' ? 'cal' : (k == 'profile' ? 'user' : (k == 'rewards' ? 'gift' : 'home')),
                                size: 24, color: nav == k ? C.rose : C.ink, tint: nav == k ? C.rose : null, tintOpacity: nav == k ? .3 : .12),
                            const SizedBox(height: 4),
                            FittedBox(fit: BoxFit.scaleDown, child: Text(label, maxLines: 1, style: sans(11, w: FontWeight.w700, color: nav == k ? C.rink : C.ink, ls: -.05))),
                          ]),
                        ),
                      ),
                    ),
            ),
        ]),
      ),
    );
  }
}

class _MidTab extends StatelessWidget {
  const _MidTab({required this.on, required this.onTap});
  final bool on;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => Tap(
        onTap: onTap,
        child: OverflowBox(
          maxHeight: 120,
          alignment: Alignment.bottomCenter,
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            Container(
              width: 58,
              height: 58,
              alignment: Alignment.center,
              decoration: BoxDecoration(shape: BoxShape.circle, gradient: kOrb, boxShadow: [
                const BoxShadow(color: Color(0xFFFBF8F5), spreadRadius: 5),
                BoxShadow(color: on ? C.rose.withValues(alpha: .5) : const Color(0x122B1A2B), spreadRadius: 6),
                const BoxShadow(color: Color(0x99467A22), blurRadius: 22, spreadRadius: -10, offset: Offset(0, 10)),
              ]),
              child: const Ic('bag', size: 28, color: Colors.white),
            ),
            const SizedBox(height: 6),
            Text('Shop', style: sans(11, w: FontWeight.w700, color: on ? C.rink : C.ink)),
            const SizedBox(height: 11),
          ]),
        ),
      );
}

class _Rail extends StatelessWidget {
  const _Rail({this.nav, this.compact = false});
  final String? nav;
  final bool compact;
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    final w = compact ? 56.0 : 72.0;
    Widget pill(List<Widget> kids) => Container(
          width: w,
          padding: const EdgeInsets.symmetric(vertical: 10),
          decoration: BoxDecoration(color: Colors.white.withValues(alpha: .92), borderRadius: BorderRadius.circular(28), border: Border.all(color: Colors.white), boxShadow: kSh),
          child: Column(mainAxisSize: MainAxisSize.min, children: kids),
        );
    Widget act(String icon, String go, {bool dot = false, int? badge}) => Padding(
          padding: const EdgeInsets.symmetric(vertical: 4),
          child: Tap(
            onTap: () => s.go(go),
            child: Stack(clipBehavior: Clip.none, children: [
              SizedBox(width: 40, height: 36, child: Center(child: Ic(icon, size: 21, color: C.ink, tintOpacity: .1))),
              if (dot) Positioned(right: 8, top: 4, child: Container(width: 7, height: 7, decoration: const BoxDecoration(color: C.rose, shape: BoxShape.circle))),
              if (badge != null && badge > 0)
                Positioned(right: 4, top: 0, child: Container(width: 16, height: 16, alignment: Alignment.center, decoration: BoxDecoration(color: C.rose, shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 1.5)), child: Text('$badge', style: sans(9, w: FontWeight.w700, color: Colors.white)))),
            ]),
          ),
        );
    return Column(children: [
      pill([act('search', 'c11'), act('bell', 'c12', dot: true), act('bag', 'c39', badge: s.bagCount)]),
      const Spacer(),
      pill([
        for (final (k, label, go) in kTabs)
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 2, horizontal: 4),
            child: Tap(
              onTap: () => s.root(go),
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 200),
                padding: const EdgeInsets.symmetric(vertical: 8),
                decoration: BoxDecoration(color: nav == k ? C.rsoft : null, borderRadius: BorderRadius.circular(18)),
                child: Column(children: [
                  Ic(k == 'bookings' ? 'cal' : (k == 'profile' ? 'user' : (k == 'rewards' ? 'gift' : (k == 'shop' ? 'bag' : 'home'))),
                      size: 22, color: nav == k ? C.rose : C.ink, tint: nav == k ? C.rose : null, tintOpacity: .14),
                  if (!compact) ...[const SizedBox(height: 4), FittedBox(fit: BoxFit.scaleDown, child: Text(label, maxLines: 1, style: sans(10, w: FontWeight.w600, color: nav == k ? C.rink : C.ink)))],
                ]),
              ),
            ),
          ),
      ]),
    ]);
  }
}

class ToastLayer extends StatelessWidget {
  const ToastLayer();
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    final mq = MediaQuery.of(context);
    final on = s.toastTitle != null;
    return Positioned(
      left: 16,
      right: 16,
      top: mq.padding.top + 12,
      child: IgnorePointer(
        ignoring: !on,
        child: AnimatedSlide(
          offset: on ? Offset.zero : const Offset(0, -1.4),
          duration: const Duration(milliseconds: 260),
          curve: Curves.easeOutCubic,
          child: AnimatedOpacity(
            opacity: on ? 1 : 0,
            duration: const Duration(milliseconds: 200),
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 420),
                child: ClipRRect(
                  borderRadius: BorderRadius.circular(20),
                  child: BackdropFilter(
                    filter: ImageFilter.blur(sigmaX: 14, sigmaY: 14),
                    child: Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(color: C.ink.withValues(alpha: .9), borderRadius: BorderRadius.circular(20)),
                      child: Row(children: [
                        Container(width: 36, height: 36, alignment: Alignment.center, decoration: const BoxDecoration(shape: BoxShape.circle, gradient: kOrb), child: Ic(s.toastIcon ?? 'check', size: 18, color: Colors.white)),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                            Text(s.toastTitle ?? '', style: sans(14, w: FontWeight.w700, color: Colors.white)),
                            if (s.toastBody != null) Text(s.toastBody!, style: sans(13, color: Colors.white70)),
                          ]),
                        ),
                      ]),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// A modal bottom sheet (phone) or centred dialog (tablet) drawn over the screen.
class _SheetLayer extends StatelessWidget {
  const _SheetLayer({required this.child});
  final Widget child;
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    final tablet = Device.tablet(context);
    final mq = MediaQuery.of(context);
    final panel = Container(
      constraints: BoxConstraints(maxWidth: tablet ? 520 : double.infinity, maxHeight: mq.size.height * .86),
      decoration: BoxDecoration(color: C.surf, borderRadius: tablet ? BorderRadius.circular(28) : const BorderRadius.vertical(top: Radius.circular(36)), boxShadow: kSh2),
      padding: EdgeInsets.fromLTRB(24, 10, 24, 24 + (tablet ? 0 : mq.padding.bottom)),
      child: SingleChildScrollView(child: Column(mainAxisSize: MainAxisSize.min, children: [
        if (!tablet) Container(width: 36, height: 4, margin: const EdgeInsets.only(bottom: 14), decoration: BoxDecoration(color: const Color(0xFFD9D2D6), borderRadius: BorderRadius.circular(2))),
        child,
      ])),
    );
    return Stack(children: [
      Positioned.fill(child: GestureDetector(onTap: s.back, child: Container(color: const Color(0x8C1C1218)))),
      Align(alignment: tablet ? Alignment.center : Alignment.bottomCenter, child: panel),
    ]);
  }
}
