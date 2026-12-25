// Reusable content cards: service, staff, product, offer, dark photo hero, facts grid, check list.
import 'package:flutter/material.dart';
import 'data.dart';
import 'state.dart';
import 'tokens.dart';
import 'ui.dart';

/// Rating pill on photos.
class RatePill extends StatelessWidget {
  const RatePill(this.rate, {super.key});
  final double rate;
  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
        decoration: BoxDecoration(color: Colors.white.withValues(alpha: .9), borderRadius: BorderRadius.circular(999)),
        child: Row(mainAxisSize: MainAxisSize.min, children: [const Ic('star', size: 12, color: Color(0xFFB98A2E), tint: Color(0xFFE8A93B), tintOpacity: .5), const SizedBox(width: 3), Text('$rate', style: sans(12, w: FontWeight.w700))]),
      );
}

/// Glass label on dark photos.
class GlassTag extends StatelessWidget {
  const GlassTag(this.text, {super.key, this.dot = false, this.icon});
  final String text;
  final bool dot;
  final String? icon;
  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
        decoration: BoxDecoration(color: Colors.black.withValues(alpha: .35), borderRadius: BorderRadius.circular(999), border: Border.all(color: Colors.white.withValues(alpha: .25))),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          if (dot) ...[Container(width: 6, height: 6, decoration: const BoxDecoration(color: C.leaf, shape: BoxShape.circle)), const SizedBox(width: 6)],
          if (icon != null) ...[Ic(icon!, size: 13, color: Colors.white), const SizedBox(width: 5)],
          Text(text, style: sans(12, w: FontWeight.w600, color: Colors.white)),
        ]),
      );
}

/// Dark photo card with text on a bottom scrim (services grid, team cards).
class PhotoCard extends StatelessWidget {
  const PhotoCard({super.key, required this.img, required this.title, this.sub, this.rate, this.topLeft, this.bottom, this.onTap, this.height = 200, this.square = true, this.titleSize = 18});
  final String img, title;
  final String? sub;
  final double? rate;
  final Widget? topLeft, bottom;
  final VoidCallback? onTap;
  final double height, titleSize;
  final bool square;
  @override
  Widget build(BuildContext context) => Tap(
        onTap: onTap,
        child: Container(
          height: height,
          decoration: BoxDecoration(borderRadius: BorderRadius.circular(R.card), boxShadow: kLift, color: C.night),
          clipBehavior: Clip.antiAlias,
          child: Stack(fit: StackFit.expand, children: [
            Photo(img, square: square),
            const DecoratedBox(decoration: BoxDecoration(gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0x14000000), Color(0x00000000), Color(0xB31C1218), Color(0xF21C1218)], stops: [0, .35, .72, 1]))),
            if (topLeft != null) Positioned(left: 10, top: 10, child: topLeft!),
            if (rate != null) Positioned(right: 10, top: 10, child: RatePill(rate!)),
            Positioned(
              left: 12,
              right: 12,
              bottom: 12,
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                Text(title, maxLines: 2, overflow: TextOverflow.ellipsis, style: sans(titleSize, w: FontWeight.w700, color: Colors.white, h: 1.15, ls: -.3)),
                if (sub != null) Padding(padding: const EdgeInsets.only(top: 2), child: Text(sub!, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(13, color: Colors.white70))),
                if (bottom != null) Padding(padding: const EdgeInsets.only(top: 8), child: bottom!),
              ]),
            ),
          ]),
        ),
      );
}

class StaffCard extends StatelessWidget {
  const StaffCard(this.x, {super.key, this.height = 200, this.onTap});
  final Staff x;
  final double height;
  final VoidCallback? onTap;
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    return PhotoCard(
      img: x.img,
      title: x.name,
      sub: x.role,
      rate: x.rate,
      height: height,
      onTap: onTap ??
          () {
            s.curStaff = x.id;
            s.go('c17');
          },
      bottom: GlassTag(x.next, dot: true),
    );
  }
}

/// Service row with thumbnail, meta, price and add/selected orb.
class ServiceRow extends StatelessWidget {
  const ServiceRow(this.x, {super.key, this.selected = false, this.onToggle, this.onTap, this.showCat = false});
  final Service x;
  final bool selected, showCat;
  final VoidCallback? onToggle, onTap;
  @override
  Widget build(BuildContext context) => CardBox(
        selected: selected,
        padding: const EdgeInsets.all(10),
        onTap: onTap ?? onToggle,
        child: Row(children: [
          Photo(D.catPhoto[x.cat], square: true, width: 56, height: 56, radius: 12),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(x.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(15, w: FontWeight.w600)),
              const SizedBox(height: 2),
              RateLine('${showCat ? '${x.cat} · ' : ''}${x.min} min · ', x.rate),
            ]),
          ),
          Text(money(x.price), style: sans(15, w: FontWeight.w700)),
          const SizedBox(width: 10),
          if (onToggle != null)
            selected
                ? Orb(icon: 'check', size: 30, onTap: onToggle)
                : Tap(onTap: onToggle, child: Container(width: 30, height: 30, alignment: Alignment.center, decoration: BoxDecoration(shape: BoxShape.circle, border: Border.all(color: C.line)), child: const Ic('plus', size: 16, color: C.mut)))
          else
            const Ic('right', size: 18, color: C.mut),
        ]),
      );
}

class ProductCard extends StatelessWidget {
  const ProductCard(this.p, {super.key, this.imgHeight = 140});
  final Product p;
  final double imgHeight;
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    return Tap(
      onTap: () {
        s.curProd = p.id;
        s.go('c38');
      },
      child: Container(
        decoration: BoxDecoration(color: C.surf, borderRadius: BorderRadius.circular(R.card), border: Border.all(color: C.line), boxShadow: kLift),
        clipBehavior: Clip.antiAlias,
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          SizedBox(
            height: imgHeight,
            child: Stack(fit: StackFit.expand, children: [
              Photo(D.productPhoto[p.id], square: true),
              Positioned(left: 8, top: 8, child: RatePill(p.rate)),
              Positioned(
                right: 10,
                bottom: 10,
                child: Orb(
                  size: 34,
                  onTap: () {
                    s.set(() => s.bag[p.id] = (s.bag[p.id] ?? 0) + 1);
                    s.toast('Added to bag', p.name, 'bag');
                  },
                ),
              ),
            ]),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 12, 12, 14),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('${p.cat} · ${p.size}'.toUpperCase(), maxLines: 1, overflow: TextOverflow.ellipsis, style: eyebrow(color: C.gold).copyWith(fontSize: 10.5)),
              const SizedBox(height: 4),
              Text(p.name, maxLines: 2, overflow: TextOverflow.ellipsis, style: sans(15, w: FontWeight.w600, h: 1.2)),
              const SizedBox(height: 8),
              Text(money(p.price), style: sans(15, w: FontWeight.w700)),
            ]),
          ),
        ]),
      ),
    );
  }
}

const _offerCta = ['Book now', 'Book now', 'Learn more'];
const _offerIcon = [null, 'gift', 'user'];

class OfferCard extends StatelessWidget {
  const OfferCard(this.o, this.i, {super.key, this.height = 170});
  final Offer o;
  final int i;
  final double height;
  @override
  Widget build(BuildContext context) {
    final s = App.of(context);
    final words = o.title.split(' ');
    final half = (words.length / 2).ceil();
    return Tap(
      onTap: () {
        s.curOffer = o.id;
        s.go('c20');
      },
      child: Container(
        height: height,
        decoration: BoxDecoration(color: const Color(0xFFFBF2F0), borderRadius: BorderRadius.circular(R.card), border: Border.all(color: C.line), boxShadow: kLift),
        clipBehavior: Clip.antiAlias,
        child: Stack(children: [
          Positioned(right: 0, top: 0, bottom: 0, width: height * 1.05, child: ShaderMask(
            shaderCallback: (r) => const LinearGradient(colors: [Color(0x00FFFFFF), Colors.white], stops: [0, .35]).createShader(r),
            blendMode: BlendMode.dstIn,
            child: Photo(o.img, fit: BoxFit.cover),
          )),
          Padding(
            padding: const EdgeInsets.all(14),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                decoration: BoxDecoration(color: o.tone == 'ok' ? C.okSoft : (o.tone == 'gold' ? const Color(0xFFF7EBD6) : Colors.white), borderRadius: BorderRadius.circular(999)),
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  if (_offerIcon[i % 3] == null) Container(width: 6, height: 6, decoration: const BoxDecoration(color: C.leaf, shape: BoxShape.circle)) else Ic(_offerIcon[i % 3]!, size: 12, color: o.tone == 'gold' ? const Color(0xFF8C6614) : C.ink),
                  const SizedBox(width: 5),
                  Text(o.badge, style: sans(11, w: FontWeight.w600, color: o.tone == 'ok' ? C.link : (o.tone == 'gold' ? const Color(0xFF8C6614) : C.ink))),
                ]),
              ),
              const SizedBox(height: 10),
              SizedBox(width: height * .78, child: Text('${words.take(half).join(' ')}\n${words.skip(half).join(' ')}', style: serif(21, h: 1.08))),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
                decoration: BoxDecoration(color: Colors.white.withValues(alpha: .85), borderRadius: BorderRadius.circular(999), border: Border.all(color: C.ink.withValues(alpha: .8))),
                child: Row(mainAxisSize: MainAxisSize.min, children: [Text(_offerCta[i % 3], style: sans(13, w: FontWeight.w600)), const SizedBox(width: 6), const Ic('arrow', size: 14)]),
              ),
            ]),
          ),
        ]),
      ),
    );
  }
}

/// Dark hero with a photo, scrim and content at the bottom (detail page tops).
class DarkHero extends StatelessWidget {
  const DarkHero({super.key, required this.img, required this.children, this.height, this.square = false, this.top});
  final String? img;
  final List<Widget> children;
  final double? height;
  final bool square;
  final Widget? top;
  @override
  Widget build(BuildContext context) {
    final sp = Device.sp(context);
    return Container(
      constraints: BoxConstraints(minHeight: height ?? 0),
      decoration: BoxDecoration(color: C.night, borderRadius: BorderRadius.circular(R.panel), boxShadow: kSh),
      clipBehavior: Clip.antiAlias,
      child: Stack(children: [
        Positioned.fill(child: Photo(img, square: square)),
        const Positioned.fill(child: DecoratedBox(decoration: BoxDecoration(gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Color(0x40000000), Color(0x991C1218), Color(0xF21C1218)], stops: [0, .45, 1])))),
        Padding(
          padding: EdgeInsets.fromLTRB(sp + 2, sp + 2, sp + 2, sp + 2),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [if (top != null) ...[top!, const SizedBox(height: 60)], ...children]),
        ),
      ]),
    );
  }
}

/// 2×2 facts grid with eyebrow + value.
class Facts extends StatelessWidget {
  const Facts(this.items, {super.key, this.cols = 2});
  final List<(String, String, String)> items; // icon, label, value
  final int cols;
  @override
  Widget build(BuildContext context) {
    final rows = <Widget>[];
    for (var i = 0; i < items.length; i += cols) {
      if (rows.isNotEmpty) rows.add(const Divider(height: 1, color: C.div));
      rows.add(IntrinsicHeight(
        child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          for (var j = 0; j < cols; j++) ...[
            if (j > 0) const VerticalDivider(width: 1, color: C.div),
            Expanded(
              child: i + j < items.length
                  ? Padding(
                      padding: const EdgeInsets.all(14),
                      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Eyebrow(items[i + j].$2, icon: items[i + j].$1, color: C.mut),
                        const SizedBox(height: 6),
                        Text(items[i + j].$3, style: sans(15, w: FontWeight.w700)),
                      ]),
                    )
                  : const SizedBox(),
            ),
          ]
        ]),
      ));
    }
    return CardBox(padding: EdgeInsets.zero, child: Column(children: rows));
  }
}

class CheckList extends StatelessWidget {
  const CheckList(this.items, {super.key, this.title});
  final List<String> items;
  final String? title;
  @override
  Widget build(BuildContext context) => CardBox(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          if (title != null) ...[Text(title!, style: sans(17, w: FontWeight.w600)), const SizedBox(height: 12)],
          for (final t in items)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 6),
              child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [const Mark(selected: true, size: 22), const SizedBox(width: 12), Expanded(child: Padding(padding: const EdgeInsets.only(top: 2), child: Text(t, style: sans(14.5, h: 1.4))))]),
            ),
        ]),
      );
}

/// Small note line with an icon.
class Note extends StatelessWidget {
  const Note(this.text, {super.key, this.icon = 'info'});
  final String text, icon;
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(horizontal: 4),
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [Ic(icon, size: 16, color: C.mut), const SizedBox(width: 8), Expanded(child: Text(text, style: sans(13, color: C.mut, h: 1.45)))]),
      );
}

/// Banner (info / ok / warn / bad).
class Banner2 extends StatelessWidget {
  const Banner2(this.text, {super.key, this.tone = 'info', this.icon = 'info', this.title, this.action});
  final String text, tone, icon;
  final String? title;
  final Widget? action;
  @override
  Widget build(BuildContext context) {
    final (bg, fg) = switch (tone) { 'ok' => (C.lsoft, C.link), 'warn' => (C.warnSoft, C.warn), 'bad' => (C.badSoft, C.bad), 'rose' => (C.rsoft, C.rink), _ => (C.surf2, C.ink) };
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(16)),
      child: Row(crossAxisAlignment: CrossAxisAlignment.center, children: [
        Ic(icon, size: 20, color: fg),
        const SizedBox(width: 12),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            if (title != null) Text(title!, style: sans(14, w: FontWeight.w700, color: fg)),
            Text(text, style: sans(13.5, color: tone == 'info' ? C.mut : fg, h: 1.4)),
          ]),
        ),
        if (action != null) ...[const SizedBox(width: 12), action!],
      ]),
    );
  }
}

/// Horizontal scroller for cards.
class HScroll extends StatelessWidget {
  const HScroll({super.key, required this.children, this.itemWidth = 160, this.height});
  final List<Widget> children;
  final double itemWidth;
  final double? height;
  @override
  Widget build(BuildContext context) => SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        clipBehavior: Clip.none,
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          for (var i = 0; i < children.length; i++) ...[if (i > 0) const SizedBox(width: 12), SizedBox(width: itemWidth, height: height, child: children[i])]
        ]),
      );
}
