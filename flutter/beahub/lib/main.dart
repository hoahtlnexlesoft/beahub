import 'package:flutter/material.dart';
import 'core/shell.dart';
import 'core/state.dart';
import 'core/tokens.dart';
import 'screens/all.dart';
import 'showcase.dart';
import 'staff/staff.dart';

void main() {
  registerAll();
  registerStaff();
  final q = Uri.base.queryParameters;
  runApp(BeaHubRoot(
    mode: q['view'] ?? 'showcase',
    screen: q['screen'] ?? (q['view'] == 'staff' ? 's02' : 'c09'),
    device: switch (q['device']) { 'tablet' => DeviceKind.tablet, 'duo' => DeviceKind.duo, 'phone' => DeviceKind.phone, _ => null },
  ));
}

class BeaHubRoot extends StatelessWidget {
  const BeaHubRoot({super.key, required this.mode, required this.screen, this.device});
  final String mode, screen;
  final DeviceKind? device;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'BeaHub',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        fontFamily: kSans,
        scaffoldBackgroundColor: C.bg,
        colorScheme: ColorScheme.fromSeed(seedColor: C.rose, surface: C.bg),
        splashFactory: NoSplash.splashFactory,
        highlightColor: Colors.transparent,
      ),
      home: switch (mode) {
        'app' => StandaloneApp(screen: screen, device: device),
        'staff' => const StaffApp(),
        _ => Showcase(initial: screen),
      },
    );
  }
}

/// The app full-screen: picks phone or tablet from the window width (as on a real device).
class StandaloneApp extends StatefulWidget {
  const StandaloneApp({super.key, required this.screen, this.device});
  final String screen;
  final DeviceKind? device;
  @override
  State<StandaloneApp> createState() => _StandaloneAppState();
}

class _StandaloneAppState extends State<StandaloneApp> {
  late final AppState state = AppState(start: widget.screen);
  @override
  Widget build(BuildContext context) {
    final w = MediaQuery.of(context).size.width;
    final kind = widget.device ?? (w >= 761 ? DeviceKind.tablet : DeviceKind.phone);
    return Scaffold(body: App(state: state, child: Device(kind: kind, child: const ScreenHost())));
  }
}
