// BeaHub design tokens — mirrors DESIGN.md / css/app.css (theme "th-brand": logo colours).
import 'package:flutter/material.dart';

class C {
  static const bg = Color(0xFFF6F6F7);
  static const surf = Color(0xFFFFFFFF);
  static const surf2 = Color(0xFFF1F1F3);
  static const line = Color(0xFFE8E8EB);
  static const hair = Color(0xFFE7E1DB);
  static const div = Color(0xFFF2EDE9);
  static const ink = Color(0xFF1E1A1F);
  static const mut = Color(0xFF6B646D);
  static const rose = Color(0xFFCE3A7A);
  static const rink = Color(0xFFB4245F);
  static const rsoft = Color(0xFFFBEAF1);
  static const logoPink = Color(0xFFDC3B7F);
  static const leaf = Color(0xFF7BB441);
  static const lsoft = Color(0xFFEDF5E4);
  static const link = Color(0xFF3F6E1C);
  static const plum = Color(0xFF4A1233);
  static const plum2 = Color(0xFF6B1B49);
  static const night = Color(0xFF1C1218);
  static const gold = Color(0xFF4C8528);
  static const champ = Color(0xFFB08A4E);
  static const warn = Color(0xFFA85A00);
  static const warnSoft = Color(0xFFFFF4E5);
  static const bad = Color(0xFFB3261E);
  static const badSoft = Color(0xFFFCE8E6);
  static const okSoft = Color(0xFFE8F3DC);
}

/// Primary button gradient (pink, with the satin swoosh drawn on top).
const kBtnGradient = LinearGradient(
  begin: Alignment(-1, -0.2),
  end: Alignment(1, 0.2),
  colors: [Color(0xFFE65A95), Color(0xFFDC3B7F), Color(0xFFC22E6C)],
  stops: [0, .45, 1],
);

/// Filled icon button / selected mark (green orb in the logo-colour theme).
const kOrb = RadialGradient(
  center: Alignment(-0.36, -0.76),
  radius: 1.2,
  colors: [Color(0xFF8CC456), Color(0xFF7BB441), Color(0xFF62992F), Color(0xFF4E8126)],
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
