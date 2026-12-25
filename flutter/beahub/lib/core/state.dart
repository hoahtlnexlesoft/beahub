// App state and navigation — the Flutter twin of S / go() in js/app.js.
import 'package:flutter/material.dart';
import 'data.dart';

enum DeviceKind { phone, tablet, duo }

class AppState extends ChangeNotifier {
  AppState({String start = 'c01'}) : cur = start;

  String cur;
  final List<String> _stack = [];
  bool get canBack => _stack.isNotEmpty;

  // live state
  String salon = 'dt';
  bool signedIn = true;
  Set<String> items = {'col'};
  String staff = 'er';
  int? day = 4;
  String? time = '10:00 AM';
  String forWho = 'me';
  String? voucher;
  bool usePoints = false;
  String pay = 'salon';
  bool agree = true;
  final Map<String, int> bag = {'sh': 1};
  String ship = 'std';
  String mode = 'delivery';
  String? shopVoucher;
  final Map<String, String> filter = {};
  final Map<String, String> tab = {};
  final Map<String, int> rating = {};
  final Map<String, bool> toggles = {};

  // current selections for detail screens
  String curSvc = 'col', curStaff = 'er', curProd = 'sh', curOffer = 'o1', curVoucher = 'WELCOME10', curReward = 'r1', curOrder = 'ORD-003';
  int curGift = 0;

  int obStep = 0;

  String? toastTitle, toastBody, toastIcon;
  int _toastSeq = 0;

  void go(String id, {bool replace = false}) {
    if (id == cur) return;
    if (!replace) _stack.add(cur);
    if (_stack.length > 40) _stack.removeAt(0);
    cur = id;
    notifyListeners();
  }

  /// Jump to a tab root: clears the back stack.
  void root(String id) {
    _stack.clear();
    cur = id;
    notifyListeners();
  }

  void back() {
    if (_stack.isEmpty) return;
    cur = _stack.removeLast();
    notifyListeners();
  }

  void set(VoidCallback f) {
    f();
    notifyListeners();
  }

  String f(String key, String def) => filter[key] ?? def;
  String t(String key, String def) => tab[key] ?? def;
  bool tog(String key, [bool def = true]) => toggles[key] ?? def;

  void toast(String title, [String? body, String icon = 'check']) {
    toastTitle = title;
    toastBody = body;
    toastIcon = icon;
    final seq = ++_toastSeq;
    notifyListeners();
    Future.delayed(const Duration(milliseconds: 2600), () {
      if (seq == _toastSeq) {
        toastTitle = null;
        notifyListeners();
      }
    });
  }

  // derived
  Salon get salonObj => D.salon(salon);
  int get bagCount => bag.values.fold(0, (a, b) => a + b);
  double get bagSubtotal => bag.entries.fold(0.0, (a, e) => a + D.prd(e.key).price * e.value);
  List<Service> get booked => items.map(D.svc).toList();
  double get bookSubtotal => booked.fold(0.0, (a, s) => a + s.price);
  int get bookMinutes => booked.fold(0, (a, s) => a + s.min);
}

class App extends InheritedNotifier<AppState> {
  const App({super.key, required AppState state, required super.child}) : super(notifier: state);
  static AppState of(BuildContext c) => c.dependOnInheritedWidgetOfExactType<App>()!.notifier!;
  static AppState read(BuildContext c) => c.getInheritedWidgetOfExactType<App>()!.notifier!;
}

class Device extends InheritedWidget {
  const Device({super.key, required this.kind, required super.child});
  final DeviceKind kind;
  static DeviceKind of(BuildContext c) => c.dependOnInheritedWidgetOfExactType<Device>()?.kind ?? DeviceKind.phone;
  static bool tablet(BuildContext c) => of(c) == DeviceKind.tablet;
  static bool duo(BuildContext c) => of(c) == DeviceKind.duo;
  /// Spacing unit: 16 phone, 24 tablet, 12 Duo.
  static double sp(BuildContext c) => switch (of(c)) { DeviceKind.tablet => 24, DeviceKind.duo => 12, _ => 16 };
  @override
  bool updateShouldNotify(Device old) => old.kind != kind;
}
