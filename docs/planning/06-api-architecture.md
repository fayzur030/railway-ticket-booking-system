# API Architecture — Railway Ticket Booking System

| Field | Value |
|---|---|
| Document | 06 — API Architecture |
| Phase | Requirements Analysis & Task Breakdown |
| Status | Draft — awaiting approval |
| Date | 2026-11-29 |
| Inputs | `03-functional-requirements.md` (FR-001–071), `04-non-functional-requirements.md` (NFR-001–052), `05-user-stories-and-use-cases.md`, interview record Q1–Q20 |
| Stack context | Express + JavaScript backend on **Vercel** · MongoDB Atlas · JWT (HTTP-only cookie) · Stripe Test Mode · single monorepo (`client/` + `server/` + `docs/`) |
| Rule | Endpoints exist only where a confirmed FR requires them. Roles: **Passenger, Operator, Admin** (+ public/unauthenticated). |

---

## 1. API Design Principles & Base URL Structure

### Principles
1. **REST + JSON** — resources are nouns; HTTP verbs carry meaning (GET read, POST create, PATCH update, DELETE only where a true delete is confirmed — mostly **soft delete via status** per NFR-036).
2. **Versioned base path** — all endpoints live under `/api/v1`.
3. **Public ≠ Private** — search/catalog endpoints are open; everything booking- or role-related requires authentication (FR-004, FR-031).
4. **Backend is the authority** — role checks, ownership checks (IDOR), operator train scoping, fare computation, and seat consistency are enforced server-side (FR-005, FR-006, NFR-003/004). The frontend never decides permissions.
5. **Stateless auth** — JWT in HTTP-only cookie; no server-side sessions (NFR-002, NFR-026).
6. **Deterministic money logic** — fare is always computed server-side with the approved formula (BR/FR-024); clients display, never dictate, amounts.
7. **Single source of payment truth** — booking confirmation happens only via verified Stripe webhooks (FR-045, NFR-009).

### Base URL structure

```
Production : https://<backend-app>.vercel.app/api/v1/...
Local dev  : http://localhost:<port>/api/v1/...
```

| Segment | Meaning |
|---|---|
| `/api/v1` | Versioned API root |
| `/public/*` | Unauthenticated catalog & search (implicit guest access level) |
| `/auth/*` | Register / login / logout |
| `/me/*` | Passenger self-service (bookings, notifications) |
| `/operator/*` | Operator-scoped resources |
| `/admin/*` | Admin-only resources |
| `/webhooks/*` | External callbacks (Stripe) — signature-authenticated, not cookie-authenticated |

### Cross-cutting conventions
- **Content type:** `application/json` (except webhook raw body, which must remain raw for signature verification).
- **Auth transport:** `Cookie: access_token=<JWT>` (HttpOnly, SameSite, Secure in production).
- **List filtering:** query parameters (`?status=`, `?q=`, `?date=`). Admin booking search supports the confirmed filters: PNR, user, train, date, status (FR-063). *(Pagination: not confirmed at this scope; may be added at implementation if needed — flagged, not assumed.)*
- **Soft delete:** no `DELETE /trains/:id`-style destructive routes for referenced entities; deactivation is `PATCH … { status: "Inactive" }` (NFR-036).
- **Seed/reset:** exposed as **CLI commands**, not HTTP endpoints (FR-070/071 are script/command requirements) — deliberately not in the API surface.

---

## 2–6. Endpoint List by Module

> Columns: **Method · Path · Purpose · Role/Auth · Request overview**
> Auth legend: `Public` = no login · `Passenger`/`Operator`/`Admin` = JWT + role · `System` = Stripe webhook signature.

---

### Module A — Authentication (FR-001–004, 007)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| POST | `/auth/register` | Create Passenger account (FR-001) | Public | body: `email`, `password` (≥8) → sets cookie, returns role |
| POST | `/auth/login` | Issue JWT cookie (FR-002) | Public | body: `email`, `password` · **rate-limited** (NFR-010) → returns `{ role, name }` |
| POST | `/auth/logout` | Clear auth cookie (FR-003) | Any authenticated | none |

*No endpoints for email verification or forgot-password — out of scope (X-12). Password reset is under Admin (Module B).*

---

### Module B — Admin: Users & Operators (FR-007–011)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| GET | `/admin/users` | List users (search by name/email/role) | Admin | query: `q`, `role` |
| POST | `/admin/users` | Create user/operator with role | Admin | body: `email`, `password`, `name`, `role` |
| PATCH | `/admin/users/:id` | Edit user / change role / deactivate (FR-008/009) | Admin | body: partial fields (`role`, `status`, …) |
| POST | `/admin/users/:id/reset-password` | Admin password reset (FR-007/011) | Admin | body: `newPassword` (≥8, hashed) |
| POST | `/admin/trains/:id/operator` | Assign/reassign operator to train (FR-010) | Admin | body: `operatorId` |

---

### Module C — Admin: Trains & Stations (FR-012, 014–015)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| GET | `/admin/trains` | List all trains | Admin | query: `q`, `status` |
| POST | `/admin/trains` | Create train — **unique train number** (FR-012) | Admin | body: `name`, `number`, `type`, `operatorId`, `status` |
| PATCH | `/admin/trains/:id` | Edit / soft-deactivate | Admin | body: partial fields |
| GET | `/admin/stations` | List all stations | Admin | query: `q`, `status` |
| POST | `/admin/stations` | Create station — **unique station code** (FR-014) | Admin | body: `name`, `code`, `city`, `address`, `status` |
| PATCH | `/admin/stations/:id` | Edit / soft-deactivate | Admin | body: partial fields |

---

### Module D — Admin: Routes & Schedules (FR-016–021)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| GET | `/admin/routes` | List routes (filter by train) | Admin | query: `trainId` |
| POST | `/admin/routes` | Create route: ordered stops w/ times, sequence, cumulative distance (FR-016/017) | Admin | body: `trainId`, `name`, `stops[]` (`stationId`, `seq`, `arrive`, `depart`, `stopDuration`, `distanceFromOrigin`), `status` |
| PATCH | `/admin/routes/:id` | Edit route/stops | Admin | body: partial route |
| GET | `/admin/schedules` | List schedules (filter train/date/status) | Admin | query: `trainId`, `date`, `status` |
| POST | `/admin/schedules` | Create schedule — route must belong to train (FR-018) | Admin | body: `trainId`, `routeId`, `journeyDate`, `departureAt`, `arrivalAt` → status `Scheduled` |
| PATCH | `/admin/schedules/:id` | Edit schedule fields / status | Admin | body: partial fields |
| POST | `/admin/schedules/:id/cancel` | **Cascade cancel** (FR-019) | Admin | body: `reason?` → cancels bookings, releases seats, refunds, notifies (UC-09) |

---

### Module E — Admin: Coaches, Seats & Fares (FR-022–025)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| GET | `/admin/trains/:id/coaches` | View coach/seat layout | Admin | — |
| POST | `/admin/trains/:id/coaches` | Add coach with fixed seat config (FR-022) | Admin | body: `coachCode`, `seats[]` (`seatNumber`, `class`) or layout spec |
| PATCH | `/admin/trains/:id/coaches/:coachId` | Edit coach/seat layout | Admin | body: partial layout (soft-delete only if referenced, NFR-036) |
| GET | `/admin/fare-rates` | List per-km rates | Admin | query: `trainId`, `class` |
| POST | `/admin/fare-rates` | Set rate — **unique (train, class)** (FR-024) | Admin | body: `trainId`, `class` (enum), `ratePerKm` |
| PATCH | `/admin/fare-rates/:id` | Update rate (future bookings only, FR-024) | Admin | body: `ratePerKm` |

---

### Module F — Admin: Bookings & Statistics (FR-062, 063, 053)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| GET | `/admin/bookings` | View/search **all** bookings (FR-063) | Admin | query: `pnr`, `userId`, `trainId`, `date`, `status` |
| GET | `/admin/bookings/:id` | Full booking detail + ticket data | Admin | — |
| POST | `/admin/bookings/:id/cancel` | Cancel any booking w/ cascade (FR-053) | Admin | body: `reason?` → seats released + full test refund (UC-08) |
| GET | `/admin/stats` | 5 KPI cards (FR-062) | Admin | — → `{ totalUsers, totalTrains, totalBookings, todayBookings, totalSuccessfulPayments }` |

---

### Module G — Public: Catalog & Search (FR-026–031, FR-015)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| GET | `/public/stations` | Active stations for search dropdowns (FR-015) | Public | — → only `status: Active` |
| GET | `/public/search/trains` | **Train search** (FR-026/027/028) | Public | query (required): `from`, `to`, `date`, `passengers`; (optional filters): `trainName`, `trainNumber`, `class`, `departureTime` |

**Search endpoint behavior (server-side):**
1. Validates From ≠ To, date ∈ [today, today+30d] (FR-026) → else `400`.
2. Finds **direct** journeys: route serves both stations with `originSeq < destSeq` (FR-027).
3. Filters to schedules with status `Scheduled`/`Delayed` on that date (FR-021), `train.status = Active` (FR-012).
4. Filters to (train, class) combos having a fare rate (FR-025) and free seats ≥ `passengers` (FR-027).
5. Returns rows: train name/number, type, dep→arr + duration, boarding/alighting points, **fare per passenger** (computed: `round((destCumDist − originCumDist) × ratePerKm)` in BDT), seats available, classes, plus `scheduleId` for selection (FR-028).

*No authentication — public by design (FR-031). No login wall anywhere in this module.*

---

### Module H — Passenger: Seat Map & Holds (FR-032–036)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| GET | `/me/schedules/:id/seats` | Visual seat map for a schedule (FR-032) | Passenger | — → coaches/seats with per-schedule state: `available \| held \| booked` (NFR-034) |
| POST | `/me/holds` | Create 10-min seat hold (FR-034) | Passenger | body: `scheduleId`, `seatIds[]` (count = searched passengers, FR-033) → `{ holdId, expiresAt }` |
| DELETE | `/me/holds/:id` | Release hold (user abandons) | Passenger | — |

**Hold guarantees (server-side):**
- Atomic conditional write + unique constraint on active `(scheduleId, seatId)` → **no double booking** (FR-036, NFR-033).
- Hold validity checked on read: expired holds are treated as available (lazy evaluation) and swept by the periodic cleanup process (FR-035, NFR-017 — cadence deferred to implementation).
- No hold may be created before login (FR-004) — endpoint requires Passenger auth.

---

### Module I — Passenger: Bookings (FR-037–042, 049–052, 054–056)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| POST | `/me/bookings` | Create booking in **Pending Payment** (FR-040) with review payload | Passenger | body: `scheduleId`, `holdId`, `origin`, `destination`, `passengers[]` (`name`, `age`, `gender`, `phone?`) → returns computed review: per-passenger fare, total (no fees), seats, journey details (FR-038) |
| POST | `/me/bookings/:id/pay` | Create Stripe Checkout Session & get redirect URL (FR-043) | Passenger | body: none (amount server-computed) → `{ checkoutUrl }` |
| GET | `/me/bookings` | Booking history (FR-049) | Passenger | query: `status?` → own bookings only (FR-006) |
| GET | `/me/bookings/:id` | Booking detail: booking + payment status (FR-048, 051) | Passenger | ownership check → 403/404 if foreign |
| GET | `/me/bookings/:id/ticket` | E-ticket payload: PNR, train, journey, passengers, coach/seat, fare (FR-050) | Passenger | ownership check; only when `status: Confirmed` |
| POST | `/me/bookings/:id/cancel` | Cancel own booking ≥ 2 h before departure (FR-052) | Passenger | body: `reason?` → validate ownership + deadline → Cancelled, seats released, full test refund, notification (UC-07) |

**Validation enforced inside `POST /me/bookings`:**
- seat count = passenger count ≤ 6 (FR-033/039) · seats belong to `scheduleId` and are held by this user · passenger fields complete (FR-037) · schedule active · fare recomputed server-side (NFR-037) · one-way only — no trip-type field accepted (X-2).

---

### Module J — Passenger: Notifications (FR-058–061)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| GET | `/me/notifications` | List own notifications (FR-059) | Passenger | — → `message`, `createdAt`, `read`, `link` |
| PATCH | `/me/notifications/:id/read` | Mark one as read (FR-059) | Passenger | body: `{ read: true }` |

*Exactly 5 producer events (FR-060); no other notification types exist (FR-061). Operator/Admin receive notifications through the same `/me/*` endpoints (their events: schedule delayed confirmation is passenger-facing; admin-triggered actions produce passenger notifications).*

---

### Module K — Operator (FR-013, 020, 065–067)

| Method | Path | Purpose | Role | Request |
|---|---|---|---|---|
| GET | `/operator/trains` | My assigned trains (FR-065) | Operator | — → filtered by `operatorId = me` **in the query** |
| GET | `/operator/routes` | Routes of my trains | Operator | scoped server-side |
| GET | `/operator/schedules` | Schedules of my trains | Operator | scoped server-side |
| PATCH | `/operator/schedules/:id/status` | Set status → **Delayed only** (FR-020) | Operator | body: `{ status: "Delayed" }` → any other status or unassigned schedule = `403` |
| GET | `/operator/bookings` | Bookings for my trains only (FR-066) | Operator | scoped: joins through assigned `trainId`s |
| GET | `/operator/schedules/:id/seats` | Seat availability view for my schedule (FR-066) | Operator | ownership check on train |

**Scoping rule:** every `/operator/*` query includes `trainId ∈ myAssignedTrains` computed from `Train.operatorId`. A mismatch returns `403` — never another operator's data (NFR-003, US-O-004).

---

### Module L — Webhooks (FR-045–047, NFR-008/018/019)

| Method | Path | Purpose | Role/Auth | Request |
|---|---|---|---|---|
| POST | `/webhooks/stripe` | Receive Stripe events | **Stripe signature** (no cookie/JWT) | raw body + `Stripe-Signature` header |

---

## 7. Response Structure Overview

**Success (2xx):**
```
{
  "success": true,
  "data": { ... },          // resource or collection
  "meta": { ... }           // optional: counts, expiresAt, pagination (if added)
}
```

**Error (4xx/5xx):**
```
{
  "success": false,
  "error": {
    "code": "SEAT_UNAVAILABLE",      // machine-readable, stable
    "message": "One or more selected seats are no longer available.",  // user-friendly (NFR-049)
    "details": [ { "field": "from", "issue": "must differ from 'to'" } ]  // optional, validation only
  }
}
```

**Representative payloads:**

| Endpoint | `data` contains |
|---|---|
| `GET /public/search/trains` | `results[]`: train info, times, boarding/alighting, `farePerPassenger` (BDT), `seatsAvailable`, `classes[]`, `scheduleId` |
| `POST /me/holds` | `holdId`, `scheduleId`, `seatIds[]`, `expiresAt` (10 min) |
| `POST /me/bookings` | `bookingId`, `pnr?` (issued at confirmation), review: `passengers[]` w/ fare, `totalAmount`, `seats[]`, journey block |
| `GET /me/bookings/:id` | booking status, payment status, PNR, journey, seats, amounts, `cancelEligible` (2-h rule precomputed) |
| `GET /me/schedules/:id/seats` | `coaches[]` → `seats[]`: `{ seatNumber, state: available\|held\|booked }` |
| `GET /admin/stats` | the 5 KPI values |

**Money convention:** all amounts are integers in **BDT (৳)**, fare = `round(journeyDistance × ratePerKm)` per passenger; total = Σ passenger fares; **no fees field exists** (X-5).

---

## 8. Error Handling & HTTP Status Codes

| Code | Use | Examples |
|---|---|---|
| **200 / 201** | Success / resource created | `POST /me/bookings` → 201 |
| **400** | Validation failure | From=To; date past or >30 d; passenger count mismatch; missing field; duplicate train number/station code/(train,class) rate → `400` with `code` + field details (NFR-049) |
| **401** | Not authenticated | Missing/expired JWT on protected route → frontend redirects to login |
| **403** | Authenticated but forbidden | Wrong role (Passenger→`/admin/*`); operator touching unassigned train; IDOR attempt on foreign booking (NFR-003/004) |
| **404** | Not found (or hidden by ownership) | Unknown ID; foreign booking rendered as 404 to avoid existence disclosure |
| **409** | Conflict / business-state conflict | Seat already held/booked (`SEAT_UNAVAILABLE`); hold expired; booking not cancellable (inside 2-h window → `CANCELLATION_WINDOW_CLOSED`); duplicate uniqueness violation |
| **429** | Rate limited | Repeated failed logins (NFR-010) |
| **500** | Unexpected server error | Generic message + stack only in server logs (NFR-051) |
| **502/503** | Upstream dependency failure | Atlas/Stripe unreachable → friendly error, no crash (NFR-022) |

**Principles:** every error carries a stable `code` + friendly `message` (NFR-047/048/049); no stack traces or secrets in responses (NFR-051); business rules always explain *why* and *what to do next*.

---

## 9. Authentication & Authorization Flow

### Login/registration flow
1. `POST /auth/register|login` → server verifies (hash compare) → signs JWT `{ sub: userId, role, name }` with server secret.
2. Set as **HTTP-only cookie** (`Secure` in prod, `SameSite` — NFR-002). Never returned to JS.
3. Browser auto-sends cookie on subsequent requests.
4. `POST /auth/logout` clears the cookie.

### Middleware chain (every protected request)
```
Request → [Body/signature parse] → [requireAuth: valid JWT cookie?
 → 401] → [requireRole('passenger'|'operator'|'admin')?
 → 403] → [ownership/scope check (booking owner | assigned train)?
 → 403/404] → [business validation] → handler
```

| Check | Enforces | FR/NFR |
|---|---|---|
| `requireAuth` | JWT valid & unexpired | FR-002, NFR-002 |
| `requireRole` | Role matches endpoint (Public endpoints skip this) | FR-005, NFR-003 |
| `requireBookingOwner` | `booking.userId === me` or Admin | FR-006, NFR-004 |
| `requireAssignedTrain` | `train.operatorId === me` | FR-065–067, NFR-003 |

**Key rule:** the frontend hides what a role can't do, but the **backend rejects regardless** — hiding UI is never the control (FR-005, US-A/O negative requirements). Webhook route bypasses cookie auth and uses **Stripe signature verification** instead (NFR-008).

---

## 10. Critical Flows

### 10.1 Seat hold & double-booking prevention (FR-033–036, NFR-033/034)

```
Passenger                    Backend                        MongoDB Atlas
   |  GET /schedules/:id/seats  |                                |
   |------------------------------>|  read states (lazy-expire)   |
   |  map: available/held/booked   |----------------------------->|
   |<------------------------------|                                |
   |  POST /me/holds (seatIds[])   |                                |
   |------------------------------>|  ATOMIC conditional insert    |
   |                               |  unique active (scheduleId,   |
   |                               |          seatId) ------------>|─► one wins
   |  201 {holdId, expiresAt+10m}  |  (loser → 409 SEAT_UNAVAILABLE)
   |<------------------------------|                                |
```
- **Atomicity:** hold creation is a single conditional write (unique index as the hard backstop); application checks alone are insufficient (NFR-033).
- **Expiry:** reads treat past-`expiresAt` holds as free; periodic cleanup deletes expired holds (FR-035, NFR-017 — cadence TBD at implementation).
- **Isolation:** state is per `scheduleId` — same seat free on other dates (NFR-034).
- **Concurrency target:** 50 concurrent users, zero duplicates (NFR-015/033).

### 10.2 Booking + payment (FR-040–046, NFR-009/018)

```
1. POST /me/holds                      → hold active (10 min)
2. POST /me/bookings                   → Booking: Pending Payment
                                         Validation: seats=passengers≤6,
                                         fare recomputed, schedule active
3. POST /me/bookings/:id/pay           → Stripe Checkout Session (test mode)
                                         → { checkoutUrl } → browser redirect
4. [Passenger pays on Stripe page]
5. Stripe ──POST /webhooks/stripe──────► verify signature (NFR-008)
      event: checkout.session.completed → idempotent (event-id guard, NFR-018)
        → payment: Successful (store sessionId, amount, currency, method, ts — FR-046)
        → booking: Confirmed; seats permanently assigned; PNR generated (FR-041)
        → notification: "booking confirmed" (FR-060)
6. Browser lands on /success (DISPLAY ONLY — no state change from redirect)
```
- **Abandon/failure:** hold expires → seats released; booking → `Expired` (or payment `Failed`) + failure notification (FR-042/044, NFR-050). Late webhook after expiry must not confirm (NFR-019 handled by state check).
- **Success-URL forgery:** visiting `/success` without payment confirms nothing (NFR-009).

### 10.3 Cancellation & refund (FR-052–056)

```
POST /me/bookings/:id/cancel (or /admin/...)
 1. validate: owner (or Admin) + now ≤ departure − 2h   → else 409/403
 2. transaction: booking → Cancelled; ALL seats → released
 3. if payment Successful → Stripe refund (test mode) → payment: Refunded
    (if infeasible → refund status recorded in DB per FR-056)
 4. notification to passenger (FR-060 event 3)
 5. 200 { booking, payment }
```
- Whole-booking only — no seat subset in the request body (X-6).
- Operators have **no cancel route at all** (FR-067) — only `/admin/bookings/:id/cancel`.

### 10.4 Schedule cancellation cascade (FR-019, NFR-023)

```
POST /admin/schedules/:id/cancel
 1. schedule → Cancelled (excluded from search — FR-021)
 2. for each Confirmed booking on schedule (batched):
      booking → Cancelled; seats released;
      refund (test mode) → payment Refunded/recorded;
      notification → passenger (event 4)
 3. retry-safe: any interruption converges on re-run (NFR-023)
```

### 10.5 Delay notification (FR-020, FR-060 event 5)

```
PATCH /operator/schedules/:id/status { status: "Delayed" }
  → ownership check (assigned train) → update
  → fan-out notification to passengers with Confirmed bookings on that schedule
  → (any other status value → 403; unassigned schedule → 403)
```

### 10.6 Guest → login → booking continuation (FR-004, UC-20)

```
Public search (no cookie) → results → "Book"
  → 401-driven redirect to /login|/register
  → after login, frontend restores search state (client-side, preserved in route/state)
  → NO server-side hold exists during this gap
  → seats revalidated at POST /me/holds; if taken → 409 → reselect
```

---

## Endpoint Count & Coverage Summary

| Module | Endpoints | Auth |
|---|---|---|
| A Authentication | 3 | Public / any auth |
| B Admin users/operators | 5 | Admin |
| C Admin trains/stations | 6 | Admin |
| D Admin routes/schedules | 8 | Admin |
| E Admin coaches/fares | 6 | Admin |
| F Admin bookings/stats | 4 | Admin |
| G Public catalog/search | 2 | **Public** |
| H Passenger seats/holds | 3 | Passenger |
| I Passenger bookings | 6 | Passenger |
| J Passenger notifications | 2 | Passenger |
| K Operator | 6 | Operator |
| L Webhooks | 1 | Stripe signature |
| **Total** | **52** | |

**Constraint checklist (all satisfied):**
- ✅ Public search requires no login (Module G, FR-031)
- ✅ Booking & role actions require auth (Modules H–K, FR-004)
- ✅ Backend enforces roles + operator train scoping (§9 middleware, FR-005/067)
- ✅ Seat availability & booking consistency handled atomically (§10.1, NFR-033)
- ✅ Stripe confirmation only via verified webhooks (§10.2, FR-045)
- ✅ Only confirmed requirements — no endpoint exists without an FR source; CLI-only seed/reset excluded from API surface by design

**Deferred to implementation (noted, not invented):** pagination, hold-cleanup cadence, Express-on-Vercel adapter shape, cookie `SameSite` exact value, Stripe currency (BDT vs USD fallback).

*Awaiting approval.*
