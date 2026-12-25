// Screens viewer: screen list on the left, the app in a device frame, device and app pickers on the right.
import 'package:flutter/material.dart';
import 'core/shell.dart';
import 'core/state.dart';
import 'core/tokens.dart';
import 'core/ui.dart';
import 'staff/staff.dart';

class DeviceSpec {
  const DeviceSpec(this.name, this.w, this.h, this.kind, {this.radius = 46, this.bezel = 12, this.island = true, this.top = 54});
  final String name;
  final double w, h, radius, bezel, top;
  final DeviceKind kind;
  final bool island;
}

const kDevices = [
  DeviceSpec("iPad Pro 11\" · Landscape", 1180, 820, DeviceKind.tablet, radius: 30, bezel: 16, island: false, top: 24),
  DeviceSpec("iPad Pro 11\" · Portrait", 820, 1180, DeviceKind.tablet, radius: 30, bezel: 16, island: false, top: 24),
  DeviceSpec('iPhone 16 Pro Max', 440, 956, DeviceKind.phone),
  DeviceSpec('iPhone Duo · Folded', 466, 1012, DeviceKind.duo),
];

class Showcase extends StatefulWidget {
  const Showcase({super.key, this.initial = 'c09'});
  final String initial;
  @override
  State<Showcase> createState() => _ShowcaseState();
}

class _ShowcaseState extends State<Showcase> {
  late final AppState app = AppState(start: widget.initial)..addListener(_sync);
  late final AppState staff = AppState(start: 's02')..addListener(_sync);
  bool staffMode = false;
  int dev = 0;
  String q = '';

  void _sync() => setState(() {});

  AppState get cur => staffMode ? staff : app;
  Map<String, ScreenDef> get defs => staffMode ? kStaffScreens : kScreens;
  List<String> get order => staffMode ? kStaffOrder : kOrder;

  @override
  Widget build(BuildContext context) {
    final wide = MediaQuery.of(context).size.width >= 1000;
    final spec = kDevices[staffMode && dev >= 2 ? 0 : dev];
    final frame = _Frame(spec: spec, state: cur, staff: staffMode);
    final cid = cur.cur;
    final label = '${cid.toUpperCase()} · ${defs[cid]?.name ?? ''}';
    return Scaffold(
      backgroundColor: const Color(0xFFF3F0EE),
      body: wide
          ? Row(children: [
              SizedBox(width: 240, child: _list()),
              Expanded(child: Stack(children: [Center(child: Padding(padding: const EdgeInsets.all(24), child: FittedBox(child: frame))), Positioned(left: 0, right: 0, bottom: 16, child: Center(child: _pill(label)))])),
              SizedBox(width: 220, child: _panel()),
            ])
          : Column(children: [
              Padding(padding: const EdgeInsets.fromLTRB(12, 12, 12, 0), child: _compactBar()),
              Expanded(child: Padding(padding: const EdgeInsets.all(12), child: FittedBox(child: frame))),
              Padding(padding: const EdgeInsets.only(bottom: 12), child: _pill(label)),
            ]),
    );
  }

  Widget _pill(String t) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(999), boxShadow: kSh),
        child: Text(t, style: sans(13, w: FontWeight.w700)),
      );

  Widget _compactBar() => SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(children: [
          const Logo(height: 22),
          const SizedBox(width: 12),
          for (var i = 0; i < kDevices.length; i++) ...[_choice(kDevices[i].name.split(' · ').last, dev == i, () => setState(() => dev = i)), const SizedBox(width: 6)],
          _choice(staffMode ? 'Staff app' : 'Customer app', true, () => setState(() => staffMode = !staffMode)),
          const SizedBox(width: 6),
          _choice('Prev', false, () => _step(-1)),
          const SizedBox(width: 6),
          _choice('Next', false, () => _step(1)),
        ]),
      );

  void _step(int d) {
    final i = order.indexOf(cur.cur);
    final n = order[(i + d + order.length) % order.length];
    cur.root(n);
  }

  Widget _choice(String t, bool on, VoidCallback f) => Tap(
        onTap: f,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
          decoration: BoxDecoration(color: on ? C.rose : Colors.white, borderRadius: BorderRadius.circular(10)),
          child: Text(t, style: sans(13, w: FontWeight.w700, color: on ? Colors.white : C.ink)),
        ),
      );

  Widget _list() {
    final groups = <String, List<String>>{};
    for (final id in order) {
      final d = defs[id]!;
      if (q.isNotEmpty && !'${d.id} ${d.name}'.toLowerCase().contains(q.toLowerCase())) continue;
      groups.putIfAbsent(d.group, () => []).add(id);
    }
    return Container(
      color: Colors.white,
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Padding(padding: const EdgeInsets.fromLTRB(16, 20, 16, 12), child: Row(children: [const Logo(height: 24), const SizedBox(width: 8), Text('· Screens', style: sans(14, w: FontWeight.w600, color: C.mut))])),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12),
          child: TextField(
            onChanged: (v) => setState(() => q = v),
            style: sans(14),
            decoration: InputDecoration(
              hintText: 'Search screens',
              hintStyle: sans(14, color: C.mut),
              isDense: true,
              filled: true,
              fillColor: C.surf2,
              contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(10), borderSide: BorderSide.none),
            ),
          ),
        ),
        Expanded(
          child: ListView(padding: const EdgeInsets.fromLTRB(8, 12, 8, 24), children: [
            for (final g in groups.entries) ...[
              Padding(
                padding: const EdgeInsets.fromLTRB(8, 12, 8, 6),
                child: Row(children: [Expanded(child: Text(g.key.toUpperCase(), style: eyebrow())), Text('${g.value.length}', style: sans(11, w: FontWeight.w700, color: C.mut))]),
              ),
              for (final id in g.value)
                Tap(
                  onTap: () => cur.root(id),
                  scale: 1,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 7),
                    decoration: BoxDecoration(color: cur.cur == id ? C.rsoft : null, borderRadius: BorderRadius.circular(8)),
                    child: Row(children: [
                      SizedBox(width: 44, child: Text(id.toUpperCase(), style: const TextStyle(fontFamily: 'monospace', fontSize: 11, color: C.mut))),
                      Expanded(child: Text(defs[id]!.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: sans(14, w: cur.cur == id ? FontWeight.w700 : FontWeight.w400, color: cur.cur == id ? C.rink : C.ink))),
                    ]),
                  ),
                ),
            ],
          ]),
        ),
      ]),
    );
  }

  Widget _panel() => Container(
        color: Colors.white,
        padding: const EdgeInsets.fromLTRB(12, 20, 12, 12),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Text('App', style: sans(15, w: FontWeight.w700)),
          gap(8),
          _opt('Customer app', '${kOrder.length} screens', !staffMode, () => setState(() => staffMode = false)),
          gap(6),
          _opt('Staff app', '${kStaffOrder.length} screens', staffMode, () => setState(() => staffMode = true)),
          gap(20),
          Text('Device', style: sans(15, w: FontWeight.w700)),
          gap(8),
          for (var i = 0; i < kDevices.length; i++)
            if (!staffMode || i < 2) ...[_opt(kDevices[i].name, '', dev == i, () => setState(() => dev = i)), gap(6)],
          gap(14),
          Btn('Previous screen', kind: BtnKind.ghost, small: true, onTap: () => _step(-1)),
          gap(8),
          Btn('Next screen', kind: BtnKind.ink, small: true, onTap: () => _step(1)),
          gap(12),
          Text('Flutter build · same screens as the web prototype', style: sans(12, color: C.mut)),
        ]),
      );

  Widget _opt(String t, String sub, bool on, VoidCallback f) => Tap(
        onTap: f,
        scale: 1,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 10),
          decoration: BoxDecoration(color: on ? C.rose : C.surf2, borderRadius: BorderRadius.circular(8)),
          child: Row(children: [
            Expanded(child: Text(t, style: sans(13, w: FontWeight.w700, color: on ? Colors.white : C.ink))),
            if (sub.isNotEmpty) Text(sub, style: TextStyle(fontFamily: 'monospace', fontSize: 11, color: on ? Colors.white70 : C.mut)),
          ]),
        ),
      );
}

class _Frame extends StatelessWidget {
  const _Frame({required this.spec, required this.state, required this.staff});
  final DeviceSpec spec;
  final AppState state;
  final bool staff;
  @override
  Widget build(BuildContext context) {
    final inner = MediaQuery(
      data: MediaQuery.of(context).copyWith(size: Size(spec.w, spec.h), padding: EdgeInsets.only(top: spec.top, bottom: spec.kind == DeviceKind.tablet ? 12 : 20)),
      child: App(
        state: state,
        child: Device(
          kind: spec.kind,
          child: Stack(children: [
            Positioned.fill(child: staff ? const StaffHost() : const ScreenHost()),
            Positioned(
              left: 0,
              right: 0,
              top: 0,
              height: spec.top,
              child: IgnorePointer(
                child: Padding(
                  padding: EdgeInsets.symmetric(horizontal: spec.kind == DeviceKind.tablet ? 22 : 34),
                  child: Row(crossAxisAlignment: spec.kind == DeviceKind.tablet ? CrossAxisAlignment.center : CrossAxisAlignment.center, children: [
                    Text('9:41', style: sans(spec.kind == DeviceKind.tablet ? 13 : 16, w: FontWeight.w700)),
                    const Spacer(),
                    const Icon(Icons.signal_cellular_alt, size: 16),
                    const SizedBox(width: 4),
                    const Icon(Icons.battery_full, size: 18),
                  ]),
                ),
              ),
            ),
            if (spec.island) Positioned(top: 12, left: spec.w / 2 - 62, child: Container(width: 124, height: 36, decoration: BoxDecoration(color: Colors.black, borderRadius: BorderRadius.circular(20)))),
          ]),
        ),
      ),
    );
    return Container(
      padding: EdgeInsets.all(spec.bezel),
      decoration: BoxDecoration(
        color: const Color(0xFF16141A),
        borderRadius: BorderRadius.circular(spec.radius + spec.bezel),
        boxShadow: const [BoxShadow(color: Color(0x33000000), blurRadius: 60, offset: Offset(0, 30))],
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(spec.radius),
        child: SizedBox(width: spec.w, height: spec.h, child: Material(color: C.bg, child: inner)),
      ),
    );
  }
}
