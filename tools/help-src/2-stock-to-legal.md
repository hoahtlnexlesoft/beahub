=====PAGE /inventory/warehouse/

# Warehouse overview

![Warehouse overview](warehouse.png)

**Warehouse** is where you keep track of stock: what is in your central store, what is in each shop, and what needs reordering.

## The four areas

At the top of the Warehouse you can open:

| Area | What it is for |
| **Product Stock Inventory** | Every product with its stock in the central store and in each shop |
| **Suppliers** | The companies you buy from — [Suppliers & purchase orders](../purchasing/) |
| **Inbound Purchase Orders** | Orders you have placed with suppliers — [Suppliers & purchase orders](../purchasing/) |
| **Stock Transfers** | Moving stock between shops — [Stock transfers](../transfers/) |

There is also a **Stock Movement Ledger** that records every movement — [Stock ledger](../stock-ledger/).

## Top buttons

- **New Stock Entry** — receive a delivery into the central store.
- **Import Stock (PO)** — receive a purchase order.
- **Distribute Stock** — send stock from the central store to a shop.

## The numbers at the top

- **Product Stock** — how many products you track.
- **Stock Movement Ledger** — how many stock movements have been recorded.
- **Branch Allocation** — how many locations hold stock.
- **Purchase Orders** — how many orders with suppliers are still open.
- **Total Central Stock** — how many units are in the central store, and what they are worth.
- **Allocated to Branches** — how many units are in shops, with a breakdown by shop.
- **Low Stock Items** — how many products are below their reorder level.
- **Recent In / Out (Today)** — what came in and went out today.

## Stock list

![Stock levels by product and shop](warehouse-table.png)

Filter by **All Locations**, **All Categories**, **Stock Status** and **All Suppliers**.

Each row shows the product, its code, category, supplier, **Central Stock**, how many are in each shop, the **Reorder Threshold**, the cost and retail price, and the status: **In Stock**, **Low Stock** or **Out Of Stock**.

## Low stock

When stock reaches the **Reorder Threshold**, the product shows **Low Stock**. When there is none left it shows **Out Of Stock**. Low-stock products are listed in **Attention needed** on your Dashboard and the Analytics page, so you can reorder in good time.

## Taking stock out

Stock goes down automatically when you sell a product, and when you dispatch a transfer to another shop. Stock goes up when you receive a delivery, when a customer returns an item, or when a transfer arrives.

Every change is recorded in the [Stock ledger](../stock-ledger/).

=====PAGE /inventory/purchasing/

# Suppliers & purchase orders

Two pages work together: **Suppliers** holds the companies you buy from, and **Inbound Purchase Orders** tracks what you ordered and what has arrived.

## Suppliers

![Suppliers](warehouse-suppliers.png)

Open **Warehouse → Suppliers**. This is where you keep supplier contacts, phone numbers, emails and their order history.

The numbers at the top show **Active Suppliers**, **Archived**, **Open POs** and **Products Supplied**. The table lists each supplier with their contact, phone, email, how many products they supply, how many open orders there are and the date of the last order.

### Add a supplier

1. Click **Add Supplier**.
2. Enter the supplier's name, contact person, phone and email.
3. Save.

![Add a supplier](dialog-add-supplier.png)

## Inbound purchase orders

![Purchase orders](warehouse-inbound-purchase-orders.png)

Open **Warehouse → Inbound Purchase Orders** to see orders you have placed with suppliers.

The numbers at the top show **Open POs**, **Units on Order**, **Received This Month** and **Received This Year**. The table lists each order: its number, supplier, expected delivery, number of products, number of units and status — **Open** or **Received**.

### Place an order

1. Click **Create PO**.
2. Choose the supplier.
3. Add the products and the quantity for each.
4. Set the expected delivery date if you know it.
5. Save. The order appears as **Open**.

![Create a purchase order](dialog-create-po.png)

### Receive a delivery

![New stock entry](dialog-new-stock-entry.png)

Stock only increases when you receive the delivery — placing the order does not add stock.

1. When the delivery arrives, click **New Stock Entry**.
2. Choose **Import Stock (PO)** and pick the open order.
3. Check the quantities received and save.

The order becomes **Received**, and the units are added to the central warehouse. From there, use **Distribute Stock** to send what you need to each shop.

=====PAGE /inventory/transfers/

# Stock transfers

![Stock transfers](warehouse-stock-transfers.png)

**Warehouse → Stock Transfers** moves stock from one shop to another.

The rule is simple: stock leaves the shop it is sent from when the transfer is dispatched, and arrives at the other shop when it is received.

## What the list shows

| Column | Example |
| **Transfer** | TO-2026-0006 |
| **From** | Thao's Shop |
| **To** | son shop |
| **Date** | Dec 22, 2026 |
| **Products** | How many products are in the transfer |
| **Units** | How many units are moving |
| **Status** | Approved or Received |
| **Actions** | What you can do with this transfer |

Use **All Statuses** to filter the list.

## What the statuses mean

- **Approved** — the stock has left the shop it is coming from.
- **Received** — the stock has arrived at the shop it was going to.

## Move stock between shops

1. Open **Warehouse → Stock Transfers**.
2. Start a new transfer, choosing the shop sending the stock, the shop receiving it, and the products and quantities.
3. Dispatch it. The stock leaves the sending shop and the transfer shows **Approved**.
4. When the stock arrives, mark the transfer as received. The stock is added to the receiving shop and the transfer shows **Received**.

## Sending stock from the central warehouse

If the stock is in your central warehouse rather than in another shop, use **Distribute Stock** on the Warehouse page.

![Distribute central stock](dialog-distribute-stock.png)

Every transfer is recorded in the [Stock ledger](../stock-ledger/), so you can see the stock leave one shop and arrive at the other.

=====PAGE /inventory/stock-ledger/

# Stock ledger

![Stock ledger](warehouse-stock-ledger.png)

**Warehouse → Stock Movement Ledger** records every change to your stock, in the central warehouse and in each shop.

## The numbers at the top

- **Total Stock In** — how many units came in.
- **Total Stock Out** — how many units went out.
- **Active Locations** — how many places hold stock.

## Filter the ledger

Choose a location, a type, a movement type and a date range, then use **Clear Filters** to reset. Click **Export CSV** to download the list.

![Stock levels in the warehouse](warehouse.png)

## What each line shows

| Column | Example |
| **Date** | Dec 23, 2026 |
| **Product** | Aloe vera oil · 45 ml |
| **SKU** | ALOEPRO11 |
| **Type** | Stock In or Stock Out |
| **Movement Type** | Why the stock moved |
| **Quantity** | +1 or −2 |
| **Location** | The shop or warehouse |
| **Note / Reference** | The order or transfer number |

## What the movement types mean

- **Product Sale** — stock sold to a customer.
- **Order Cancellation / Return** — stock returned.
- **Purchase receipt** — a delivery received into the central warehouse.
- **Transfer dispatch** — stock leaving a shop.
- **Transfer receipt** — stock arriving at a shop.
- **Adjustment** — a correction made by a manager.

## When to use it

If the stock on your shelf does not match the stock on screen, the ledger shows you exactly what moved, when, and why. It links every sale, delivery and transfer back to its order or transfer number.

=====PAGE /insights/analytics/

# Analytics

![Analytics](analytics.png)

**Analytics** gives you reports across your shops and time periods.

## Choose what to look at

- Pick **All Locations** or one shop.
- Choose **Today**, **Last Week**, **Last Month** or **Custom Range**.

![Analytics — revenue and operations](analytics-2.png)

## Compare shops

The **Location Comparison** table puts your shops side by side. Choose what to sort by: **Revenue**, **Appointments**, **Active clients**, **Returning clients**, **Avg Rating**, **Staff Util** or **No-show rate**. The best value in each row is marked with a star.

## Revenue

- **Revenue by location** — a chart of the last 7 days, before tax.
- **Total revenue**, **Product sales**, **Gift card sales** and **Appointment sales**, each with the change from the previous period.
- **Revenue growth** and **Revenue breakdown** — how your money splits between services, products and gift cards.

## Operations

- **Appointments**, **Staff utilization** and **No-show rate**.
- **Appointment trend** — completed, cancelled and no-show appointments.
- **Staff utilization** — how busy each staff member is.

## Clients

- **Total active clients**, **New clients**, **Returning clients** and **Average rating**.
- **Client retention trend** and **Client satisfaction trend**.
- **Visit frequency** — how often clients come: once a month, twice, three times, or four or more times.

## Top performers

**Top services** and **Top products** for the period you chose.

## Low stock

As on the Dashboard, low-stock products appear under **Attention needed** at the top, with a link to restock.

=====PAGE /billing/subscription/

# Subscription & SMS billing

![Billings](billings.png)

**Billings** shows what your business pays BeaHub: your subscription and any SMS charges. (Your customers' orders are in **Orders**, not here.)

## The tabs

| Tab | What it shows |
| **Outstanding** | What is due now |
| **Paid** | Past bills |
| **SMS** | SMS messages sent and what they cost |

The table shows each **Billing cycle** and its **Payment date**.

## SMS billing

![SMS billing](billing-sms.png)

Open **Billings → SMS** to see your text message usage.

- **SMS is charged per delivered message** — CA$0.05 per message in this account, before tax. The price is shown at the top of the page.
- Usage is added to your next subscription bill. Failed messages are never charged.
- Charges are added to your next subscription bill.
- The top of the page shows **Sent (current period)**, the **estimated charge** for this period, **Sent (last period)** and what was **charged on the last invoice**.
- The **Billing periods** table lists each period, how many messages were sent, the amount and whether it was billed.
- Click **Export CSV** to download the table.

## Turn SMS on or off

SMS is switched on under **Settings → Booking → Notifications → SMS notifications**. You can turn it off there at any time.

## Related

- [Booking rules](../../setup/booking/)
- [Payments & Stripe sync](../../setup/payments/)

=====PAGE /apps/customer-app/

# Customer mobile app

Your customers get their own branded app for your business. They can book appointments, shop for products, earn and spend points, buy gift cards and look after their account — right from their phone.

> [info] Names in the pictures
> The screens below are from a demo business and a demo client, Sarah. Your app shows your own name, logo, colours, services and prices.

## The bottom tabs

Five tabs run along the bottom of the app:

**Home · Bookings · Shop · Rewards · Profile**

![Customer app — home](customer-home.png)

## Sign in or create an account

Open the app and sign in.

![Sign in](customer-signin.png)

- Enter your **mobile number** (or your email address) and **password**.
- Tick **Remember me** to stay signed in on this phone.
- Tap **Sign in**. Use **Forgot password?** if you need a new one.
- You can also tap **Apple** or **Google** to sign in.
- New here? Tap **Create an account**.

On the **Create account** screen:

![Create account](customer-create-account.png)

1. Enter your **First name**, **Last name** and **Mobile number**.
2. Add your **Email** if you want receipts and confirmations there — you can add it later.
3. Choose a **Password** (at least 8 characters, with one letter and one number).
4. Add your **Date of birth** if you would like the birthday reward.
5. Pick your **Preferred location**.

## Home

![Home](customer-home.png)

The Home tab is the starting point for everything:

- At the top, choose your **salon** (for example _Downtown_).
- Use the **Search** bar to look for services, staff or products.
- **Next appointment** shows your upcoming visit — date, time, service and specialist, with buttons to **View booking**, get **Directions** or **Book again**.
- The **Services**, **Offers** and **Our team** buttons take you straight to each area.
- Pick a category — for example _Hair_, _Color_, _Skin_, _Nails_, _Grooming_ or _Massage_ — to see matching services.
- **Picked from your visits** suggests services based on what you have had before.

## Services and service details

![Services](customer-services.png)

Tap **Services** from Home to see everything you can book:

- Use **Search services**, or switch between **Services** and **Combos**.
- Pick a category at the top.
- Sort by **visits and rating** or by **price**.

Each service shows its name, category, length, rating and price — for example _Color Treatment · Color · 90 min · 4.8 (214) · $120.00_.

Tap a service to open its page.

![Service detail](customer-service-detail.png)

The service page shows the price, how long it takes, what is included, and a **Good to know** list. Tap **Book now** to start a booking.

## Booking an appointment

Booking takes five short steps. A step counter at the top shows where you are (1/5 to 5/5).

### Step 1 — Your services

![Booking — your services](customer-your-services.png)

Choose the service you want. Tap **Browse services** to pick from the list. You can add more than one service to the same booking.

### Step 2 — Choose your specialist

![Booking — choose your specialist](customer-choose-specialist.png)

- Choose **Any staff** and the salon will match you with the best available specialist, or
- Pick a named specialist. Each shows their rating and the next time they are free.

Only specialists who have the right skills and are free for the whole appointment are shown. Tap **Continue**.

### Step 3 — Pick a time

![Booking — pick a time](customer-pick-time.png)

1. Choose the day from the dates across the top.
2. The app shows the **next available** time.
3. Pick a slot under **Morning**, **Afternoon** or **Evening**.
4. Tap **Continue**.

### Step 4 — A few details

![Booking — a few details](customer-details.png)

- Choose **Me — Sarah Johnson (customer)** if the appointment is for you, or **Someone else (guest)** for a guest (one guest per booking; guests do not earn points).
- Check your **contact** details.
- Add anything the specialist should know under **Anything we should know?** — allergies, preferences, accessibility needs.
- Under **Reminders**, you can choose **SMS** — sent 2 hours before the visit.
- Tap **Continue to review**.

### Step 5 — Review booking

![Booking — review](customer-review-booking.png)

Check the details:

- The **slot is held** while you review; the timer at the top shows how long it stays reserved.
- Check the **location**, **date and time**, and who the appointment is for. Use **Change specialist** to pick someone else.
- See the **subtotal**, **estimated tax** and **estimated total**. You pay at the salon; tip and surcharges are added at checkout.
- Under **Offers and points**, apply a voucher code (for example _WELCOME10 · 10% off one service_) or use points (for example 100 points for $10 off).
- Tick that you agree to the **cancellation policy** (free cancellation until 24 hours before).
- Tap **Confirm booking**.

### You're booked!

![Booking confirmed](customer-confirmed.png)

The confirmation shows your service, date and time, specialist and location, the total and the cancellation terms. From here you can **View booking**, **Add to calendar**, **Share** or **Book another**. The app also sends the details by text message.

## Bookings

![Bookings](customer-bookings.png)

The **Bookings** tab lists your visits under **Active** and **History**. Each booking card shows the date, service, time and specialist, the location, the status (**Confirmed**) and the estimated total. Tap **Book another visit** to book again.

Check-in opens 2 hours before your visit.

## Booking details

![Booking detail](customer-booking-detail.png)

Tap a booking to open it. You see the date and time, the service, the location and buttons for **Directions** and **Add to calendar**. A **Status** timeline shows where your booking is:

**Booked → Confirmed → Checked in → Completed**

You can also see the services and prices, and use **Show check-in code**, **Reschedule** or **Cancel**.

## Offers

![Offers](customer-offers.png)

Open **Offers** from Home. Tabs at the top show **Available**, **Used** and **Expired**. Each offer card explains the deal — for example _20% off any colour_, a birthday blowdry, or _Two visits unlock $15 off your next service_. Tap **View offer** or **Details** to open it.

## Shop

![Shop](customer-shop.png)

The **Shop** tab is your online shop:

- Pick the shop location at the top; **Orders** shows your shop orders.
- Use **Search products** or choose a category — _All_, _Hair_, _Skin_, _Body_, _Tools_, _Gifts_.
- **Bestsellers** highlights popular products.
- Each product card shows the price, size and rating.

### Product page

![Product](customer-product.png)

Tap a product to see its price, rating, description, size choices (for example 250 ml, or a refill option) and **How to use**. Choose the quantity with − or + and tap **Add to cart**.

## Rewards

![Rewards](customer-rewards.png)

The **Rewards** tab shows your points and what you can get with them.

- Your points total at the top, and how points are earned (for example _1 point for every $10 spent_).
- **Available rewards** — such as $10 off any service for 100 points, or a free facial for 500 points.
- **Your vouchers** — the offers you hold, with their expiry dates.
- **Points activity** — where your points came from and what you spent them on.

## Gift cards

![Gift cards](customer-gift-cards.png)

The **Gift cards** screen lists the gift cards you own, showing the balance, expiry date, card number and status — **Active** or **Partly used**. Tap **Buy a gift card** to send one to someone else.

## Profile

![Profile](customer-profile.png)

The **Profile** tab is your account home:

- Your name, **Member since** date, and your **Customer code** — show it at reception to check in.
- Quick tiles for **Points**, **Bookings** and **Total spent**.
- **Personal info** — name, email, phone, birthday. Tap to open and **Save** changes; you can also verify your email and phone here.
- **Addresses** — delivery addresses for shop orders.
- **Payment methods** — saved cards for paying in the app.
- **Appointments**, **Orders**, **Rewards** and **Gift cards** to jump back to those areas.

### Payment methods

![Payment methods](customer-payment-methods.png)

**Payment methods** lists your saved cards, with the **default** card marked, and **+ Add card** to add another. There is also a link to **Gift cards** — _Use a gift card at checkout_. Only one card can be the default; if you remove it, you will be asked to choose another.

### Security

![Security](customer-security.png)

Under **Security** you can change your password and turn on **Biometric unlock** (for example Face ID) for this phone.

## Related guides

- [Book an appointment in the web portal](../../bookings/new-appointment/)
- [Gift cards](../../growth/gift-cards/) and [Promotions](../../growth/promotions/)
- [Loyalty program](../../setup/loyalty/)
- [Branded apps & website](../branded-apps/)

=====PAGE /apps/staff-app/

# Staff mobile app

Your team gets their own side of the BeaHub app. Staff sign in on their phone to see their shift, set their personal PIN, check in, follow the service queue, look at their schedule and find their payslips.

> [info] Names in the pictures
> The screens below are from a demo business and a demo staff member, Emily. Your app shows your own business name, logo and colours.

## The bottom tabs

Four tabs run along the bottom:

**Home · Queue · Schedule · Profile**

## Sign in

1. Open the app and choose the staff option on the sign-in screen.
2. Enter the **username** and **password** your manager set up for you in **Staff → Add Staff**.
3. Tap **Login**.

## Home — your shift at a glance

![Staff home](staff-home.png)

The Home tab greets you by name and shows your day:

- Your shop, your level and your experience points.
- **Today's shift** — whether you are checked in, and your hours (for example _9:00 AM – 5:00 PM_, _Therapist · Downtown_).
- Your turn, clients served and revenue for the day.
- **Next shift** — your next working day and hours.
- Buttons for **My shifts**, **Queue** and **Profile**.

The first time you use the app, it asks you to set up your personal PIN.

## Set up your shift PIN

![Create your shift PIN](staff-create-pin.png)

Your PIN is a 4-digit code you use to check in and to come back from breaks.

1. Tap **Create PIN** on Home.
2. Tap the keypad to choose 4 digits. Your PIN is never shown on screen.
3. Tap **Continue**.

![Confirm your PIN](staff-confirm-pin.png)

1. Enter the same 4 digits again.
2. Tap **Save PIN**.

![PIN saved](staff-pin-saved.png)

You will see **PIN saved** — _Use your PIN to check in at the salon._ Tap **Go to shift**.

> [tip] Tip
> Your PIN cannot be 0000. Choose something only you know.

## Check in for your shift

![Home — check in to shift](staff-home-ready.png)

On Home, tap **Check in to shift**.

![Check in with your PIN](staff-checkin-pin.png)

1. Enter your 4-digit shift PIN on the keypad.
2. Tap **Check in**.

![Waiting for approval](staff-checked-in.png)

Your arrival is recorded and your manager is asked to approve it. While you wait, the screen shows **Pending Approval**, your arrival time and **Manager approval: Waiting**. You can tap **Cancel request** if you checked in by mistake. You will get a notification when your manager approves.

## After your manager approves

![Home when you are available](staff-home-checked-in.png)

Your Home screen now shows **Available** and your place in the day's rotation — for example **Turn #2 of 4**, with the time it was approved. You can:

- Tap **View queue** to see the waiting list.
- Tap **On break** when you need a break.
- See your **next client** under **Next up**: their name, service, length, time and room.

## Queue — your place in the rotation

![Queue](staff-queue.png)

The **Queue** tab shows how the floor is running:

- **Available**, **Serving** and **Waiting** counts at the top.
- **Your place in today's rotation** — for example _Turn #2 of 4_.
- **Waiting clients** — who is waiting next, the service they are having, the time, the room, and a **Care note** mark when there are notes for you to read.

Tap a client to see their details or care notes. You can reorder your list by holding the grip handle and dragging.

## Schedule — your shifts

![Schedule](staff-schedule.png)

The **Schedule** tab lists your shifts by month:

- Switch between **All**, **Upcoming** and **Completed**.
- Each shift shows the day, date, hours and shop — for example _Wed, 18 Nov · 9:00 AM – 5:00 PM · Downtown_ — with its status, such as **Upcoming** or **Approved**.

## Profile — your account and payslips

![Profile](staff-profile.png)

The **Profile** tab shows your name, job title, shop, **Member since** date and level. From here you can open:

| Item | What it shows |
| **Shift PIN** | Whether your 4-digit PIN is set |
| **My shifts** | How many shifts you have this month |
| **My payslips** | Your payslips for the year |
| **Notifications** | Messages for you |
| **Security** | Face ID, password and devices |
| **Sign out** | Sign out of the app |

### My payslips

![My payslips](staff-payslips.png)

**My payslips** lists your payslips for the year. Filter with **All**, **Confirmed** or **Paid**. Each payslip shows the period, the **gross** pay, the **net** pay and its status — for example **Paid**, **Pending payment** or **Adjusted**.

## Setting up staff access

- Add each staff member in **Staff → Add Staff**, with a username, an email and their roles.
- Their **skills** decide which services they can be booked for.
- Their **role** decides what they can see and do in the app.

See [Staff](../../team/staff/) and [Roles & permissions](../../setup/roles-permissions/).

## Related guides

- [Service queue (web portal)](../../bookings/service-queue/)
- [Planner & timesheets](../../team/planner-timesheets/)
- [Running payroll](../../team/payroll/)
- [Customer mobile app](../customer-app/) and [Tablet & Terminal app](../tablet-terminal/)

=====PAGE /apps/tablet-terminal/

# Tablet & Terminal app for staff

The **BeaHub Terminal** is the tablet app for the shop floor. It is made for a tablet at the counter and for the BeaHub terminal with its receipt printer, so your team can run the day without going to the computer.

Every screen in this guide is one tap away in the bar across the top:

**Dashboard · Orders · Appointment · Reviews · Warehouse · Staff Planner · Service Queue · Analytics**

The number on **Analytics** (for example **6**) tells you there is something new to look at there.

## Dashboard — the shop at a glance

![Terminal dashboard](tablet-dashboard.png)

The Dashboard opens with your four key numbers for the day:

- **Revenue** (for example 520 CAD)
- **Appointments**
- **Orders**
- **Staff Utilization** (for example 78%)

Below them is the **Floor Map**, with tabs for each floor (**Main Floor**, **2nd Floor**). It shows every **Chair** and **Bed** as it really is right now:

| What you see | What it means |
| **Chair 1** with a timer and a name | Someone is being served in that chair |
| A bed with a timer and a name | Someone is being served in that bed |
| **Available** | Free for the next client |

The heading also gives a quick count, for example _Floor Map · 6 serving / 10 total_. The colour key is at the bottom: **Chair (Serving)**, **Bed (Serving)** and **Available**.

### Open an appointment from the floor map

Tap a chair or bed to see the appointment in the panel on the right:

- The booking number and time, for example **#B-NK1001 · 24/05/2023 at 8:30 AM**
- **Detail** and **Payment** tabs
- The client and how many services are on the visit, with progress such as **0/3**
- Each service with its length, the staff member and the chair or bed (for example _30 min · Body scrub & wrap — Kim Sachi · Chair 1_), and a **Start** or **End** button
- The next client's card underneath, for example **Emma Thompson · 2 services**

Tap **Start** when a service begins and **End** when it is finished. The floor map and timers update.

## Appointment — the day's bookings

![Terminal appointments](tablet-booking.png)

Tap **Appointment** to see the booking diary.

- Across the top you see today's totals — **Appointments** (for example _16 today_), **Waitlist**, and how many are **Unassigned**.
- **New Appointment** starts a fresh booking.
- The **Legend** shows what each colour means: **Unconfirmed**, **Confirmed**, **Checked-in**, **In Progress**, **Completed**, **Cancelled** and **No-show**.
- Pick the date, **All Staff** or one person, **All Locations** or one shop, and the view: **Day**, **Week** or **List**.

The diary has one column per staff member, with a column for **Unassigned** appointments at the start. Each booking shows the client, the service and the time it runs, for example _Anna Lopez · Haircut · 09:00 – 09:45_.

## Orders — the till

![Terminal orders](tablet-orders.png)

Tap **Orders** to see the shop's sales and take payment.

At the top: **Total Orders**, **Total Revenue**, **Pending** and **Completed**. Filter by **All Statuses** or by a date range (**From** / **To**).

The table lists each order with its number, customer, date, number of items, total and status:

| Status | What it means |
| **Pending** | Waiting to be processed |
| **Processing** | Being prepared |
| **Completed** | Finished and paid |
| **Delivering** | Going out to the customer |
| **Cancelled** | Cancelled |
| **Refunded** | Money returned |

Tap an order to open it.

## Reviews — what customers say

![Terminal reviews](tablet-reviews.png)

**Reviews** shows customer feedback so the team can see it and reply. The top of the page shows your average score (for example 3.0), the total number of reviews and how many gave each star rating. Filter by **All Locations**, a period such as **Last 30 days**, and a sort order such as **Most recent**.

## Warehouse — stock on the floor

![Terminal warehouse](tablet-stock.png)

**Warehouse** shows the stock at this shop — _Inventory at Main Store — Import here or distribute to other locations_.

- The tiles show **Products** (for example 12), **Local Stock** (289) and **Low Stock** (3).
- Use **Import Stock** to receive a delivery into this shop.
- Filter by category, then read the list: **Product**, **SKU**, **Category**, **Unit**, **Stock Here** and **Status** — **In Stock** or **Low Stock**.

## Staff Planner — who is working

![Terminal staff planner](tablet-staff-planner.png)

**Staff Planner** shows the team's day.

1. Use **Today** to jump back to today, and choose **Day** or **Week**.
2. Switch between **Schedule** and **Timesheet**.
3. Each staff card shows their name, role and shift, for example _Emily R. · Senior Stylist · 09:00 – 17:00_.

### Timesheet view

![Terminal timesheet](tablet-timesheet.png)

The **Timesheet** tab lists the hours recorded for each staff member, day by day.

- Choose the **From** and **To** dates, and **All Staff** or one person.
- The top shows how many entries are **Pending** and **Approved**.
- Each day lists the staff member's start and finish times and the **Total Hours** for that day.

## Service Queue — fair turns for walk-ins

![Terminal service queue](tablet-service-queue.png)

**Service Queue** shares walk-ins and bookings fairly between staff in turn order.

At the top you see four numbers: **Serving** (clients active now), **Available** (with anyone on break), **Completed** (turns today) and **Revenue** (before tax).

Below that, choose what to look at: **All**, **Waiting Queue** or **Currently Serving**. The queue runs **FIFO (Check-in time)** — first in, first served.

### The waiting queue

Each staff card shows:

- their initials, name and whether they are **Available** or **On Break**
- the time they arrived and how many clients they have served
- the revenue they have brought in
- their next appointment, if they have one

Use **Care** to read the client's notes, **Take Next Client** to serve the next person, **Swap** to change the order of turns, and **Assign appointment** to give a pre-booked appointment to the waiting staff member. If someone is on a break, they are skipped until you tap **End Break & Return to Queue**.

### Currently serving

The **Currently Serving** list shows each turn in progress: who is serving, when the turn started, the client, the value and how many clients they have served. Tap **Done** when the service is finished to record it and release the staff member back into the rotation.

## Analytics — the numbers for this shop

![Terminal analytics](tablet-analytics.png)

**Analytics** shows the shop's results. Pick the location, then **Today**, **Last Week**, **Last Month** or **Custom Range**.

- **Attention needed** at the top flags anything unusual, for example a low-stock product or a high cancellation rate.
- **Revenue** shows total revenue, product sales, gift card sales and average appointment value, with charts for revenue growth and the mix of services, products and gift cards.
- **Operations** shows appointments, staff utilization and no-show rate, with an appointment trend and a comparison of staff utilization.
- **Clients** shows active clients, new clients, returning clients and average rating, with retention and satisfaction trends and the top services and products.

## Related guides

- [Service queue (web portal)](../../bookings/service-queue/)
- [Planner & timesheets](../../team/planner-timesheets/)
- [Warehouse overview](../../inventory/warehouse/)
- [Staff mobile app](../staff-app/) and [Customer mobile app](../customer-app/)

=====PAGE /apps/branded-apps/

# Branded apps & website

You can give your business its own app and website look. The place to set this up is **Settings → System → Application**.

![Application settings](settings-system-application.png)

## Your logo

1. Click **Upload Logo**.
2. Choose a square image — about **512×512 pixels**, PNG or SVG works best.
3. Save.

Your logo appears throughout BeaHub, your customer app, your booking page and your promotional poster.

## Your links

Under **App & Website Links**, enter:

| Link | Where it takes customers |
| **Website URL** | Your website or booking page |
| **Google Play Store Link** | Your customer app on Android |
| **Apple App Store Link** | Your customer app on iPhone |

Under **Social Media Links**, add Facebook, Instagram, Twitter / X, TikTok, YouTube or LinkedIn. Click **Save** when you are done.

![The customer app your branding appears in](customer-home.png)

## App card preview

Below the form you see a preview of the card customers get in your app: your business name, the message _"Download our app from the app store or visit our website to make appointments with us!"_ and the **App Store**, **Google Play** and **Website** buttons.

## Promotional poster

**Promotional Poster** lets you preview the poster, then **Print** it or **Download** it. The poster has your business name, the app card and your store links — ideal for reception or the shop window.

## The four apps

| App | Who uses it | Guide |
| **Customer mobile app** | Your clients | [Customer mobile app](../customer-app/) |
| **Staff mobile app** | Your team on their phones | [Staff mobile app](../staff-app/) |
| **Tablet & Terminal app** | The shop floor and counter | [Tablet & Terminal app for staff](../tablet-terminal/) |
| **Website booking page** | Clients booking online | Uses your **Website URL** above |

## Who sees what

Access to each app depends on a staff member's role. In **Settings → System → Permissions** each role has separate permissions for **Web Portal**, **Tablet App** and **Mobile App** — see [Roles & permissions](../../setup/roles-permissions/).

=====PAGE /support/

# Contact support

We are here to help. Use whichever way is easiest for you.

## Ways to reach us

| How | Details |
| **Email** | [sales@beahub.com](mailto:sales@beahub.com) |
| **Phone** | +1 951 888 9080 |
| **Phone (Kingston office)** | +1 613 967 7289 |
| **Contact form** | https://agent.beahub.com/contact-us |
| **In the app** | Use the **Support** button at the top of BeaHub |

The contact form asks for your name, company name, phone number, email and a message. It is the best route for sales questions and new accounts.

![The BeaHub contact form](contact-form.png)

![The Support button is at the top of every page](dashboard.png)

## Our offices

| Office | Address |
| **Toronto, Canada** | 21 McIntosh Ave, Etobicoke, ON M8Y 3E1 |
| **Kingston, Canada** | 623 Fortune Crescent, Suite 100, Kingston, ON K7P 0L5 |

## Help us help you faster

When you email or call about a problem, it helps to have:

1. **Your business name** and the **shop** it is about.
2. **Where you were** in BeaHub — for example _Settings → Booking_.
3. **The record** you were looking at — an order number (like 6045), a booking, a staff username, a product code, or a transfer or purchase order number.
4. **What you expected** and **what happened**.

## While you wait

- Search these guides using the **Search** box at the top.
- Check the **Attention needed** list on your Dashboard for anything that needs action.
- For a payment question, see [Subscription & SMS billing](../billing/subscription/).

=====PAGE /legal/policies/

# Terms & privacy policies

BeaHub lets you publish your own customer-facing policies. They are shown to customers on your public terms and privacy pages, in your customer app and at checkout.

## Where to write them

1. Go to **Settings → System → General**.
2. Scroll down to **Policies**.
3. You will see three editors: **Terms & conditions**, **Privacy policy** and **Gift card terms & conditions**.
4. Edit the text and save.

![Policy editors](settings-system-policies.png)

![Settings → System → General](settings-system-general.png)

## What each policy covers

**Terms & conditions** covers:

- who you are and what these terms cover
- booking and confirmation
- cancellation, rescheduling and no-shows
- payments, deposits, tips and surcharges
- products, orders, delivery and pickup
- refunds and returns
- gift cards and vouchers
- loyalty points and rewards
- customer conduct and service limitations
- liability and disputes
- changes to these terms
- how to contact you

**Privacy policy** covers:

- who is responsible for customer information
- what information is collected
- why it is used and the legal bases
- who it is shared with
- cookies, analytics and tracking
- how long it is kept
- customers' rights and choices
- security, children and international transfers
- changes to the policy and how to complain

**Gift card terms & conditions** covers:

- who issues the gift card
- purchase, price and delivery
- value, redemption and balance
- expiry and validity
- lost, stolen or unauthorised use
- refunds, returns and cancellations
- transfers and recipients
- changes and contact

## Default text

If you have not written your own policy, a standard template is shown with your business name, address, email and phone filled in. A notice explains that this default applies until you publish your own. The template also reminds you that it is a starting point and not legal advice — have your own adviser review it if you need to.

## Cancellation rules are separate

Your cancellation, rescheduling and no-show rules are **not** written here. They live in **Settings → Booking → Booking Policy Statement**. See [Booking rules](../../setup/booking/).

## Related

- [System & branding](../../setup/system/)
- [Customer mobile app](../../apps/customer-app/) — where customers read your policies
