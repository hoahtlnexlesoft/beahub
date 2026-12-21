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
