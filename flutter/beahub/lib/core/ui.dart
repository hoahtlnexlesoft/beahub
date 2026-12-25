// Shared widgets — Flutter versions of the helpers in js/ui.js and js/lux.js.
import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import '../icon_paths.dart';
import 'state.dart';
import 'tokens.dart';

// ───────────────────────── icons
String _hex(Color c) => '#${(c.toARGB32() & 0xFFFFFF).toRadixString(16).padLeft(6, '0')}';

class Ic extends StatelessWidget {
  const Ic(this.name, {super.key, this.size = 22, this.color, this.tint, this.tintOpacity = .2});
  final String name;
  final double size;
  final Color? color;
  final Color? tint;
  final double tintOpacity;
  @override
  Widget build(BuildContext context) {
    final paths = kIconPaths[name] ?? kIconPaths[name.replaceAll('-', '_')] ?? const [];
    final col = color ?? DefaultTextStyle.of(context).style.color ?? C.ink;
    final tc = tint ?? col;
    final buf = StringBuffer('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">');
    for (final (d, isTint) in paths) {
      buf.write(isTint
          ? '<path d="$d" fill="${_hex(tc)}" fill-opacity="${(tint != null ? (tc.a * 1.0) : tintOpacity).toStringAsFixed(2)}"/>'
          : '<path d="$d" fill="${_hex(col)}" fill-opacity="${col.a.toStringAsFixed(2)}"/>');
    }
    buf.write('</svg>');
    return SizedBox(width: size, height: size, child: SvgPicture.string(buf.toString(), width: size, height: size));
  }
}

class Logo extends StatelessWidget {
  const Logo({super.key, this.height = 34, this.white = false});
  final double height;
  final bool white;
  @override
  Widget build(BuildContext context) =>
      SvgPicture.asset(white ? 'assets/img/logo_white.svg' : 'assets/img/logo.svg', height: height);
}

// ───────────────────────── tap feedback
class Tap extends StatefulWidget {
  const Tap({super.key, required this.child, this.onTap, this.radius = 14, this.scale = .98, this.hover = true});
  final Widget child;
  final VoidCallback? onTap;
  final double radius, scale;
  final bool hover;
  @override
  State<Tap> createState() => _TapState();
}

class _TapState extends State<Tap> {
  bool _down = false, _hov = false;
  @override
  Widget build(BuildContext context) {
    if (widget.onTap == null) return widget.child;
    return MouseRegion(
      cursor: SystemMouseCursors.click,
      onEnter: (_) => setState(() => _hov = true),
      onExit: (_) => setState(() => _hov = false),
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTapDown: (_) => setState(() => _down = true),
        onTapCancel: () => setState(() => _down = false),
        onTapUp: (_) => setState(() => _down = false),
        onTap: widget.onTap,
        child: AnimatedScale(
          scale: _down ? widget.scale : 1,
          duration: const Duration(milliseconds: 150),
          curve: Curves.easeOutCubic,
          child: AnimatedOpacity(
            opacity: widget.hover && _hov && !_down ? .92 : 1,
            duration: const Duration(milliseconds: 150),
            child: widget.child,
          ),
        ),
      ),
    );
  }
}

// ───────────────────────── buttons
enum BtnKind { primary, ghost, ink, lite, soft, danger, white }

class Btn extends StatelessWidget {
  const Btn(this.label, {super.key, this.onTap, this.kind = BtnKind.primary, this.icon, this.arrow = false, this.small = false, this.full = false, this.disabled = false});
  final String label;
  final VoidCallback? onTap;
  final BtnKind kind;
  final String? icon;
  final bool arrow, small, full, disabled;

  @override
  Widget build(BuildContext context) {
    final h = small ? 40.0 : 48.0;
    final duo = Device.duo(context);
    Color fg;
    Decoration deco;
    switch (kind) {
      case BtnKind.primary:
        fg = Colors.white;
        deco = BoxDecoration(gradient: kBtnGradient, borderRadius: BorderRadius.circular(R.btn), boxShadow: const [
          BoxShadow(color: Color(0x73DC3B7F), blurRadius: 22, spreadRadius: -12, offset: Offset(0, 10)),
        ]);
      case BtnKind.ink:
        fg = Colors.white;
        deco = BoxDecoration(color: C.ink, borderRadius: BorderRadius.circular(R.btn));
      case BtnKind.danger:
        fg = Colors.white;
        deco = BoxDecoration(color: C.bad, borderRadius: BorderRadius.circular(R.btn));
      case BtnKind.white:
        fg = C.ink;
        deco = BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(999), boxShadow: kSh);
      case BtnKind.soft:
        fg = C.ink;
        deco = BoxDecoration(color: C.surf2, borderRadius: BorderRadius.circular(R.btn));
      case BtnKind.lite:
        fg = Colors.white;
        deco = BoxDecoration(color: Colors.white.withValues(alpha: .14), borderRadius: BorderRadius.circular(999), border: Border.all(color: Colors.white.withValues(alpha: .28)));
      case BtnKind.ghost:
        fg = C.ink;
        deco = BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(R.btn), border: Border.all(color: C.line));
    }
    Widget content = Row(mainAxisSize: full ? MainAxisSize.max : MainAxisSize.min, mainAxisAlignment: MainAxisAlignment.center, children: [
      if (icon != null) ...[Ic(icon!, size: 18, color: fg), const SizedBox(width: 8)],
      Flexible(child: Text(label, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(small || duo ? 14 : 15, w: FontWeight.w600, color: fg, ls: .15))),
      if (arrow) ...[const SizedBox(width: 8), Ic('arrow', size: 18, color: fg)],
    ]);
    Widget box = Container(
      height: h,
      padding: EdgeInsets.symmetric(horizontal: small ? 16 : 22),
      decoration: deco,
      clipBehavior: Clip.antiAlias,
      child: kind == BtnKind.primary
          ? Stack(clipBehavior: Clip.none, alignment: Alignment.center, children: [
              Positioned.fill(right: -22, left: null, child: IgnorePointer(child: CustomPaint(size: Size(h * 3, h), painter: _SwooshPainter()))),
              content,
            ])
          : content,
    );
    if (full) box = SizedBox(width: double.infinity, child: box);
    return Opacity(opacity: disabled ? .45 : 1, child: Tap(onTap: disabled ? null : onTap, child: box));
  }
}

/// The satin swoosh on the right side of the primary button.
class _SwooshPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size s) {
    final w = s.width, h = s.height;
    final p = Path()
      ..moveTo(w * .31, h)
      ..cubicTo(w * .51, h * .9, w * .62, h * .37, w * .84, h * .12)
      ..cubicTo(w * .92, h * .03, w * .97, h * .02, w, h * .02)
      ..lineTo(w, h)
      ..close();
    canvas.drawPath(
        p,
        Paint()
          ..shader = const LinearGradient(colors: [Color(0x00FFFFFF), Color(0x24FFFFFF)]).createShader(Offset.zero & s));
    final edge = Path()
      ..moveTo(w * .31, h)
      ..cubicTo(w * .51, h * .9, w * .62, h * .37, w * .84, h * .12)
      ..cubicTo(w * .92, h * .03, w * .97, h * .02, w, h * .02);
    canvas.drawPath(
        edge,
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = 1.1
          ..shader = const LinearGradient(colors: [Color(0x00FFFFFF), Color(0x99FFE3F0)]).createShader(Offset.zero & s));
  }

  @override
  bool shouldRepaint(_) => false;
}

class IconBtn extends StatelessWidget {
  const IconBtn(this.icon, {super.key, this.onTap, this.dot = false, this.badge, this.size = 44, this.dark = false});
  final String icon;
  final VoidCallback? onTap;
  final bool dot, dark;
  final int? badge;
  final double size;
  @override
  Widget build(BuildContext context) {
    final s = Device.duo(context) ? size - 6 : size;
    return Tap(
      onTap: onTap,
      child: Stack(clipBehavior: Clip.none, children: [
        Container(
          width: s,
          height: s,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            color: dark ? Colors.white.withValues(alpha: .14) : Colors.white.withValues(alpha: .8),
            border: Border.all(color: dark ? Colors.white.withValues(alpha: .25) : Colors.white),
            boxShadow: dark ? null : const [BoxShadow(color: Color(0x66501E46), blurRadius: 18, spreadRadius: -12, offset: Offset(0, 8))],
          ),
          child: Ic(icon, size: s * .48, color: dark ? Colors.white : C.ink, tintOpacity: .1),
        ),
        if (dot) Positioned(right: s * .26, top: s * .22, child: Container(width: 8, height: 8, decoration: BoxDecoration(color: C.rose, shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 1.5)))),
        if (badge != null && badge! > 0)
          Positioned(
              right: -2,
              top: -4,
              child: Container(
                  constraints: const BoxConstraints(minWidth: 18),
                  height: 18,
                  padding: const EdgeInsets.symmetric(horizontal: 5),
                  alignment: Alignment.center,
                  decoration: BoxDecoration(color: C.rose, borderRadius: BorderRadius.circular(9), border: Border.all(color: Colors.white, width: 2)),
                  child: Text('$badge', style: sans(10, w: FontWeight.w700, color: Colors.white)))),
      ]),
    );
  }
}

/// Round filled orb (product +, selected check).
class Orb extends StatelessWidget {
  const Orb({super.key, this.icon = 'plus', this.size = 32, this.onTap});
  final String icon;
  final double size;
  final VoidCallback? onTap;
  @override
  Widget build(BuildContext context) => Tap(
        onTap: onTap,
        child: Container(
          width: size,
          height: size,
          alignment: Alignment.center,
          decoration: const BoxDecoration(shape: BoxShape.circle, gradient: kOrb, boxShadow: [
            BoxShadow(color: Color(0x8C3C5A1A), blurRadius: 18, spreadRadius: -8, offset: Offset(0, 10)),
          ]),
          child: Ic(icon, size: size * .52, color: Colors.white),
        ),
      );
}

// ───────────────────────── surfaces
class CardBox extends StatelessWidget {
  const CardBox({super.key, required this.child, this.padding, this.onTap, this.color = C.surf, this.radius = R.card, this.selected = false, this.border = true});
  final Widget child;
  final EdgeInsets? padding;
  final VoidCallback? onTap;
  final Color color;
  final double radius;
  final bool selected, border;
  @override
  Widget build(BuildContext context) {
    final sp = Device.sp(context);
    final box = AnimatedContainer(
      duration: const Duration(milliseconds: 200),
      width: double.infinity,
      padding: padding ?? EdgeInsets.all(sp),
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(radius),
        border: selected ? Border.all(color: C.ink, width: 2) : (border ? Border.all(color: C.line) : null),
        boxShadow: kLift,
      ),
      child: child,
    );
    return onTap == null ? box : Tap(onTap: onTap, child: box);
  }
}

class Tag extends StatelessWidget {
  const Tag(this.text, {super.key, this.tone = '', this.dot = false, this.dark = false});
  final String text, tone;
  final bool dot, dark;
  @override
  Widget build(BuildContext context) {
    final (bg, fg) = switch (tone) {
      'ok' => (C.okSoft, C.link),
      'gold' => (const Color(0xFFF6EEDD), const Color(0xFF7A5A1E)),
      'warn' => (C.warnSoft, C.warn),
      'bad' => (C.badSoft, C.bad),
      'rose' => (C.rsoft, C.rink),
      'ink' => (C.ink, Colors.white),
      _ => (dark ? Colors.white.withValues(alpha: .16) : C.surf2, dark ? Colors.white : C.mut),
    };
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(999)),
      child: Row(mainAxisSize: MainAxisSize.min, children: [
        if (dot) ...[Container(width: 6, height: 6, decoration: BoxDecoration(color: tone == 'ok' ? C.leaf : fg, shape: BoxShape.circle)), const SizedBox(width: 6)],
        Text(text, style: sans(12, w: FontWeight.w600, color: fg)),
      ]),
    );
  }
}

class Eyebrow extends StatelessWidget {
  const Eyebrow(this.text, {super.key, this.color = C.mut, this.icon});
  final String text;
  final Color color;
  final String? icon;
  @override
  Widget build(BuildContext context) => Row(mainAxisSize: MainAxisSize.min, children: [
        if (icon != null) ...[Ic(icon!, size: 14, color: color), const SizedBox(width: 6)],
        Flexible(child: Text(text.toUpperCase(), style: eyebrow(color: color))),
      ]);
}

class SecHead extends StatelessWidget {
  const SecHead(this.title, {super.key, this.action, this.onAction, this.sub});
  final String title;
  final String? action, sub;
  final VoidCallback? onAction;
  @override
  Widget build(BuildContext context) => Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
        Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
          Text(title, style: sans(Device.duo(context) ? 18 : 20, w: FontWeight.w600, ls: -.24)),
          if (sub != null) Padding(padding: const EdgeInsets.only(top: 2), child: Text(sub!, style: sans(13, color: C.mut))),
        ])),
        if (action != null)
          Tap(
              onTap: onAction,
              child: Padding(
                  padding: const EdgeInsets.symmetric(vertical: 6),
                  child: Row(mainAxisSize: MainAxisSize.min, children: [
                    Text(action!, style: sans(13, w: FontWeight.w600)),
                    const SizedBox(width: 2),
                    const Ic('right', size: 16),
                  ]))),
      ]);
}

/// A photo from assets/img, or the branded default when there is none.
class Photo extends StatelessWidget {
  const Photo(this.id, {super.key, this.square = false, this.radius = 0, this.height, this.width, this.fit = BoxFit.cover, this.alignment = Alignment.center});
  final String? id;
  final bool square;
  final double radius;
  final double? height, width;
  final BoxFit fit;
  final Alignment alignment;
  @override
  Widget build(BuildContext context) {
    Widget img;
    if (id == null || id!.isEmpty) {
      img = Container(
        decoration: const BoxDecoration(
          gradient: RadialGradient(center: Alignment(-.6, -.7), radius: 1.3, colors: [Color(0xFFFBEAF1), Color(0xFFF3E6EC), Color(0xFFE9DDE4)]),
        ),
        alignment: Alignment.center,
        child: Opacity(opacity: .5, child: SvgPicture.asset('assets/img/mark.svg', width: 40)),
      );
    } else {
      final file = id!.startsWith('photo-') ? (square ? '$id-sq.jpg' : '$id.jpg') : '$id.jpg';
      img = Image.asset('assets/img/$file', fit: fit, alignment: alignment, errorBuilder: (_, __, ___) => Image.asset('assets/img/$id.jpg', fit: fit, alignment: alignment, errorBuilder: (_, __, ___) => Container(color: C.surf2)));
    }
    return ClipRRect(borderRadius: BorderRadius.circular(radius), child: SizedBox(width: width, height: height, child: img));
  }
}

class Stars extends StatelessWidget {
  const Stars(this.rate, {super.key, this.n, this.color = C.ink, this.size = 13});
  final double rate;
  final int? n;
  final Color color;
  final double size;
  @override
  Widget build(BuildContext context) => Row(mainAxisSize: MainAxisSize.min, children: [
        Ic('starf', size: size, color: const Color(0xFFE8A93B)),
        const SizedBox(width: 3),
        Text('$rate', style: sans(size, w: FontWeight.w600, color: color)),
        if (n != null) Text(' ($n)', style: sans(size, color: C.mut)),
      ]);
}

class DateBlock extends StatelessWidget {
  const DateBlock(this.day, this.mon, {super.key, this.dark = true, this.dow, this.sansNum = false});
  final int day;
  final String mon;
  final String? dow;
  final bool dark, sansNum;
  @override
  Widget build(BuildContext context) {
    final fg = dark ? Colors.white : C.ink;
    return Container(
      width: Device.duo(context) ? 56 : 64,
      padding: const EdgeInsets.symmetric(vertical: 10),
      decoration: BoxDecoration(color: dark ? C.plum : Colors.white, borderRadius: BorderRadius.circular(16), boxShadow: dark ? null : kSh),
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        if (dow != null) Text(dow!, style: sans(10, w: FontWeight.w700, color: dark ? Colors.white70 : C.mut, ls: 1)),
        Text('$day', style: sansNum ? sans(28, w: FontWeight.w800, color: fg, h: 1.1) : serif(30, color: fg, h: 1.05)),
        Text(mon, style: sans(11, w: FontWeight.w700, color: dark ? Colors.white : C.mut, ls: 1)),
      ]),
    );
  }
}

/// List row (li in js/ui.js).
class Li extends StatelessWidget {
  const Li({super.key, this.icon, this.leading, required this.title, this.sub, this.subW, this.trailing, this.onTap, this.chevron = true, this.titleStyle});
  final String? icon;
  final Widget? leading, trailing, subW;
  final String title;
  final String? sub;
  final VoidCallback? onTap;
  final bool chevron;
  final TextStyle? titleStyle;
  @override
  Widget build(BuildContext context) {
    final row = Padding(
      padding: const EdgeInsets.symmetric(vertical: 12),
      child: Row(children: [
        if (leading != null) ...[leading!, const SizedBox(width: 12)] else if (icon != null) ...[IcTile(icon!), const SizedBox(width: 12)],
        Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
          Text(title, style: titleStyle ?? sans(15, w: FontWeight.w600)),
          if (sub != null) Padding(padding: const EdgeInsets.only(top: 2), child: Text(sub!, style: sans(13, color: C.mut, h: 1.35))),
          if (subW != null) Padding(padding: const EdgeInsets.only(top: 2), child: subW!),
        ])),
        if (trailing != null) ...[const SizedBox(width: 8), trailing!] else if (chevron && onTap != null) ...[const SizedBox(width: 8), const Ic('right', size: 18, color: C.mut)],
      ]),
    );
    return onTap == null ? row : Tap(onTap: onTap, scale: .99, child: row);
  }
}

class IcTile extends StatelessWidget {
  const IcTile(this.icon, {super.key, this.size = 40, this.tone = ''});
  final String icon, tone;
  final double size;
  @override
  Widget build(BuildContext context) {
    final (bg, fg) = switch (tone) { 'rose' => (C.rsoft, C.rink), 'ok' => (C.lsoft, C.link), 'dark' => (C.ink, const Color(0xFFE9C988)), _ => (C.surf2, C.ink) };
    return Container(
      width: size,
      height: size,
      alignment: Alignment.center,
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(12)),
      child: Ic(icon, size: size * .5, color: fg, tint: tone == 'dark' ? const Color(0xFFD6B08A) : C.rose, tintOpacity: .22),
    );
  }
}

/// A card holding list rows with inset dividers.
class ListCard extends StatelessWidget {
  const ListCard({super.key, required this.rows, this.title});
  final List<Widget> rows;
  final String? title;
  @override
  Widget build(BuildContext context) {
    final out = <Widget>[];
    for (var i = 0; i < rows.length; i++) {
      out.add(rows[i]);
      if (i < rows.length - 1) out.add(const Divider(height: 1, thickness: 1, color: C.div));
    }
    return CardBox(
      padding: EdgeInsets.symmetric(horizontal: Device.sp(context), vertical: Device.sp(context) - 12),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        if (title != null) Padding(padding: const EdgeInsets.only(top: 12, bottom: 4), child: Text(title!, style: sans(17, w: FontWeight.w600))),
        ...out,
      ]),
    );
  }
}

class Chips extends StatelessWidget {
  const Chips(this.items, {super.key, required this.value, required this.onSel});
  final List<String> items;
  final String value;
  final ValueChanged<String> onSel;
  @override
  Widget build(BuildContext context) => SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        clipBehavior: Clip.none,
        child: Row(children: [
          for (final x in items) ...[
            Tap(
              onTap: () => onSel(x),
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 200),
                height: 40,
                padding: const EdgeInsets.symmetric(horizontal: 16),
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  gradient: x == value ? kOrb : null,
                  color: x == value ? null : C.surf,
                  borderRadius: BorderRadius.circular(999),
                  border: x == value ? null : Border.all(color: C.line),
                  boxShadow: x == value ? const [BoxShadow(color: Color(0x663C5A1A), blurRadius: 14, spreadRadius: -8, offset: Offset(0, 6))] : null,
                ),
                child: Text(x, style: sans(14, w: FontWeight.w600, color: x == value ? Colors.white : C.ink)),
              ),
            ),
            const SizedBox(width: 8),
          ]
        ]),
      );
}

class Seg extends StatelessWidget {
  const Seg(this.items, {super.key, required this.value, required this.onSel});
  final List<String> items;
  final String value;
  final ValueChanged<String> onSel;
  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.all(4),
        decoration: BoxDecoration(color: C.surf2, borderRadius: BorderRadius.circular(999)),
        child: Row(children: [
          for (final x in items)
            Expanded(
                child: Tap(
                    onTap: () => onSel(x),
                    child: AnimatedContainer(
                      duration: const Duration(milliseconds: 200),
                      height: 36,
                      alignment: Alignment.center,
                      decoration: BoxDecoration(color: x == value ? C.surf : null, borderRadius: BorderRadius.circular(999), boxShadow: x == value ? kLift : null),
                      child: Text(x, style: sans(14, w: x == value ? FontWeight.w700 : FontWeight.w500, color: x == value ? C.ink : C.mut)),
                    ))),
        ]),
      );
}

/// Option row with a radio/check on the right (opt in the web app).
class Opt extends StatelessWidget {
  const Opt({super.key, required this.title, this.sub, this.icon, this.selected = false, this.onTap, this.check = false, this.trailing});
  final String title;
  final String? sub, icon;
  final bool selected, check;
  final VoidCallback? onTap;
  final Widget? trailing;
  @override
  Widget build(BuildContext context) => Tap(
        onTap: onTap,
        scale: .99,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 200),
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          decoration: BoxDecoration(
            color: C.surf,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: selected ? C.ink : C.line, width: selected ? 1.6 : 1),
          ),
          child: Row(children: [
            if (icon != null) ...[IcTile(icon!, size: 36), const SizedBox(width: 12)],
            Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
              Text(title, style: sans(15, w: FontWeight.w600)),
              if (sub != null) Padding(padding: const EdgeInsets.only(top: 2), child: Text(sub!, style: sans(13, color: C.mut))),
            ])),
            if (trailing != null) ...[trailing!, const SizedBox(width: 12)],
            Mark(selected: selected, square: check),
          ]),
        ),
      );
}

class Mark extends StatelessWidget {
  const Mark({super.key, required this.selected, this.square = false, this.size = 24});
  final bool selected, square;
  final double size;
  @override
  Widget build(BuildContext context) => AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        width: size,
        height: size,
        alignment: Alignment.center,
        decoration: BoxDecoration(
          shape: square ? BoxShape.rectangle : BoxShape.circle,
          borderRadius: square ? BorderRadius.circular(7) : null,
          gradient: selected ? kOrb : null,
          border: selected ? null : Border.all(color: const Color(0xFFCFC8CC), width: 1.5),
        ),
        child: selected ? Ic('check', size: size * .6, color: Colors.white) : null,
      );
}

class Toggle extends StatelessWidget {
  const Toggle({super.key, required this.value, required this.onChanged});
  final bool value;
  final ValueChanged<bool> onChanged;
  @override
  Widget build(BuildContext context) => Tap(
        onTap: () => onChanged(!value),
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 200),
          width: 50,
          height: 30,
          padding: const EdgeInsets.all(3),
          alignment: value ? Alignment.centerRight : Alignment.centerLeft,
          decoration: BoxDecoration(gradient: value ? kOrb : null, color: value ? null : const Color(0xFFDDD7DB), borderRadius: BorderRadius.circular(999)),
          child: Container(width: 24, height: 24, decoration: const BoxDecoration(color: Colors.white, shape: BoxShape.circle, boxShadow: [BoxShadow(color: Color(0x33000000), blurRadius: 4, offset: Offset(0, 1))])),
        ),
      );
}

class Field extends StatelessWidget {
  const Field({super.key, required this.label, this.value = '', this.hint, this.icon, this.obscure = false, this.trailing, this.lines = 1, this.keyboard});
  final String label, value;
  final String? hint, icon;
  final bool obscure;
  final Widget? trailing;
  final int lines;
  final TextInputType? keyboard;
  @override
  Widget build(BuildContext context) => Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
        Text(label, style: sans(13, w: FontWeight.w600)),
        const SizedBox(height: 8),
        TextFormField(
          initialValue: value,
          obscureText: obscure,
          maxLines: obscure ? 1 : lines,
          keyboardType: keyboard,
          style: sans(15),
          cursorColor: C.rose,
          decoration: InputDecoration(
            hintText: hint,
            hintStyle: sans(15, color: C.mut),
            isDense: true,
            filled: true,
            fillColor: C.surf,
            prefixIcon: icon == null ? null : Padding(padding: const EdgeInsets.only(left: 14, right: 10), child: Ic(icon!, size: 20, color: C.mut)),
            prefixIconConstraints: const BoxConstraints(minWidth: 0, minHeight: 0),
            suffixIcon: trailing == null ? null : Padding(padding: const EdgeInsets.only(right: 12), child: trailing),
            suffixIconConstraints: const BoxConstraints(minWidth: 0, minHeight: 0),
            contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: C.line)),
            enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: C.line)),
            focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(14), borderSide: const BorderSide(color: C.rose, width: 1.6)),
          ),
        ),
      ]);
}

class SearchBox extends StatelessWidget {
  const SearchBox({super.key, this.hint = 'Search services, specialists, products', this.onTap});
  final String hint;
  final VoidCallback? onTap;
  @override
  Widget build(BuildContext context) => Tap(
        onTap: onTap,
        child: Container(
          height: 48,
          padding: const EdgeInsets.symmetric(horizontal: 16),
          decoration: BoxDecoration(color: Colors.white.withValues(alpha: .7), borderRadius: BorderRadius.circular(14), border: Border.all(color: C.hair)),
          child: Row(children: [const Ic('search', size: 20, color: C.mut), const SizedBox(width: 12), Expanded(child: Text(hint, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(15, color: C.mut)))]),
        ),
      );
}

/// Price summary row.
class PriceRow extends StatelessWidget {
  const PriceRow(this.label, this.value, {super.key, this.total = false, this.color});
  final String label, value;
  final bool total;
  final Color? color;
  @override
  Widget build(BuildContext context) => Padding(
        padding: EdgeInsets.symmetric(vertical: total ? 8 : 4),
        child: Row(children: [
          Expanded(child: Text(label, style: total ? sans(17, w: FontWeight.w700) : sans(14, color: C.mut))),
          Text(value, style: total ? sans(20, w: FontWeight.w700) : sans(14, w: FontWeight.w500, color: color ?? C.ink)),
        ]),
      );
}

/// Success mark: green tick on soft halo rings with a ground shadow and dots (succ() in js/ui.js).
class SuccessMark extends StatelessWidget {
  const SuccessMark({super.key, this.size = 148});
  final double size;
  @override
  Widget build(BuildContext context) => SizedBox(
      width: size,
      height: size * 124 / 140,
      child: SvgPicture.string(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 124"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#84B853"/><stop offset="1" stop-color="#5A9431"/></linearGradient></defs>'
          '<ellipse cx="70" cy="114" rx="30" ry="5" fill="#E6DFD9"/>'
          '<circle cx="20" cy="40" r="3" fill="#CFE5B8"/><circle cx="122" cy="30" r="2.5" fill="#CFE5B8"/><circle cx="126" cy="84" r="3.5" fill="#E2EFD4"/><circle cx="14" cy="88" r="2" fill="#E2EFD4"/>'
          '<circle cx="70" cy="58" r="48" fill="#EAF3DE"/><circle cx="70" cy="58" r="37" fill="#D6E9C1"/><circle cx="70" cy="58" r="27" fill="url(#g)"/>'
          '<path d="m58 58 8 8 16-16" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'));
}

class Avatar extends StatelessWidget {
  const Avatar(this.img, {super.key, this.size = 44, this.ring = false});
  final String img;
  final double size;
  final bool ring;
  @override
  Widget build(BuildContext context) => Container(
        width: size,
        height: size,
        padding: EdgeInsets.all(ring ? 2 : 0),
        decoration: BoxDecoration(shape: BoxShape.circle, color: Colors.white, boxShadow: ring ? kSh : null),
        child: ClipOval(child: Photo(img, square: true)),
      );
}

/// Steps indicator used in booking (1 Services · 2 Specialist …).
class Steps extends StatelessWidget {
  const Steps(this.cur, {super.key, this.labels = const ['Services', 'Specialist', 'Time', 'Details', 'Review']});
  final int cur;
  final List<String> labels;
  @override
  Widget build(BuildContext context) {
    final wide = Device.tablet(context);
    return Container(
      height: 48,
      padding: const EdgeInsets.symmetric(horizontal: 12),
      decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(999), border: Border.all(color: C.line)),
      child: Row(children: [
        for (var i = 0; i < labels.length; i++) ...[
          if (i > 0) Expanded(child: LayoutBuilder(builder: (_, c) => Text('·' * math.max(1, (c.maxWidth / 5).floor()), maxLines: 1, overflow: TextOverflow.clip, textAlign: TextAlign.center, style: sans(12, color: const Color(0xFFC9C2C6))))),
          Container(
            width: 24,
            height: 24,
            alignment: Alignment.center,
            decoration: BoxDecoration(shape: BoxShape.circle, color: i == cur ? C.rose : (i < cur ? C.leaf : null), border: i <= cur ? null : Border.all(color: C.line)),
            child: i < cur ? const Ic('check', size: 13, color: Colors.white) : Text('${i + 1}', style: sans(12, w: FontWeight.w700, color: i == cur ? Colors.white : C.mut)),
          ),
          if (i == cur || wide) ...[const SizedBox(width: 8), Text(labels[i], style: sans(13, w: i == cur ? FontWeight.w700 : FontWeight.w500, color: i == cur ? C.ink : C.mut))],
        ]
      ]),
    );
  }
}

/// Vertical gap helper.
Widget gap(double h) => SizedBox(height: h);

/// Stack children with the page rhythm (16 phone / 24 tablet / 12 Duo).
class VStack extends StatelessWidget {
  const VStack(this.children, {super.key, this.gap, this.cross = CrossAxisAlignment.stretch});
  final List<Widget> children;
  final double? gap;
  final CrossAxisAlignment cross;
  @override
  Widget build(BuildContext context) {
    final g = gap ?? Device.sp(context);
    final out = <Widget>[];
    for (var i = 0; i < children.length; i++) {
      if (i > 0) out.add(SizedBox(height: g));
      out.add(children[i]);
    }
    return Column(crossAxisAlignment: cross, mainAxisSize: MainAxisSize.min, children: out);
  }
}

/// Lay items out in a grid of [cols] columns with equal gaps.
class Grid extends StatelessWidget {
  const Grid({super.key, required this.cols, required this.children, this.gap});
  final int cols;
  final List<Widget> children;
  final double? gap;
  @override
  Widget build(BuildContext context) {
    final g = gap ?? Device.sp(context);
    final rows = <Widget>[];
    for (var i = 0; i < children.length; i += cols) {
      final cells = <Widget>[];
      for (var j = 0; j < cols; j++) {
        if (j > 0) cells.add(SizedBox(width: g));
        cells.add(Expanded(child: i + j < children.length ? children[i + j] : const SizedBox()));
      }
      if (rows.isNotEmpty) rows.add(SizedBox(height: g));
      rows.add(IntrinsicHeight(child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: cells)));
    }
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: rows);
  }
}

/// "90 min · ★ 4.8 (214)" with a drawn star (the fonts have no ★ glyph).
class RateLine extends StatelessWidget {
  const RateLine(this.pre, this.rate, {super.key, this.n, this.color = C.mut, this.size = 13});
  final String pre;
  final double rate;
  final int? n;
  final Color color;
  final double size;
  @override
  Widget build(BuildContext context) => Row(mainAxisSize: MainAxisSize.min, children: [
        Text(pre, style: sans(size, color: color)),
        Ic('starf', size: size - 1, color: color),
        Text(' $rate${n != null ? ' ($n)' : ''}', style: sans(size, color: color)),
      ]);
}
