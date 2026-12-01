# UI/UX Design — Railway Ticket Booking System

| Field | Value |
|---|---|
| Document | 07 — UI/UX Design |
| Phase | Requirements Analysis & Task Breakdown |
| Status | Draft — awaiting approval |
| Date | 2026-11-30 |
| Inputs | `03-functional-requirements.md` (FR-001–071), `04-non-functional-requirements.md` (NFR-001–052), `05-user-stories-and-use-cases.md`, `06-api-architecture.md` |
| Convention | Every design decision cites a source FR/NFR/US/UC. Design-only document — no code. |

**Scope discipline:** this document designs only what the approved requirements confirm. Every screen, control, and state below traces to an existing requirement. Confirmed exclusions (round trip, ID fields, charts, email/SMS, promo codes, etc.) are explicitly listed in §17 and are **absent from every design**. Items the requirements leave unspecified (e.g., gender option values) are flagged in §18 as open questions — never silently invented.

---

## 1. Design Goals and Visual Direction

### 1.1 Design goals

| # | Goal | Meaning in this product | Source |
|---|---|---|---|
| G1 | **Clean, modern, professional** | Uncluttered layouts, consistent spacing, restrained color, no decorative noise | NFR-042 |
| G2 | **Railway-appropriate** | Transit cues: station codes, route lines, departure-board numerals, ticket-shaped cards | NFR-042 |
| G3 | **Search first, zero friction** | Guests search and compare without an account; login only gates booking, never search | FR-031, FR-004 |
| G4 | **Never a blank screen** | Every async action loads visibly; every list has an empty state; every failure has a message and a way forward | NFR-040, NFR-048, FR-029 |
| G5 | **Honest status at a glance** | Booking status and payment status shown separately and never conflated; "Refunded" appears only as a payment status | FR-042, US-P-010 |
| G6 | **Accessible basics** | Labeled inputs, action-naming buttons, keyboard-completable flows (including seat selection), AA contrast, status never by color alone | NFR-044, NFR-045 |
| G7 | **One design language across roles** | Shared buttons, forms, tables, badges used by Passenger, Operator, and Admin areas | FR-069, NFR-042 |
| G8 | **Responsive 360 → 1440 px** | Core flows usable on mobile, tablet, desktop in latest Chrome, Edge, Firefox | NFR-038, NFR-039, US-P-016 |
| G9 | **Demo-friendly** | A live walkthrough (seed → login → search → book → pay → cancel) works without manual fixes | NFR-043 |
| G10 | **Trustworthy payment presentation** | UI *displays* payment status only; confirmation language never implies the browser redirect decides anything | FR-045, NFR-009 |

### 1.2 Visual direction

- **Character:** dependable public infrastructure. Solid, precise, calm — the feel of a modern transit operator, not a lifestyle brand.
- **Motifs (used sparingly):**
  - A thin **route line** motif (origin dot → line → destination dot) for journey summaries and the booking stepper.
  - **Station codes** in a monospaced/tabular treatment (e.g., `DHK → CTG`) as secondary identifiers.
  - **Departure-board numerals:** tabular figures for times, fares, seat numbers, PNR, countdowns so digits never shift layout.
  - **Ticket card:** the e-ticket uses a perforated-divider card metaphor (visual only).
- **Tone of copy:** plain, specific, action-oriented. Buttons name their action ("Confirm & Pay", "Cancel booking") — never "OK" or "Submit" where a specific verb exists (NFR-044).
- **What we deliberately avoid:** hero carousels, stock photography, decorative illustrations, marketing claims, promo banners, chart-heavy dashboards — none are supported requirements (X-8, X-11).
- **Brand:** no brand assets were provided; the wordmark is the project title, *"Railway Ticket Booking System"*. Logo/brand refresh is out of scope unless requested.

### 1.3 Design principles

1. **Guest-visible value before signup** — search, results, and train details are public (FR-031).
2. **The journey context never disappears** — origin, destination, date, passenger count, and selected train persist across the booking flow and after the login gate (FR-004).
3. **Exact expectations, exact counts** — selection counters, fare-per-passenger labels, and hold countdowns tell users precisely where they stand (FR-033, FR-034, FR-028).
4. **Consequences before commitments** — every irreversible action (Confirm & Pay, cancel booking, cancel schedule) shows a confirmation stating exactly what will happen (FR-038, FR-052, FR-019).
5. **Status is text first, color second** — every badge carries a word; color only reinforces it (NFR-045).
6. **Same parts everywhere** — one button set, one form set, one table pattern, one badge set across all roles (NFR-042).

---

## 2. Color Palette and Typography

### 2.1 Color system (semantic tokens)

Colors are defined as semantic tokens (not per-element values) so light/dark swap cleanly (FR-068/069). All text/background pairs below are chosen to meet **WCAG AA (≥ 4.5:1)** in both themes (NFR-045).

**Light theme**

| Token | Hex | Use |
|---|---|---|
| `bg` | `#F6F8FA` | Page background |
| `surface` | `#FFFFFF` | Cards, tables, forms |
| `surface-alt` | `#EEF2F7` | Table headers, subtle bands |
| `border` | `#E2E8F0` | Dividers, input borders |
| `text` | `#0F172A` | Primary text |
| `text-secondary` | `#475569` | Secondary text |
| `text-muted` | `#64748B` | Captions, placeholders |
| `primary` | `#1D4ED8` | Primary buttons, links, selected seats |
| `primary-hover` | `#1E40AF` | Hover/pressed |
| `primary-soft` | `#EFF6FF` | Selected rows, info tints |
| `success` | `#15803D` | Success text |
| `success-soft` | `#DCFCE7` | Success fills |
| `warning` | `#B45309` | Delay/hold-warning text |
| `warning-soft` | `#FEF3C7` | Delay/hold fills |
| `danger` | `#B91C1C` | Errors, destructive text |
| `danger-soft` | `#FEE2E2` | Error fills, booked-seat tint |
| `info` | `#0369A1` | Informational text |

**Dark theme**

| Token | Hex | Use |
|---|---|---|
| `bg` | `#0B1220` | Page background |
| `surface` | `#1E293B` | Cards, tables, forms |
| `surface-alt` | `#24344D` | Table headers, subtle bands |
| `border` | `#334155` | Dividers, input borders |
| `text` | `#F8FAFC` | Primary text |
| `text-secondary` | `#CBD5E1` | Secondary text |
| `text-muted` | `#94A3B8` | Captions, placeholders |
| `primary` | `#60A5FA` | Links, accents, selected-seat outline |
| `primary-fill` | `#2563EB` | Primary button fill (white label) |
| `primary-soft` | `#172554` | Selected rows, info tints |
| `success` | `#4ADE80` | Success text |
| `success-soft` | `#052E16` | Success fills |
| `warning` | `#FBBF24` | Delay/hold-warning text |
| `warning-soft` | `#451A03` | Delay/hold fills |
| `danger` | `#F87171` | Errors, destructive text |
| `danger-soft` | `#450A0A` | Error fills |
| `info` | `#38BDF8` | Informational text |

### 2.2 Status color mapping (color = reinforcement, word = meaning)

| Status family | Values | Light fill / text | Dark fill / text | Word shown |
|---|---|---|---|---|
| Booking (FR-042) | Pending Payment | `#FEF3C7` / `#B45309` | `#451A03` / `#FBBF24` | "Pending payment" |
| | Confirmed | `#DCFCE7` / `#15803D` | `#052E16` / `#4ADE80` | "Confirmed" |
| | Cancelled | `#FEE2E2` / `#B91C1C` | `#450A0A` / `#F87171` | "Cancelled" |
| | Expired | `#EEF2F7` / `#64748B` | `#24344D` / `#94A3B8` | "Expired" |
| Payment (FR-042) | Pending / Successful / Failed / Refunded | same families as above | same families as above | exact payment word — **never** shown as a booking status |
| Schedule (FR-018) | Scheduled | `#EFF6FF` / `#1D4ED8` | `#172554` / `#60A5FA` | "Scheduled" |
| | Delayed | `#FEF3C7` / `#B45309` | `#451A03` / `#FBBF24` | "Delayed" |
| | Cancelled | `#FEE2E2` / `#B91C1C` | `#450A0A` / `#F87171` | "Cancelled" |
| | Completed | `#EEF2F7` / `#64748B` | `#24344D` / `#94A3B8` | "Completed" |

### 2.3 Seat state colors

| State | Light | Dark | Non-color cue (NFR-045) |
|---|---|---|---|
| Available | `surface` fill, `border` outline | same | plain seat, legend word "Available" |
| Selected (by me) | `primary` fill, white label | `primary-fill` fill, white label | check icon + live count in counter |
| Held (another session) | `warning-soft` fill, `warning` outline | `warning-soft` fill, `warning` outline | clock icon, legend word "Held" |
| Booked | `danger-soft` fill, muted outline | dark muted fill | cross (×) icon inside seat, legend word "Booked" |

### 2.4 Typography

| Aspect | Specification | Source/rationale |
|---|---|---|
| Font family | `Inter` (optional, self-hosted) with full system fallback stack: `system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` | NFR-014 (page ≤ 3 s — no render-blocking web font dependency; system stack is the guaranteed baseline) |
| Numerals | Tabular figures for times, fares, seat numbers, PNR, countdowns, KPI values | Departure-board clarity; layout stability |
| Scale (desktop → mobile) | Hero 32/26 · H1 30/24 · H2 24/20 · H3 20/18 · Body 16/16 · Small 14/14 · Caption 12/12 | Legibility floor 12 px; body 16 px prevents mobile zoom on inputs |
| Weights | 400 body · 500 labels/emphasis · 600 headings & key numbers · 700 hero | Single-family hierarchy |
| Line height | 1.5 body, 1.2 headings | Reading comfort |
| Currency | BDT with `৳` prefix, integer amounts only (fares are `round(...)` values) | FR-024, money convention in 06 |
| PNR | Monospaced/tabular treatment, visually prominent (e.g., `BK-8F3K2`) | FR-041, US-P-011 |
| Times | Single consistent format across the app (24-hour recommended) | Consistency; exact format flagged in §18 |

### 2.5 Iconography

- One outline icon set, 16/20/24 px, stroke-consistent.
- Icons **always** accompany — never replace — status words and seat-state labels (NFR-045).
- Icon-only controls (e.g., notification bell, theme toggle) carry accessible labels and tooltips.

---

## 3. Layout and Navigation Structure

### 3.1 Global frame

- **Public pages & passenger area:** top header + content container (max width 1200 px) + minimal footer (project title only — no unsupported links, social icons, or app badges).
- **Operator & Admin areas:** same header + left sidebar (240 px) for navigation + fluid content area. Sidebar gives the many admin sections room to breathe while keeping one consistent pattern across both dashboards (NFR-042).
- **Header contents (left → right):** wordmark (link to search home) · primary nav · notification bell with unread badge (authenticated roles) · theme toggle · auth actions or user menu.

### 3.2 Role-based navigation matrix

| Role | Primary nav items | User menu |
|---|---|---|
| Guest | Search (home) | Login · Register · theme toggle |
| Passenger | Search · My Bookings · Notifications | Email + "Passenger" role label · Logout · theme toggle |
| Operator | Dashboard (Assigned Trains) · Routes · Schedules · Bookings · Seat Availability | Email + "Operator" · Logout · theme toggle |
| Admin | Dashboard · Bookings · Users · Trains · Stations · Routes · Schedules · Coaches & Seats · Fares · Notifications (bell) | Email + "Admin" · Logout · theme toggle |

**Rules:**
- Navigation renders only what the role may use; the backend still rejects everything else independently (FR-005, FR-067) — hiding is presentation, never the control.
- After login, role determines landing: Passenger → preserved booking flow (if returning from the login gate, FR-004) or search home; Operator → assigned-train dashboard; Admin → admin dashboard.
- Logout always available from the user menu (FR-003).

### 3.3 Page inventory (information architecture)

| Route (proposed) | Page | Roles | Source |
|---|---|---|---|
| `/` | Search home | Public | FR-026, FR-031 |
| `/search` | Search results (+ train details panel) | Public | FR-027–029 |
| `/login` | Login | Public | FR-002 |
| `/register` | Register | Public | FR-001 |
| `/book/seats` | Seat selection (visual seat map) | Passenger | FR-032–034 |
| `/book/details` | Passenger information form | Passenger | FR-037 |
| `/book/review` | Review booking | Passenger | FR-038 |
| `/success` | Payment result — success (display only) | Passenger | FR-043, NFR-009 |
| `/failure` | Payment result — failure/expired | Passenger | FR-044, NFR-050 |
| `/bookings` | Booking history | Passenger | FR-049 |
| `/bookings/:id` | Booking detail | Passenger, Admin | FR-051, FR-048 |
| `/bookings/:id/ticket` | Printable e-ticket | Passenger, Admin | FR-050 |
| `/notifications` | Notifications page | Passenger, Operator, Admin | FR-059 |
| `/operator` | Assigned trains (dashboard home) | Operator | FR-065 |
| `/operator/routes` | Routes of assigned trains (read-only) | Operator | FR-065 |
| `/operator/schedules` | Schedules of assigned trains (+ Mark Delayed) | Operator | FR-020, FR-065 |
| `/operator/bookings` | Bookings for assigned trains (read-only) | Operator | FR-066 |
| `/operator/seats` | Seat availability per schedule (read-only) | Operator | FR-066 |
| `/admin` | Dashboard with 5 KPI cards | Admin | FR-062 |
| `/admin/bookings` | Global bookings search + cancel | Admin | FR-063, FR-053 |
| `/admin/users` | Users & operators management | Admin | FR-008–011 |
| `/admin/trains` | Train CRUD + operator assignment | Admin | FR-012, FR-010 |
| `/admin/stations` | Station CRUD | Admin | FR-014 |
| `/admin/routes` | Route builder (ordered stops) | Admin | FR-016, FR-017 |
| `/admin/schedules` | Schedule CRUD + cascade cancel | Admin | FR-018, FR-019 |
| `/admin/coaches` | Coach & seat layout per train (+ class availability) | Admin | FR-022, FR-023 |
| `/admin/fares` | Per-km fare rates per (train, class) | Admin | FR-024, FR-025 |

*No pagination, sorting, or filter controls appear anywhere they are not confirmed (see §17, §18).*

### 3.4 Booking stepper (persistent within the booking flow)

Steps: **1 Seats → 2 Details → 3 Review → 4 Payment**, followed by the result page.

- Rendered as a horizontal stepper at the top of every `/book/*` page; collapses to a compact "Step 2 of 4" progress line on mobile.
- **Journey summary bar** sits directly under the stepper on every booking step: `From → To` with station codes, journey date, passenger count, train name/number, class. This is the visual guarantee that search details and the selected train survive the flow (FR-004, US-G-003).
- **Hold countdown** (10:00, MM:SS) is pinned in the stepper row from the moment the hold is created (entry to step 2) through payment (FR-034). Color shifts to warning below 2:00; at 0:00 the user sees the hold-expired state (§15) and returns to step 1.
- Steps before payment are revisitable (back navigation preserves entered data); step 3 is mandatory — no path reaches payment without review (FR-038).

### 3.5 Common layout patterns

| Pattern | Specification |
|---|---|
| Spacing scale | 4 / 8 / 12 / 16 / 24 / 32 / 48 px |
| Radius | Cards 8 px · inputs & buttons 6 px · badges full |
| Cards | `surface` on `bg`, 1 px `border`, subtle shadow in light theme; borders (not shadows) carry separation in dark theme |
| Forms | Label above input; hint text below; inline error directly under the field in `danger` text with an alert icon; inputs ≥ 44 px tall |
| Tables | Header row `surface-alt`; row dividers; status badges inline; row actions as text buttons; horizontal scroll only inside the table container on narrow screens |
| Buttons | Primary (filled `primary`), Secondary (outline), Destructive (filled `danger`), Ghost. Full-width in sticky mobile action bars. Loading state keeps width, swaps label for spinner + verb ("Confirming…") |
| Dialogs | Reserved for destructive/irreversible confirmations only (cancel booking, cancel schedule, deactivate user, release warning) with explicit consequence text |
| Sticky action bar | On mobile booking pages: total amount (left) + primary action (right) |

---

## 4. Public Website Pages

### 4.1 Search home (`/`)

**Purpose:** let a guest start a search in seconds (US-G-001).

**Anatomy:**
1. Header (guest variant).
2. Compact hero: title *"Search trains"* + one line of guidance. No marketing claims.
3. **Search form card** — required fields:
   - **From** — dropdown listing **Active stations only** (name + code + city) (FR-015).
   - **To** — same dropdown source (FR-015).
   - **Journey date** — date input, min = today, max = today + 30 days (FR-026).
   - **Number of passengers** — stepper/selector, 1–6 (FR-026, FR-039). 7+ impossible to enter.
   - **Search** button.
4. **Optional filters** (collapsed by default, expandable): train name, train number, class (Shovon / Shovon Chair / First Class / AC), departure time (FR-026). Blank filters = ignored (US-P-003).
5. Footer (minimal).

**Validation (inline, no search executed) — copy per NFR-049:**

| Condition | Message |
|---|---|
| From = To | "Origin and destination must be different stations." |
| Date in the past | "Journey date cannot be in the past." |
| Date > 30 days | "Choose a date within the next 30 days." |
| Passengers < 1 or > 6 | "Enter between 1 and 6 passengers." |

**Explicitly absent:** round-trip control (X-2), station autocomplete (dropdowns are the confirmed control, FR-015), promo/discount fields (X-8), fare-class pricing previews (age-based pricing does not exist, X-4).

### 4.2 Login (`/login`)

- Email + password fields, "Log in" button, link to Register.
- Error copy: invalid credentials → "Email or password is incorrect." Rate-limited (429) → "Too many attempts. Please wait a moment and try again." (NFR-010, NFR-048).
- **Login-gate variant:** when reached from the booking flow, a notice bar appears above the form: *"Sign in to continue your booking — your search and selected train will be kept."* After login the user returns to the exact step with context intact (FR-004, UC-20). No seat holds exist during the logged-out gap (FR-004) — nothing in the UI implies otherwise.
- **No "Forgot password?" link** — self-service reset is out of scope (X-12); password recovery is an Admin action (FR-007).

### 4.3 Register (`/register`)

- Email + password (≥ 8 chars, hint shown live: "At least 8 characters"), "Create account" button, link to Login.
- Errors: duplicate email → "An account with this email already exists."; short password → "Password must be at least 8 characters." (FR-001).
- On success: account created and user logged in immediately (FR-001), then returned to the preserved flow or search home.

### 4.4 Public search & results pages

- No login wall anywhere on search/results (FR-031); the only gated action is **Select/Book** (§8).
- Guest sees full result rows including fares and seat counts (US-G-002).

---

## 5. Passenger Dashboard Pages

> **Note:** no statistics/KPI dashboard is confirmed for passengers. The passenger's authenticated area = the booking flow + the four pages below. Designers must not add passenger analytics widgets (would violate X-11 scope discipline).

### 5.1 My Bookings (`/bookings`)

- List of **the owner's own bookings only**, sorted newest first (FR-049, FR-006).
- Each row/card: booking reference (PNR once confirmed; booking ID before that), journey date, train, `From → To`, **booking status badge**, **payment status badge** (both shown separately, US-P-010), actions:
  - **View** — booking detail
  - **E-ticket** — only when Confirmed (FR-050)
  - **Cancel** — only when eligible (FR-052 rules precomputed as `cancelEligible`)
- Expired and Cancelled bookings remain listed with their outcome (US-P-012).
- Empty state: "You haven't booked any tickets yet." + "Search trains" action (NFR-040).
- No status filters or sorting controls (not confirmed for passengers; see §18).

### 5.2 Booking detail (`/bookings/:id`)

Sections:
1. **Header:** booking reference + booking status badge + payment status badge + creation timestamp.
2. **Journey card:** train name/number/type, journey date, boarding station + departure time, alighting station + arrival time, class, coach & seat numbers.
3. **Passengers table:** name, age, gender, coach, seat, fare per passenger.
4. **Amount card:** fare per passenger × count = **total**; a line "Fees: ৳0 (none apply)" to satisfy the review/fee-transparency rule (BR-03, X-5).
5. **Timeline:** Booking created → Payment (status + time) → Confirmed / Expired / Cancelled (whichever applies), each step with timestamp (FR-051).
6. **Actions:**
   - **Cancel booking** — shown only when eligible (≥ 2 h before departure) (FR-052). Confirmation dialog: *"Cancel this booking? All 3 seats will be released immediately and a full refund of ৳X will be issued (test mode). Cancellation applies to the whole booking."* (FR-054, FR-055, FR-056).
   - When ineligible: the button is absent and a notice explains: *"Cancellation is available up to 2 hours before departure."* (NFR-049).
   - **View e-ticket** — only when Confirmed (FR-050).
   - **Notifications link** — jumps to the notifications page (FR-051).

### 5.3 E-ticket (`/bookings/:id/ticket`) — see §12

### 5.4 Notifications (`/notifications`) — see §13

### 5.5 Passenger navigation & session

- User menu: email + role label + Logout (FR-003).
- No profile-editing page exists (not confirmed) — the account email is display-only and equals the booking contact email (FR-037).

---

## 6. Operator Dashboard Pages

**Framing:** the operator area is a **read-only monitoring console** with exactly one write action — marking a schedule Delayed (FR-020, FR-065–067). Every page carries a subtle "Read-only" context where helpful, and **no create/edit/delete/cancel controls are rendered anywhere** (FR-067: no UI affordances for denied actions).

### 6.1 Assigned trains (`/operator` — dashboard home)

- Table of trains where Operator ID = current user (server-scoped; FR-065): train name, number, type, status badge (Active/Inactive), routes count, upcoming schedules count (derived display of listed data).
- Empty state: "No trains are assigned to you yet." (NFR-040).
- **No** "Create train" button, **no** edit/deactivate controls (FR-013, FR-067).

### 6.2 Routes (`/operator/routes`)

- Read-only route list filtered to assigned trains: route name, train, ordered stops preview (station, arrival, departure), total distance, status.
- Stop list is expandable: sequence, station, arrival, departure, stop duration, cumulative distance from origin (FR-016/017 fields, read-only).

### 6.3 Schedules (`/operator/schedules`)

- Table: train, route, journey date, departure → arrival, status badge (Scheduled / Delayed / Cancelled / Completed) (FR-018, FR-021).
- Filters (confirmed for this screen's data): by train, date, status (mirrors API query params).
- **Single action: "Mark as Delayed"** — enabled only when status = Scheduled and train is assigned (UC-10 preconditions). Confirmation dialog: *"Mark this schedule as Delayed? Passengers with confirmed bookings on this journey will be notified."* (FR-020, FR-060 event 5).
- All other status changes are absent from the UI (FR-020/067: operator cannot set Cancelled/Completed or edit schedule fields).
- Cancelled/Completed schedules remain visible for reference but are excluded from booking/search logic (FR-021) — the UI shows their status, never a "book" affordance.

### 6.4 Bookings (`/operator/bookings`)

- Read-only list scoped to assigned trains (FR-066): PNR/booking ref, journey date, train, seats, booking status, payment status.
- **No cancel action of any kind** (FR-053/067: operators cannot cancel bookings).
- Empty state: "No bookings for your assigned trains."

### 6.5 Seat availability (`/operator/seats`)

- Schedule selector (assigned schedules only) → **read-only seat map** (same component as §9, selection disabled, "View only" label).
- Shows per-schedule occupancy: available / held / booked counts + legend (FR-066, NFR-034).
- Occupancy context line: "Occupancy for journey on <date> — the same seats may be free on other dates." (NFR-034)

---

## 7. Admin Dashboard Pages

**Framing:** one consistent **table + form CRUD pattern** across every data screen (FR-064), shared components with the rest of the app (NFR-042). All destructive operations use confirmation dialogs; all referenced entities are **deactivated, never hard-deleted** — buttons say **"Deactivate"**, never "Delete" (NFR-036).

### 7.1 Dashboard (`/admin`)

- **Exactly 5 KPI cards** (FR-062): Total users · Total trains · Total bookings · Today's bookings · **Total successful payments (৳)** (sums Successful payments only).
- Zero data renders `0` without crashing (UC-15).
- **No charts, graphs, or analytics widgets of any kind** (X-11).
- Below the cards: quick links to the admin sections (navigation only).

### 7.2 Bookings oversight (`/admin/bookings`)

- Global list across all trains/operators (FR-063) with confirmed filters: **PNR, user, train, date, status** (free-text/date/select inputs).
- Columns: booking ref/PNR, user email, train, journey date, seats, booking status badge, payment status badge, actions.
- Actions: **View detail** (reuses `/bookings/:id` layout), **View ticket data** (ticket-equivalent detail, FR-050), **Cancel** (FR-053).
- Cancel dialog states the full cascade: *"Cancel booking BK-XXXXXX? All seats on this journey will be released immediately and a full refund (test mode) will be issued. The passenger will be notified."* (FR-053, FR-055, FR-056, FR-060). Admin cancellation is not bound by the passenger 2-hour rule (FR-052 applies to passengers only).
- Empty state per filter combination: "No bookings match your search." + "Clear filters" (NFR-040).

### 7.3 Users & operators (`/admin/users`)

- Table: name, email, role badge (Passenger / Operator / Admin), status (Active/Inactive), actions.
- Filters (confirmed API params): search `q`, role.
- **Create user** form: name, email, password (≥ 8), role select (FR-008 — roles exactly Passenger/Operator/Admin).
- **Edit:** change role, edit fields, **Deactivate** (prevents login; FR-008/009) with confirmation: *"Deactivate this user? They will no longer be able to log in."*
- **Reset password** action per row (FR-007/011): dialog with new password field (≥ 8 chars) + success message "Password updated. The user must use the new password to log in."
- Operators are managed here as users with the Operator role (FR-009) — no separate operator module.
- No forgot-password/self-service recovery UI exists anywhere (X-12).

### 7.4 Trains (`/admin/trains`)

- Table: name, number, type (Intercity, Express, …), assigned operator, status badge, actions (Edit, Deactivate) (FR-012).
- Create/Edit form: train name, train number (**unique** — duplicate error: "Train number already exists."), train type, operator select (assign/reassign, FR-010), status (Active/Inactive).
- Inactive trains: shown with status badge, excluded from search/new schedules (FR-012) — the UI notes this on deactivation confirmation: *"Inactive trains will not appear in search and cannot have new schedules."*
- No hard delete anywhere (trains referenced by bookings; NFR-036).

### 7.5 Stations (`/admin/stations`)

- Table: name, code, city, address, status, actions (FR-014).
- Create/Edit: name, code (**unique** — "Station code already exists."), city, address, status.
- Deactivation confirmation notes: *"Inactive stations will not appear in search dropdowns."* (FR-014/015)

### 7.6 Route builder (`/admin/routes`)

- Routes list filtered by train (API `trainId` param) → open/edit a route.
- **Builder:** train select (required; a route belongs to exactly one train, FR-016) + route name + **ordered stops table** with rows: sequence number, station (Active-station dropdown), arrival time, departure time, stop duration (derived from arrival/departure), distance from origin (cumulative, computed/stored by the system, FR-016).
- Row actions: add stop, remove stop, reorder. Minimum 2 stops (FR-017).
- Inline validation (FR-016): "Each station can appear only once in a route." · "Sequence numbers must increase strictly." · "Arrival and departure times are required for every stop."
- Saving a 3+ stop route with distinct times must succeed (FR-017 acceptance).
- Routes referenced by bookings: deactivate only (status), never delete (NFR-036).

### 7.7 Schedules (`/admin/schedules`)

- Table: train, route, journey date, departure → arrival, status badge, actions (FR-018).
- Filters (confirmed API params): train, date, status.
- **Create form:** train → route select **filtered to that train's routes** (mismatch impossible to submit; server rejects too, FR-018), journey date, departure date/time, arrival date/time. Status defaults to **Scheduled**.
- **Edit:** schedule fields + status among exactly the four values (Scheduled / Delayed / Cancelled / Completed, FR-018).
- **Cancel schedule (cascade)** — destructive button + dialog with explicit warning (FR-019, UC-09):
  > *"Cancel schedule <train, date>? This will: cancel every confirmed booking on this journey, release all seats immediately, issue full refunds (test mode), and notify every affected passenger. This cannot be undone."*
- Post-action summary toast/notice: "Schedule cancelled. N bookings cancelled, seats released, refunds issued, passengers notified." (FR-019 acceptance)
- Cancelled/Completed schedules are excluded from search/booking by the backend (FR-021); the UI shows their terminal status only.

### 7.8 Coaches & seats (`/admin/coaches`)

- Train selector → coach list for that train (FR-022).
- Per coach: coach code + seat numbers list (add/remove seat number chips) + class assignment (**Shovon, Shovon Chair, First Class, AC** — FR-023).
- Help text: *"This layout applies to every date this train runs; seat occupancy is tracked separately per journey date."* (FR-022, NFR-034)
- **Class availability** is implied by configuration: classes with no coach/seat config (or no fare rate) are not offered for that train (FR-023, FR-025) — the UI shows only configured classes.
- Coaches referenced by bookings: soft-delete only (NFR-036).

### 7.9 Fares (`/admin/fares`)

- Table: train, class, rate per km (BDT/km), actions (FR-024).
- Filters: train, class.
- Create/Edit: train + class + rate — **unique (train, class)**; duplicate error: "A fare rate for this train and class already exists." (FR-024)
- Inline note: *"Rates apply to future searches and bookings only. Existing bookings keep their original fare."* (FR-024)
- Missing rate blocks booking for that (train, class) everywhere (FR-025) — search/checkout never display a zero or undefined fare.

### 7.10 Admin session extras

- Notification bell + Notifications page (FR-059) — Admin receives the same in-app notification mechanism (e.g., operational confirmations where produced).
- Admin can open **any** booking's detail and ticket-equivalent view (FR-051, FR-063).

---

## 8. Train Search Results and Train Details UI

### 8.1 Results page (`/search`)

- **Search summary bar** at top: `From → To`, date, passengers, plus **"Edit search"** returning to the form with values preserved.
- **Filters bar** (collapsible): train name, train number, class, departure time (FR-026). Applying narrows results; clearing restores the full set (US-P-003). Results update with visible loading feedback (NFR-040).
- **Result list:** one card per direct train (FR-027 — direct, single-train journeys only; the UI states this once: *"Direct trains only"*).

### 8.2 Result row anatomy (every row contains all FR-028 fields)

| Zone | Content |
|---|---|
| Identity | Train name · train number · type badge (e.g., Intercity) · schedule status badge if Delayed (FR-021) |
| Journey | Departure time (bold, tabular) — boarding station name → Arrival time — alighting station name; **duration** between them; journey date |
| Availability | **Seats available** for the requested party (low-availability cue when few, e.g., "4 seats left" — informational only); available **class chips** (only configured + fare-rated classes, FR-023/025) |
| Fare | **Fare per passenger** in ৳, explicitly labeled "per passenger" (FR-028; totals belong to checkout) — computed server-side as `round(journey distance × per-km rate)`; the UI never computes or edits money |
| Action | **Select** button (primary) |

- **Select while logged out:** opens Login/Register with the login-gate notice (§4.2); after login the user returns to seat selection for that schedule with search context preserved and seats revalidated (FR-004, UC-20). No holds exist before login.
- **Select while logged in:** proceeds to `/book/seats` for that schedule.

### 8.3 Train details

- Each result row expands (inline disclosure) into a **details panel** containing only confirmed data:
  - Full identity block: name, number, type, operator-visible status (Scheduled/Delayed).
  - Journey segment detail: boarding station + departure, alighting station + arrival, duration, journey date, route name.
  - **Stops along the journey** (ordered list with arrival/departure, stop duration, cumulative distance) — presentation of confirmed route data (FR-016/017). *Scope note: if reviewers prefer strict minimalism, this block can be trimmed to boarding/alighting points only (FR-028) without touching any other design.*
  - Class list with **fare per passenger per class** for this journey (only classes with coach config + fare rate).
  - Seats available, schedule status.
  - **Select** button (same login-gate behavior).
- No seat map on the public page — the seat map requires authentication (FR-032 endpoints are Passenger-scoped).

### 8.4 Empty & error states on results (FR-029, NFR-040)

- **Empty:** illustrated (simple line-art train) empty state — *"No trains found for this route on <date>."* + guidance: *"Try a different date, check your filters, or review available stations."* + "Edit search" button. Never a blank screen.
- **Loading:** skeleton rows matching the result-row anatomy (no layout shift).
- **Failure:** friendly error state — *"We couldn't complete your search. Please try again."* + Retry (NFR-048, NFR-022).

---

## 9. Visual Seat Map and Seat Selection UI

### 9.1 Page structure (`/book/seats`)

1. Stepper + journey summary bar + hold countdown slot (§3.4).
2. **Class/coach selector:** chips/tabs for the classes configured on this train (Shovon, Shovon Chair, First Class, AC) — only classes with layout + fare rate (FR-023, FR-025). Coach tabs within a class if the train has multiple coaches of it (FR-022).
3. **Seat map** for the selected coach/class, rendered from the configured seat layout (FR-032).
4. **Legend** (always visible, sticky at the bottom on mobile): Available · Selected · Held · Booked — each with icon + word (NFR-045).
5. **Selection counter:** "Selected 2 of 3 seats".
6. **Selection guidance line:** *"Select exactly 3 seats to continue."* (FR-033).
7. **Primary action:** "Continue to passenger details" — **disabled until the exact count is selected** (FR-033).
8. Occupancy context: *"Seat availability for journey on <date>. The same seats may be free on other dates of this train."* (NFR-034)

### 9.2 Seat states and interaction

| State | Behavior |
|---|---|
| Available | Click/keyboard-select toggles to Selected (up to N) |
| Selected (mine) | Click again to deselect; counted live in the counter |
| Held (another active session) | Non-interactive, dimmed with clock icon (FR-032) |
| Booked (confirmed) | Non-interactive, crossed-out with × icon (FR-032) |

- **Exact-count rule (FR-033):** selecting the Nth seat locks further selection; attempting N+1 shows: *"You've selected all 3 seats — deselect one to change."* Proceed is blocked below N: *"Select 1 more seat to continue."*
- **Max 6** seats (FR-039) — the counter can never exceed the searched passenger count.
- Adjacency is **not** enforced (nearest-free grouping is explicitly optional and not built — FR-033 note).
- **Conflict handling:** if a seat is taken before/while holding (409 `SEAT_UNAVAILABLE`): inline notice — *"One or more selected seats are no longer available — please reselect."* the map refreshes, selection resets as needed (NFR-048, UC-04 alt 4a).
- **Hold creation:** on exact-count Continue, the hold is created (10 minutes, FR-034) and the countdown appears in the stepper; on success → step 2. If the hold request fails due to a race → same conflict notice.
- **Accessibility (NFR-044):** seats are focusable, selectable with Enter/Space, arrow-key navigation between seats, each seat exposing number + state to screen readers ("Seat 5A, available"). Every action reachable by keyboard alone.
- **Per-schedule isolation is stated, not assumed:** the map always shows occupancy for the selected schedule only (NFR-034).

### 9.3 Hold countdown & expiry in the flow

- Countdown visible from hold creation through payment (FR-034): `09:42` format, tabular figures.
- Under 2:00 → warning color + text "Your seats are being held — time left to pay."
- At 0:00 → hold-expired state (§15): *"Your seat hold has expired and the seats were released. Please select your seats again."* + "Back to seat selection" (FR-035, NFR-050). The user can restart cleanly; no zombie hold blocks anyone.

### 9.4 Read-only variant (Operator)

- Same map component, selection disabled, "View only" badge, occupancy counts header (FR-066). Used on `/operator/seats`.

---

## 10. Booking Steps and Passenger Information Form

### 10.1 Step flow overview

| Step | Page | Gate to proceed |
|---|---|---|
| 1 | Seat selection (§9) | Exactly N seats selected; hold created (10:00 starts) |
| 2 | Passenger details (§10.2) | All required fields valid for every passenger |
| 3 | Review (§11) | Explicit confirmation via "Confirm & Pay" |
| 4 | Payment (Stripe hosted page) | Test-mode payment completed, failed, or abandoned |
| → | Result: `/success` or `/failure` | Display only (NFR-009) |

- The journey summary bar and countdown persist across steps 1–4 (FR-004, FR-034).
- Back navigation preserves all entered data; the flow never silently discards input.
- Login gate (if applicable) occurs before step 1 with full context return (FR-004).

### 10.2 Passenger information form (`/book/details`)

- **One passenger card per selected seat**, titled "Passenger 1 of 3" … up to 6 (FR-037, FR-039). Each card shows its assigned coach & seat number (read-only — seat choice happened in step 1).
- Fields per passenger:

| Field | Requirement | Control |
|---|---|---|
| Full name | **Required** | Text input |
| Age | **Required** | Number input |
| Gender | **Required** | Select *(option values are an open item — §18; requirements confirm the field, not the values)* |
| Phone | Optional | Text input |

- **Contact email block:** read-only display of the logged-in account email, labeled *"Booking contact email"* (FR-037 — contact email = account email).
- **Explicitly absent:** national ID/passport fields anywhere in the form or data (X-3); no child/adult fare logic (X-4) — every passenger pays the per-passenger fare.
- **Validation (inline + summary):** submit is blocked until every required field is filled: *"Full name is required."* · *"Age is required."* · *"Gender is required."* Entered data is never cleared on validation failure (NFR-048/049).
- **Primary action:** "Continue to review" → step 3. Server revalidates seat count = passenger count ≤ 6 before the booking is created (FR-039).

---

## 11. Booking Review and Stripe Payment Flow

### 11.1 Review screen (`/book/review`) — mandatory (FR-038)

Sections (exactly the confirmed content):

1. **Journey:** train name/number/type · journey date · boarding station + departure time · alighting station + arrival time · class.
2. **Seats:** coach & seat numbers for all passengers.
3. **Passengers:** name, age, gender, phone (if given) — one row each.
4. **Fare breakdown:**
   - Fare per passenger: ৳X (× N passengers)
   - **Fees: ৳0 — no booking or service fees apply** (BR-03 / X-5, shown explicitly so the "applicable fees (none)" requirement is visible)
   - **Total payable: ৳Y** — displayed prominently, equal to Σ passenger fares (FR-038)
5. **Hold countdown** continues in the stepper row (FR-034).
6. **Primary action: "Confirm & Pay"** — the only control that proceeds (FR-038).
7. Secondary: "Back to details" (edits preserved).

- **No payment path skips review:** direct navigation to checkout/review URLs without completed prior steps is rejected by the app (FR-038 acceptance) — the UI offers no shortcuts.
- Navigating away and back within the hold window restores the same review state.

### 11.2 Stripe Checkout (test mode) (FR-043)

- Pressing "Confirm & Pay": the booking is created as **Pending Payment** (FR-040), payment record **Pending**, seats held — then the browser **redirects to Stripe's hosted Checkout page (test mode)**.
- Pre-redirect transition state on the button/page: *"Preparing secure checkout…"* (loading state, NFR-040).
- A short notice before redirect: *"You'll be redirected to Stripe's secure checkout to pay in test mode. No real money is charged."* (FR-043 — test mode is a confirmed fact and is stated honestly).
- The app **does not collect card details anywhere** — no card form exists in this design (payment lives entirely on Stripe's page).
- The countdown remains visible until redirect; if the hold expires during payment, the failure path handles it (§11.4).

### 11.3 Success result (`/success`) — display only (FR-045, NFR-009)

- The page reads the booking's **actual status from the backend** — it never infers success from the redirect (NFR-009).
- **Confirmed state:** large success mark · **"Booking confirmed"** · PNR prominently (`BK-8F3K2` style, FR-041) · mini journey summary · payment status "Successful" · actions: **View e-ticket**, **View booking**, **My bookings** · note: a confirmation notification has been added to your notifications (FR-060 event 1).
- **Still-processing state** (webhook not yet observed — allowed by NFR-019): status spinner — *"Finalizing your payment… this usually takes a few seconds."* with a **"Check status"** refresh action; the page converges to the true status on refresh (no false "confirmed" ever shown).
- **Not-paid state** (e.g., visiting `/success` without paying): neutral notice — *"No completed payment was found for this session."* + "Search trains" — confirming nothing (NFR-009 acceptance).

### 11.4 Failure result (`/failure`) (FR-044, NFR-050)

- Friendly failure mark + **specific** message for the actual outcome:
  - Payment failed / cancelled on Stripe → *"Payment didn't go through. No money was charged and your seats have been released."*
  - Hold expired → *"Your seat hold expired before payment completed. Your seats have been released."*
  - Booking abandoned → *"This booking expired because payment wasn't completed."*
- Payment status shown as **Failed** / booking as **Expired** (never "Confirmed") (FR-042, FR-044).
- Recovery actions: **"Search trains"** and, where the journey still exists, **"Try booking again"** (returns to search/seat selection for that schedule) (NFR-050).
- A confirmation-notification note appears where the event produced one (payment failed → event 2, FR-060).
- Copy never exposes internals (no session IDs, no stack traces) (NFR-051).

---

## 12. Booking History and E-Ticket Design

### 12.1 Booking history (`/bookings`)

- Sorted by recency; owner-only (FR-049, FR-006).
- Row/card fields: booking reference · journey date · train · `From → To` · booking status badge · payment status badge · actions (View · E-ticket · Cancel when eligible).
- **No filters/sorting/pagination controls** for passengers (not confirmed; see §18). Long lists scroll naturally; pagination may be added later if confirmed.
- Statuses are exact enum words only (FR-042): Pending Payment / Confirmed / Cancelled / Expired; payment: Pending / Successful / Failed / Refunded.
- Empty state: "You haven't booked any tickets yet." + Search action (NFR-040).

### 12.2 Booking detail — see §5.2 (timeline, cancel eligibility, amounts)

### 12.3 Printable e-ticket (`/bookings/:id/ticket`) (FR-050)

**Availability:** only when booking status = **Confirmed** (FR-050). For Pending/Expired/Cancelled bookings the page shows the status notice instead — *"An e-ticket is available for confirmed bookings."* with the current status badge (no valid ticket renders).

**Ticket content — all six confirmed data groups:**

1. **Booking reference:** PNR, large tabular treatment (FR-041).
2. **Train details:** train name, number, type; class.
3. **Journey:** journey date; boarding station + departure; alighting + arrival.
4. **Passenger details:** name, age, gender — one row per passenger.
5. **Coach & seat numbers:** mapped per passenger.
6. **Fare information:** fare per passenger, total paid; payment status "Successful".

Plus: contact email, booking status, issue timestamp.

**Design:**
- Ticket-card metaphor: header band with wordmark + PNR; perforated-divider (visual only) between journey and passenger sections; footer with booking status.
- **Print styles:** header/nav/buttons/actions hidden; white background, black text; A5/A4-friendly single-page layout; page-break avoidance inside the passenger table; print only renders for Confirmed bookings (FR-050, "browser print-friendly").
- Screen version offers **Print / Save as PDF** (browser print dialog) and "Back to booking".
- Admin can open the same ticket-equivalent detail for any booking (FR-050/063).

---

## 13. Notifications UI

### 13.1 Entry points (FR-059)

- **Navbar bell** (Passenger, Operator, Admin) with **unread count badge** (capped display e.g. 9+); accessible label "Notifications (3 unread)". Bell links to the Notifications page.
- **Notifications page** (`/notifications`): list **newest first** (FR-059).

### 13.2 Notification item anatomy (FR-058)

- Icon + **message** (short, plain language) + **relative timestamp** ("2 minutes ago") + absolute timestamp on hover/detail + **read/unread state** (unread: `primary-soft` tint + bold text + dot — text also differs, not color alone).
- Clicking an item: **marks it read** (unread badge decrements) **and navigates to its link** (booking or schedule) (FR-059).
- Read state persists; only the owner's notifications are ever shown (FR-059).

### 13.3 The five events — exact copy patterns (FR-060)

| # | Event | Example message | Link target |
|---|---|---|---|
| 1 | Payment succeeded → booking confirmed | "Your booking BK-8F3K2 is confirmed." | Booking detail |
| 2 | Payment failed | "Payment failed for your booking on <date>. Your seats have been released." | Booking detail |
| 3 | Passenger cancellation → refund processed/recorded | "Your booking BK-8F3K2 was cancelled. A full refund of ৳X has been processed." | Booking detail |
| 4 | Admin cancelled a schedule → bookings auto-cancelled | "Your journey on <date> (<train>) was cancelled. A full refund has been issued." | Booking detail |
| 5 | Operator marked a schedule Delayed | "<train> on <date> is now delayed." | The passenger's affected booking detail (contains the journey) |

- **Exactly these five event types exist.** No hold-expiry push, no reminders, no marketing, no welcome/email-style items (FR-060, X-9, X-10).
- **No email/SMS/push channels, no channel preferences UI** (FR-061) — in-app only.
- Delay/cancellation items link to the passenger's booking (the confirmed passenger-facing page); a standalone public schedule page does not exist in this design.
- **No "Mark all as read" control** (only per-item read-on-click is confirmed — FR-059).

### 13.4 Empty state

- Bell with no badge when count = 0; page shows: "You're all caught up — no notifications." (NFR-040)

---

## 14. Responsive Design — Desktop, Tablet, Mobile

**Targets:** 360 px → 1440 px, no page-level horizontal scrolling, no unusable controls (NFR-038). Browsers: latest Chrome, Edge, Firefox (NFR-039). Touch targets ≥ 44 px.

### 14.1 Breakpoints

| Width | Tier | Frame |
|---|---|---|
| ≥ 1024 px | Desktop | Full header nav; sidebar visible for Operator/Admin; multi-column layouts |
| 768–1023 px | Tablet | Sidebar collapses to drawer (hamburger); 2-column cards where sensible |
| < 768 px | Mobile | Stacked single column; header collapses to logo + bell + theme + hamburger |
| 360–767 px | Small mobile | Same as mobile; tighter padding; sticky bottom action bars |

### 14.2 Component behavior per tier

| Component | Desktop | Tablet | Mobile |
|---|---|---|---|
| Header nav | Inline links | Inline (compact) | Hamburger → drawer (nav + auth actions + theme toggle) |
| Search form | 4 fields in one row + filters bar | 2 × 2 grid | Stacked fields; full-width Search button |
| Result rows | Horizontal cards, all zones inline | Slightly compressed | Vertical cards: identity → journey → fare row → full-width Select |
| Filters | Visible bar | Collapsible | Collapsible "Filters" sheet; active-filter count shown |
| Stepper | Horizontal, full labels | Horizontal | Compact "Step 2 of 4" progress line |
| Seat map | Full grid, legend at side/bottom | Grid scales down | Seats ≥ 44 px tap targets; map scrolls **inside its own container** (page itself never scrolls horizontally); legend sticky at bottom; coach tabs horizontally scrollable |
| Passenger form | Cards side by side (2-col up to 6) | 2-col | Stacked cards, numbered "Passenger 1 of 3" |
| Review | Two-column (journey/passengers left, fare summary right) | Two-column | Stacked; **sticky bottom bar**: total + "Confirm & Pay" |
| History/detail tables | Tables | Tables (condensed columns) | Transform to labeled card rows (label + value pairs) |
| Dashboards (Op/Admin) | Sidebar + content | Drawer sidebar + content | Drawer sidebar; KPI cards 2-column grid |
| Admin CRUD forms | Modal/dialog or inline panel | Inline panel | Full-screen sheet with sticky Save/Cancel |
| Dialogs | Centered modal | Centered modal | Bottom sheet style, full-width buttons |

### 14.3 Responsive guarantees

- Core flows (search → book → pay → cancel; dashboards) function at all widths in the three supported browsers (NFR-039).
- No control is hover-only; no information exists only on hover.
- Print stylesheet applies to the e-ticket only (§12.3).
- Seat map renders within the 3-second page budget at typical configured sizes (NFR-016); skeleton shown while loading.

---

## 15. Loading, Empty, Error, and Success States

> Rule from NFR-040: **every async action has loading feedback, every form has inline validation, every list has an empty state, no blank screens anywhere.**

### 15.1 Loading states

| Surface | Treatment |
|---|---|
| Search submit | Button → "Searching…" spinner; result area → skeleton rows (no layout shift) |
| Seat map | Skeleton seat grid (NFR-016) |
| Booking creation | "Creating booking…" — button disabled + spinner, steps frozen |
| Stripe redirect | "Preparing secure checkout…" (§11.2) |
| Success page processing | "Finalizing your payment…" + Check status (§11.3) |
| Tables (dashboards) | Skeleton rows on first load / filter change |
| Save actions | Inline button spinner; form stays visible |
| General | `aria-busy` regions; no full-page spinner unless navigating |

### 15.2 Empty states (all with icon/illustration + message + next action)

| List | Copy |
|---|---|
| Search results | "No trains found for this route on <date>." + guidance + "Edit search" (FR-029) |
| Passenger history | "You haven't booked any tickets yet." + "Search trains" |
| Notifications | "You're all caught up — no notifications." |
| Admin filtered lists | "No <bookings/trains/…> match your search." + "Clear filters" |
| Operator trains | "No trains are assigned to you yet." |
| Operator bookings | "No bookings for your assigned trains." |
| KPI cards (zero data) | Values render `0` (UC-15) — cards never hide |

### 15.3 Error matrix (message + recovery, per NFR-048/049/051)

| Situation | UI surface | Copy (examples) | Recovery |
|---|---|---|---|
| Field validation (search/details/forms) | Inline under field + summary | Specific per-field messages (§4.1, §10.2) | User edits in place |
| Duplicate email | Inline | "An account with this email already exists." | Edit email |
| Duplicate train number / station code / (train,class) rate | Inline on field | "…already exists." | Edit value |
| Invalid credentials | Form-level | "Email or password is incorrect." | Retry |
| 429 rate limit | Form-level | "Too many attempts. Please wait a moment and try again." (NFR-010) | Wait + retry |
| 401 on protected page | Redirect | To `/login` with return notice (FR-004 pattern) | Log in |
| 403 wrong role / foreign booking | Access-denied state | "You don't have permission to view this page." (NFR-051 — no data shown) | Back/home |
| 404 unknown/foreign booking | Not-found state | "This booking could not be found." | Back to history |
| 409 `SEAT_UNAVAILABLE` | Inline on seat map | "One or more selected seats are no longer available — please reselect." | Map refresh, reselect (UC-04 4a) |
| 409 hold expired | Full flow state | "Your seat hold expired and your seats were released. Please select your seats again." | Restart at step 1 (NFR-050) |
| 409 `CANCELLATION_WINDOW_CLOSED` | On booking detail | "Cancellation is available up to 2 hours before departure." | Acknowledge (NFR-049) |
| Seat/passenger mismatch (server) | Review step | "The number of seats must match the number of passengers." | Back to seats/details |
| Payment failure/abandonment | `/failure` | §11.4 copy | Search/try again (FR-044) |
| 500 | Page-level friendly state | "Something went wrong on our end. Please try again." (no stack traces — NFR-051) | Retry |
| Atlas/Stripe unreachable | Page-level friendly state | "We're having trouble reaching our service. Please try again shortly." (NFR-022) | Retry |
| Offline/failed network request | Toast/banner | "Connection lost. Check your internet and try again." | Retry |

- **Toasts** are reserved for transient successes ("Password updated.", "Schedule cancelled. N bookings refunded…"); **persistent outcomes use pages/inline notices**.
- Destructive-action failures keep the user on the page with the reason (nothing is silently discarded).

### 15.4 Success states

| Action | Success treatment |
|---|---|
| Registration | Logged in immediately → return to preserved context (FR-001) |
| Booking paid | `/success` page with PNR (§11.3) + notification event 1 |
| Cancellation | Booking detail flips to Cancelled + payment Refunded notice + toast "Booking cancelled. Full refund issued." + notification event 3 (FR-056/057) |
| Admin schedule cancel | Cascade summary notice (§7.7) |
| Delay marked (Operator) | Status badge → Delayed + toast "Schedule marked delayed. Passengers notified." (FR-020) |
| Admin CRUD saves | Inline success message near action; table refreshes |
| Theme toggle | Instant restyle, no confirmation needed (FR-068) |

---

## 16. Light and Dark Mode

### 16.1 Behavior (FR-068)

- **One toggle** in the header of every page (all roles, public + dashboards) — sun/moon icon with accessible label "Switch to dark mode" / "Switch to light mode".
- **Applies instantly** — no reload, no transition delay beyond a brief color fade (≤ 150 ms).
- **Persists across visits** via localStorage (cookie fallback acceptable) (FR-068).
- **Default on first visit:** follow the OS preference (`prefers-color-scheme`), then honor the stored choice thereafter (design decision within the confirmed toggle requirement).
- **No advanced customization** — no accent-color pickers, no theme editor, no additional themes (X-14).

### 16.2 Token strategy (FR-069, NFR-041)

- All colors come from the two token sets in §2.1; components reference tokens only — never hard-coded hex — so a page cannot be "unthemed."
- Semantic status colors are defined per theme (§2.2), keeping badge contrast valid in both modes.
- **Borders (not shadows) carry elevation in dark mode**; shadows remain light-mode-only, preventing muddy dark surfaces.

### 16.3 Consistency & verification

- Public pages, booking flow, Passenger area, Operator dashboard, Admin dashboard: identical component styling in both themes (FR-069).
- **Pre-release spot check:** every page in the §3.3 inventory rendered in both themes — no unstyled/unreadable regions (FR-069 acceptance).
- **Contrast:** all text/background pairs meet WCAG AA ≥ 4.5:1 in both themes (NFR-045); seat states remain distinguishable **without color** (icons + labels, §2.3).
- **Print exception:** the e-ticket always prints light with black text (print legibility) regardless of active theme (§12.3).
- Focus rings, hover states, skeleton colors, and toast colors are themed tokens too — no accent escapes the system.

---

## 17. Excluded from the UI (confirmed exclusions — do NOT design)

Traceable to the approved exclusion list (X-1…X-17); these are **absent by design**, not oversights:

| # | Excluded UI element | Source |
|---|---|---|
| 1 | Round-trip / trip-type controls anywhere | X-2 |
| 2 | National ID / passport fields | X-3 |
| 3 | Child/adult fares, age-based pricing displays | X-4 |
| 4 | Booking/service/VAT fee lines beyond the explicit "Fees: ৳0 (none)" | X-5 |
| 5 | Partial (per-seat/per-passenger) cancellation controls | X-6 |
| 6 | Cancellation-fee breakdowns | X-7 |
| 7 | Promo codes, discounts, installments, partial-payment UI | X-8 |
| 8 | Email/SMS/push settings, marketing messages, payment reminders | X-9 |
| 9 | Seat-hold expiry *notifications* (countdown timer only) | X-10 |
| 10 | Charts/analytics anywhere (KPI cards only) | X-11 |
| 11 | "Verify email" / "Forgot password" links | X-12 |
| 12 | Language switcher / multi-language UI | X-13 |
| 13 | Theme customization beyond the single light/dark toggle | X-14 |
| 14 | Real-money/payment-live indicators (Stripe **test mode** only) | X-17 |
| 15 | Connecting-journey/multi-leg booking UI | X-1 |
| 16 | Passenger statistics dashboards or KPI widgets | X-11 |
| 17 | Pagination/sort controls where not confirmed (see §18) | deferred |

---

## 18. Open Design Items (flagged, not invented)

| # | Item | Status | Impact |
|---|---|---|---|
| 1 | Gender select option values (field is confirmed required; value list is not) | **Needs confirmation** | Form spec §10.2 |
| 2 | Age range/validation limits (required field confirmed; min/max not) | **Needs confirmation** | Form validation |
| 3 | Time display format (12h vs 24h) and display timezone | **Needs confirmation** | Times everywhere |
| 4 | Pagination for long lists (history, admin tables) — API doc defers it | Deferred (06 §1) | Tables §7, §12 |
| 5 | Default sort order of search results (server-defined; no sort UI confirmed) | Deferred | §8 |
| 6 | Seat row/aisle structure in seat-map layout (data model stores seat numbers only, FR-022) — map renders configured order as a uniform grid | Design default noted | §9 |
| 7 | Brand/logo assets (project title used as wordmark) | Awaiting stakeholder input | Header |
| 8 | Illustration/icon asset sourcing (line-art empty states) | Implementation choice | §15.2 |
| 9 | Exact font (Inter vs system-only) pending performance check against NFR-014 | Implementation check | §2.4 |
| 10 | Route-stops block in train details (confirmed data, presentation optional) | Trimmable per review | §8.3 |

---

## 19. Traceability Snapshot

| Design area | Primary sources |
|---|---|
| Goals & direction | NFR-042, NFR-040, NFR-043, FR-069 |
| Color/typography | NFR-045, NFR-044, FR-042 (status enums), money convention (06 §7) |
| Layout & navigation | FR-005, FR-031, FR-067, NFR-042 |
| Public pages | FR-001, FR-002, FR-004, FR-015, FR-026, FR-031 |
| Passenger pages | FR-049, FR-051, FR-052, FR-054–056 |
| Operator pages | FR-013, FR-020, FR-065–067 |
| Admin pages | FR-007–024, FR-053, FR-062–064 |
| Results & details | FR-027–029, FR-021, FR-023, FR-025 |
| Seat map | FR-032–036, FR-033, NFR-034, NFR-044 |
| Booking steps & form | FR-037, FR-039, FR-004, FR-034 |
| Review & Stripe | FR-038, FR-040, FR-043–045, NFR-009, NFR-019 |
| History & e-ticket | FR-041, FR-048–051 |
| Notifications | FR-058–061 |
| Responsive | NFR-038, NFR-039, NFR-016 |
| States | NFR-040, NFR-047–051, FR-029 |
| Themes | FR-068, FR-069, NFR-041, NFR-045 |

**Coverage check:** all 16 requested sections (§1–§16) are present; every designed control/state maps to an existing FR/NFR/US/UC; no feature appears without a source; no code is included.

---

*Awaiting approval. Corrections and decisions on §18 open items are welcome before visual mockups or implementation begin.*
