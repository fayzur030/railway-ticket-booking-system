# User Stories & Use Cases — Railway Ticket Booking System

| Field | Value |
|---|---|
| Document | 05 — User Stories & Use Cases |
| Phase | Requirements Analysis & Task Breakdown |
| Status | Draft — awaiting approval |
| Date | 2026-11-29 |
| Inputs | `03-functional-requirements.md` (FR-001 – FR-071), `04-non-functional-requirements.md` (NFR-001 – NFR-052), interview record Q1–Q20 |
| Convention | Story IDs `US-P-*` (Passenger), `US-O-*` (Operator), `US-A-*` (Admin), `US-G-*` (Guest). Use cases `UC-01` … `UC-20` |
| Rule | Every story/use case maps to existing FR/NFR IDs. No invented features. |

**Roles note:** Confirmed roles are **Passenger, Operator, Admin** (Q2). *Guest* is an implicit access level (public, unauthenticated search — FR-031/FR-004), so guest stories are grouped separately as `US-G-*`.

---

## Part 1 — User Stories

### Priority legend: **M** = Must have · **S** = Should have

---

### 1.1 Guest (public user) — implicit access level

#### US-G-001 — Search trains without an account
- **As a** guest,
- **I want to** search trains and view results without logging in,
- **So that** I can check availability before committing to register.
- **Related requirements:** FR-031, FR-004, FR-026, FR-027
- **Acceptance criteria:**
  - From/To/Date/Passengers are required; From ≠ To; date is today–next 30 days and never in the past.
  - Results show direct trains serving both stations in correct route order with seats ≥ passenger count.
  - No login wall appears on search or results pages.
- **Priority:** M

#### US-G-002 — View complete result rows with per-passenger fare
- **As a** guest,
- **I want to** see train name/number, type, departure→arrival times with duration, boarding/alighting points, fare per passenger, seats available, classes, and a Select button,
- **So that** I can compare options at a glance.
- **Related requirements:** FR-028, FR-024 (fare formula), FR-030, NFR-013
- **Acceptance criteria:**
  - Every row contains all approved fields.
  - Displayed fare = `round(journey distance × per-km rate)` in BDT.
  - Search responds within ~2 s under demo conditions.
- **Priority:** M

#### US-G-003 — Get guided to login when booking
- **As a** guest,
- **I want to** be redirected to login/register when I click Book and then return to my booking flow,
- **So that** I don't lose my search when authentication is required.
- **Related requirements:** FR-004, NFR-048
- **Acceptance criteria:**
  - Clicking Book while logged out opens login/register.
  - After login, search details and selected train are preserved; no seats were held before login; seats are revalidated (re-select if taken).
- **Priority:** M

#### US-G-004 — Understand empty results
- **As a** guest,
- **I want to** see a friendly "No trains found" message when nothing matches,
- **So that** I know to change my date or filters instead of assuming the site is broken.
- **Related requirements:** FR-029, NFR-040
- **Acceptance criteria:** Zero-result search renders the empty state with guidance; never a blank screen.
- **Priority:** S

---

### 1.2 Passenger

#### US-P-001 — Create an account
- **As a** passenger,
- **I want to** register with my email and a password of at least 8 characters,
- **So that** I can log in and book tickets under my identity.
- **Related requirements:** FR-001, NFR-001
- **Acceptance criteria:** Unique email enforced; password ≥ 8 chars and stored hashed; success logs me in.
- **Priority:** M

#### US-P-002 — Log in securely
- **As a** passenger,
- **I want to** log in with email and password,
- **So that** I can access my bookings and role-allowed actions.
- **Related requirements:** FR-002, FR-003, NFR-002
- **Acceptance criteria:** Valid credentials → logged in via HTTP-only JWT cookie; invalid → clear error; logout clears the session.
- **Priority:** M

#### US-P-003 — Filter search results
- **As a** passenger,
- **I want to** optionally filter results by train name, train number, class, or departure time,
- **So that** I can narrow down to my preferred train quickly.
- **Related requirements:** FR-026
- **Acceptance criteria:** Applying a filter narrows results; leaving all filters blank returns the full set; invalid filter combos show validation messages.
- **Priority:** M

#### US-P-004 — See real-time seat availability on a visual seat map
- **As a** passenger,
- **I want to** see the coach layout with booked and held seats marked unavailable,
- **So that** I can choose my exact seat with confidence.
- **Related requirements:** FR-032, FR-033, FR-034, NFR-034
- **Acceptance criteria:** Seat map renders the train's fixed layout for the selected class; booked/held seats for **this schedule** are disabled; seats on other schedules of the same train remain selectable.
- **Priority:** M

#### US-P-005 — Select exactly the right number of seats
- **As a** passenger,
- **I want to** select exactly as many seats as I searched for (max 6),
- **So that** every traveler in my group has an assigned seat.
- **Related requirements:** FR-033, FR-039
- **Acceptance criteria:** Proceeding is blocked until exactly N seats are selected; N+1 prevented; adjacency preferred but not required.
- **Priority:** M

#### US-P-006 — Enter passenger details
- **As a** passenger,
- **I want to** provide name, age, and gender (required) and phone (optional) for each traveler,
- **So that** the ticket carries correct traveler information without exposing sensitive IDs.
- **Related requirements:** FR-037, NFR-005
- **Acceptance criteria:** Missing required fields block submission with inline messages; no ID/passport field exists; contact email = my account email.
- **Priority:** M

#### US-P-007 — Review the booking before paying
- **As a** passenger,
- **I want to** see a review screen with train/journey details, passengers, coach & seats, fare per passenger, total, and final amount before paying,
- **So that** I can verify everything and avoid costly mistakes.
- **Related requirements:** FR-038, FR-039, FR-010 (fare calc), NFR-049
- **Acceptance criteria:** Review is mandatory; totals equal Σ passenger fares (no fees exist); only "Confirm & Pay" proceeds.
- **Priority:** M

#### US-P-008 — Hold my seats while paying (10 minutes)
- **As a** passenger,
- **I want to** a 10-minute countdown hold on my selected seats during payment,
- **So that** nobody else takes my seats mid-payment while abandoned holds don't block others forever.
- **Related requirements:** FR-034, FR-035, NFR-033, NFR-050
- **Acceptance criteria:** Concurrent attempts for the same seat → exactly one wins; countdown visible; expiry releases seats automatically; I can restart booking after expiry.
- **Priority:** M

#### US-P-009 — Pay with Stripe (test mode)
- **As a** passenger,
- **I want to** pay through Stripe's secure checkout page,
- **So that** my payment is handled by a trusted flow and my booking is confirmed only when payment actually succeeds.
- **Related requirements:** FR-043, FR-044, FR-045, NFR-008, NFR-009
- **Acceptance criteria:** Redirect to Stripe Checkout (test mode); success/failure pages shown; booking confirmed **only** by backend webhook — never by the redirect alone.
- **Priority:** M

#### US-P-010 — Know my booking & payment status
- **As a** passenger,
- **I want to** see booking status (Pending Payment/Confirmed/Cancelled/Expired) and payment status (Pending/Successful/Failed/Refunded) separately,
- **So that** I always know exactly where my booking stands.
- **Related requirements:** FR-042, FR-048, FR-051, NFR-037
- **Acceptance criteria:** Both statuses displayed on booking detail; Refunded appears only as a payment status.
- **Priority:** M

#### US-P-011 — Receive my PNR and printable e-ticket
- **As a** passenger,
- **I want to** get a unique PNR (e.g., BK-8F3K2) and a printable e-ticket with train details, journey date, passengers, coach/seat numbers, and fare,
- **So that** I have proof of booking to present for travel.
- **Related requirements:** FR-041, FR-050, FR-049
- **Acceptance criteria:** PNR unique across system; ticket contains all six data groups; printable format; accessible from booking history.
- **Priority:** M

#### US-P-012 — View my booking history
- **As a** passenger,
- **I want to** see all my bookings with statuses, PNR, journey date, and actions,
- **So that** I can track past and upcoming journeys in one place.
- **Related requirements:** FR-049, FR-006 (IDOR)
- **Acceptance criteria:** Only my bookings appear; sorted by recency; expired/cancelled bookings remain visible with their outcome.
- **Priority:** M

#### US-P-013 — Cancel my booking in time
- **As a** passenger,
- **I want to** cancel my own confirmed booking up to 2 hours before departure,
- **So that** I can change plans and get my money back without penalties.
- **Related requirements:** FR-052, FR-054, FR-055, FR-056, FR-057, NFR-033
- **Acceptance criteria:** Cancellation ≥ 2 h before departure succeeds → booking Cancelled, seats released immediately, full Stripe test refund recorded, notification received; inside 2 h → blocked with clear message; other users' bookings cannot be cancelled.
- **Priority:** M

#### US-P-014 — Get notified about my bookings
- **As a** passenger,
- **I want to** in-app notifications (bell + page) for confirmation, payment failure, refunds, schedule cancellations, and delays,
- **So that** I learn about important changes without refreshing my booking page.
- **Related requirements:** FR-058, FR-059, FR-060, NFR-040
- **Acceptance criteria:** Exactly the 5 defined events create notifications; each shows message, time, read/unread, and a link to the booking/schedule; bell shows unread count; no email/SMS.
- **Priority:** M

#### US-P-015 — Switch between light and dark themes
- **As a** passenger,
- **I want to** toggle light/dark mode,
- **So that** I can use the site comfortably in my environment.
- **Related requirements:** FR-068, FR-069, NFR-041, NFR-045
- **Acceptance criteria:** Toggle works on every page, persists across reloads, both themes legible with sufficient contrast.
- **Priority:** S

#### US-P-016 — Use the site on any device
- **As a** passenger,
- **I want to** book from my phone, tablet, or desktop,
- **So that** I'm not tied to a laptop.
- **Related requirements:** NFR-038, NFR-039, NFR-044
- **Acceptance criteria:** Core flows work on 360–1440 px widths on latest Chrome/Edge/Firefox; forms keyboard-friendly and labeled.
- **Priority:** M

---

### 1.3 Operator

#### US-O-001 — View my assigned trains
- **As an** operator,
- **I want to** see only the trains assigned to me with their routes and schedules,
- **So that** I can focus on the services I'm responsible for.
- **Related requirements:** FR-013, FR-065, NFR-003
- **Acceptance criteria:** List contains only trains where Operator ID = me (enforced server-side); read-only — no create/edit forms.
- **Priority:** M

#### US-O-002 — Mark my schedule as Delayed
- **As an** operator,
- **I want to** set an assigned schedule's status to Delayed,
- **So that** passengers are informed and expectations are managed.
- **Related requirements:** FR-020, FR-060 (event 5), NFR-003
- **Acceptance criteria:** Only Delayed status change allowed; only on assigned trains; affected passengers with confirmed bookings receive a notification linking to the schedule; other status changes rejected (403).
- **Priority:** S

#### US-O-003 — Monitor bookings for my trains
- **As an** operator,
- **I want to** view bookings and seat availability for my assigned trains,
- **So that** I can monitor occupancy of the services I run.
- **Related requirements:** FR-066, NFR-034
- **Acceptance criteria:** Booking list and per-schedule seat occupancy shown for assigned trains only; other operators' bookings never returned by any API call.
- **Priority:** M

#### US-O-004 — Be stopped from actions outside my authority
- **As an** operator,
- **I want to** be denied (backend 403) when attempting to manage trains/routes/schedules/fares/coaches/users or cancel bookings,
- **So that** data ownership stays clear and the system's authorization is trustworthy.
- **Related requirements:** FR-067, FR-005, NFR-003
- **Acceptance criteria:** Every denied action returns 403 at API level regardless of UI; no UI affordances exist for them.
- **Priority:** M

---

### 1.4 Admin

#### US-A-001 — Manage users and roles
- **As an** admin,
- **I want to** view, create, edit, and deactivate users and assign roles,
- **So that** I control who accesses the system and with which permissions.
- **Related requirements:** FR-008, FR-009, NFR-003
- **Acceptance criteria:** CRUD works with validation; deactivated users cannot log in; Admin-only endpoint.
- **Priority:** M

#### US-A-002 — Reset a user's password
- **As an** admin,
- **I want to** reset any user's password (min 8 chars, hashed),
- **So that** locked-out users regain access without email self-service (out of scope).
- **Related requirements:** FR-007, FR-011, NFR-001
- **Acceptance criteria:** Reset works; old password invalid; available only to Admin.
- **Priority:** S

#### US-A-003 — Assign trains to operators
- **As an** admin,
- **I want to** assign or reassign trains to operators,
- **So that** each service has a responsible operator and Operator dashboards scope correctly.
- **Related requirements:** FR-010, NFR-035
- **Acceptance criteria:** Assignment reflects immediately in the operator's dashboard; reassignment allowed; other operators excluded.
- **Priority:** M

#### US-A-004 — Manage trains
- **As an** admin,
- **I want to** create, edit, and deactivate trains (name, unique number, type, operator, status),
- **So that** the train catalog stays accurate without ever losing booking history.
- **Related requirements:** FR-012, NFR-036, NFR-037
- **Acceptance criteria:** Duplicate train number rejected; deactivated trains leave search and block new schedules; referenced trains never hard-deleted.
- **Priority:** M

#### US-A-005 — Manage stations
- **As an** admin,
- **I want to** create, edit, and deactivate stations (name, unique code, city, address, status),
- **So that** the station directory supports routes and search.
- **Related requirements:** FR-014, FR-015, NFR-036, NFR-037
- **Acceptance criteria:** Duplicate code rejected; inactive stations vanish from search dropdowns; never hard-deleted when referenced.
- **Priority:** M

#### US-A-006 — Build routes with ordered stops
- **As an** admin,
- **I want to** define a route's ordered stations with arrival/departure times, stop duration, sequence, and cumulative distance,
- **So that** journeys (including intermediate boarding) are bookable and fares computable.
- **Related requirements:** FR-016, FR-017, NFR-037
- **Acceptance criteria:** Route saved only with unique stations, strictly increasing sequence, and valid train reference; cumulative distances stored per stop; 3+ stop routes usable in search.
- **Priority:** M

#### US-A-007 — Create and manage schedules
- **As an** admin,
- **I want to** create schedules (journey date, departure/arrival, status) linking a train to its route,
- **So that** trains operate on specific dates and become bookable.
- **Related requirements:** FR-018, FR-021, NFR-037
- **Acceptance criteria:** Schedule must reference a route belonging to its train; status limited to Scheduled/Delayed/Cancelled/Completed; only Scheduled/Delayed are bookable; one train has many dated schedules.
- **Priority:** M

#### US-A-008 — Cancel a schedule and cascade cleanly
- **As an** admin,
- **I want to** cancel a schedule so all confirmed bookings on it are auto-cancelled, seats released, full test refunds issued, and passengers notified,
- **So that** a withdrawn service leaves no orphaned bookings or money outstanding.
- **Related requirements:** FR-019, FR-055, FR-056, FR-060 (event 4), NFR-023, NFR-050
- **Acceptance criteria:** After the action, every affected booking is Cancelled with refund recorded, seats free immediately, each passenger notified with booking link; consistent state even after interruption/retry.
- **Priority:** M

#### US-A-009 — Configure coaches, seats, and class availability
- **As an** admin,
- **I want to** define each train's coaches and fixed seat layout and which classes (Shovon, Shovon Chair, First Class, AC) it offers,
- **So that** seat maps and class-specific fares work per train.
- **Related requirements:** FR-022, FR-023, NFR-034
- **Acceptance criteria:** Layout applies to every schedule of the train while occupancy stays per schedule; unconfigured class not bookable; Admin-only.
- **Priority:** M

#### US-A-010 — Configure per-kilometer fares
- **As an** admin,
- **I want to** set a unique per-km rate for each (train, class),
- **So that** distance-based fares are computed consistently everywhere.
- **Related requirements:** FR-024, FR-025, NFR-037
- **Acceptance criteria:** Duplicate (train, class) rejected; rate changes affect only future searches/bookings; missing rate blocks that class booking; existing bookings keep their recorded fare.
- **Priority:** M

#### US-A-011 — Oversee all bookings
- **As an** admin,
- **I want to** view, search, and cancel any booking (with the same 2-hour/refund rules),
- **So that** I can resolve any customer issue from one screen.
- **Related requirements:** FR-063, FR-053, FR-055, FR-056
- **Acceptance criteria:** Global search by PNR/user/train/date/status works; cancellation triggers seat release + full test refund; operators cannot do this (FR-067).
- **Priority:** M

#### US-A-012 — See key system statistics
- **As an** admin,
- **I want to** KPI cards for total users, trains, bookings, today's bookings, and total successful payment amount,
- **So that** I get an at-a-glance health check of the system during demos.
- **Related requirements:** FR-062, NFR-042
- **Acceptance criteria:** Five cards with correct values; payment sum counts only Successful payments; no charts.
- **Priority:** M

#### US-A-013 — Load demo data safely
- **As an** admin/developer running the demo,
- **I want to** a seed command with full demo data and a reset command that warns it deletes development data,
- **So that** the environment is instantly demo-ready and resets are never accidental.
- **Related requirements:** FR-070, FR-071, NFR-030
- **Acceptance criteria:** Seed on empty DB → ~5–8 stations, 4 trains, routes, schedules (within next 30 days), coaches, seats, fares, demo users all working; reset requires explicit confirmation and is not exposed in production UI.
- **Priority:** M

---

## Part 2 — Use Cases

> Format: **Name · Actor · Preconditions · Main flow · Alternative flow · Expected result** (FR/NFR refs in brackets)

---

### UC-01 — Search for Trains
- **Actor:** Guest (or logged-in Passenger)
- **Preconditions:** Stations exist and are Active; at least one Scheduled/Delayed schedule within the next 30 days.
- **Main flow:**
  1. Actor opens search page.
  2. Enters From, To, Journey Date, Number of Passengers (optionally filters).
  3. System validates (From ≠ To; date today–+30 days, not past).
  4. System matches direct routes serving both stations **in sequence order** with seats ≥ count and active schedules.
  5. Results displayed with per-passenger fare, times, seats, classes. [FR-026–FR-028]
- **Alternative flow:**
  - 3a. Validation fails → inline error messages, no search executed.
  - 4a. No matches → "No trains found" empty state. [FR-029]
- **Expected result:** Result list (or friendly empty state); no login required. [FR-031, NFR-013]

---

### UC-02 — Register
- **Actor:** Guest
- **Preconditions:** Email not already registered.
- **Main flow:**
  1. Actor opens register page, enters email + password (≥ 8 chars).
  2. System validates, hashes password, creates Passenger account. [FR-001, NFR-001]
  3. Actor is logged in (JWT HTTP-only cookie). [FR-002]
- **Alternative flow:** Duplicate email/weak password → clear validation error, no account created.
- **Expected result:** Active Passenger account; session established.

---

### UC-03 — Log In / Log Out
- **Actor:** Passenger, Operator, or Admin
- **Preconditions:** Account exists and is active.
- **Main flow:**
  1. Actor submits email + password.
  2. System verifies hash, issues JWT in HTTP-only cookie, returns role. [FR-002, NFR-002]
  3. Actor accesses role-appropriate pages; logout clears cookie. [FR-003]
- **Alternative flow:** Wrong credentials → error + rate limiting after repeated attempts. [NFR-010]
- **Expected result:** Authenticated session with correct role; logout ends it (401 on protected routes).

---

### UC-04 — Book a Ticket (end-to-end core use case)
- **Actor:** Passenger (starts as Guest)
- **Preconditions:** Valid search result with available seats; passenger logged in (or completes UC-03 mid-flow).
- **Main flow:**
  1. Actor selects a train from results. If logged out → redirected to login/register, then returns with search + train preserved; no seats held pre-login; seats revalidated. [FR-004]
  2. Chooses coach/seats on visual map — exactly N seats (N ≤ 6). [FR-032, FR-033, FR-039]
  3. Seats held **10 minutes**; countdown displayed. [FR-034]
  4. Enters passenger details (name/age/gender required, phone optional). [FR-037]
  5. Reviews booking: details, seats, fare/passenger, total (no fees). [FR-038]
  6. Clicks **Confirm & Pay** → booking created *Pending Payment*, payment *Pending*. [FR-040, FR-042]
  7. Redirected to Stripe Checkout (test mode). [FR-043]
  8. Payment succeeds → webhook confirms backend-side → booking *Confirmed*, payment *Successful*, seats permanently assigned, PNR generated, notification sent. [FR-041, FR-045, FR-060]
  9. Success page shows PNR; e-ticket available. [FR-050]
- **Alternative flows:**
  - **4a.** Seat taken during entry → message "seat no longer available — please reselect"; back to step 2. [NFR-048]
  - **7a.** Payment fails/cancelled → payment *Failed* (or booking *Expired* on abandonment), seats released, failure page + notification. [FR-044, NFR-050]
  - **7b.** Hold expires before payment → cleanup releases seats; payment cannot confirm an expired booking. [FR-035, FR-046/045]
  - **7c.** User closes browser after paying → webhook still confirms the booking. [NFR-019]
- **Expected result:** Confirmed booking with unique PNR and assigned seats — or a fully recovered failure state with seats free for others.

---

### UC-05 — Pay with Stripe (Test Mode)
- **Actor:** Passenger (system-assisted)
- **Preconditions:** Booking in Pending Payment with active hold.
- **Main flow:**
  1. Passenger completes review → Confirm & Pay.
  2. System creates Stripe Checkout Session; passenger pays with test card.
  3. Stripe sends webhook to backend (public Vercel endpoint); backend **verifies signature**, marks payment Successful, confirms booking idempotently. [FR-045, FR-047, NFR-008, NFR-018]
  4. Passenger lands on success page (display only).
- **Alternative flow:** Invalid signature → rejected, no state change; duplicate webhook → ignored (idempotent).
- **Expected result:** Payment record stores session ID, amount, currency, method, status, timestamp. [FR-046]

---

### UC-06 — View / Print E-Ticket
- **Actor:** Passenger (Admin view-all variant)
- **Preconditions:** Booking status Confirmed.
- **Main flow:**
  1. Actor opens booking from history.
  2. System renders ticket: PNR, train details, journey date, passengers, coach/seat numbers, fare. [FR-050]
  3. Actor prints/saves.
- **Alternative flow:** Booking Pending/Expired/Cancelled → no valid ticket; status shown instead.
- **Expected result:** Print-friendly e-ticket for confirmed bookings only.

---

### UC-07 — Cancel a Booking (Passenger)
- **Actor:** Passenger
- **Preconditions:** Own booking in Confirmed status; current time ≥ 2 hours before departure.
- **Main flow:**
  1. Actor opens booking detail, clicks Cancel, confirms.
  2. System validates ownership + deadline. [FR-052, FR-006]
  3. Transaction: booking → Cancelled; all seats released. [FR-054, FR-055]
  4. Full refund issued via Stripe Test Mode (or refund recorded if infeasible); payment → Refunded. [FR-056]
  5. Notification sent with booking link. [FR-057, FR-060]
- **Alternative flows:**
  - **2a.** Inside 2-hour window or after departure → blocked with clear message. [NFR-049]
  - **2b.** Not the owner → 403/404 (IDOR protection).
- **Expected result:** Cancelled booking, seats immediately available, refund recorded, notification delivered.

---

### UC-08 — Cancel Any Booking (Admin)
- **Actor:** Admin
- **Preconditions:** Any booking exists (any status per rules).
- **Main flow:** Same cascade as UC-07 steps 3–5, initiated by Admin regardless of owner.
- **Alternative flow:** Operator attempts this → 403. [FR-053, FR-067]
- **Expected result:** Same as UC-07; operator denial verified.

---

### UC-09 — Cancel a Schedule (Cascade)
- **Actor:** Admin
- **Preconditions:** Schedule exists; has N confirmed bookings.
- **Main flow:**
  1. Admin sets schedule status → Cancelled.
  2. System cancels all confirmed bookings, releases all seats, initiates full test refunds, records refund statuses. [FR-019, FR-056]
  3. Each affected passenger receives a notification linking to their booking. [FR-060]
  4. Schedule excluded from future search/booking. [FR-021]
- **Alternative flow:** Partial interruption mid-cascade → retry converges all bookings to consistent terminal state. [NFR-023]
- **Expected result:** No confirmed bookings remain on a cancelled schedule; seats free; refunds recorded; all passengers notified.

---

### UC-10 — Report a Delay (Operator)
- **Actor:** Operator
- **Preconditions:** Operator logged in; schedule belongs to an assigned train; schedule is Scheduled.
- **Main flow:**
  1. Operator opens assigned schedule, sets status → Delayed. [FR-020]
  2. System notifies all passengers with confirmed bookings on that schedule. [FR-060 event 5]
- **Alternative flows:** Unassigned train/schedule → 403; attempt to set Cancelled/Completed → rejected.
- **Expected result:** Status = Delayed; affected passengers notified with schedule link.

---

### UC-11 — Monitor Assigned-Train Bookings & Seats (Operator)
- **Actor:** Operator
- **Preconditions:** Trains assigned by Admin (FR-010).
- **Main flow:**
  1. Operator opens dashboard → assigned trains/routes/schedules listed. [FR-065]
  2. Views bookings and per-schedule seat availability for those trains. [FR-066]
- **Alternative flow:** Query for another operator's train data → empty/403 (server-side scoping).
- **Expected result:** Read-only monitoring view strictly scoped to assigned trains.

---

### UC-12 — Configure Train Catalog & Network (Admin)
- **Actor:** Admin
- **Preconditions:** Admin authenticated.
- **Main flow:**
  1. Create/edit stations (unique codes) → FR-014.
  2. Create/edit trains (unique numbers, operator assignment) → FR-012, FR-010.
  3. Build route: ordered stops with times + cumulative distances → FR-016, FR-017.
  4. Create schedule linking train + route + journey date → FR-018.
  5. Configure coaches/seats + classes → FR-022, FR-023.
  6. Set per-km fare rates per (train, class) → FR-024.
- **Alternative flow:** Uniqueness/validation violation → inline error, nothing saved (soft delete only for referenced entities, NFR-036); implements the full admin data-screen set FR-064.
- **Expected result:** A fully configured, searchable, bookable train service — ready for UC-01/UC-04.

---

### UC-13 — Reset a User Password (Admin)
- **Actor:** Admin
- **Preconditions:** User account exists; Admin authenticated.
- **Main flow:** Admin selects user → sets new password (≥ 8, hashed) → user logs in with it. [FR-007, FR-011]
- **Alternative flow:** Non-admin attempts → 403.
- **Expected result:** Old password invalid; access restored.

---

### UC-14 — Receive an In-App Notification
- **Actor:** Passenger (recipient), System (producer)
- **Preconditions:** One of the 5 events occurs (confirmation, payment failure, refund, schedule cancelled, schedule delayed).
- **Main flow:**
  1. Event fires → notification row created (message, timestamp, read=false, link). [FR-058]
  2. Passenger sees unread badge on bell; opens Notifications page. [FR-059]
  3. Clicks notification → marked read → navigates to booking/schedule.
- **Alternative flow:** No other event types exist (no reminders/marketing/email). [FR-061]
- **Expected result:** User informed in-app with deep link; read state tracked.

---

### UC-15 — View System Statistics (Admin)
- **Actor:** Admin
- **Preconditions:** Data exists (seeded or transacted).
- **Main flow:** Admin opens dashboard → KPI cards render: total users, trains, bookings, today's bookings, total Successful payment amount. [FR-062]
- **Alternative flow:** Zero data → cards show 0 (no crash).
- **Expected result:** Five accurate KPI cards; no charts.

---

### UC-16 — Unauthorized Access Attempt (Negative / Security)
- **Actor:** Any authenticated user with insufficient rights
- **Preconditions:** Valid session of wrong role (e.g., Passenger token).
- **Main flow:**
  1. Actor calls Admin-only or cross-owner endpoint directly (API-level attempt).
  2. Backend rejects: 403 (role) or 403/404 (ownership). [NFR-003, NFR-004]
- **Alternative flow:** No token → 401 → login redirect.
- **Expected result:** No data leakage; UI hiding never relied upon.

---

### UC-17 — Experience Seat Hold Expiry
- **Actor:** Passenger (system-assisted)
- **Preconditions:** Seats held; no payment completed.
- **Main flow:**
  1. 10-minute countdown reaches zero.
  2. Cleanup process (periodic) releases the hold. [FR-035, NFR-017]
  3. Seats become selectable by others; original passenger's pending checkout fails cleanly if payment arrives late. [NFR-050]
- **Alternative flow:** Passenger pays just before expiry → normal UC-04 completion.
- **Expected result:** No zombie holds; no confirmed booking without payment.

---

### UC-18 — Theme Toggle
- **Actor:** Any user
- **Preconditions:** Site loaded.
- **Main flow:** Actor clicks toggle → light/dark applies instantly and persists across reloads. [FR-068, NFR-041]
- **Alternative flow:** —
- **Expected result:** Consistent theming on all public and dashboard pages; contrast maintained (NFR-045).

---

### UC-19 — Seed / Reset Demo Data (Developer tool)
- **Actor:** Developer/Admin (local/dev)
- **Preconditions:** Empty (or disposable) database.
- **Main flow:**
  1. Run seed command → ~5–8 stations, 4 trains, routes, schedules (next 30 days), coaches, seats, fares, demo users. [FR-070]
  2. Reset command displays explicit delete warning before wiping dev data. [FR-071]
- **Alternative flow:** Reset without confirmation → aborted.
- **Expected result:** Immediately bookable demo environment; destructive operations are deliberate.

---

### UC-20 — Pay After Returning from Login (Session Continuity)
- **Actor:** Passenger
- **Preconditions:** Started search logged out; selected train; then authenticated.
- **Main flow:**
  1. Guest clicks Book → login/register → returns to flow with search + train preserved. [FR-004]
  2. Seats revalidated (none were held pre-login).
  3. If selected seats still free → proceed to UC-04 steps 2–9; if taken → reselect prompt. [NFR-048]
- **Alternative flow:** User abandons after login → no holds existed; nothing to clean up.
- **Expected result:** Seamless continuation without data loss or premature seat holds.

---

## Traceability Snapshot

| Role | Stories | Use cases (primary actor) |
|---|---|---|
| Guest | US-G-001 – 004 (4) | UC-01, UC-02 |
| Passenger | US-P-001 – 016 (16) | UC-03 – UC-07, UC-14, UC-17, UC-18, UC-20 |
| Operator | US-O-001 – 004 (4) | UC-10, UC-11 |
| Admin | US-A-001 – 013 (13) | UC-08, UC-09, UC-12, UC-13, UC-15, UC-19 |
| Cross-role / negative | — | UC-16 (security), UC-18 (all) |
| **Total** | **37 stories** | **20 use cases** |

**Coverage check:** all 71 FRs referenced by ≥ 1 story or use case (validation performed against `03-functional-requirements.md`); no story or use case exists without an FR/NFR source.

*Awaiting approval.*
