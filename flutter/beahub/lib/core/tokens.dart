// BeaHub design tokens — mirrors DESIGN.md / css/app.css (theme "th-brand": logo colours).
import 'package:flutter/material.dart';
import 'palette.dart';
export 'palette.dart';

/// Old names, all pointing at the palette. New code uses P directly.
class C {
  static const bg = P.canvas;
  static const surf = P.white;
  static const surf2 = P.fill;
  static const line = P.line;
  static const hair = P.line;
  static const div = P.line;
  static const ink = P.ink;
  static const mut = P.ink2;
  static const rose = P.brand;
  static const rink = P.brandInk;
  static const rsoft = P.brandSoft;
  static const logoPink = P.brand;
  static const leaf = P.success;
  static const lsoft = P.successSoft;
  static const link = P.successInk;
  static const plum = P.night2;
  static const plum2 = P.night2;
  static const night = P.night;
  static const gold = P.goldInk;
  static const champ = P.gold;
  static const warn = P.warning;
  static const warnSoft = P.warningSoft;
  static const bad = P.error;
  static const badSoft = P.errorSoft;
  static const okSoft = P.successSoft;
}

/// Primary button gradient (pink, with the satin swoosh drawn on top).
const kBtnGradient = LinearGradient(
  begin: Alignment(-1, -0.2),
  end: Alignment(1, 0.2),
  colors: [P.brand, P.brand, P.brandInk],
  stops: [0, .45, 1],
);

/// Filled icon button / selected mark (green orb in the logo-colour theme).
const kOrb = RadialGradient(
  center: Alignment(-0.36, -0.76),
  radius: 1.2,
  colors: [P.second, P.second, P.second, P.secondInk],
  stops: [0, .38, .72, 1],
);

class Sp {
  static const xs = 4.0, s = 8.0, m = 12.0, l = 16.0, xl = 24.0, xxl = 32.0;
}

class R {
  static const tag = 6.0, ctl = 12.0, btn = 14.0, card = 18.0, panel = 22.0;
}

const kLift = [
  BoxShadow(color: Color(0x0A2B1A2B), blurRadius: 2, offset: Offset(0, 1)),
  BoxShadow(color: Color(0x2E2B1A2B), blurRadius: 28, spreadRadius: -18, offset: Offset(0, 10)),
];
const kSh = [
  BoxShadow(color: Color(0x0D281626), blurRadius: 6, spreadRadius: -2, offset: Offset(0, 2)),
  BoxShadow(color: Color(0x38281626), blurRadius: 40, spreadRadius: -24, offset: Offset(0, 18)),
];
const kSh2 = [
  BoxShadow(color: Color(0x14281626), blurRadius: 6, spreadRadius: -2, offset: Offset(0, 2)),
  BoxShadow(color: Color(0x73281626), blurRadius: 70, spreadRadius: -30, offset: Offset(0, 30)),
];

const kSans = 'BeVietnamPro';
const kSerif = 'NotoSerifDisplay';

TextStyle sans(double size, {FontWeight w = FontWeight.w400, Color color = C.ink, double? h, double ls = 0, FontStyle? style}) =>
    TextStyle(fontFamily: kSans, fontSize: size, fontWeight: w, color: color, height: h, letterSpacing: ls, fontStyle: style);

TextStyle serif(double size, {FontWeight w = FontWeight.w400, Color color = C.ink, double? h, double ls = 0, FontStyle? style}) =>
    TextStyle(fontFamily: kSerif, fontSize: size, fontWeight: w, color: color, height: h, letterSpacing: ls, fontStyle: style);

/// Eyebrow: 11px, 700, wide tracking, uppercase.
TextStyle eyebrow({Color color = C.mut}) => sans(11, w: FontWeight.w700, color: color, ls: 1.6);

String money(num n) => '${n < 0 ? '–' : ''}\$${n.abs().toStringAsFixed(2)}';
