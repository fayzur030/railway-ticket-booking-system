# Railway Ticket Booking System — Complete Requirements

**Document type:** Consolidated project requirements (single source of truth)
**Status:** Draft for stakeholder review — replaces the need for a second requirements file
**Last updated:** 2026-12-01
**Applies to:** `client/` (frontend), `server/` (backend), `docs/` (planning documents)

---

## How to read this document

- **MVP** = must be built for the first working version.
- **Optional / future** = desired later, not part of the first release.
- **Confirmed decision** = already agreed in the existing planning documents or the current repository.
- **Difference** = where a new request does not match an earlier confirmed decision. Both are kept, and the difference is stated explicitly instead of silently replacing the old decision.

### Source documents reviewed

| Source | What it contributes |
|---|---|
| `docs/planning/01-project-overview.md` | Early, blocked snapshot — little confirmed scope |
| `docs/planning/02-project-scope.md` | Early scope snapshot: S-1/S-2 in scope; O-1…O-3 out of scope; Q-1…Q-10 open questions |
| `docs/planning/03-functional-requirements.md` | FR-001 – FR-071 (functional baseline) |
| `docs/planning/04-non-functional-requirements.md` | NFR-001 – NFR-052 (quality, security, constraints) |
| `docs/planning/05-user-stories-and-use-cases.md` | 37 user stories, 20 use cases, priorities M/S |
| `docs/planning/06-api-architecture.md` | `/api/v1` REST API design, envelopes, status codes |
| `docs/planning/07-ui-ux-design.md` | Page inventory, component patterns, design tokens |
| `client/README.md`, `server/README.md`, `client/package.json`, `server/package.json` | Current stack and implementation status |
| Stakeholder brief for this document | Roles, page list, collections, workflows, API groups, phases |

> **Authority note:** `01` and `02` are stale "blocked / no requirements found" snapshots. `03`–`07` are the working baseline (FR/NFR IDs). This document is the consolidated view; where it adds a new decision, the addition is recorded in [Section 23](#23-confirmed-decisions-and-differences-from-existing-documents).

---

## 1. Project overview

### 1.1 Summary

A full-stack railway ticket booking platform. Passengers search trains, check availability, select seats, enter passenger details, pay with Stripe Test Mode, and download an e-ticket with a PNR and QR code. Operators monitor assigned trains and schedules. Admins manage the railway catalog, bookings, payments and users.

### 1.2 Roles

| Role | Who they are | Main responsibility |
|---|---|---|
| **Passenger** | Registered customer (default role on registration) | Search, book, pay, cancel own bookings, view own tickets and notifications |
| **Operator** | Staff member created by an Admin | Monitor **assigned** trains, schedules, bookings and seat availability; mark assigned schedules as Delayed |
| **Admin** | System owner | Manage users, operators, trains, stations, routes, schedules, coaches, seats, fares, all bookings, payments and refunds |
| Guest | Unauthenticated visitor (access level, not a registered role) | Browse public pages and search trains; must log in to hold seats or book |

### 1.3 Repository layout (monorepo)

```
railway-ticket-booking-system/
├── client/     # Frontend — Next.js + TypeScript
├── server/     # Backend — Node.js + Express + TypeScript
├── docs/       # Planning documents 01–07 and this REQUIREMENTS.md
├── README.md
└── .gitignore
```

**Confirmed:** frontend and backend live in **one GitHub repository**. Frontend folder is `client/`, backend folder is `server/`.

### 1.4 Technology stack

| Layer | Technology | Status |
|---|---|---|
| Frontend framework | Next.js (App Router) | Installed |
| Frontend language | TypeScript | Installed |
| Styling | Tailwind CSS | Installed |
| Component library | shadcn/ui | Installed |
| Icons | Lucide React | Installed |
| Animation | Framer Motion | **Requested in brief — not installed yet** (see Section 23) |
| Theme | next-themes | Installed |
| Runtime | Node.js | Installed |
| Backend framework | Express.js | Installed |
| Backend language | TypeScript (ESM / NodeNext, `.js` extensions in relative imports) | Installed |
| Database driver | **MongoDB Native Driver (`mongodb`) — Mongoose is NOT used** | Installed |
| Database host | MongoDB Atlas | Configured via `MONGODB_URI` |
| Authentication | JWT in HTTP-only cookie | JWT library installed; routes pending |
| Payments | Stripe Checkout Test Mode + webhooks | Planned (later phase) |
| Deployment | Vercel (both apps) | Planned |
| Repository | GitHub monorepo | Confirmed |

---

## 2. Current implementation snapshot

This section records what exists today so documentation does not overstate progress.

### 2.1 Frontend (`client/`)

- App Router route groups: `(main)` with Navbar + page + Footer; `(auth)` with standalone Login/Register pages.
- Existing routes: `/`, `/trains`, `/login`, `/register`.
- Implemented UI: Navbar (desktop + shadcn `Sheet` mobile menu), Footer, theme provider/toggle, premium Hero using the supplied railway images, Home, Trains, Login and Register pages.
- Existing assets in `client/src/assets/`: `Golden Hour High-Speed Railway.png`, `Railway Ticket Booking Homepage.png`, `Railway Ticket Booking Logo.png`.
- Not started: search results, seat map, booking/checkout flow, dashboards, notifications UI.

### 2.2 Backend (`server/`)

- Express app with CORS, JSON body parsing, cookie parsing, 404 handler and centralized error handler (envelope matches doc 06 §7).
- MongoDB `MongoClient` connection in `src/config/db.ts` with typed `Db` handle; fail-fast startup and graceful shutdown.
- TypeScript strict config (NodeNext ESM), shared types (`UserRole`, `AuthUser`, `HttpError`, Express `Request.user`), `.env` + `.env.example`.
- Feature folders exist (`routes/`, `controllers/`, `services/`, `models/`, `validators/`, `middleware/`); partial `trains` and `payments` scaffolding is present.
- Not started: auth endpoints, RBAC middleware, business services, most route modules.

### 2.3 Documentation

`docs/planning/01`–`07` are retained as the design history. This file is the consolidated requirements document; do not create `REQUIREMENT.md` or a second requirements file.

---

## 3. MVP vs optional future improvements

### 3.1 MVP (must have for first release)

| Area | MVP scope |
|---|---|
| Access | Guest search; passenger registration/login/logout with JWT cookie; backend RBAC for passenger, operator, admin |
| Catalog | Admin CRUD for trains, stations, routes, schedules, coaches, seats and fare rates (deactivate instead of hard-delete) |
| Search | Public search by origin, destination, date and passengers; validation; direct trains only; filters/sorting |
| Booking | Seat map, 10-minute seat hold, passenger details, mandatory review, Stripe Test Mode checkout, webhook confirmation, PNR, e-ticket |
| Cancellation | Passenger cancel ≥2 h before departure; admin cancel any booking; full test refund; seat release |
| Notifications | Five in-app events defined in Section 16 (FR-060) |
| Dashboards | Passenger, Operator and Admin dashboards as listed in Sections 4.8–4.10 |
| Quality | Light/Dark mode, responsive 360–1440 px, loading/empty/error states, basic accessibility, tests for core flows, Vercel + Atlas deployment |

### 3.2 Optional / future improvements (not in MVP)

| Item | Reason it is deferred |
|---|---|
| Email, SMS or push notifications; journey reminders; marketing messages | Explicitly excluded by existing decision (X-9) |
| Extra notification events requested in brief (new registration, payment activities, refund requests, schedule changed, train cancelled) | Beyond the confirmed five-event in-app scope; see Section 16 |
| Round trips, connecting journeys/multi-leg trips | Excluded (X-1, X-2) |
| National ID/passport field, age-based pricing, promo codes, discounts, installments, service fees/VAT | Excluded (X-3, X-4, X-5, X-8) |
| Partial seat cancellation, cancellation fees | Excluded (X-6, X-7) |
| Charts and advanced analytics | Excluded (X-11); Admin gets KPI cards only |
| Self-service forgot-password / email verification | Excluded (X-12); Admin resets passwords |
| Multi-language / Bangla UI, advanced theme customization | Excluded (X-13, X-14) |
| Standalone Settings pages, admin Payments/Refunds management screens beyond viewing records and processing refunds on cancellation | Requested in brief but not in the FR baseline; keep as later enhancement |
| CI/CD, staging environment, large-scale scaling, uptime SLA | Excluded (X-15, X-16, NFR-021/024) |
| Framer Motion page transitions | Listed in stack; add only if needed after MVP works |

---

## 4. Frontend requirements

### 4.1 Layouts (App Router route groups)

| Layout | Applies to | Structure |
|---|---|---|
| `(main)` | Home, search, results, booking pages, dashboards | Navbar + page content + Footer |
| `(auth)` | `/login`, `/register` | Page content only — **no Navbar, no Footer** |

### 4.2 Navbar

| Position | Items |
|---|---|
| Left | Existing Railway logo (`client/src/assets/Railway Ticket Booking Logo.png`) |
| Center | Home, Trains, Routes, About, Help, Contact |
| Right | Theme toggle; Login/Register when logged out; user profile + Logout when logged in |

- White navigation text over the hero image; Champagne Gold for the active item.
- Navbar and Hero form **one continuous section** — the hero background covers both.
- Responsive mobile navigation uses the existing shadcn/ui `Sheet`, sliding in from the right, containing all links, theme toggle and Login/Register. The Sheet closes when a link is clicked.
- Navigation that is hidden for a role in the UI must **also** be rejected by the backend.

### 4.3 Home page

Sections in order:

1. Premium Hero Section (badge, heading, description, Search Trains / Explore Routes buttons)
2. Train Search Form
3. Popular Routes
4. Featured Trains
5. Why Choose Us
6. How Booking Works
7. Footer

> Current status: the Hero is implemented; the remaining sections are planned.

### 4.4 Train search form

| Field | Rule |
|---|---|
| Origin Station | Required; must differ from destination |
| Destination Station | Required; must differ from origin |
| Journey Date | Required; no past dates; existing decision also limits to **today + 30 days** |
| Passenger Count | Required; 1–6 passengers |

- Show available trains for the selected route and date.
- Guests can search without logging in. No seat is held before login.

### 4.5 Train search results

Display per result: train name and number, departure/arrival stations and times, journey duration, available seats, seat classes, and fare (BDT, per passenger).

| Filters | Sorting |
|---|---|
| Departure time | Lowest price |
| Arrival time | Earliest departure |
| Seat class | Shortest duration |
| Minimum and maximum fare | |

Additional rules: direct trains only; stations must be in correct route order; only Scheduled/Delayed schedules; show a friendly "No trains found" state.

### 4.6 Train details

Train information, route information, ordered station list, schedule, available coaches, seat classes, and fare information.

### 4.7 Seat selection, review, payment and success

| Step | Requirements |
|---|---|
| Seat Selection | Coach selection, seat map, available / selected / booked / held seats, maximum 6 seats, live 10-minute countdown |
| Booking Review | Train and journey details, passenger information, selected seats, fare breakdown, total amount, "Confirm and Pay" |
| Payment | Stripe Checkout (hosted, Test Mode only), payment status, booking summary |
| Booking Success | PNR, booking/passenger/seat/payment information, e-ticket download; this page is **display only** |

### 4.8 Passenger dashboard

Overview, My Bookings, My Tickets, Notifications, Profile, Settings (Settings = theme/preferences in MVP).

### 4.9 Operator dashboard

Overview, Assigned Trains, Train Schedules, Seat Management (read-only), Booking Information, Notifications, Profile. The only write action is "Mark as Delayed".

### 4.10 Admin dashboard

Overview, Manage Users, Manage Operators, Manage Trains, Manage Stations, Manage Routes, Manage Schedules, Manage Coaches, Manage Seats, All Bookings, Payments, Refunds, Notifications, Settings.

> MVP interpretation: "Payments/Refunds/Notifications/Settings" are read-only views plus the refund that happens during cancellation; dedicated management screens for them are optional (Section 3.2).

---

## 5. Backend requirements

Use Express.js + TypeScript with a modular, feature-based architecture. Each module should use these layers **where appropriate**:

| Layer | Responsibility |
|---|---|
| `routes/` | URL definitions and middleware chain |
| `controllers/` | Read request, call service, send response |
| `services/` | Business logic (fares, holds, booking, payments) |
| `validators/` | Input validation rules |
| `models/` | MongoDB collection access (native driver, no Mongoose) |

> The current repository uses `src/validators/` for validation rules and `src/models/` for collection access; synonyms in older notes (`validation`, `model`) mean the same thing.

### Required modules

| Module | Purpose | Status |
|---|---|---|
| auth | Registration, login, logout, JWT cookie | Planned |
| users | Profiles and role management | Planned |
| trains | Train catalog and operator assignment | Scaffolding exists |
| stations | Station catalog | Planned |
| routes | Ordered stops and distance | Planned |
| schedules | Journey dates, times, status | Planned |
| coaches | Coach layout per train | Planned |
| seats | Seat records and availability | Planned |
| bookings | Hold, review, confirm, cancel, PNR | Planned |
| payments | Stripe session, webhook, records | Scaffolding exists |
| notifications | In-app messages | Planned |
| admin | Administrative operations and stats | Planned |
| operator | Scoped read views and Delayed status | Planned |

Common middleware chain: parse body/signature → `requireAuth` (401) → `requireRole` (403) → ownership/assignment check (403/404) → validation → handler → centralized error handler.

---

## 6. Database requirements

Use MongoDB Atlas with the **native driver**. MongoDB has no foreign keys, so all relations are stored as IDs and validated in application code; use explicit cascades and soft deletes where records are referenced.

### 6.1 Core collections

| # | Collection | Purpose | Main relationships |
|---|---|---|---|
| 1 | `users` | Accounts, roles, profile and password hash | Referenced by `bookings`, `notifications`; `operatorId` referenced from `trains` |
| 2 | `stations` | Stations with unique code and active status | Referenced by `routes.stops` |
| 3 | `trains` | Train catalog, unique number, operator assignment | References `users` (operator); referenced by `routes`, `schedules`, `coaches` |
| 4 | `routes` | One train, ordered stops with times and cumulative distance | References `trains`, `stations` |
| 5 | `schedules` | A train on a route for a journey date with departure/arrival and status | References `trains`, `routes`; referenced by `seatHolds`, `bookings` |
| 6 | `coaches` | Coach layout **per train** (coach code, class, seats) | References `trains`; reused by every schedule of that train |
| 7 | `seats` | Seat records within coaches | References `coaches`, `trains`; availability is computed **per schedule** |
| 8 | `bookings` | Journey, passengers, seats, fare snapshot, PNR and statuses | References `users`, `schedules`; linked to `payments` |
| 9 | `seatHolds` | Short-lived (10 min) seat reservations before payment | References `schedules`, `seats`, `users` |
| 10 | `payments` | Stripe session, amount, status, refund state | References `bookings` |
| 11 | `notifications` | In-app messages with read flag and optional link | References `users` (recipient), sometimes booking/schedule |

**Supporting data confirmed by FR-024/FR-037:** a `fareRates` collection keyed uniquely by **(train, class)**, and per-booking passenger records (name, age, gender, phone, embedded in `bookings`). These are additions to the eleven core collections above.

### 6.2 Important TypeScript model fields

Types below are conceptual; IDs are stored as MongoDB `ObjectId` (exposed as strings in JSON).

| Model | Important fields |
|---|---|
| **User** | `id`, `email` (unique), `passwordHash`, `name`, `role: 'passenger' \| 'operator' \| 'admin'`, `status: 'Active' \| 'Inactive'`, `createdAt` |
| **Station** | `id`, `name`, `code` (unique), `city`, `address`, `status: 'Active' \| 'Inactive'` |
| **Train** | `id`, `name`, `number` (unique), `type`, `operatorId?`, `status: 'Active' \| 'Inactive'` |
| **Route** | `id`, `trainId`, `name`, `stops: [{ stationId, sequence, arrival, departure, stopDuration, distanceFromOrigin }]`, `status` — minimum 2 stops, increasing sequence |
| **Schedule** | `id`, `trainId`, `routeId`, `journeyDate`, `departureAt`, `arrivalAt`, `status: 'Scheduled' \| 'Delayed' \| 'Cancelled' \| 'Completed'` — route must belong to train |
| **Coach** | `id`, `trainId`, `coachCode`, `class` (Shovon / Shovon Chair / First Class / AC), `status` |
| **Seat** | `id`, `coachId`, `trainId`, `seatNumber`, `class`, `status` — availability depends on schedule, not on this field alone |
| **SeatHold** | `id`, `scheduleId`, `seatIds[]`, `userId`, `expiresAt`, `createdAt` — TTL index on `expiresAt` |
| **Booking** | `id`, `pnr?`, `userId`, `scheduleId`, `originStationId`, `destinationStationId`, `seats[]`, `passengers[]`, `farePerPassenger`, `totalAmount`, `currency`, `status: 'Pending Payment' \| 'Confirmed' \| 'Cancelled' \| 'Expired'`, `createdAt` |
| **Payment** | `id`, `bookingId`, `stripeSessionId`, `amount`, `currency`, `method`, `status: 'Pending' \| 'Successful' \| 'Failed' \| 'Refunded'`, `refundStatus?`, `createdAt`, `updatedAt` |
| **Notification** | `id`, `userId`, `message`, `type`, `read: boolean`, `link?`, `createdAt` |

### 6.3 Indexes and integrity rules

- Unique indexes: `users.email`, `stations.code`, `trains.number`, `(fareRates.trainId, fareRates.class)`.
- One active hold or confirmed booking per `(scheduleId, seatId)` — unique constraint plus atomic updates.
- Indexes on route stops, schedules (train/date/status), seats (coach/schedule), booking lookups (PNR/user/date), notifications (user/createdAt).
- TTL index on `seatHolds.expiresAt` for automatic cleanup; expiry is also checked during booking operations.
- Fare snapshot is stored in the booking; later fare-rate changes affect only future bookings.
- Referenced entities are deactivated, not hard-deleted (soft delete, NFR-036).

---

## 7. Authentication and authorization

| Requirement | Detail |
|---|---|
| Registration | Email + password (minimum 8 characters); unique email; password hashed with a strong salted hash; new account is **Passenger** |
| Role restriction | Users **cannot** register as Admin or Operator — only an Admin can create those accounts |
| Login / Logout | Login verifies password and sets a JWT in an **HTTP-only cookie**; response includes role. Logout clears the cookie |
| JWT | Signed with `JWT_SECRET`, expiry via `JWT_EXPIRES_IN`, `Secure` + `SameSite` in production, never readable by JavaScript |
| Protected routes | Backend middleware checks the cookie on every protected endpoint; no token → **401** |
| RBAC | Role checked on the backend for every protected endpoint; wrong role or out-of-scope data → **403** |
| Ownership (IDOR) | Passenger can view/cancel **only own** bookings and notifications; Admin is exempt; Operator is scoped to assigned trains |
| Operator assignment | Admin assigns trains to operators; backend verifies assignment on every operator request |
| Password reset | Admin-only; no self-service forgot-password or email verification in MVP |

---

## 8. Train management

Admin can create, view, update and delete (deactivate) trains and assign/reassign operators.

- Train number is unique.
- Train has status Active/Inactive; inactive trains are excluded from search.
- Operators can only **view** trains assigned to them (read-only).

---

## 9. Station and route management

Admin can create, update and delete (deactivate) stations and routes.

- Station code is unique; only Active stations appear in search dropdowns.
- A route belongs to **one train**, defines origin and destination stations, supports intermediate stops, and maintains cumulative distance from origin.
- Each stop has sequence, arrival/departure times and stop duration; sequence must be increasing and stations unique within a route.
- Route must contain at least two stops.

---

## 10. Schedule management

Admin can create, update and delete schedules, assign trains to schedules, set journey date and departure/arrival times, and manage status.

- Schedule status: Scheduled / Delayed / Cancelled / Completed.
- The route must belong to the assigned train.
- Only Scheduled and Delayed schedules are searchable/bookable.
- Cancelling a schedule cancels its bookings, releases seats, issues full test refunds and notifies passengers.
- Operators may set **only** the Delayed status on schedules of their assigned trains (FR-020).

---

## 11. Coach and seat management

- Admin adds and manages coaches and defines coach types/classes: Shovon, Shovon Chair, First Class, AC.
- Admin generates and manages seats for each coach.
- Seat layout is stored per train; **availability is tracked per schedule** so a seat booked on one schedule stays available on another.
- A class can be booked only if the train has both a coach layout and a fare rate for that class.
- Fare = `round(journey distance × ratePerKm)` per passenger, in BDT; no fees or surcharges.
- Seat states shown in the UI: Available, Selected, Held, Booked. Adjacency is preferred but not guaranteed.

---

## 12. Booking system

### 12.1 Complete workflow

```
Passenger Login
  → Search Train
  → Select Train
  → Select Seats
  → Hold Seats for 10 Minutes
  → Enter Passenger Information
  → Review Booking
  → Stripe Payment
  → Verify Payment Webhook
  → Confirm Booking
  → Generate PNR
  → Generate E-Ticket
  → Send Notification
```

### 12.2 Booking rules

- One-way trips only; 1–6 passengers; number of seats must equal passenger count.
- Passenger details: full name, age and gender required; phone optional; contact email = account email; **no national ID/passport**.
- Mandatory review screen before payment; direct checkout URLs are rejected.
- "Confirm & Pay" creates a `Pending Payment` booking and seats hold **transactionally**, plus a `Pending` payment record.
- Booking status flow: `Pending Payment → Confirmed | Expired | Cancelled`.
- Payment status flow: `Pending → Successful | Failed | Refunded`. **"Refunded" is never a booking status.**
- Unique PNR (example format `BK-8F3K2`) is generated on confirmation only.

### 12.3 Seat holding requirements

| Requirement | Implementation expectation |
|---|---|
| Hold duration | 10 minutes, with a visible countdown in the UI |
| Exclusivity | Other passengers cannot book held seats |
| Expiry | Expired holds are released automatically using a **MongoDB TTL index** on `expiresAt`; expiry is also verified at booking time |
| Late payment | Payment after expiry never confirms a booking |
| Duplicate prevention | One active hold or confirmed booking per `(schedule, seat)`, enforced with unique indexes and atomic operations |
| Concurrency | Use MongoDB transactions where supported; concurrent attempts must produce exactly one winner |
| Recovery | Failed/abandoned payments release seats; no "zombie" holds remain |

> Existing decision (NFR-017/FR-035) describes periodic backend cleanup with an exact cadence still open. The stakeholder brief asks specifically for TTL indexes; use TTL as the cleanup mechanism and keep periodic verification as a fallback while the cadence is decided.

---

## 13. Payment requirements

- Stripe **Test Mode only** — test keys from environment variables, no real money, standard test card.
- Create a hosted Checkout Session from the server; the amount is computed server-side, never trusted from the client.
- Verify the webhook with the **Stripe signature** using the raw request body; no cookie auth on the webhook route.
- Confirm the booking **only** after the verified `checkout.session.completed` webhook. **Never** confirm because the user returned to the success URL.
- Webhook handling must be **idempotent** (duplicate events ignored) and work on Vercel's public HTTPS endpoint.
- Store payment records: booking ID, session ID, amount, currency, method, status and timestamps.
- Handle failed payments, cancellations and expiries: release seats, mark payment Failed or booking Expired, and notify.
- Support cancellation refunds via Stripe Test Mode and track refund status.
- Currency: BDT if supported by Stripe Test Mode, otherwise a supported test currency — **open item**.

---

## 14. E-ticket requirements

Available only for **Confirmed** bookings. The e-ticket must contain:

| Field | Field | Field |
|---|---|---|
| Railway logo | Passenger name | PNR |
| Train name and number | Origin and destination | Journey date |
| Departure time | Coach number | Seat number |
| Fare | Payment status | QR code |

Also show booking contact email and issue timestamp. Provide print / Save-as-PDF styling (light theme print, hide navigation and buttons).

---

## 15. Cancellation and refund

| Actor | Rule |
|---|---|
| Passenger | Cancel **own confirmed** booking up to **2 hours before departure**; later attempts return `409 CANCELLATION_WINDOW_CLOSED` |
| Admin | Cancel any booking; not bound by the 2-hour rule; must state reason |
| Operator | **Cannot** cancel bookings (403) |

- Whole-booking cancellation only — no partial/per-seat cancellation.
- Apply cancellation policy: MVP policy = **full refund in Stripe Test Mode, no fee or deduction**.
- Cancel booking → `Cancelled`; release seats immediately; payment → `Refunded` (or a clearly recorded refund state if Stripe refund is not feasible in the demo); notify passenger.
- If an Admin cancels a schedule, all bookings on it are cancelled with full test refunds and notifications.
- Note from the existing use cases: full Stripe test refund is the goal; "refund recorded if infeasible" is the documented fallback.

---

## 16. Notification system

Delivery channel in MVP: **in-app only** (bell icon with unread count + Notifications page, newest first; clicking marks read and follows its link). **No email/SMS/push** in MVP.

### 16.1 Confirmed MVP events (FR-060, exactly five)

| # | Event | Audience |
|---|---|---|
| 1 | Booking confirmed | Passenger |
| 2 | Payment failed | Passenger |
| 3 | Ticket cancelled + refund processed/recorded | Passenger |
| 4 | Schedule cancelled by Admin (auto-cancelled bookings) | Passenger |
| 5 | Schedule marked Delayed by Operator | Passengers on that schedule |

Operator read-only notifications (new train assignment, schedule updates, operational updates) and Admin notifications (new user registration, booking activities, payment activities, refund requests) are in the stakeholder brief. **Difference:** these are **not** producers in the FR-060 five-event baseline. They are recorded as optional future events (Section 3.2); if approved, add them to the notification service without changing the in-app-only delivery rule. Journey reminder, train cancelled (as a separate event beyond schedule cancellation) and other event types are likewise optional/future.

---

## 17. API requirements

### 17.1 Conventions

- Base prefix: **`/api/v1`** (dev `http://localhost:<PORT>/api/v1`, prod `https://<backend-app>.vercel.app/api/v1`).
- Segments: `/public/*` (guest), `/auth/*`, `/me/*` (own data), `/operator/*`, `/admin/*`, `/webhooks/*`.
- Auth transport: `Cookie: access_token=<JWT>` (HTTP-only; never localStorage). Webhook uses Stripe signature instead.
- Success envelope: `{ "success": true, "data": { … }, "meta": { … } }`.
- Error envelope: `{ "success": false, "error": { "code": "STABLE_CODE", "message": "friendly text", "details": [...] } }`.
- Status codes: 200/201 success, 400 validation, 401 unauthenticated, 403 forbidden/role/IDOR, 404 not found or hidden, 409 business conflict, 429 rate limit, 500 generic, 502/503 upstream failure.
- Money: integer BDT (৳), computed server-side; no fees field (UI may state "Fees: ৳0").
- Referenced entities are deactivated with `PATCH … { status: "Inactive" }`; the only true DELETE is `/me/holds/:id`.

### 17.2 Authentication

| Method | Endpoint | Auth | Allowed roles | Purpose |
|---|---|---|---|---|
| POST | `/api/v1/auth/register` | Public | Guest | Register as Passenger; sets JWT cookie |
| POST | `/api/v1/auth/login` | Public | Guest | Login; rate-limited; returns role/name |
| POST | `/api/v1/auth/logout` | Any authenticated | All | Clear JWT cookie |

### 17.3 Admin — users, operators, trains, stations

| Method | Endpoint | Auth | Allowed roles | Purpose |
|---|---|---|---|---|
| GET | `/api/v1/admin/users` | Yes | Admin | List users (query `q`, `role`) |
| POST | `/api/v1/admin/users` | Yes | Admin | Create user (including Operator/Admin) |
| PATCH | `/api/v1/admin/users/:id` | Yes | Admin | Edit, change role, deactivate |
| POST | `/api/v1/admin/users/:id/reset-password` | Yes | Admin | Reset a user's password |
| POST | `/api/v1/admin/trains/:id/operator` | Yes | Admin | Assign/reassign operator |
| GET | `/api/v1/admin/trains` | Yes | Admin | List trains |
| POST | `/api/v1/admin/trains` | Yes | Admin | Create train (unique number) |
| PATCH | `/api/v1/admin/trains/:id` | Yes | Admin | Edit/deactivate train |
| GET | `/api/v1/admin/stations` | Yes | Admin | List stations |
| POST | `/api/v1/admin/stations` | Yes | Admin | Create station (unique code) |
| PATCH | `/api/v1/admin/stations/:id` | Yes | Admin | Edit/deactivate station |

### 17.4 Admin — routes, schedules, coaches, seats, fares

| Method | Endpoint | Auth | Allowed roles | Purpose |
|---|---|---|---|---|
| GET | `/api/v1/admin/routes` | Yes | Admin | List routes (query `trainId`) |
| POST | `/api/v1/admin/routes` | Yes | Admin | Create route with ordered stops |
| PATCH | `/api/v1/admin/routes/:id` | Yes | Admin | Edit/deactivate route |
| GET | `/api/v1/admin/schedules` | Yes | Admin | List schedules |
| POST | `/api/v1/admin/schedules` | Yes | Admin | Create schedule |
| PATCH | `/api/v1/admin/schedules/:id` | Yes | Admin | Edit schedule |
| POST | `/api/v1/admin/schedules/:id/cancel` | Yes | Admin | Cancel schedule + cascade |
| GET | `/api/v1/admin/trains/:id/coaches` | Yes | Admin | View coach/seat layout |
| POST | `/api/v1/admin/trains/:id/coaches` | Yes | Admin | Add coaches/seats |
| PATCH | `/api/v1/admin/trains/:id/coaches/:coachId` | Yes | Admin | Edit layout |
| GET | `/api/v1/admin/fare-rates` | Yes | Admin | List (train, class) rates |
| POST | `/api/v1/admin/fare-rates` | Yes | Admin | Create rate (unique train+class) |
| PATCH | `/api/v1/admin/fare-rates/:id` | Yes | Admin | Update rate (future bookings only) |

### 17.5 Admin — bookings, payments, refunds, statistics

| Method | Endpoint | Auth | Allowed roles | Purpose |
|---|---|---|---|---|
| GET | `/api/v1/admin/bookings` | Yes | Admin | Search all bookings |
| GET | `/api/v1/admin/bookings/:id` | Yes | Admin | Booking detail |
| POST | `/api/v1/admin/bookings/:id/cancel` | Yes | Admin | Cancel any booking + full test refund |
| GET | `/api/v1/admin/stats` | Yes | Admin | Five KPI numbers (no charts) |
| GET | `/api/v1/admin/payments` | Optional/future | Admin | Payment activity view (brief) |
| GET | `/api/v1/admin/refunds` | Optional/future | Admin | Refund status view (brief) |

> Refunds in the MVP happen **through the cancel endpoints**; the two standalone list endpoints above are recorded from the brief as future/admin-view enhancements, not invented business flows.

### 17.6 Public — catalog and search

| Method | Endpoint | Auth | Allowed roles | Purpose |
|---|---|---|---|---|
| GET | `/api/v1/public/stations` | Public | Guest + all | Active stations for dropdowns |
| GET | `/api/v1/public/search/trains` | Public | Guest + all | Search trains (from, to, date, passengers + filters) |

### 17.7 Passenger — holds, bookings, tickets, notifications

| Method | Endpoint | Auth | Allowed roles | Purpose |
|---|---|---|---|---|
| GET | `/api/v1/me/schedules/:id/seats` | Yes | Passenger | Seat map with states |
| POST | `/api/v1/me/holds` | Yes | Passenger | Hold exact number of seats (10 min) |
| DELETE | `/api/v1/me/holds/:id` | Yes | Passenger | Release own hold |
| POST | `/api/v1/me/bookings` | Yes | Passenger | Create booking in Pending Payment |
| POST | `/api/v1/me/bookings/:id/pay` | Yes | Passenger | Create Stripe Checkout Session |
| GET | `/api/v1/me/bookings` | Yes | Passenger | Own booking history |
| GET | `/api/v1/me/bookings/:id` | Yes | Passenger | Own booking detail |
| GET | `/api/v1/me/bookings/:id/ticket` | Yes | Passenger | E-ticket data (Confirmed only) |
| POST | `/api/v1/me/bookings/:id/cancel` | Yes | Passenger | Cancel own booking (≥2 h rule) |
| GET | `/api/v1/me/notifications` | Yes | All roles | Own notifications, newest first |
| PATCH | `/api/v1/me/notifications/:id/read` | Yes | All roles | Mark read |

### 17.8 Operator

| Method | Endpoint | Auth | Allowed roles | Purpose |
|---|---|---|---|---|
| GET | `/api/v1/operator/trains` | Yes | Operator | Assigned trains only |
| GET | `/api/v1/operator/routes` | Yes | Operator | Routes of assigned trains |
| GET | `/api/v1/operator/schedules` | Yes | Operator | Schedules of assigned trains |
| PATCH | `/api/v1/operator/schedules/:id/status` | Yes | Operator | Set **Delayed** only; assigned schedules only |
| GET | `/api/v1/operator/bookings` | Yes | Operator | Bookings on assigned trains |
| GET | `/api/v1/operator/schedules/:id/seats` | Yes | Operator | Seat availability (read-only) |

### 17.9 Webhook

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/v1/webhooks/stripe` | Stripe signature (raw body, no cookie) | Idempotently handle `checkout.session.completed`: verify payment → confirm booking, assign seats, generate PNR, notify |

> Count note: `docs/planning/06` states 52 endpoints but enumerates 51. This document lists only endpoints that are actually described; no missing endpoint was invented.

---

## 18. Security requirements

| Requirement | Expectation |
|---|---|
| JWT verification | Every protected endpoint validates the HTTP-only cookie |
| Password hashing | Strong salted one-way hash; plain passwords never stored, logged or returned |
| RBAC | Backend-enforced for all roles; hiding UI elements is not access control |
| Input validation | All inputs validated on the server as well as the client |
| Centralized errors | Consistent JSON errors; no stack traces or secrets exposed |
| CORS | `CLIENT_URL` defines the allowed frontend origin |
| Rate limiting | At least on login (429) |
| Environment variables | Secrets only in `.env` (git-ignored); commit `.env.example` with placeholders |
| MongoDB indexes | Unique constraints for email, station code, train number, (train, class) rate, seat exclusivity |
| Webhook signature | Verify `Stripe-Signature` with raw body; reject invalid signatures with no state change |
| Operator assignment | Backend checks `train.operatorId` on every operator request |
| Double-booking prevention | Unique index + atomic operations + transaction; zero duplicates under concurrency |
| HTTPS | Production uses Vercel TLS; Atlas access strategy still open |

---

## 19. UI/UX requirements

### 19.1 Premium theme colors (existing variables)

| Token | Hex | Use |
|---|---|---|
| Midnight Navy | `#101C2C` | Primary dark background / navbar |
| Deep Navy | `#172A40` | Dark surfaces |
| Royal Blue | `#244B70` | Accents / focus |
| Champagne Gold | `#D6B477` | Highlights, active nav item, primary CTA |
| Warm Ivory | `#F8F6F1` | Light background |
| White | `#FFFFFF` | Surfaces |
| Main Text | `#263445` | Light-theme text |
| Muted | `#788493` | Secondary text |

### 19.2 Cross-cutting UI rules

- **Light and Dark mode** via the existing `next-themes` provider and a single header toggle; persist the choice; keep the hero background consistent in both themes; adjust overlays for readability.
- Responsive desktop, tablet and mobile (360–1440 px); no page-level horizontal overflow; mobile navbar uses shadcn `Sheet`.
- Reusable components only where they are genuinely shared (Navbar, Footer, buttons, cards, badges, dialogs, etc. from shadcn/ui).
- Every async action has a loading state; lists have skeleton loaders and empty states; failures have clear error states; transient success uses toasts; destructive actions use confirmation dialogs.
- Accessible forms and tables: labels, keyboard operation, focus states, status expressed with icon + text (not color alone), AA contrast in both themes.
- Status vocabulary: Booking = Pending Payment / Confirmed / Cancelled / Expired; Payment = Pending / Successful / Failed / Refunded; Schedule = Scheduled / Delayed / Cancelled / Completed.
- Money is integer BDT (৳); PNR uses a monospace style; the client never computes fares itself.

> Note: `docs/planning/07` proposes a different blue/gray token palette and Inter font; the premium Navy/Gold palette above and the current Geist font in `client/` are the implemented direction. This difference is recorded in Section 23.

---

## 20. Testing requirements

### 20.1 Frontend

- Form validation (From ≠ To, no past date, ≤6 passengers).
- Navbar active state and theme persistence in both modes.
- Mobile Sheet opens, contains all links/toggle/Login, and closes on link click.
- Loading, skeleton, empty, error and success states for search and dashboards.
- Seat map selection limit and countdown/expired behavior; keyboard accessibility.
- Responsive checks at 360, 768 and 1440 px; no horizontal overflow.

### 20.2 Backend / integration

| Test case | Expected result |
|---|---|
| Registration and login | Password hashed; JWT cookie set; role returned |
| Role permissions | Passenger/Operator/Admin allowed only their endpoints; wrong role → 403; no token → 401 |
| Ownership | Passenger cannot open/cancel another user's booking (403/404) |
| Train search | Direct trains in route order only; validation errors → 400; fare computed server-side |
| Seat availability | Held and booked seats unavailable; availability isolated per schedule |
| Seat hold expiration | TTL/expiry releases seats; late payment cannot confirm |
| Concurrent bookings | Exactly one of two competing holds/bookings succeeds (409 for loser) |
| Double booking prevention | Unique index blocks a second active hold/confirmed seat |
| Payment webhook verification | Invalid signature → no state change; duplicate event → no second confirmation/refund |
| Booking confirmation | Only verified webhook confirms; success redirect alone never confirms; PNR generated once |
| Cancellation | ≥2 h rule enforced for passengers; admin bypass; seats released; refund recorded |
| Refund processing | Payment status becomes Refunded (or documented equivalent); notification sent |
| Schedule cancellation | Cascades to bookings, seats, refunds and notifications |

---

## 21. Deployment requirements

| Item | Target |
|---|---|
| Frontend | Vercel (build from `client/`) |
| Backend | Vercel (Express app; adapter shape still to confirm) |
| Database | MongoDB Atlas |
| Payment | Stripe Test Mode keys and webhook endpoint on public HTTPS |
| Repository | Single GitHub monorepo (`client/`, `server/`, `docs/`) |

**Environment variables** (documented in each app's `.env.example`; real `.env` files are git-ignored and never committed):

| Variable | Purpose |
|---|---|
| `NODE_ENV` | development / production |
| `PORT` | Backend port (default 4000) |
| `CLIENT_URL` | Frontend origin for CORS and cookies |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET`, `JWT_EXPIRES_IN` | JWT signing and expiry |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Stripe Test Mode and webhook verification |

---

## 22. Development phases and dependencies

Each phase depends on the ones before it. "Depends on" lists the minimum prerequisite, not every earlier phase.

| # | Phase | Depends on | Main deliverable |
|---|---|---|---|
| 1 | Project Setup and Architecture | — | Monorepo, client/server configs, docs, env templates |
| 2 | Database Connection and Models | 1 | Atlas connection, collections, indexes, typed model access |
| 3 | Authentication and Authorization | 1, 2 | Register/login/logout, JWT cookie, RBAC middleware, ownership checks |
| 4 | Navbar, Footer and Home Page | 1, 3 | Responsive layout, theme toggle, premium hero and home sections |
| 5 | Train, Station and Route Management | 2, 3 | Admin CRUD, operator assignment, ordered stops |
| 6 | Schedule Management | 5 | Schedule CRUD, status rules, cancellation cascade hooks |
| 7 | Train Search and Results | 5, 6 | Public search API and UI, validation, filters/sorting |
| 8 | Coach and Seat Management | 5 | Coach/seat layout, classes, fare rates, per-schedule availability |
| 9 | Seat Hold System | 3, 7, 8 | 10-minute holds, TTL cleanup, atomic/transactional exclusivity |
| 10 | Booking System | 9 | Passenger details, review, Pending Payment booking, status flow |
| 11 | Stripe Payment | 10 | Checkout Session, webhook signature + idempotency, failure handling |
| 12 | PNR and E-Ticket | 11 | Unique PNR on confirmation, printable e-ticket with QR code |
| 13 | Cancellation and Refund | 11, 12 | 2 h rule, admin cancel, seat release, refund states, notification |
| 14 | Passenger Dashboard | 3, 10–13 | Overview, bookings, tickets, notifications, profile/settings |
| 15 | Operator Dashboard | 3, 5, 6 | Assigned trains/schedules/bookings/seats, Mark as Delayed |
| 16 | Admin Dashboard | 3, 5–13 | Management screens, all bookings, payments/refunds view, KPI cards |
| 17 | Notification System | 10, 11, 13, 15 | Five in-app events, bell + notifications page |
| 18 | Testing and Bug Fixing | 4–17 | Frontend/backend tests from Section 20, fixes |
| 19 | Deployment | 18 | Vercel apps, Atlas, Stripe webhook, final verification |

> Phase 4 can proceed in parallel with backend phases 5–13 after auth contracts are agreed, but it must not rely on invented API shapes.

---

## 23. Confirmed decisions and differences from existing documents

| Topic | Existing confirmed decision | Stakeholder brief / new request | Resolution in this document |
|---|---|---|---|
| Database driver | `server/README.md`: native `mongodb`, **no Mongoose** | Native driver required | Keep native driver; Mongoose forbidden |
| Backend language | `06` says JavaScript; `server/README.md` and code say TypeScript NodeNext | TypeScript required | **TypeScript wins**; `06` wording is stale |
| API prefix | `06` + server routes use `/api/v1`; `03`/`04` silent | `/api/v1` required | Keep `/api/v1` as confirmed |
| Repo layout | One monorepo (`client/`, `server/`, `docs/`), NFR-028 | Same | Confirmed |
| JWT transport | HTTP-only cookie (FR-002, NFR-002, doc 06) | "JWT Authentication" (transport unspecified) | Keep HTTP-only cookie, not localStorage/bearer |
| Registration role | Default Passenger; Admin creates Operator/Admin (FR-001/008/009) | Same | Confirmed |
| Search date range | No past dates **and max 30 days** (FR-026) | No past dates | Keep both; 30-day cap is an extra confirmed constraint |
| Seat hold cleanup | Periodic backend cleanup, cadence TBD (FR-035) | **TTL index** for cleanup | Use TTL index; keep periodic verification as fallback |
| Notifications | Exactly five in-app events, no email/SMS/push (FR-060/061) | Longer event list (registration, payment activities, refunds, reminders, schedule changed, train cancelled) | Keep five as MVP; extras recorded as optional/future (Section 16) |
| Dashboards | Operator read-only + Delayed; Admin KPI cards, no charts | Adds Settings/Payments/Refunds/Notifications sections | Keep as read-only views in MVP; dedicated screens optional |
| Collections | Entity model described; no fixed 11-collection list; `fareRates` and embedded passengers exist | Eleven named collections | Adopt the eleven core names; retain `fareRates` and embedded passengers as supporting data |
| Framer Motion | Not installed in `client/package.json` | Listed in frontend stack | Record as requested; add only when needed, not an MVP blocker |
| Font | Doc 07 suggests Inter (or system); `client/` actually uses Geist | No font specified | Keep existing Geist; doc 07 font note is stale |
| Refund fallback | UC-07 allows "record refund if infeasible" | Process Stripe refund | Full Stripe Test Mode refund is the goal; documented fallback retained |
| Cancellation window | 2 h for passengers; admin not bound; operator forbidden (FR-052/053) | No window specified | Keep existing rules |
| Approval status | Docs 06/07 "Draft — awaiting approval"; server README calls them "Approved planning documents" | — | Treat `03`–`07` as working baseline; final approval still to be recorded |
| Endpoint count | Doc 06 says 52 but lists 51 | Full endpoint list requested | List only described endpoints; no invented endpoint |

---

## 24. Open items to confirm

| # | Item | Why it matters |
|---|---|---|
| 1 | JWT expiry duration (`JWT_EXPIRES_IN`) | Affects session behavior and tests |
| 2 | Hold-cleanup verification cadence | TTL handles expiry; periodic verification schedule is undecided |
| 3 | Stripe currency (BDT vs supported fallback) | Affects fare display and payment records |
| 4 | Express-on-Vercel deployment adapter | Confirms production topology |
| 5 | MongoDB Atlas IP allow-list strategy | Production connectivity |
| 6 | Gender option values, age limits, time format/timezone | Form validation and display consistency |
| 7 | Acceptance of the extra (non-FR-060) notification events | Decides whether Section 16 optional events move into MVP |
| 8 | Approval status of planning docs 01–07 | Clarifies which snapshot is authoritative for grading/demo |
| 9 | Whether standalone Admin Payments/Refunds/Settings screens are required for MVP | Affects Phase 16 scope |
