# Functional Requirements — Railway Ticket Booking System

| Field | Value |
|---|---|
| Document | 03 — Functional Requirements |
| Phase | Requirements Analysis & Task Breakdown |
| Status | Draft — awaiting approval |
| Date | 2026-11-29 |
| Inputs | Interview record Q1–Q20 (approved summary), `01-project-overview.md`, `02-project-scope.md` |
| Convention | IDs are unique: `FR-001` … `FR-071`. Priority: **Must** (core demo) / **Should** (important, small effort) / **Could** (nice-to-have) |

**Scope discipline:** every FR below traces to an explicit interview answer. Confirmed exclusions are listed in the final section. No features beyond them.

---

## Module Index

| Module | FR range |
|---|---|
| M1 — Authentication & Access Control | FR-001 – FR-007 |
| M2 — User & Role Management (Admin) | FR-008 – FR-011 |
| M3 — Train Management | FR-012 – FR-013 |
| M4 — Station Management | FR-014 – FR-015 |
| M5 — Route Management | FR-016 – FR-017 |
| M6 — Schedule Management | FR-018 – FR-021 |
| M7 — Coach & Seat Layout Configuration | FR-022 – FR-023 |
| M8 — Fare Rate Configuration | FR-024 – FR-025 |
| M9 — Train Search | FR-026 – FR-031 |
| M10 — Seat Selection & Seat Hold | FR-032 – FR-036 |
| M11 — Booking & Checkout | FR-037 – FR-042 |
| M12 — Payment (Stripe Test Mode) | FR-043 – FR-048 |
| M13 — E-Ticket & Booking History | FR-049 – FR-051 |
| M14 — Cancellation & Refund | FR-052 – FR-057 |
| M15 — In-App Notifications | FR-058 – FR-061 |
| M16 — Admin Dashboard & Statistics | FR-062 – FR-064 |
| M17 — Operator Dashboard | FR-065 – FR-067 |
| M18 — UI Theme (Light/Dark) | FR-068 – FR-069 |
| M19 — Demo Data (Seed/Reset) | FR-070 – FR-071 |

---

## M1 — Authentication & Access Control

### FR-001 — Passenger Registration
- **Module:** Authentication & Access Control
- **Description:** A guest can register with an email address and password.
- **User role:** Guest → Passenger
- **Expected behavior:** Form validates email format and password length (minimum 8 characters); password is stored **hashed** (never plain text); on success the user account is created and the user is logged in.
- **Acceptance criteria:**
  - Registration succeeds with a unique email and password ≥ 8 chars.
  - Duplicate email is rejected with a clear error message.
  - Password is not retrievable in any API response or database inspection in plain text.
- **Priority:** Must

### FR-002 — Login (JWT)
- **Module:** Authentication & Access Control
- **Description:** Registered users log in with email and password.
- **User role:** Passenger, Operator, Admin
- **Expected behavior:** On successful authentication a **JWT** is issued and stored in an **HTTP-only cookie**; the response indicates the user's role so the correct UI is rendered.
- **Acceptance criteria:**
  - Correct credentials → logged in; wrong credentials → error, no token issued.
  - Token is not readable from JavaScript (`document.cookie` cannot access it).
  - Session persists across page reloads until logout/expiry.
- **Priority:** Must

### FR-003 — Logout
- **Module:** Authentication & Access Control
- **Description:** A logged-in user can end the session.
- **User role:** Passenger, Operator, Admin
- **Expected behavior:** Clears the auth cookie; subsequent protected requests are rejected.
- **Acceptance criteria:** After logout, accessing a protected page/API returns 401 and redirects to login.
- **Priority:** Must

### FR-004 — Guest Search with Login Gate
- **Module:** Authentication & Access Control
- **Description:** Public users may search trains and view results without logging in; booking requires authentication.
- **User role:** Guest
- **Expected behavior:** Search and results pages are public. Clicking **Book** redirects to login/register and then **returns the user to the booking flow with search details and selected train preserved**. No seat hold exists before login; after login, seats are revalidated and the user re-selects any seats that were taken.
- **Acceptance criteria:**
  - Logged-out user can complete a search and view results.
  - Clicking Book while logged out → login page → after login, the user lands back in the flow with origin/destination/date/passengers/train preserved.
  - No seats are held during the logged-out period.
- **Priority:** Must

### FR-005 — Backend Route-Level Authorization (RBAC)
- **Module:** Authentication & Access Control
- **Description:** Every protected endpoint enforces role checks on the backend.
- **User role:** All
- **Expected behavior:** Server verifies JWT + role on each request; Operator data access is scoped server-side to assigned trains. Hiding UI elements alone is insufficient.
- **Acceptance criteria:**
  - A Passenger calling an Admin-only API receives **403**.
  - An Operator requesting another operator's train bookings receives **403/404** (no data leakage).
  - Direct URL access to a role-restricted page without the role redirects/denies.
- **Priority:** Must

### FR-006 — IDOR Protection (Ownership Checks)
- **Module:** Authentication & Access Control
- **Description:** Users can only view and cancel their own bookings.
- **User role:** Passenger (Admin exempt per FR-053)
- **Expected behavior:** Every booking read/cancel operation validates that the booking belongs to the authenticated user (or the caller is Admin).
- **Acceptance criteria:** Passing another user's booking ID/PNR to the view or cancel API returns 403/404 and no data.
- **Priority:** Must

### FR-007 — Admin Password Reset
- **Module:** Authentication & Access Control
- **Description:** Admin can reset any user's password (email verification and self-service forgot-password are out of scope).
- **User role:** Admin
- **Expected behavior:** Admin selects a user and sets a new password (min 8 chars, hashed); the user logs in with the new password.
- **Acceptance criteria:** Reset works; old password no longer valid; operation available only to Admin.
- **Priority:** Should

---

## M2 — User & Role Management (Admin)

### FR-008 — User List & Management
- **Module:** User & Role Management
- **Description:** Admin can view, create, edit, and deactivate user accounts and assign roles (Passenger / Operator / Admin).
- **User role:** Admin
- **Expected behavior:** Table of users with search; edit role/status; deactivation prevents login.
- **Acceptance criteria:** Admin can create an Operator, change a role, and deactivate a user; a deactivated user cannot log in; non-admins cannot access this endpoint.
- **Priority:** Must

### FR-009 — Operator Management
- **Module:** User & Role Management
- **Description:** Admin manages operator accounts (create/edit/deactivate).
- **User role:** Admin
- **Expected behavior:** Operators are users with the Operator role, manageable from the users screen.
- **Acceptance criteria:** Admin can create an operator and deactivate it; deactivated operator loses access.
- **Priority:** Must

### FR-010 — Train-to-Operator Assignment
- **Module:** User & Role Management
- **Description:** Admin assigns trains to operators (`Train.Operator ID`).
- **User role:** Admin
- **Expected behavior:** Admin selects a train and assigns one operator; reassignment allowed; the operator's dashboard reflects only assigned trains.
- **Acceptance criteria:** After assignment, the operator sees the train in their dashboard; other operators do not; assignment is editable by Admin only.
- **Priority:** Must

### FR-011 — Password Reset by Admin (pointer)
- **Module:** User & Role Management
- **Description:** Password reset entry point lives in user management UI (implements FR-007).
- **User role:** Admin
- **Expected behavior:** "Reset password" action per user row.
- **Acceptance criteria:** Action opens reset form; success message shown.
- **Priority:** Should

---

## M3 — Train Management

### FR-012 — Train CRUD
- **Module:** Train Management
- **Description:** Admin creates, edits, and deactivates trains with fields: Train ID (system), train name, train number, train type (e.g., Intercity, Express), Operator ID, status (Active/Inactive).
- **User role:** Admin
- **Expected behavior:** Standard CRUD with validation; **train number must be unique**; status toggles visibility/operability (soft delete only).
- **Acceptance criteria:**
  - Creating a train with a duplicate train number is rejected.
  - Editing fields persists; Inactive trains do not appear in search and cannot have new schedules created.
  - Trains referenced by existing bookings are never hard-deleted (only deactivated).
- **Priority:** Must

### FR-013 — Operator Train Visibility
- **Module:** Train Management
- **Description:** Operators can view (but not create/edit/deactivate) their assigned trains.
- **User role:** Operator
- **Expected behavior:** Read-only train list limited to `Operator ID` = current user.
- **Acceptance criteria:** Operator sees only assigned trains; no create/edit/delete controls; API rejects cross-operator access.
- **Priority:** Must

---

## M4 — Station Management

### FR-014 — Station CRUD
- **Module:** Station Management
- **Description:** Admin creates, edits, and deactivates stations with fields: Station ID (system), station name, station code, city, address/location, status (Active/Inactive).
- **User role:** Admin
- **Expected behavior:** Standard CRUD; **station code must be unique**; soft delete only.
- **Acceptance criteria:** Duplicate station code rejected; inactive stations excluded from search dropdowns; stations referenced by bookings are never hard-deleted.
- **Priority:** Must

---

### FR-015 — Active Station Selection in Search
- **Module:** Station Management
- **Description:** Search From/To dropdowns list only Active stations.
- **User role:** Guest, Passenger
- **Expected behavior:** Inactive stations are not selectable.
- **Acceptance criteria:** Deactivated station does not appear in the search form after refresh.
- **Priority:** Should

---

## M5 — Route Management

### FR-016 — Route Builder (Ordered Stops)
- **Module:** Route Management
- **Description:** Admin creates and manages routes containing: Route ID (system), Train ID, route name, ordered list of route stations — each with Station ID, sequence number, arrival time, departure time, stop duration, distance from route origin — plus distance between stations (if available) and route status. Route belongs to exactly one train.
- **User role:** Admin
- **Expected behavior:** Admin adds stations in sequence; the system stores cumulative distance from origin per stop; validation ensures each station appears once per route with a strictly increasing sequence.
- **Acceptance criteria:**
  - A route cannot be saved with duplicate stations or out-of-order sequence numbers.
  - `Route.Train ID` always references a valid train.
  - Saving computes/stores cumulative distance from origin per stop.
  - Routes referenced by bookings are soft-deleted (status) only.
- **Priority:** Must

### FR-017 — Route–Station Times & Intermediate Stops
- **Module:** Route Management
- **Description:** Each route station carries distinct arrival and departure times, enabling intermediate boarding/alighting.
- **User role:** Admin
- **Expected behavior:** Times are stored per stop; stop duration = departure − arrival (derived or entered); a route supports ≥ 2 stops.
- **Acceptance criteria:** A route with 3+ stops saves with different arrival/departure times per stop and is usable in search for intermediate origin→destination pairs.
- **Priority:** Must

---

## M6 — Schedule Management

### FR-018 — Schedule Creation
- **Module:** Schedule Management
- **Description:** Admin creates schedules with: Schedule ID (system), Train ID, Route ID, journey date, departure date/time, arrival date/time, status (**Scheduled, Delayed, Cancelled, Completed**). One train can have many schedules on different dates.
- **User role:** Admin
- **Expected behavior:** Schedule references a valid train and a route belonging to that train; default status = Scheduled.
- **Acceptance criteria:**
  - Schedule with a route from a different train is rejected.
  - The same train appears with multiple schedules on different dates.
  - Valid schedule statuses are limited to the four defined values.
- **Priority:** Must

### FR-019 — Schedule Cancellation Cascade
- **Module:** Schedule Management
- **Description:** When Admin cancels a schedule, all confirmed bookings on it are automatically cancelled, seats released, and full refunds issued (Stripe Test Mode).
- **User role:** Admin
- **Expected behavior:** Single action → transactional cascade: bookings → Cancelled, seats → available, payments → refund attempted/status recorded, affected passengers → notification (FR-061).
- **Acceptance criteria:**
  - After cancellation, every confirmed booking on that schedule shows status Cancelled with refund recorded.
  - Seats on that schedule become available immediately.
  - Each affected passenger receives an in-app notification with a link to the booking.
- **Priority:** Must

### FR-020 — Operator Delay Status Update
- **Module:** Schedule Management
- **Description:** Operator can set the status of an assigned schedule to **Delayed** (and view other statuses).
- **User role:** Operator (assigned trains only)
- **Expected behavior:** A single allowed status transition; triggers notifications to passengers with confirmed bookings on that schedule.
- **Acceptance criteria:**
  - Operator sets Delayed on an assigned schedule → status updates → affected passengers notified.
  - Operator cannot set Cancelled/Completed or edit schedule fields; schedules of unassigned trains are inaccessible.
- **Priority:** Should

### FR-021 — Schedule Status Lifecycle Visibility
- **Module:** Schedule Management
- **Description:** Schedule status is visible wherever schedules are listed (Admin, Operator, and used by search/booking logic).
- **User role:** Admin, Operator
- **Expected behavior:** Only **Scheduled** (and **Delayed**) schedules are searchable/bookable; **Cancelled/Completed** are excluded from new bookings.
- **Acceptance criteria:** A cancelled or completed schedule never appears in search results; booking against it is rejected server-side.
- **Priority:** Must

---

## M7 — Coach & Seat Layout Configuration

### FR-022 — Coach & Seat Layout per Train
- **Module:** Coach & Seat Configuration
- **Description:** Admin configures coaches and fixed seat layouts per train (coach identifier, seat numbers/count per coach). Layout is stored separately from train and schedule data.
- **User role:** Admin
- **Expected behavior:** Admin adds coaches and defines seat numbers for each train; the same physical layout applies to every schedule of that train, while occupancy is tracked per schedule.
- **Acceptance criteria:** A train's saved layout renders identically on the seat map for any of its schedules; layout edits are Admin-only; soft delete applies to coaches referenced by bookings.
- **Priority:** Must

### FR-023 — Class Availability per Train
- **Module:** Coach & Seat Configuration
- **Description:** Admin configures which classes (Shovon, Shovon Chair, First Class, AC) are available on each train via coach/seat configuration and fare rates.
- **User role:** Admin
- **Expected behavior:** A class is bookable on a train only if configured (coach layout + fare rate exist).
- **Acceptance criteria:** Trains display only classes with configuration; unconfigured class cannot be selected or booked.
- **Priority:** Must

---

## M8 — Fare Rate Configuration

### FR-024 — Per-KM Rate per (Train, Class)
- **Module:** Fare Rate Configuration
- **Description:** Admin sets the per-kilometer rate for each **(train, class)** combination; combination is **unique**.
- **User role:** Admin
- **Expected behavior:** CRUD over fare rates with validation; class premiums (AC, First Class) are embedded in the configured rates.
- **Acceptance criteria:** Creating a second rate for the same (train, class) is rejected; editing a rate affects subsequent searches/bookings only (existing bookings keep their recorded fare).
- **Priority:** Must

### FR-025 — Fare Availability Gate
- **Module:** Fare Rate Configuration
- **Description:** A (train, class) without a fare rate cannot be booked.
- **User role:** System
- **Expected behavior:** Missing rate blocks selection of that class for that train.
- **Acceptance criteria:** Search results and checkout never display a zero/undefined fare for a configurable class without a rate.
- **Priority:** Must

---

## M9 — Train Search

### FR-026 — Search Inputs & Validation
- **Module:** Train Search
- **Description:** Search form requires: From station, To station, Journey date, Number of passengers. Optional filters: train name, train number, class, departure time.
- **User role:** Guest, Passenger
- **Expected behavior:** Client + server validation: From ≠ To; journey date not in the past; date ≤ 30 days from today (including today); passengers ≥ 1 (≤ 6, per FR-039).
- **Acceptance criteria:**
  - Submitting identical From/To shows a validation error.
  - Past dates and dates beyond 30 days are rejected.
  - Optional filters narrow results when applied and are ignored when left blank.
- **Priority:** Must

### FR-027 — Search Matching Logic
- **Module:** Train Search
- **Description:** System returns direct trains that serve both selected stations **in correct route order** (origin before destination), with an active schedule on the journey date, and **available seats ≥ passenger count** for the selected class(es).
- **User role:** Guest, Passenger
- **Expected behavior:** Only **direct, one-train** journeys; connecting journeys are excluded by design; sold-out trips are excluded.
- **Acceptance criteria:**
  - A train serving the stations in reverse order is not returned.
  - A train with fewer free seats than the requested passenger count is not returned.
  - Schedules with status Cancelled/Completed are not returned.
- **Priority:** Must

### FR-028 — Search Results Display
- **Module:** Train Search
- **Description:** Each result row shows: train name & number, train type, departure → arrival time with duration, boarding/alighting stations & times, **fare per passenger (BDT)**, seats available, available classes, and a **Select** button.
- **User role:** Guest, Passenger
- **Expected behavior:** Fare computed with the approved formula (FR-024/BR-01) for the selected From→To; per-passenger basis only (total shown at checkout).
- **Acceptance criteria:** Every displayed fare equals `round(JourneyDistance × per-km rate)`; row contains all approved fields; Select proceeds to seat selection (login gate applies).
- **Priority:** Must

### FR-029 — Empty & Error States for Search
- **Module:** Train Search
- **Description:** Show a friendly empty state when no trains match.
- **User role:** Guest, Passenger
- **Expected behavior:** Message such as "No trains found" with guidance to change date/filters.
- **Acceptance criteria:** Zero-result search renders the empty state, never a blank screen or error.
- **Priority:** Should

### FR-030 — Search Performance
- **Module:** Train Search
- **Description:** Search responds within ~2 seconds under normal demo conditions.
- **User role:** All
- **Expected behavior:** Queries are indexed (route stations, schedules, seats) — measured at architecture/design phase as NFR-01, listed here for traceability.
- **Acceptance criteria:** Meets the ≤2 s target during demo load (~50 users).
- **Priority:** Should

### FR-031 — Public Availability of Search
- **Module:** Train Search
- **Description:** Search & results are accessible without authentication.
- **User role:** Guest
- **Expected behavior:** No login wall on search pages.
- **Acceptance criteria:** Logged-out browser can search and view full result rows.
- **Priority:** Must

---

## M10 — Seat Selection & Seat Hold

### FR-032 — Visual Seat Map
- **Module:** Seat Selection & Hold
- **Description:** A visual coach seat map shows the train's layout for the selected class; passengers click specific seats.
- **User role:** Passenger
- **Expected behavior:** Renders coaches/seats per FR-022; **booked and currently held seats appear unavailable** (disabled/colored); free seats selectable.
- **Acceptance criteria:**
  - A seat booked on this schedule is not selectable by any other user.
  - A seat held by another active session is shown unavailable.
  - The same seat on a different schedule of the same train remains selectable (occupancy is per schedule).
- **Priority:** Must

### FR-033 — Exact Seat Count Selection
- **Module:** Seat Selection & Hold
- **Description:** The passenger must select exactly as many seats as the passenger count from search.
- **User role:** Passenger
- **Expected behavior:** Selection counter enforces exact count (max 6); adjacency is **preferred but not mandatory** (nearest-free grouping suggestion is a Could-have).
- **Acceptance criteria:** Proceeding to details is blocked until exactly N seats are selected; selecting N+1 is prevented; for N=3 the system allows any 3 free seats.
- **Priority:** Must

### FR-034 — 10-Minute Seat Hold
- **Module:** Seat Selection & Hold
- **Description:** Selected seats are temporarily held for **10 minutes** during payment.
- **User role:** Passenger
- **Expected behavior:** Hold starts when the checkout/seat-hold is created; a frontend countdown timer shows remaining time; held seats are unavailable to others.
- **Acceptance criteria:** Two users attempting the same seat simultaneously → exactly one gets the hold; the other sees it unavailable.
- **Priority:** Must

### FR-035 — Automatic Hold Expiration & Release
- **Module:** Seat Selection & Hold
- **Description:** Expired holds are automatically released; abandoned checkouts free their seats.
- **User role:** System
- **Expected behavior:** A simple scheduled/periodic backend cleanup releases holds older than 10 minutes; booking attempt after expiry fails cleanly.
- **Acceptance criteria:** After 10 minutes with no payment, held seats return to available without manual action; a payment arriving after expiry does not confirm the booking (see FR-046).
- **Priority:** Must

### FR-036 — Double-Booking Prevention
- **Module:** Seat Selection & Hold
- **Description:** A seat can have only **one active hold or confirmed booking per schedule**; enforced with database-level constraints and transaction-safe logic.
- **User role:** System
- **Expected behavior:** Hold creation and booking confirmation run inside transactions with a unique constraint on (schedule, seat) for active records.
- **Acceptance criteria:** Concurrent booking attempts for the last seat → exactly one success; stress test of 50 concurrent users yields zero duplicate seat assignments.
- **Priority:** Must

---

## M11 — Booking & Checkout

### FR-037 — Passenger Details Capture
- **Module:** Booking & Checkout
- **Description:** For each passenger collect: **full name (required), age (required), gender (required), phone (optional)**. No national ID/passport. The logged-in account email is the booking contact email.
- **User role:** Passenger
- **Expected behavior:** One details block per selected seat (max 6); server-side validation of required fields.
- **Acceptance criteria:** Booking cannot proceed with any missing required field; no ID field exists in the form or stored data; contact email equals account email.
- **Priority:** Must

### FR-038 — Review Booking Screen
- **Module:** Booking & Checkout
- **Description:** A mandatory Review screen before payment shows: train & journey details, passenger information, coach & seat numbers, fare per passenger, total fare, applicable fees (none — see BR-03), and final payable amount, with a **Confirm & Pay** button.
- **User role:** Passenger
- **Expected behavior:** No payment path exists that skips review; button initiates Stripe Checkout.
- **Acceptance criteria:** Navigating directly to checkout URL without completing prior steps is rejected; displayed totals equal `Σ per-passenger fares`.
- **Priority:** Must

### FR-039 — Passenger Count & Trip Constraints
- **Module:** Booking & Checkout
- **Description:** Maximum **6 passengers** per booking; seat count must equal passenger count; **one-way journeys only**.
- **User role:** Passenger
- **Expected behavior:** Search caps passenger input at 6; checkout revalidates seat count = passenger count; no round-trip option exists anywhere in the UI.
- **Acceptance criteria:** Attempting 7 passengers is blocked at search; a mismatched seat/passenger count is rejected server-side; no round-trip control is present.
- **Priority:** Must

### FR-040 — Booking Creation (Pending Payment)
- **Module:** Booking & Checkout
- **Description:** On "Confirm & Pay", a booking record is created with status **Pending Payment** holding the selected seats.
- **User role:** Passenger
- **Expected behavior:** Booking + seat holds written transactionally; payment record initialized as Pending; redirect to Stripe Checkout follows.
- **Acceptance criteria:** After creation, the booking appears in history as Pending Payment; seats show as held; abandoning payment eventually leads to Expired (FR-035/FR-044).
- **Priority:** Must

### FR-041 — PNR Generation on Confirmation
- **Module:** Booking & Checkout
- **Description:** Every **confirmed** booking receives a unique PNR-style reference (e.g., `BK-8F3K2`).
- **System:** System
- **Expected behavior:** Generated at payment success; unique across the system; shown on ticket, history, and detail pages.
- **Acceptance criteria:** No two confirmed bookings share a PNR; PNR is never issued for Pending/Expired/Cancelled-only bookings without confirmation; PNR is searchable/visible in booking history.
- **Priority:** Must

### FR-042 — Booking Status Lifecycle
- **Module:** Booking & Checkout
- **Description:** Booking status follows: **Pending Payment → Confirmed | Expired | Cancelled** (Confirmed → Cancelled on cancellation). Payment status is tracked separately: **Pending → Successful | Failed | Refunded**.
- **System:** System
- **Expected behavior:** Statuses transition only through allowed paths; "Refunded" is never a booking status.
- **Acceptance criteria:** Expired/Failed payment paths never leave a booking Confirmed; data model enforces the two status enums as defined.
- **Priority:** Must

---

## M12 — Payment (Stripe Test Mode)

### FR-043 — Stripe Checkout (Test Mode)
- **Module:** Payment
- **Description:** "Confirm & Pay" redirects the passenger to **Stripe Checkout in Test Mode** using test API keys; after payment the user is redirected to the booking success or failure page.
- **User role:** Passenger
- **Expected behavior:** No real money is charged; standard Stripe test card supported; keys read from environment variables.
- **Acceptance criteria:** Test card payment completes and returns to the correct local page; live keys are never present in the codebase or repos.
- **Priority:** Must

### FR-044 — Payment Failure / Cancellation Handling
- **Module:** Payment
- **Description:** If payment fails, is cancelled by the user, or the hold expires, held seats are released and made available again.
- **User role:** System
- **Expected behavior:** Booking → **Expired** (abandoned/expired) or remains unpaid with **Failed** payment status; seats released; failure page shown; notification per FR-060.
- **Acceptance criteria:** Abandoned checkout → seats free again within the cleanup cycle; failure page communicates the outcome; no confirmed booking exists without payment.
- **Priority:** Must

### FR-045 — Webhook-Based Confirmation (Backend Only)
- **Module:** Payment
- **Description:** Successful payments are verified and confirmed **only via Stripe webhooks on the backend** — never from the frontend success redirect alone.
- **System:** System
- **Expected behavior:** Webhook validates Stripe signature; on `checkout.session.completed` → mark payment Successful, confirm booking, permanently assign seats, generate PNR, notify. Frontend redirect only *displays* status.
- **Acceptance criteria:**
  - Manually visiting the success URL without a real payment does **not** confirm the booking.
  - A genuine test payment confirms the booking even if the user closes the browser before redirect.
  - Webhook endpoint rejects invalid signatures.
- **Priority:** Must

### FR-046 — Payment Record Persistence
- **Module:** Payment
- **Description:** Store payment records with: Booking ID, Stripe Checkout Session ID, amount, currency (BDT if supported, otherwise a supported test currency), payment method, payment status, payment timestamp.
- **User role:** System / Admin (view)
- **Expected behavior:** One record per booking attempt, updated through the status lifecycle (including refunds).
- **Acceptance criteria:** Record exists for every booking with a checkout session; status history reflects Successful/Failed/Refunded correctly; session ID matches Stripe's test dashboard.
- **Priority:** Must

### FR-047 — Webhook Reliability on Vercel
- **Module:** Payment
- **Description:** Stripe webhook integration must function with the Vercel deployment (public HTTPS endpoint).
- **System:** System
- **Expected behavior:** Webhook URL configured to the deployed backend; idempotent handling (duplicate webhook deliveries do not double-confirm).
- **Acceptance criteria:** Test payment in the deployed environment triggers successful confirmation via webhook; replaying the same webhook does not corrupt data.
- **Priority:** Must

### FR-048 — Payment Status Visibility
- **Module:** Payment
- **Description:** Payment status is visible to the passenger on booking detail and to Admin in bookings view.
- **User role:** Passenger, Admin
- **Expected behavior:** Status shown from the payment record (Pending/Successful/Failed/Refunded).
- **Acceptance criteria:** Passenger sees current payment status for their booking without exposing Stripe secrets/session internals beyond the session ID for Admin.
- **Priority:** Should

---

## M13 — E-Ticket & Booking History

### FR-049 — Booking History
- **Module:** E-Ticket & Booking History
- **Description:** Passengers view all their bookings with status, PNR, journey date, and actions (view ticket, cancel).
- **User role:** Passenger
- **Expected behavior:** List sorted by recency; shows booking status + payment status; links to detail/e-ticket/notifications.
- **Acceptance criteria:** Only the owner's bookings appear; statuses match lifecycle; cancelled/expired bookings remain listed with their outcome.
- **Priority:** Must

### FR-050 — Printable E-Ticket
- **Module:** E-Ticket & Booking History
- **Description:** Confirmed bookings have a printable e-ticket showing booking reference (PNR), train details, journey date, passenger details, coach & seat numbers, and fare information.
- **User role:** Passenger
- **Expected behavior:** Dedicated ticket view formatted for print (browser print-friendly).
- **Acceptance criteria:** Ticket for a confirmed booking contains all six approved data groups; unavailable (Pending/Expired) bookings do not render a valid ticket; Admin can view any booking's ticket-equivalent detail.
- **Priority:** Must

### FR-051 — Booking Detail Access
- **Module:** E-Ticket & Booking History
- **Description:** Each booking has a detail page with timeline/status, payment status, notifications link, and cancel action when eligible.
- **User role:** Passenger, Admin
- **Expected behavior:** Cancel button shown only when cancellation is permitted (FR-052); Admin can open any booking.
- **Acceptance criteria:** Detail page loads by PNR/ID with ownership check; cancel eligibility matches the 2-hour rule.
- **Priority:** Must

---

## M14 — Cancellation & Refund

### FR-052 — Passenger Cancellation (Own Booking)
- **Module:** Cancellation & Refund
- **Description:** Passengers can cancel **their own confirmed bookings** only up to **2 hours before scheduled departure**.
- **User role:** Passenger
- **Expected behavior:** Cancel action validates ownership + deadline; confirmation prompt before executing.
- **Acceptance criteria:**
  - Cancelling ≥ 2 h before departure succeeds.
  - Cancelling < 2 h before departure (or after departure) is blocked with a clear message.
  - Attempting to cancel another user's booking fails (FR-006).
- **Priority:** Must

### FR-053 — Admin Cancellation
- **Module:** Cancellation & Refund
- **Description:** Admin can cancel **any** booking. **Operators cannot cancel passenger bookings.**
- **User role:** Admin (Operator: denied)
- **Expected behavior:** Admin cancel enforces the same seat-release/refund cascade; operator API for cancellation returns 403.
- **Acceptance criteria:** Admin cancels any booking successfully; operator calling cancel endpoint receives 403.
- **Priority:** Must

### FR-054 — Whole-Booking Cancellation Only
- **Module:** Cancellation & Refund
- **Description:** Cancellation applies to the entire booking; individual passenger/seat cancellation is out of scope.
- **User role:** All
- **Expected behavior:** No partial-cancel UI or API exists.
- **Acceptance criteria:** A 6-passenger booking cancels all 6 seats together; no endpoint accepts a subset of seats.
- **Priority:** Must

### FR-055 — Immediate Seat Release on Cancellation
- **Module:** Cancellation & Refund
- **Description:** Successful cancellation releases all booked seats immediately.
- **System:** System
- **Expected behavior:** Transactional update: booking → Cancelled; seats → available; other users can book them at once.
- **Acceptance criteria:** Immediately after cancellation, the seat map shows those seats free and another passenger can select them.
- **Priority:** Must

### FR-056 — Full Refund (Stripe Test Mode)
- **Module:** Cancellation & Refund
- **Description:** Eligible paid bookings receive a **full refund** via Stripe Test Mode; no cancellation fee or deduction; refund status recorded on the payment record.
- **User role:** System / Passenger (visible)
- **Expected behavior:** Refund attempted on the original Stripe payment; if infeasible, refund status is still recorded clearly in the DB; payment status → **Refunded**.
- **Acceptance criteria:** Cancelled paid booking shows payment status Refunded (or a clearly recorded refund state) in history; amount refunded equals amount paid; booking status shows Cancelled (not Refunded).
- **Priority:** Must

### FR-057 — Notification on Cancellation
- **Module:** Cancellation & Refund
- **Description:** Passenger-initiated cancellations produce an in-app notification when the refund is processed or recorded.
- **User role:** Passenger
- **Expected behavior:** Per FR-058–FR-061 event #3.
- **Acceptance criteria:** Notification appears in the passenger's list with a link to the booking.
- **Priority:** Should

---

## M15 — In-App Notifications

### FR-058 — Notification Storage & Model
- **Module:** In-App Notifications
- **Description:** Notifications are stored in the database with: short message, creation time, read/unread status, and a link to the related booking or schedule (when applicable).
- **User role:** System
- **Expected behavior:** Persisted per recipient user.
- **Acceptance criteria:** Every created notification contains message + timestamp + read flag; linked notifications navigate to the correct entity.
- **Priority:** Must

### FR-059 — Notification UI (Bell + Page)
- **Module:** In-App Notifications
- **Description:** A navbar notification bell (with unread count) and a Notifications page display the user's notifications.
- **User role:** Passenger, Operator, Admin
- **Expected behavior:** Bell shows unread badge; page lists notifications newest-first; clicking marks read and follows the link.
- **Acceptance criteria:** Unread count updates after marking read; users only see their own notifications.
- **Priority:** Must

### FR-060 — Notification Events (5 Defined)
- **Module:** In-App Notifications
- **Description:** In-app notifications are created for exactly these events:
  1. Booking confirmed after successful Stripe payment
  2. Payment failed
  3. Passenger cancels a booking and refund is processed/recorded
  4. Admin cancels a schedule → passenger's booking auto-cancelled
  5. Operator marks a schedule Delayed → notify passengers with confirmed bookings on that schedule
- **User role:** System → Passenger
- **Expected behavior:** Events fire once per affected user/booking; no other event types (no hold-expiry warnings, no reminders, no marketing).
- **Acceptance criteria:** Each of the 5 events produces exactly the expected notifications (e.g., schedule delayed → one per confirmed booking on it); no notifications appear for any other event.
- **Priority:** Must

### FR-061 — No External Notifications
- **Module:** In-App Notifications
- **Description:** Email, SMS, and push notifications are excluded (documented constraint, verified by absence).
- **User role:** —
- **Expected behavior:** No mail/SMS service is integrated anywhere in the system.
- **Acceptance criteria:** No email is sent on registration, booking, or cancellation.
- **Priority:** Must *(as a constraint)*

---

## M16 — Admin Dashboard & Statistics

### FR-062 — Admin Dashboard KPI Panel
- **Module:** Admin Dashboard
- **Description:** A small statistics panel with KPI cards showing: total users, total trains, total bookings, today's bookings, total successful payment amount. No complex charts/analytics.
- **User role:** Admin
- **Expected behavior:** Values computed from current data; rendered as cards on the admin dashboard.
- **Acceptance criteria:** Each of the 5 KPIs displays a correct value in a card; "total successful payment amount" sums only Successful payments; no charts present.
- **Priority:** Must

### FR-063 — Admin Booking Oversight
- **Module:** Admin Dashboard
- **Description:** Admin can view and search all bookings (by PNR, user, train, date, status) and cancel any (FR-053).
- **User role:** Admin
- **Expected behavior:** Global booking table with filters; actions: view detail, view ticket data, cancel.
- **Acceptance criteria:** Admin sees bookings across all trains/operators; search by PNR returns the correct booking; cancel works per FR-053/FR-055/FR-056.
- **Priority:** Must

### FR-064 — Admin Data Management Screens
- **Module:** Admin Dashboard
- **Description:** Admin screens for users, operators, trains, stations, routes, schedules, fares, and coaches/seats implement FR-008 – FR-024.
- **User role:** Admin
- **Expected behavior:** Consistent table + form CRUD pattern across all screens.
- **Acceptance criteria:** Each entity can be created, edited, and soft-deactivated per its FR; validation errors display inline; all endpoints enforce Admin role.
- **Priority:** Must

---

## M17 — Operator Dashboard

### FR-065 — Operator Assigned-Train Views
- **Module:** Operator Dashboard
- **Description:** Operator can view assigned trains, their routes, and their schedules (read-only, except Delayed status per FR-020).
- **User role:** Operator
- **Expected behavior:** Dashboard lists only trains with `Operator ID` = current user.
- **Acceptance criteria:** No create/edit forms for trains/routes/schedules appear; API returns only assigned-train data.
- **Priority:** Must

### FR-066 — Operator Booking & Seat Monitoring
- **Module:** Operator Dashboard
- **Description:** Operator can view bookings and seat availability for their assigned trains only.
- **User role:** Operator
- **Expected behavior:** Read-only booking list and seat availability view scoped to assigned trains.
- **Acceptance criteria:** Bookings of other operators' trains are not returned by any API call; seat view reflects per-schedule occupancy.
- **Priority:** Must

### FR-067 — Operator Permission Denials (Negative Requirements)
- **Module:** Operator Dashboard
- **Description:** Operator **cannot**: create/edit/deactivate trains; create/edit routes; create/cancel schedules; configure fares; configure coaches/seat layouts; manage users/roles; cancel bookings; access other operators' data.
- **User role:** Operator
- **Expected behavior:** Backend returns 403 for all listed actions regardless of UI state.
- **Acceptance criteria:** Direct API calls for each denied action with an operator token return 403; no UI affordances exist for them.
- **Priority:** Must

---

## M18 — UI Theme (Light/Dark)

### FR-068 — Theme Toggle
- **Module:** UI Theme
- **Description:** Users can switch between **Light Mode and Dark Mode** using a simple theme toggle.
- **User role:** All
- **Expected behavior:** One toggle in the UI; selection applies immediately; persisted between visits (localStorage or cookie).
- **Acceptance criteria:** Toggling restyles the app instantly; the chosen theme persists after refresh; no advanced customization options exist.
- **Priority:** Should

### FR-069 — Theme Consistency
- **Module:** UI Theme
- **Description:** The design is consistent across public pages and Passenger, Operator, and Admin dashboards in both themes.
- **User role:** All
- **Expected behavior:** Shared styling tokens; both themes remain legible with sufficient contrast (accessibility, NFR).
- **Acceptance criteria:** Spot-check of every page inventory item in both themes shows no unreadable/unstyled areas.
- **Priority:** Should

---

## M19 — Demo Data (Seed/Reset)

### FR-070 — Seed Command
- **Module:** Demo Data
- **Description:** A seed script/command inserts demo data: ~5–8 stations, 4 trains, routes, schedules, coaches, seats, fare rates, and demo users (Passenger, Operator, Admin).
- **User role:** Developer/Admin (dev)
- **Expected behavior:** One command populates a complete, internally consistent dataset (valid FKs, bookable schedules in the next 30 days, fares configured).
- **Acceptance criteria:** On an empty database, running seed yields a searchable, bookable demo environment with login-ready demo users.
- **Priority:** Must

### FR-071 — Reset Command with Warning
- **Module:** Demo Data
- **Description:** A database reset/seed command for development and testing, with a clear warning that it **deletes development data**.
- **User role:** Developer (dev only)
- **Expected behavior:** Explicit confirmation/warning before destructive action; not exposed in production UI.
- **Acceptance criteria:** Command refuses to run without the warning/confirmation; documented in README; not reachable by app users in production.
- **Priority:** Should

---

## Confirmed Exclusions (do NOT build)

Traceable to interview answers — these are **out of scope by explicit decision**:

| # | Excluded | Source |
|---|---|---|
| X-1 | Connecting journeys / transfers / multi-leg tickets | Q6 |
| X-2 | Round-trip booking (one-way only) | Q9 |
| X-3 | National ID / passport collection | Q9 |
| X-4 | Age-based pricing / child discounts | Q10 |
| X-5 | Booking fees, service fees, VAT | Q10 |
| X-6 | Partial (per-passenger) cancellation | Q12 |
| X-7 | Cancellation fee / refund deductions | Q12 |
| X-8 | Promo codes, discounts, installments, partial payments | Q11 |
| X-9 | Email / SMS / push notifications; payment reminders; marketing | Q14 |
| X-10 | Seat-hold expiry notifications (countdown timer only) | Q14 |
| X-11 | Complex reports/analytics charts (KPI cards only) | Q13 |
| X-12 | Email verification & self-service forgot-password | Q16 |
| X-13 | Multi-language / Bangla support | Q18 |
| X-14 | Advanced theme customization (toggle only) | Q18 correction |
| X-15 | CI/CD, staging environment | Q20 |
| X-16 | Large-scale scalability / uptime SLA | Q17 |
| X-17 | Real money payments (Stripe **Test Mode** only) | Q11 |

---

## Coverage Appendix — Interview → FR mapping

| Question | Topic | FRs |
|---|---|---|
| Q1 | Problem/objectives | Framing (no FR) |
| Q2 | Roles | FR-001 – FR-006, FR-065 – FR-067 |
| Q3 | Train/station entities | FR-012, FR-014 |
| Q4 | Routes/schedules | FR-016 – FR-021 |
| Q5–Q7 | Search | FR-026 – FR-031 |
| Q8 | Seats/holds | FR-032 – FR-036 |
| Q9 | Booking flow | FR-037 – FR-042 |
| Q10 | Fares | FR-024, FR-025, FR-028 |
| Q11 | Payment | FR-043 – FR-048 |
| Q12 | Cancellation | FR-052 – FR-057, FR-042 |
| Q13 | Dashboards | FR-062 – FR-067, FR-008 – FR-011 |
| Q14 | Notifications | FR-058 – FR-061 |
| Q15 | Database | Constraints documented here; ERD in requirements docs |
| Q16 | Security | FR-001 – FR-007 (see also NFR doc) |
| Q17 | Performance | FR-030, FR-035, FR-036 |
| Q18 | UI/UX | FR-068, FR-069 (+ NFR doc) |
| Q19 | Tech preferences | Architecture phase (no FR) |
| Q20 | Deployment | FR-047, FR-070, FR-071 (+ NFR doc) |

---

**Total: 71 FRs across 19 modules** (Must: 61 · Should: 10 · Could: 0 — adjaceny seat suggestion noted under FR-033).

*Awaiting approval. Corrections welcome before the next documents (`user-roles.md`, `functional-requirements` final set, etc.) are produced.*
