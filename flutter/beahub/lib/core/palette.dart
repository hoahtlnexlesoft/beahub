// The only colours in the app. Generated from css/palette.css by tools/palette.py --export; do not edit.
import 'package:flutter/painting.dart';

abstract final class P {
  // Client: change these for each salon
  static const brand = Color(0xFFDC3B7F); // Main buttons, count of a step, progress, switches on
  static const brandInk = Color(0xFFB4245F); // Brand as text or icon on a light ground, count badges, pressed button
  static const brandLight = Color(0xFFF5A9CA); // Brand as text on a dark ground, soft half of an active icon
  static const brandSoft = Color(0xFFFBEAF1); // Tint behind brand text and icons
  static const second = Color(0xFF7BB441); // Chosen chip, date and time, raised tab button, add button
  static const secondInk = Color(0xFF467A22); // Dark end of those, second brand as text
  // Neutral: the same for every salon
  static const white = Color(0xFFFFFFFF); // Cards, bars, sheets, text on colour
  static const canvas = Color(0xFFF8F6F7); // Page
  static const fill = Color(0xFFF0EDEF); // Fields, quiet buttons, tiles inside a card
  static const line = Color(0xFFE6E1E4); // Borders and dividers
  static const grey = Color(0xFFCFC8CD); // Disabled, soft half of a grey icon
  static const ink2 = Color(0xFF6B646D); // Secondary text
  static const ink = Color(0xFF1E1A1F); // Text
  static const night2 = Color(0xFF2A2029); // Dark card, light end
  static const night = Color(0xFF120D12); // Dark card, dark end
  // Status: the same for every salon
  static const success = Color(0xFF7BB441); // Done, open, paid: dots and check marks
  static const successInk = Color(0xFF467A22); // Success as text or icon
  static const successSoft = Color(0xFFEDF5E4); // Success tint
  static const warning = Color(0xFFA85A00); // To pay, low stock: text and icon
  static const warningSoft = Color(0xFFFDF1E2); // Warning tint
  static const error = Color(0xFFB3261E); // Errors, allergies, cancel: text, icon, button
  static const errorSoft = Color(0xFFFCEBEA); // Error tint
  static const gold = Color(0xFFD0A860); // Stars, points, VIP
  static const goldInk = Color(0xFF7A5A2A); // Gold as text
}
