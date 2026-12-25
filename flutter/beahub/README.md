# BeaHub · Flutter

Bản Flutter của BeaHub: app khách hàng (C01–C75), app nhân viên (S01–S18) và trang xem màn hình (showcase). Bản web trong thư mục gốc vẫn giữ nguyên.

## Chạy
```
cd flutter/beahub
flutter pub get
flutter run                 # iOS / Android / Chrome
flutter build web --release --no-web-resources-cdn
```

## Xem trên web
- Showcase (mặc định): `/`
- App khách hàng: `/?view=app&device=phone|tablet|duo&screen=c09`
- App nhân viên: `/?view=staff`

## Cấu trúc
- `lib/core/` — tokens, dữ liệu mẫu, state, UI kit, cards, shell (phone / tablet / Duo)
- `lib/screens/` — màn khách hàng theo nhóm (start, home, book, shop, rewards, profile, states)
- `lib/staff/` — app nhân viên
- `lib/showcase.dart` — trang xem màn hình
