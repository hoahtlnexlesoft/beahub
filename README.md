# BeaHub — Tablet app prototype

Clickable tablet (iPad landscape) prototype of the BeaHub customer app: 74 screens across onboarding, home & discovery, booking, bookings & shop, rewards, profile and system states.

- Static site: `index.html` + `js/` (no build step).
- Run locally: open `index.html`, or `npx serve .`
- Jump to any screen with the **74 screens** button, or by URL hash, e.g. `/#c25`.
- All data is sample data.

## Staff app (front-desk tablet)

`/staff` — BeaHub Staff, the iPad app for salon front desks: PIN sign-in, today's schedule by specialist, check-in by the client's app code, walk-ins and new bookings, checkout with retail, vouchers, points and tips, clients, shop orders, refunds, team shifts, reports, inventory and salon settings.

- On a desktop it shows inside an iPad frame with a Landscape / Portrait switch.
- On a real tablet it fills the screen (force the frame with `?frame=1`, hide it with `?frame=0`).
- Demo PIN: 1234. Sarah's check-in code: 5708.
- Shared styles live in `css/app.css`; sample data in `js/data.js` and `staff/sdata.js`.

## Screens showcase

`/` (the app itself is at `/app`) — browse every screen of both apps, grouped like the spec, in one viewer:

- Switch app: Customer app (74 screens) or Staff app (18 screens).
- Switch device: Website (1440 × 900 browser), Tablet (iPad Pro 11″, landscape or portrait), Mobile (iPhone 16 Pro Max 440 × 956, or iPhone Duo: Closed 466 × 678, Open 669 × 951, Half-folded 951 × 669).
- Single view with ← / → to step through screens, or Grid view (key G) for the whole group.
- Links can point straight at a screen, e.g. `/#c25` or `/#s06`.

## Customer comments
The viewer has a comment layer (`js/review/`, ported from Poscura): Browse / Comment, pins on any element in the device frame, replies, reactions, resolve, one thread list per screen.
- Runs on the shared web links (GitHub Pages, Vercel, localhost). In the Claude artifact a "Comments ↗" button opens the same screen on the web link.
- Data: Supabase project `poscura`, table `beahub_review_comments` (`js/review/supabase-setup.sql`). Anyone with the link can read, write and delete comments.
- Viewer hooks: `bhScreen`, `bhName`, `bhDevice`, `bhGo`, `bhReady` at the end of `index.html`.
