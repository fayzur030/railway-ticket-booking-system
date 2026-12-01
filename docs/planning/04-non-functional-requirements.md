# Non-Functional Requirements — Railway Ticket Booking System

| Field | Value |
|---|---|
| Document | 04 — Non-Functional Requirements |
| Phase | Requirements Analysis & Task Breakdown |
| Status | Draft — awaiting approval |
| Date | 2026-11-29 |
| Inputs | Interview record Q1–Q20 (incl. later corrections), `03-functional-requirements.md` |
| Convention | IDs `NFR-001` … `NFR-052`. Importance: **Critical / High / Medium** |

**Conflict rule applied:** where an earlier answer was superseded, the **latest decision** wins. Supersessions applied in this document:

| Earlier answer | Latest decision (applied here) |
|---|---|
| Q15: "prefer a relational database" | **Q19/Q20: MongoDB Atlas** — relational preference superseded; integrity requirements restated in MongoDB terms (NFR-033 – NFR-037) |
| Q20: backend on Render | **Backend on Vercel** (Express feasibility check requested) |
| Q18: dark mode out of scope | **Dark mode in** with simple toggle (FR-068/069) |

**Project context:** Next.js + TypeScript frontend · Node.js + Express + JavaScript backend · MongoDB Atlas · JWT auth · Stripe Test Mode + webhooks · Vercel (both) · **single monorepo** (`client/` + `server/` + `docs/`) · seat hold/expiration/duplicate prevention are critical.

> **Update (2026-11-30):** Stakeholder decision — one GitHub repository for the entire project supersedes the earlier separate-repositories preference (Q19). Stack unchanged.

---

## Category Index

| # | Category | NFR range |
|---|---|---|
| 1 | Security | NFR-001 – NFR-012 |
| 2 | Performance | NFR-013 – NFR-017 |
| 3 | Reliability | NFR-018 – NFR-023 |
| 4 | Scalability | NFR-024 – NFR-026 |
| 5 | Maintainability | NFR-027 – NFR-032 |
| 6 | Usability | NFR-038 – NFR-043 |
| 7 | Accessibility | NFR-044 – NFR-046 |
| 8 | Data Integrity | NFR-033 – NFR-037 |
| 9 | Error Handling | NFR-047 – NFR-052 |

*(IDs were assigned in document-build order: Security → Performance → Reliability → Scalability → Maintainability → Data Integrity → Usability → Accessibility → Error Handling. Ranges above reflect final numbering.)*

---

## 1. Security

### NFR-001 — Password Storage
- **Description:** Passwords are stored using a strong one-way hashing algorithm (e.g., bcrypt) with per-user salting; plain-text passwords are never stored, logged, or returned by any API.
- **Importance:** Critical
- **Acceptance criteria:** Database inspection reveals no plain-text passwords; API responses never contain password fields; changing a password invalidates the old one.

### NFR-002 — JWT Transport & Storage
- **Description:** Authentication uses JWT delivered in an **HTTP-only cookie** (Secure flag in production, SameSite policy set). Token is inaccessible to client-side JavaScript.
- **Importance:** Critical
- **Acceptance criteria:** `document.cookie` cannot read the auth token; cookies carry `Secure` + appropriate `SameSite` in production; token expiry enforced (expiry duration: **Needs clarification** — not specified in interview).

### NFR-003 — Backend-Enforced RBAC
- **Description:** Role-based authorization (Passenger / Operator / Admin) is enforced on the **backend for every protected endpoint**, independent of frontend UI visibility.
- **Importance:** Critical
- **Acceptance criteria:** Direct API calls with insufficient role return **403**; operator queries are scoped server-side to assigned trains; verified by tests covering each denied action (FR-067).

### NFR-004 — IDOR / Ownership Protection
- **Description:** Every read/modify operation on user-owned resources verifies ownership (or Admin privilege) server-side.
- **Importance:** Critical
- **Acceptance criteria:** Requests with another user's booking ID/PNR return 403/404 with no data leakage; covered by explicit tests (FR-006).

### NFR-005 — Server-Side Input Validation
- **Description:** All inputs (dates, station order, passenger count, seat availability, form fields) are validated on the server in addition to the client.
- **Importance:** Critical
- **Acceptance criteria:** Malformed/injected payloads (e.g., booking with seats belonging to another schedule, dates in the past) are rejected with 400-level errors; no invalid state can be written.

### NFR-006 — Secret Management
- **Description:** Stripe keys, JWT secret, and MongoDB connection strings live in environment variables only; **no secrets are ever committed** to the public repository.
- **Importance:** Critical
- **Acceptance criteria:** Repository history and current contents contain no secrets (verified by grep/secret scan); `.env` files are git-ignored; `.env.example` documents required variables without values.

### NFR-007 — HTTPS in Production
- **Description:** Production traffic is served over HTTPS (Vercel provides TLS by default); HTTP-only app features (cookie auth, webhooks) require it.
- **Importance:** Critical
- **Acceptance criteria:** Production URLs load only via HTTPS; mixed-content warnings absent.

### NFR-008 — Stripe Webhook Signature Verification
- **Description:** The backend verifies Stripe's signature on every webhook; unsigned/invalid payloads are rejected.
- **Importance:** Critical
- **Acceptance criteria:** A webhook with an invalid signature returns an error and changes no data; valid test-mode events process correctly (FR-045).

### NFR-009 — Frontend Redirect Never Confirms Payment
- **Description:** Booking confirmation occurs **only** through backend webhook processing, never from the browser success redirect.
- **Importance:** Critical
- **Acceptance criteria:** Manually visiting the success URL does not confirm a booking (FR-045); closing the browser after payment still results in confirmation via webhook.

### NFR-010 — Basic Login Rate Limiting
- **Description:** Basic rate limiting/throttling on login attempts to slow brute-force attempts — "if easy to implement" per approved requirements.
- **Importance:** Medium
- **Acceptance criteria:** Repeated rapid login failures from one source are throttled with a clear message; normal users unaffected.

### NFR-011 — No Sensitive Data Exposure in UI/API
- **Description:** API responses exclude internal identifiers not needed by the caller (e.g., Stripe secret keys, other users' data, password hashes).
- **Importance:** High
- **Acceptance criteria:** Sampled API responses across roles contain no secrets or foreign-user records; error pages never dump stack traces (see NFR-051).

### NFR-012 — Public Repo Hygiene
- **Description:** The single repository is public (if permitted by course); README includes env-var examples, demo credentials, and setup instructions without real secrets.
- **Importance:** High
- **Acceptance criteria:** Fresh-clone setup possible using only README instructions; demo credentials documented for seed users only.

---

## 2. Performance

> All targets below are the **confirmed, realistic** figures from Q17 — classroom demo scale. No invented targets added.

### NFR-013 — Search Response Time
- **Description:** Train search responds within **~2 seconds** under normal demo conditions.
- **Importance:** High
- **Acceptance criteria:** Measured end-to-end search latency ≤ 2 s at demo load (~50 concurrent users); backed by indexed queries on route-station, schedule, and seat collections.

### NFR-014 — Page Load Time
- **Description:** Typical page loads complete within **3 seconds**.
- **Importance:** High
- **Acceptance criteria:** Key pages (search, results, seat map, dashboards) load ≤ 3 s on a standard dev/demo machine and connection.

### NFR-015 — Concurrent Users
- **Description:** The system supports approximately **50 concurrent users** for classroom demonstration.
- **Importance:** High
- **Acceptance criteria:** Demo with ~50 concurrent users completes without crashes, deadlocks, or duplicate seat assignments; response degradation stays within NFR-013/014.

### NFR-016 — Seat Map Load
- **Description:** The visual seat map renders promptly for a selected coach/class.
- **Importance:** Medium
- **Acceptance criteria:** Seat map appears within the 3-second page-load budget for a typical train (coaches × seats as configured); held/booked states reflect current data. *(Exact seat-count upper bound: **Needs clarification** — not specified.)*

### NFR-017 — Hold Cleanup Latency
- **Description:** Expired seat holds are released by a periodic backend cleanup process within a reasonable window after expiry.
- **Importance:** High
- **Acceptance criteria:** A hold that expired 10 minutes after creation becomes available without manual intervention; maximum staleness after expiry ≤ cleanup interval. *(Cleanup interval value: **Needs clarification** — "simple scheduled or periodic" specified, exact cadence deferred to architecture.)*

---

## 3. Reliability

### NFR-018 — Webhook Idempotency
- **Description:** Duplicate Stripe webhook deliveries must not double-confirm, double-refund, or corrupt booking state.
- **Importance:** Critical
- **Acceptance criteria:** Replaying the same event ID leaves booking/payment/seat state unchanged; processing is safe under at-least-once delivery.

### NFR-019 — Webhook Failure Handling & Retries
- **Description:** Failed/late webhook processing is recoverable: Stripe retries deliveries, and the system can re-sync status from the Stripe session if a redirect arrives before webhook processing completes.
- **Importance:** High
- **Acceptance criteria:** A delayed webhook still confirms the booking correctly; user-visible status converges to the true payment state (status fetch on return is acceptable). *(Explicit retry/backoff design: deferred to architecture phase.)*

### NFR-020 — Atomic Booking Operations
- **Description:** Hold creation, booking confirmation, seat assignment, and cancellation run as atomic operations — no partial states (e.g., booking Confirmed without seats assigned).
- **Importance:** Critical
- **Acceptance criteria:** Interrupted operations leave no half-written records (verified via transaction/failure-injection tests); a booking is never Confirmed without Successful payment and assigned seats.

### NFR-021 — No Uptime SLA (Classroom Scale)
- **Description:** No strict uptime requirement; the system is designed for classroom-scale use on Vercel/Atlas managed infrastructure.
- **Importance:** Medium (accepted constraint)
- **Acceptance criteria:** Documented in README as a known limitation; demo readiness confirmed manually before presentation.

### NFR-022 — Graceful Dependency Failure Behavior
- **Description:** If MongoDB Atlas or Stripe is unreachable, the app fails gracefully with friendly messages rather than crashing or exposing internals.
- **Importance:** High
- **Acceptance criteria:** Simulated Atlas/Stripe outage produces a user-visible error page/message; backend process does not exit; no sensitive details leak. *(Specific timeout values: **Needs clarification** — unspecified.)*

### NFR-023 — Schedule-Cancel Cascade Consistency
- **Description:** Admin schedule cancellation processes all affected bookings (cancel + release + refund record + notify) consistently, even if partially interrupted.
- **Importance:** High
- **Acceptance criteria:** After any interruption and retry, every affected booking ends in a consistent terminal state (Cancelled with seats released and refund recorded/attempted) — no booking left Confirmed on a cancelled schedule.

---

## 4. Scalability

### NFR-024 — Classroom-Scale Capacity (Explicitly Bounded)
- **Description:** Large-scale scalability is **out of scope** by explicit decision (Q17). The system targets classroom demo scale (~50 concurrent users).
- **Importance:** Medium (accepted constraint)
- **Acceptance criteria:** Documented as a non-goal; architecture need not address horizontal scaling, sharding, or global distribution.

### NFR-025 — Growth Headroom (Data Volume)
- **Description:** Design should tolerate normal growth of demo data (hundreds of bookings, thousands of seat records) without redesign.
- **Importance:** Medium
- **Acceptance criteria:** Seeded + generated test data at roughly 10× expected demo volume still meets NFR-013/014; indexes support query patterns. *(Exact volume target: **Needs clarification** — not specified.)*

### NFR-026 — Stateless Backend (Vercel Constraint)
- **Description:** The Express backend runs as serverless functions on Vercel; sessions are stateless (JWT), so any instance can serve any request.
- **Importance:** High
- **Acceptance criteria:** No in-process session storage or unmanaged in-memory state (seat holds live in MongoDB, not server memory); server restarts/instant cold starts lose no state.

---

## 5. Maintainability

### NFR-027 — Simple, Beginner-Friendly Architecture
- **Description:** Project structure and implementation remain simple and beginner-friendly within a clear monorepo layout (approved requirement repeated in Q11, Q14, Q16, Q18, Q20).
- **Importance:** High
- **Acceptance criteria:** Conventional folder layout (routes/controllers/services/models or equivalent); a developer familiar with the stack can locate any feature's code quickly; no unnecessary frameworks/libraries.

### NFR-028 — Single Monorepo Structure
- **Description:** The entire project lives in **one GitHub repository** with a clear monorepo structure — superseding the earlier separate-repositories preference (stakeholder decision, 2026-11-30). Frontend (`client/`) and backend (`server/`) remain logically separated folders alongside `docs/`, `README.md`, and `.gitignore`. Deployment to Vercel remains per-app (frontend app builds from `client/`, backend app from `server/`); the technology stack is unchanged.
- **Importance:** High
- **Acceptance criteria:** Repository follows the agreed structure:
  ```
  railway-ticket-booking/
  ├── client/    (Next.js + TypeScript)
  ├── server/   (Node.js + Express)
  ├── docs/
  ├── README.md
  └── .gitignore
  ```
  Client and server dependencies/configs are isolated within their folders (no shared dependency root required); each Vercel app builds independently from its own directory; shared contracts documented (API list in README or API docs).

### NFR-029 — Documentation Deliverables
- **Description:** README (overview, setup, env-var examples, seed instructions, demo credentials, screenshots, deployment instructions) + API documentation + ER-style diagrams as required.
- **Importance:** High
- **Acceptance criteria:** Fresh-clone → running using README alone; API docs cover all endpoints with roles; ER diagram matches the implemented schema.

### NFR-030 — Seed & Reset Tooling
- **Description:** Seed command populates full demo data; reset/seed command warns that it deletes development data (FR-070/071).
- **Importance:** High
- **Acceptance criteria:** One command produces a bookable demo environment on an empty database; destructive reset requires explicit confirmation and is not exposed in production UI.

### NFR-031 — Configuration via Environment
- **Description:** All environment-specific values (Stripe keys, JWT secret, DB URI, base URLs) are externalized to environment variables with documented examples.
- **Importance:** High
- **Acceptance criteria:** No hardcoded URLs/keys in code; `.env.example` lists every required variable; app fails fast with a clear message when a required variable is missing.

### NFR-032 — Manual Deployment Simplicity
- **Description:** Deployment is manual (no CI/CD) and reproducible with simple steps on Vercel for both apps.
- **Importance:** Medium
- **Acceptance criteria:** Deployment guide in README allows redeploying frontend and backend without pipeline tooling; environment configuration documented per app.

---

## 6. Data Integrity

### NFR-033 — Duplicate Seat Booking Prevention *(critical)*
- **Description:** A seat can have only **one active hold or confirmed booking per schedule**, enforced at the database level (unique constraint/atomic conditional update) plus transaction-safe logic — the system's most critical integrity rule.
- **Importance:** Critical
- **Acceptance criteria:** Concurrent attempts for the same seat → exactly one wins (tested with parallel requests); a unique constraint or equivalent atomic operation backs the rule — not application checks alone; zero duplicates in a 50-concurrent-user test (NFR-015).

### NFR-034 — Per-Schedule Occupancy Isolation
- **Description:** Seat occupancy is tracked per schedule: a seat booked on one schedule remains available on other schedules of the same train.
- **Importance:** Critical
- **Acceptance criteria:** Booking seat 5A on schedule X does not block seat 5A on schedule Y; seat map states derive strictly from the selected schedule.

### NFR-035 — Referential Integrity Without FKs (MongoDB)
- **Description:** Since MongoDB has no foreign keys, validity of all relationships (booking→schedule→route→train; route→train; schedule→train+route; BookingPassenger→booking; operator→assigned trains) must be enforced in application logic with defensive validation.
- **Importance:** Critical
- **Acceptance criteria:** API rejects records referencing nonexistent/invalid parents (e.g., schedule with route from a different train); cascade effects (soft delete, booking history) handled explicitly; no orphaned booking/passenger/payment records under testing.

### NFR-036 — Soft Delete Preservation
- **Description:** Trains, stations, routes, schedules, and coaches referenced by bookings are never hard-deleted; Active/Inactive (or status) flags are used.
- **Importance:** High
- **Acceptance criteria:** No delete operation removes referenced entities; historical bookings still render complete ticket data after an entity is deactivated.

### NFR-037 — Status & Business-Constraint Consistency
- **Description:** Status enums and business constraints hold system-wide: booking status ∈ {Pending Payment, Confirmed, Cancelled, Expired}; payment status ∈ {Pending, Successful, Failed, Refunded} (Refunded never a booking status); fare always `round(journey distance × per-km rate)` in BDT; unique train numbers, station codes, and (train, class) fare rates; soft transitions only along approved paths.
- **Importance:** Critical
- **Acceptance criteria:** Invalid transitions/states rejected at API level; stored fares in bookings match the formula for the rates active at booking time; uniqueness violations return clear errors; spot-check of records shows enum compliance.

---

## 7. Usability

### NFR-038 — Responsive Design
- **Description:** The UI is responsive and usable on desktop, tablet, and mobile browsers.
- **Importance:** High
- **Acceptance criteria:** All page-inventory screens are usable at common mobile/tablet/desktop widths (e.g., 360 px → 1440 px) with no horizontal scrolling or unusable controls.

### NFR-039 — Browser Support
- **Description:** Latest versions of Chrome, Edge, and Firefox are supported.
- **Importance:** Medium
- **Acceptance criteria:** Core flows (search → book → pay → cancel; dashboards) function on the latest release of each of the three browsers.

### NFR-040 — Feedback States Everywhere
- **Description:** Loading indicators, form validation messages, error states, and empty states (e.g., "No trains found") are present on relevant screens.
- **Importance:** High
- **Acceptance criteria:** Every async action shows loading feedback; every form shows inline validation; every list has a defined empty state; no blank screens on zero results or failures.

### NFR-041 — Theme Toggle Consistency
- **Description:** Light and Dark modes via a simple toggle, consistent across public pages and all dashboards; no advanced customization.
- **Importance:** Medium
- **Acceptance criteria:** Toggle works on every page; preference persists across reloads; both themes remain legible (contrast checked under NFR-045).

### NFR-042 — Consistent Design Language
- **Description:** Self-designed, clean, modern, professional railway-appropriate UI, consistent across Passenger, Operator, and Admin dashboards.
- **Importance:** Medium
- **Acceptance criteria:** Shared components/styles used across roles (buttons, tables, forms, cards); consistent spacing/typography/colors spot-checked across the full page inventory.

### NFR-043 — Beginner-Friendly Operational UX
- **Description:** Demo operations (seed, login as demo user, booking walkthrough) are simple enough to perform live during assessment.
- **Importance:** Medium
- **Acceptance criteria:** Documented demo script path works end-to-end without manual DB fixes.

---

## 8. Accessibility

### NFR-044 — Semantic & Structured Markup
- **Description:** Basic accessibility: semantic HTML, properly labeled inputs, clear button text, keyboard-friendly forms.
- **Importance:** Medium
- **Acceptance criteria:** Every input has an associated label; buttons state their action ("Confirm & Pay" not "OK"); all flows completable by keyboard alone (tab/enter), including seat selection.

### NFR-045 — Color Contrast
- **Description:** Sufficient color contrast in **both** light and dark themes; status is never conveyed by color alone (e.g., seat states also use labels/icons).
- **Importance:** Medium
- **Acceptance criteria:** Text/background pairs meet WCAG AA contrast (≥ 4.5:1 for normal text) in both themes; seat availability distinguishable without color vision.

### NFR-046 — Scope Note (Full WCAG Compliance)
- **Description:** Full WCAG 2.1 AA certification is **not** required — "basic accessibility" was the confirmed scope.
- **Importance:** Medium (scope boundary)
- **Acceptance criteria:** Documented as a limitation in README/report; NFR-044/045 items demonstrably met.

---

## 9. Error Handling

### NFR-047 — Consistent API Error Responses
- **Description:** API errors return consistent JSON (status code + user-friendly message + machine-readable code), never HTML stack traces.
- **Importance:** High
- **Acceptance criteria:** All error endpoints follow one format; 400/401/403/404/500 classes distinguishable by clients.

### NFR-048 — User-Friendly Error Surfaces
- **Description:** Users see friendly messages for validation failures, unauthorized access, payment failure, expired holds, and server errors.
- **Importance:** High
- **Acceptance criteria:** Each failure path in the booking flow has a defined message and recovery action (e.g., "seat no longer available — please reselect", "payment failed — try again").

### NFR-049 — Business-Rule Violation Messages
- **Description:** Rejections from business rules explain exactly why and how to proceed: From=To, past date, >30 days, >6 passengers, cancellation inside 2-hour window, seat count mismatch.
- **Importance:** High
- **Acceptance criteria:** Each rule in `03-functional-requirements.md` validation list produces a specific, non-technical message (no generic "error").

### NFR-050 — Payment & Hold Failure Recovery
- **Description:** Payment failure, abandonment, and hold expiry release seats and guide the user to retry (FR-034/035/044).
- **Importance:** Critical
- **Acceptance criteria:** After any failure the user can restart the booking; seats are free for others within the cleanup window; no zombie Pending bookings permanently hold seats.

### NFR-051 — No Sensitive Information in Errors
- **Description:** Error messages and logs never expose secrets, tokens, DB details, or internal paths to end users.
- **Importance:** Critical
- **Acceptance criteria:** Forced 500s in production show a generic message; stack traces appear only in server logs.

### NFR-052 — Log-Based Debuggability *(partial)*
- **Description:** Backend logs enough context (request, endpoint, error) to diagnose failures during development/demo.
- **Importance:** Medium
- **Acceptance criteria:** A failed booking or webhook can be traced in logs by session/booking reference without logging secrets or personal data beyond necessity.
- **Note:** Formal logging framework, log levels, and log retention: **Needs clarification** — not specified in interview.

---

## "Needs clarification" Register

| # | Item | NFR | Impact |
|---|---|---|---|
| 1 | JWT token expiry duration | NFR-002 | Architecture decision |
| 2 | Hold-cleanup interval cadence | NFR-017 | Architecture decision |
| 3 | Max seat-map size (coaches × seats) for perf budget | NFR-016 | Config/design |
| 4 | Dependency timeouts (Atlas/Stripe) | NFR-022 | Architecture decision |
| 5 | Test data volume target for headroom check | NFR-025 | Test plan |
| 6 | Logging framework/levels/retention | NFR-052 | Nice-to-have |
| 7 | Exact Stripe currency (BDT vs USD fallback) | (FR-046) | Implementation check with Stripe |
| 8 | Express-on-Vercel serverless adapter feasibility | NFR-026 | **Architecture phase** (requested by stakeholder) |
| 9 | MongoDB Atlas IP allow-list strategy for Vercel | NFR-007 | Deployment phase |

---

## Summary

| Category | Count | Critical items |
|---|---|---|
| Security | 12 | Password hashing, JWT cookies, backend RBAC, IDOR, secrets, webhook signatures |
| Performance | 5 | — (all High/Medium, realistic classroom targets) |
| Reliability | 6 | Atomic booking ops, webhook idempotency |
| Scalability | 3 | Explicitly bounded (out-of-scope by decision) |
| Maintainability | 6 | — |
| Data Integrity | 5 | **Duplicate-seat prevention, per-schedule occupancy, referential integrity** |
| Usability | 6 | — |
| Accessibility | 3 | — |
| Error Handling | 6 | Payment/hold recovery, no sensitive leakage |
| **Total** | **52** | |

**Top 3 critical risks to validate at architecture phase:** ① Express on Vercel (NFR-026), ② MongoDB-based double-booking guarantee (NFR-033), ③ webhook reliability/idempotency (NFR-018/019).

*Awaiting approval.*
