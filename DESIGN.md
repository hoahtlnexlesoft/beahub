# BeaHub Customer App — Design System

Extracted 2026-12-24 from `css/app.css` (≈4,250 lines, 7 `:root` blocks) in Extract mode, then hardened.
Machine-readable mirror: `tokens.json`. Runtime source: CSS custom properties in `css/app.css`.
Keep all three in step; when a value changes, change it everywhere.

> **Layer 1 is provisional — confirm with the team.** It is inferred from the screens Triet approved
> during the redesign, not from a written brief.

---

## Layer 1 — Intent (provisional)

**Product.** A salon customer app: book visits, buy products, use offers, earn rewards. It is also a
sales tool shown to customers, so every screen should feel premium, calm and professional.

**Platforms.** Tablet first (1180 px, side rail), phone (375 px, bottom tab bar with raised Shop
button), iPhone Duo (`?duo=1`, narrow right rail).

**Registers.** *Operate* for booking, checkout, profile and settings (density serves the task).
*Persuade* for Home, Offers and Rewards (a little more ambition is allowed, still restrained).

**Direction.** *Clean, airy, quietly luxurious: nested white cards on a warm cream canvas, bold sans
names, serif figures, one pink accent, almost no decoration.*

**Exclusions.** No background patterns, stripes, sparkles, glows or aurora washes. The one exception is the satin fold on the main button
(Triet 30 Dec), the same drawing everywhere (see Components). No emoji as icons.

**Decision contract.**
- *Outcome:* a customer completes a booking or purchase without hunting for the button.
- *Trade-off:* we accept more white space (more scrolling) to get a premium, unhurried feel. The
  docked CTA bar on phone pays that cost back.
- *Human control:* cancelling a visit, paying, redeeming points and sharing details with someone
  else always need an explicit tap on a confirm step.

---

## Layer 2 — Tokens

### Colour roles

**24 names, 22 colours, nothing else (Triet 30 Dec: "gom các màu lại để dùng ít nhất có thể, để devs có thể apply vô"; it was 350 on screen).**
Source: `css/palette.css`. From it, `python3 tools/palette.py --export` writes `tokens.json`, `flutter/beahub/lib/core/palette.dart` (`P.brand`) and the page `/colors` for devs. Light mode only: no dark values.

| Group | Names (`--c-…`) |
|---|---|
| Client, changes per salon | `brand` `#DC3B7F`, `brand-ink` `#B4245F`, `brand-light` `#F5A9CA`, `brand-soft` `#FBEAF1`, `second` `#7BB441`, `second-ink` `#467A22` |
| Neutral | `white`, `canvas` `#F8F6F7`, `fill` `#F0EDEF`, `line` `#E6E1E4`, `grey` `#CFC8CD`, `ink-2` `#6B646D`, `ink` `#1E1A1F`, `night-2` `#2A2029`, `night` `#120D12` |
| Status | `success` / `-ink` / `-soft` (same values as second), `warning` `#A85A00` / `-soft` `#FDF1E2`, `error` `#B3261E` / `-soft` `#FCEBEA`, `gold` `#D0A860` / `-ink` `#7A5A2A` |

- Write `var(--c-name)`, never a hex. See-through: `rgb(from var(--c-ink) r g b/.12)`; white glass `rgb(255 255 255/.12)`. Gradients keep their light and dark by mixing these names (`color-mix(in oklab,var(--c-second) 68%,var(--c-white))`), never flat: the raised Orders / Clock button must look like a lit ball (Triet 30 Dec: "nhớ icon này màu nổi lên mà").
- A stray hex: `python3 tools/palette.py` snaps it to the nearest name. The pre-push hook stops a push with colours outside the palette.
- `second` is a choice the customer made (chip, date, time); `success` is a status. Same green for BeaHub, different for a client.
- **No plum or wine (Triet 30 Dec: "không dùng màu mận, đó chỉ là 1 option để xem thôi").** The old wine option (`?brand=0`) is removed. Dark surfaces are `night`, colour on them is `brand`. `--plum` is only an old name for `night-2`.
- Text on light uses the `-ink` names; small white figures sit on `brand-ink` (6:1), not `brand` (4.2:1).
- The old names (`--rose`, `--ink`, `--leaf`, …) still work and point at the palette. New code uses `--c-` names.
- Artwork keeps its own colours: photos, drawings, logos (Google, Visa), the salon logo. A CSS line that is artwork carries the comment `palette:keep`.
- Flutter: `core/tokens.dart` points at `P`; the screens still hold about 150 hand-written colours to replace.

### Type

- Display: **Noto Serif Display** (high-contrast serif, lining figures). Glass-header page names, prices, figures, point balances, the three offer cards only.
- Titles (25 Dec, Splash DNA): **Be Vietnam Pro** — page and hero titles 700 with -.025em tracking (phone clamp 22–27px); section and card titles 600 (h2 19px, h3 17px); names on cards 600. Never 800 for section titles.
- Body/UI: **Be Vietnam Pro**. Everything else. Names in cards are Be Vietnam Pro 800.
- Both are self-hosted in `assets/fonts` (Latin, Latin-ext, Vietnamese) via `css/fonts.css`; no Google Fonts request.
- Scale in use: 11 · 12 · 13 · 14 · 15 · 18 · 24 · 28 · 32 px. **Floor: 11 px.**
- Eyebrow: 11 px, 800, `0.18em`, uppercase, `--mut` or `--gold`.

### Space, radius, elevation, motion

- Spacing 4 · 8 · 12 · 16 · 24 · 32 (40 · 48 for large section breaks only). Every gap, padding and margin
  sits on this scale — no 6/10/14/18/20/22/26/28 px. 1–2 px is allowed only for hairline nudges.
  Phone page padding 16 px; block gap 16, inside a block 8–12, card padding 16 (tablet 24).
- Dialogs: 24 px padding on phone (same as bottom sheets), 32 on tablet; action buttons share the row in equal columns.
- Vertical rhythm (measured on the rendered page, not just in CSS): stacked content cards are 16 apart on
  phone and Duo, 24 on tablet, wherever they sit (a grid that collapses to one column on phone stacks at 16,
  not its 8px tile gap). Rows of one list or option group: 8 on phone, 12 on tablet. Stacked buttons: 12.
  Inside a card the last row adds no padding of its own, so the bottom inset equals the top (16).
  Check with `python3 tools/spacing-audit.py 375` and `tools/card-inset-audit.py 375` (also 1180 and 466 ?duo=1).
- List rows inside cards (`.list>.li`, `.lx-list>.lx-row`): every row has 12 above and 12 below its content, first and last too; the list pulls out by 12 top and bottom, so the card inset stays 16 (24 tablet). Dividers are inset to the content (12 in from the row edge). Rows are transparent at rest; only hover/press tints them, so the tint sits evenly around the row. Tile cards in a grid (e.g. Help categories) use the normal 16 (20 tablet) inset, never 8. Check with `tools/inset-audit.py` (card top vs bottom inset, row padding above vs below) on phone, tablet and Duo.
- **iPhone Duo is one step tighter than the phone** (Triet, 25 Dec): `--sp` 12. Page edge 12, blocks 12 apart, card inset 12, tiles and list items 8; 16 only on photo heroes and pass/gift cards.
- **Card padding is measured, not eyeballed**: run `python3 tools/pad-audit.py 890 626 "?duo=1"` (and 466 678) after touching a card. Content sits 12 from all four edges on Duo; list cards give the 12 once (first row no top padding, last row no bottom padding).
- **Duo outer margin is 24 on the left, top and right**, folded and open; on the right it is the space beside the menu pills.
- **Duo open = the folded page in two columns** (`js/duo.js`): same cards, same sizes, gutter on the hinge (left column `--duo-l` 477, gutter `--duo-g` 32, twice the gap between cards so the halves read apart (Triet, 25 Dec), drawn at 0.86 folded and open alike). Never write a separate open layout or `@media` for it: width rules answer as if the screen were 466 wide. A wrapper that only groups blocks and should flow into the second column goes in `OPEN` in `js/duo.js`. Booking steps keep the visit summary in the right column. When the same photo cards sit on both sides (services, team, shop, offers, rewards catalog, gift cards) the halves are equal (`.deq`) so every card is one size. Pick-one lists (C10) work like Apple Mail: list on the left, the chosen item on the right (`data-duo-right`), and only the list when folded. **For developers:** a page is one ordered list of sections. Folded: one vertical stack. Open: the same list cut at one index into two vertical stacks (SwiftUI: `HStack { VStack(sections[..<k]); VStack(sections[k...]) }`), never a different order, never a section shown twice. Home (C09) cuts at the team: visit, search, points, picked, offers | team, bestsellers; fixed heights keep the columns level: visit 253, search 42, points 72 (12 apart) | team 391, picked | bestsellers 226, offers | bestsellers 192, 24 apart; whole cards only. Only one thing differs when open: the team is a list instead of photo cards. One-card pages put the picture on the left half, words and buttons on the right half.
- Radius: tag 6 · control 12 · card 14 · panel 22 · pill 999 · round 50%.
- Elevation: `--lift` (cards) → `--sh` (raised) → `--sh2` (sheets, dock). Static data cards prefer
  hairline + value step over shadow.
- Motion: 150–250 ms, `cubic-bezier(.25,1,.5,1)`. Collapses under `prefers-reduced-motion`.

---

## Layer 3 — Component rules

| Component | Rule |
|---|---|
| Primary button | **Logo pink with one satin fold (Triet 30 Dec, 14:32: "button theo màu của logo mà"; replaces the plum of the same afternoon)**: `--wb-bg` runs #EE5596 → #C1266A → #BA2062 → #D23A7C around the logo's #DC3B7F, bright at both ends and darkest at the bottom like the sample ("độ đậm nhạt sắc nét như button mẫu"); `--fold`, one curved panel that rises from the lower right to the top edge with a bright rim. End of `app.css`. White label weight 500, 44 px (40 compact), radius 16. The fold is on the main button only, in both apps; glass, dark and red buttons are flat (30 Dec). It takes a third of the width, max 130px; main buttons under 200px have no fold (it would cut the label) and keep the light-to-dark colour. A client theme uses the client's own colour with the same fold. Do not go back to plum buttons, thin wave lines or a flat fill. **One per screen.** |
| Icon button / filled mark | **Green orb**: `--orb`, `second` to `second-ink` + `--orb-sh`. Used for the raised tab button, product `+`, add-card `+`, selected radios and checks, service toggles, map pins. Rewards stamps stay pink. |
| Secondary button | White surface, 1 px `--line`, ink label. Outline pill on dark cards. |
| Icon button | 44 × 44, round, white, `--sh`. Duo 38 px visual with a 44 px hit area. |
| Chip / filter | 40 px tall, pill. Idle `--surf2`/transparent, selected `--sel` (green, `second` to `second-ink`) with white text. |
| Card | `--surf`, radius 14–22, `--lift`. Nested inner panel uses `--surf2`, never a second shadow. |
| Option row (`.opt`) | Selected = `--rose` border + `--rsoft` fill. Text inside stays ink or `--rink`. |
| Input | 52 px, radius 14, `--line` border. Focus = `--rose` border + 4 px `--rsoft` halo. |
| Bottom sheet | Grab handle, title, content, docked primary action. Dismiss by handle drag, backdrop tap or Cancel. |
| Tab bar (phone) | Phosphor duotone icons: grey soft layer idle, rose line + pink layer active on soft pink pill. Raised Shop button. |
| Tablet rail | White, icon + label, active = soft pink pill. |
| Docked CTA (phone) | Total + primary button; hides when the page's own CTA is visible. |
| Images | Real photo or the branded default (`PH_DEF` light, `PH_DEF_DARK` on dark overlays). |

- Success mark (`succ()` in js/ui.js): green tick on soft green halo rings with a ground shadow and a few small dots. Triet approved this one; do not simplify it to a plain check.

### Accessibility floor (binding)

- Text contrast ≥ 4.5:1 (≥ 3:1 for 18.6 px+ or 14 px bold+). Verified pairs below.
- Type never below 11 px.
- Hit area ≥ 44 × 44 px. Small links and controls get an invisible `::before` expansion.
- Visible focus on every control: global `:focus-visible` outline in `--rose`; wrapped inputs show the
  ring on their wrapper.
- State never by colour alone: selected uses fill + weight or a check; errors carry text.

### Validator summary (done by hand, plugin edition)

| Pair | Ratio | Result |
|---|---|---|
| Ink / canvas | 15.56 | PASS |
| Muted / canvas · Muted / surf2 | 5.18 · 4.89 | PASS |
| White / primary button | 4.66 | PASS (tight) |
| `--rink` / `--rsoft` | 5.40 | PASS |
| Gold / gsoft · Gold / canvas | 4.95 · 5.15 | PASS (was 3.33 / 3.95) |
| Link green / white | 6.07 | PASS |
| Warn / wsoft · Error / bsoft | 4.57 · 5.67 | PASS |
| Canvas ↔ card value step | 1.10 | PASS (1.05–1.12) |
| Dark: ink/bg · mut/surf · rose/surf | 16.63 · 6.94 · 5.42 | PASS |
| `--rose` text / `--rsoft` | 4.02 | **FAIL by design → use `--rink`** |
| `--leaf` text / white | 2.49 | **FAIL by design → icons only** |

---

## Layer 4 — Decisions, drift and backlog

### Usage inventory (2026-12-24)

| Decision | Values found | Reading |
|---|---|---|
| Radius | 50% ×114, 999 ×61, 16 ×42, 14 ×37, 20 ×33, 18 ×29, 24 ×28, 22 ×22, 28 ×20, 12 ×17, 10 ×13, 6 ×11 | 14 / 22 / 999 / 50% are the system; 16, 18, 20, 24, 28 are drift from earlier passes |
| Font size | 14 ×68, 13 ×65, 12 ×57, 15 ×53, 11 ×42, 12.5 ×37, 14.5 ×24, 11.5 ×21, 13.5 ×19 | Integer steps are the system; half-steps are drift; 9–10.5 px (24 uses) raised to 11 |
| Weight | 700 ×114, 600 ×45, 800 ×43, 500 ×43, 400 ×8, 450 ×1 | 450 is an outlier |
| Gap | 12 ×110, 8 ×103, 10 ×80, 6 ×63, 16 ×62, 14 ×57 | 8/12/16 system; 6/10/14 tolerated half-steps |
| Control height | 40 ×33, 44 ×31, 36 ×21, 42 ×20, 38 ×20, 48 ×16, 52 ×14 | 44/40/52 system; 36/38/42 drift |
| Root tokens | Defined in 7 `:root` blocks; `--bg`, `--line`, `--gold`, `--r` redefined | Last-wins cascade; consolidate into one block |

Inferred from majority (provisional): radius 14/22, type steps, gap half-steps.
Unambiguous in code: colour tokens, fonts, focus ring, control 44/52.

### Drift backlog

| Token expected | Value found | Where | Priority |
|---|---|---|---|
| One `:root` | 7 blocks redefining tokens | lines 1, 304, 1274, 1671, 1716, 4063, 4190 | P3 |
| Radius 14 / 22 | 16, 18, 20, 24, 28 | card variants across screens | P3 |
| Font 12 / 13 / 14 / 15 | 12.5, 13.5, 14.5, 11.5 | ≈100 rules | P3 |
| Control 44 / 40 | 36, 38, 42 | small buttons, slots, `.bk-take`, `.hm5-go` | P3 (hit area already ≥ 44) |
| One page-title style | Serif (Rewards, Offers, Book) vs sans 800 (Personal info, Notifications) | screen headers | P2, needs a decision |

### Change log

- **2026-12-24 Harden.** `--gold` `#9C7448 → #84602F`; `--champ` now aliases `--gold`; all 9–10.5 px
  text raised to 11 px; input focus halo restored; focus ring on wrapped search inputs and the date
  wheel; 44 px hit areas on `.see`, `.crumb-loc`, `.slot`, `.add`, `.lxp-add`, `.hm3-flt`,
  `.bk-take`; chips min 40 px; global reduced-motion rule.

### Override log

None yet. A Tier-2 pattern (gradient, glow, texture) ships only after Triet approves it, recorded here
with its six-gate justification.

## Icons
One family only: Phosphor duotone (MIT), 1.5px line drawn as fill on a 256 grid, soft layer `.t1` tinted rose via `--t1`. Chevrons, x, check, plus, arrows use the regular weight (no soft layer). Rating stars use the fill weight in gold. Icons in tiles 22px; hero icons 24px. Never hand-draw new icons; pull them from `@phosphor-icons/core`.

## Updating the claude.ai artifact (BeaHub · Screens, slug 7538b717-d8ae-4438-822d-201118288da4)
Vercel deploys every push to `main` by itself (Triet 29 Dec: turned back on), so push once per finished change, not per commit; the artifact does not. After pushing, run `python3 tools/build_art.py . /tmp/artbuild`
(makes paths relative, drops favicon links, keeps the claude:search meta), compare sha256 with `list_files`,
and publish every file that differs (patch mode) — not just the ones you touched.

### Overlays

- Every overlay opens in the same place, never in the middle (Triet 28 Dec: "tôi thích nó nằm right/bottom hơn"). Phone and Duo folded: a sheet from the bottom edge. Duo open, iPad and the staff app: a 400-wide card at the bottom right. `sheet(icon, title, body)` for anything you enter, choose or read (closed with X); `dialog(html)` for yes/no questions (Sign out? Remove card? Cancel visit?). Both get the grab handle. Every overlay covers the tab bar.
- A sheet's header is the title and the X only, no icon beside the title (Triet 28 Dec: "bỏ icon này"). The `icon` argument is kept but not drawn.
- iPad (`body.tab`) uses the Duo open layout but shows the system status bar across the top: the rail's own clock (`.dstat`) stays hidden, and header, rail and sign-in logo start below the bar (`--sat`). Check with `python3 tools/statusbar-audit.py`, it must say OK (Triet 28 Dec: "status bar trùng nhau").
- iPad portrait uses the iPhone's menu (Triet 28 Dec: "menu trên tablet đứng nên giống iPhone 16"): the tab bar along the bottom, 24 from the edges, bell and bag in the header, no side rail. Duo keeps its rail. Both tab bars come from `tabBar()` in js/app.js.
- iPad portrait fills the screen edge to edge (Triet 29 Dec: "Tại sao các page này content lại nằm gọn bên trong"; replaces the 640 column of 28 Dec). Lists in js/app.js: `PORTW` browsing pages (Home, Services, Team, Offers, Shop, Rewards, Profile, C17) run full width with rows of 3 or 4 cards and no single row stretched across the page; `PORT2`, every booking step, checkout, form, confirmation, detail and settings page, stands in two equal halves, with the summary and its main button on the right. Only sign-in, one-message states (C62, C70, C71) and Search stay in a centred column. A new screen must be put in one of the lists. iPad landscape and Duo keep their two halves.
- Overlays on iPad portrait: 440 wide, 24 from the right and bottom edges, 28 radius on all four corners (Triet 28 Dec). Never tie the placement to `.dtwo`: one-column pages have none. `python3 tools/dialog-audit.py` opens every overlay on every device and prints where it sits.
- fb2 structure (Triet 29 Dec, matches `specs/Customer_Mobile_App_Screen_Details.md` section 14; do not bring the old parts back). Home (C09): no salon chip, no team, no quick actions, no points strip; order is next appointment > Promotions > Gift cards > Services > Products (only if the salon sells any) > Trending. Menu: Home, Appointment, Orders (C43), Rewards, Profile; the shop (C36) is reached from Home and Orders. Receipt and review live inside a finished visit (C31), never on the Appointment list. Profile (C60): Personal info, Shipping addresses, Payment methods; Reviews (C34A), Gift cards, Transactions (C49, by Order ID, opens the receipt C33); Settings (C63) with four entries only: Notifications on/off, Language, Change password, Delete account. Help (C66) and About (C67) have no menu entry and are off the screen list.
- On iPad portrait and the website the Home booking card splits in two: greeting and buttons left, the visit right, so it never leaves an empty half.
- Search on iPad portrait (C11, C11b) is one centred 640 column like the iPhone: field, results, then what sits on the right elsewhere (Triet 28 Dec).
- The space under the page header equals the space above it: 24 on Duo (folded and open), 16 on phone, 20 on iPad. It is set once in `glassHeader()` (`js/lux.js`); never add padding above the first block of a page. Check with `python3 tools/header-gap-audit.py` (Triet 28 Dec).

- Behind a sheet or dialog the page is dimmed with `rgb(18 12 18 / .62)` and stays sharp. **No blur on full-page overlays.** Frosted glass is only for small bars and chips (header, tab bar, pills on photos).

### iPhone Duo: folding (25 Dec, replaces any earlier note on folded size, zoom or margins)
- One physical object: the folded body is exactly half of the open body and equally tall. In the viewer both take their scale from the open one.
- Page zoom is .926 folded and .86 open, so type and cards have the same physical size in both.
- Outer margin is 24 on every side, folded and open.
- The swing (1 s) shows only finished stills of the app, never the live page. No dark screen, no loading state, first and last frame equal the resting device.
- The splash is not redrawn on fold, so the logo animation plays once.- Search (C11, C11B): one ordered list — field, then the left part (recent, categories, help / first result group / no-result message), then the right part (trending or the other groups). Stacked on phones and folded Duo; side by side on the open Duo, with the right part starting level with the field. Empty result groups are not shown; one single group gets the trending list beside it.
- Sheets on the open Duo keep their phone layout and float on the right. Yes/no questions open in the same place.
- One-task pages: no card frame. C62 (has a form): stacked when folded, one part on each side of the hinge when open. C70 and C71 (message only): one stack, Bea above the text, in the middle of the screen on every device; on the open Duo the gap between the two buttons falls on the hinge.
- Section titles sit on the card they name: 6 between title and card (`--tt`), and the gap above is the normal block gap plus 8 (`--ts`), on every page and device. Titles line up with the card's left edge. Check with `python3 tools/title-gap-audit.py`.
- C59 on the open Duo is the iPad landscape layout: form left, card preview and payment right.
- Bea is 120 on phone, 136 on Duo (drawn at .86), 124 on iPad landscape, 140 on iPad portrait (`--bea`; Triet 28 Dec: bigger on every device), tick badge 26. Above a page heading (C62, C70, C71): 28 between the medallion and the heading.
- Lists with a detail page (C54, C57, C13, C16…) show both on open Duo and wide iPad through `mdWrap` in js/app.js: the right side is the real detail page, so nothing is shortened or written twice.
- Type: Be Vietnam Pro for headings, card titles and names on every device; serif only for the header title, prices and big figures. Check with `python3 tools/font-audit.py`.


## One gap (28 Dec, binding for every chat)
- Everything that follows or sits beside something else on a page (cards, tiles, options, fields, buttons, notes) is `var(--gap)` away: **12 on phone and Duo, 16 on iPad**. Never write a gap or margin number for a page container.
- A section title: `--tt` (6) to its card, `--ts` (8) extra above it. Filter chips keep 8 between each other. The gutter over the Duo hinge is `--duo-g`.
- Run `tools/check.sh <screen id>` while working (seconds) and `tools/check.sh` before every update. It measures every screen on all five devices and must end with OK. Turn on the pre-push hook once per clone: `git config core.hooksPath tools/hooks`.
- The logo is always its own pink `#DC3B7F` and green `#7BB441`, on photos and dark cards too (Triet 28 Dec); darken the photo behind it instead of turning the word white. Only printed gift cards keep the one-colour word.
- List + detail (`.md2`, open Duo and iPad landscape): each side scrolls on its own. Choosing an item keeps the list where it is and opens the detail at its top. Every list item needs its own `data-set`, or it cannot be told apart from its neighbours.
- A redraw after a tap never touches the frame of the page: header state, measured offsets and scroll live on (`keepFrame` in `js/app.js`). `tools/flash-audit.py` taps every screen and must find 0 flashes (Triet 28 Dec: "xuất hiện 1 đường line nháy").
- Search (C11, C11B) on iPad portrait (`body.tport`) is one full-width column in the phone order, in every state (Triet 28 Dec: "làm giống iphone 16"). iPad landscape and open Duo keep two halves.
- iPad (`body.tab`), both ways up: the menu is the phone's bar floating at the bottom, 460 wide and centred (`tabBar` in js/app.js); bell and bag, and in landscape also search, sit at the right of the header. No side rail and no menu in the header: up there it reads as page tabs (Triet 28 Dec). Open Duo keeps the rail on the right.

- **Booking and sign-in rules from the reviewer (Thảo, 29 Dec; they replace the older spec text)**: C04 has two ways in, Customer and Staff (Staff opens the staff app). C22 lists names only, no photos, 8–10 people (`D.crew`); with several services each one has its own name list (`S.book.by[serviceId]`). C23 shows one list of available times, never Morning/Afternoon/Evening; the times come from `freeTimes()` and count only when every chosen person is free for their part. C24 has no "Who is it for", no "First visit" and no reminder switches. C29 uses the same single list.
- iPad space (Triet 29 Dec: padding "sát sát hẹp hẹp"): page margin `--pm` 32 (portrait 36), card padding `--ip` 20 (portrait 22), small tiles `--ip2` 16 (portrait 18); all wider than the phone. The 12px of `.duo.cmp` is for Duo only. A new card class on iPad must join the `body.tab` list at the end of css/app.css.
- Header like iOS 26, customer and staff (Triet 29 Dec): never a bar, fill, line or white fade over the page (he called the fade over a dark card "xấu"). While the page moves the logo and the title stay, each inside its own glass pill (Triet 29 Dec), beside the round glass buttons; only the small line leaves (`headScroll` in js/ui.js); a light blur without tint sits behind the status bar. The viewer turns the clock and battery white over dark cards and photos (`darkUnder` in index.html).
- Staff account area (Triet 29 Dec: "nhìn giống responsive quá"): on iPad and Duo open never one phone column pulled wide. S10–S14 share `acct()`: a fixed left side (me, menu, Lock app, Log out) and a right side that changes, the shared header with the logo and one centred title, no back button. Phone and Duo folded keep one page at a time. S15 is the day beside what waits; S16 is two cards and next week. Short rows only: put related groups side by side before you let a row run the full width.
- Header content, both apps (Triet 29 Dec: "bên trái là logo, giữa là text Home"): tab pages have the logo on the left, sub pages the back button; the title is in the exact middle, never shifted; round buttons on the right. On the phone a sub page has one button only (the bag; the bell stays on the tab pages), so the title has room. No section name above the title. The small line stays only for the salon picker, a date or a note. Built by `hdTitle`/`hdLogo` in js/ui.js.
- **One app, two roles (Triet 29 Dec: "mỗi khi đổi thì đổi chung, nó dùng chung mà, chỉ phân quyền thôi")**: the customer and the staff app are the same app with different permissions. A change to anything shared (menu, header, buttons, cards, sheets, type, spacing) goes into both in the same commit; only the content and what a role may do differ.
- **Menu, final (Triet 29 Dec: "trả lại tất cả luôn, kể cả tablet ngang, để consistent")**: the white floating pill of the iPhone at the bottom on iPhone and iPad both ways up, in both apps; Duo keeps its white pill beside the page. A plum rail and a plum full-width bar were tried and taken back: do not bring them back.

- **Menu: white pill, closed (Triet and Thảo 30 Dec)**: option B, the plum bar, was compared and dropped. Every client gets their own colour and the app is light mode, so the menu stays white and only the active item takes the brand colour. Do not bring a coloured or dark menu back.
- **Client colours (30 Dec)**: `js/theme.js` is the one place for the brand colour. `?theme=lunhata|freya|handy|kingston` (real clients, colours sampled from their pages), `?theme=1F5FBF` or `?theme=1F5FBF-F2B33D` (main and second colour); the review page has the switch "Client colour". It turns the pink/plum family and the brand greens (chosen chips, Orders, +) into the client's colour at the same luminance, so contrast stays as approved; a client colour deeper than our pink stays deep. Error red, success green, warning, gold, photos and the logo do not move.
  - New colours: draw in BeaHub pink/plum as usual, they follow by themselves. Put a brand green in an `html.th-brand` rule or on a chosen (`.on`) option; a green anywhere else is read as "success" and stays green.
  - Never use pink to mean a status: in a client theme it becomes the client's colour.
  - In client themes the staff status "Confirmed" is a fixed blue, because two of the first four clients are red and it would read as an error. BeaHub keeps pink.
  - A brand colour on a dark ground takes the light tint, not the main colour (`EXTRA` in js/theme.js).

## Staff app: two-column pages on iPad and Duo open (30 Dec)
- One arrangement per page, the same on iPad landscape, iPad portrait and Duo open. Left: the summary (dark hero) and anything that explains it (chart, help). Right: the list the user acts on (payslips, weeks, line-up).
- Duo open: nothing crosses the hinge. The left column is the left screen, the right column the right screen. Mark the first right-hand block with `data-sd-right` so the Duo split matches the iPad columns.
- Detail pages with a dark hero (payslip, adjustment) on iPad landscape: the hero is a fixed 420px side panel; detail cards stack on the right.
- Nothing touches the floating menu: when a page fits on screen, its last card ends at least 16px above the menu's top edge. Shorten a chart or a list before letting it run under the menu.
- Phones: one column, the list the user acts on first.

### Gift card hero (C59), 30 Dec
Built from Triet's mockup: `assets/gift-blush.webp` (silk wave, white box, plum bow, two gold sparks) fills the card at 750/388; logo, price, recipient and the GIFT CARD pill are live text. The three designs share this layout.
In a client theme drawn brand pictures move with the colour: put `data-brand` on the `<img>` (with `x,y,w,h` fractions for parts that keep their colour, like the gold sparks) and `js/theme.js` repaints it with the same rule as the CSS. Photos of people and salons never get it (Triet 30 Dec).
Client logos: on a dark ground the name (and one-colour marks) turn white. `swapLogo` in `js/theme.js` does it when the BeaHub lettering there is #fff or the logo sits in one of the always-dark places it lists; add a new dark place to that list. The logo is a span, so a layout rule written for `>svg` must name `.cl-logo` too (Triet 31 Dec).
