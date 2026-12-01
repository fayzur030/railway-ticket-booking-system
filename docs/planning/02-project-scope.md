# Project Scope — Railway Ticket Booking System

| Field | Value |
|---|---|
| Document | 02 — Project Scope |
| Phase | Requirements Analysis & Task Breakdown |
| Status | Draft — Blocked pending source documents |
| Date | 2026-11-29 |
| Input documents | `01-project-overview.md` (approved, largely "Needs clarification") |
| Requirement documents | **None available** |

---

## Reader's Note on Evidence

This scope document is prepared under the same constraint as the overview: **no requirement documents (PDF, DOCX, MD, TXT) exist in any searched location.** The only confirmed input is the project brief statement that this is a **full-stack Railway Ticket Booking System**.

Therefore:

- **Section 1 (In-scope)** contains only what that brief supports.
- Every other railway-domain feature is **NOT assumed to be required** — they appear only as open questions (Section 8) or explicitly labeled proposals (Section 7a).
- Confirmed requirements and proposed ideas are strictly separated.

---

## 1. In-Scope Features (Confirmed)

| # | Feature | Evidence |
|---|---|---|
| S-1 | A full-stack application (frontend + backend) for booking railway tickets | Project brief statement: "full-stack project" + project title/domain |
| S-2 | Booking of railway tickets as the system's core function | Project title: *Railway Ticket Booking System* |

**That is the complete confirmed scope.** No further feature can be included without inventing requirements.

---

## 2. Out-of-Scope Features (Confirmed)

| # | Excluded Item | Reason |
|---|---|---|
| O-1 | Any specific feature not listed in Section 1 | No requirement document supports it |
| O-2 | Technology stack selection | Deferred by instruction ("Do not make technology decisions yet") |
| O-3 | Application code, folder structure, package installation | Explicitly prohibited in this phase |

**Note:** Candidate features (payments, cancellation, seat maps, PNR, admin panels, etc.) are **not confirmed as out-of-scope** — they are *undecided* and appear in Section 8 as open questions. Marking them out-of-scope would be as much an assumption as marking them in-scope.

---

## 3. User Roles (Confirmed)

| # | Role | Evidence |
|---|---|---|
| — | **None confirmed** | No requirement document defines any user role |

The existence of at least one user who can perform a booking is implied by the title, but the number, names, and boundaries of roles are undefined.

---

## 4. Responsibilities of Each Role

**Needs clarification.** Cannot be defined until roles are confirmed (Section 3).

---

## 5. Role-Based Permissions

**Needs clarification.** No authentication model, access levels, or permission matrix is documented anywhere.

---

## 6. Project Limitations

| # | Limitation | Source |
|---|---|---|
| L-1 | No requirement documents exist — scope definition is blocked at Sections 2–5 | Directory inspection, 2026-11-29 |
| L-2 | No technology decisions may be made in this phase | Analyst brief instruction |
| L-3 | No code, folders (beyond docs), or packages in this phase | Analyst brief instruction |
| L-4 | No invented requirements — features without evidence must be excluded | Analyst brief instruction |
| L-5 | Academic vs. production context unknown — affects depth of scope | Unresolved question, `01-project-overview.md` App. B |

---

## 7. Assumptions

### 7a. Working Assumptions (applied only so the document can exist)

| # | Assumption | Status |
|---|---|---|
| A-1 | The project is, as stated in the brief, a full-stack railway ticket booking application | Stated by requester; unconfirmed by documents |
| A-2 | The overview document (`01`) is approved as written (i.e., its "Needs clarification" markers stand) | Stated by requester |

### 7b. Proposed Ideas — **NOT confirmed requirements, awaiting approval**

> ⚠️ The items below are common to railway booking domains. They are listed **only to seed discussion** and must not be treated as scope until explicitly approved.

- Search for trains between stations on a date
- Seat selection / seat availability view
- Ticket reservation with a booking reference (PNR)
- User registration and login
- Booking history for a user
- Cancellation of a booking
- Administrative management of trains/schedules
- Payment integration

**None of the above are in scope today.**

---

## 8. Open Questions

### Blocking (scope cannot be finalized without answers)

| # | Question | Blocks |
|---|---|---|
| Q-1 | Where are the requirement documents? (none found in project dir, `C:\projects`, `RESOURCES`, user folders) | Entire document |
| Q-2 | Is this an academic module project or a production-style project? | Sections 1–2 depth |
| Q-3 | What are the user roles? (e.g., passenger, admin — unconfirmed) | Sections 3–5 |
| Q-4 | Is in-app payment required, or reservation only? | Sections 1–2 |
| Q-5 | Is cancellation/refund handling required? | Sections 1–2 |
| Q-6 | Are there non-functional requirements (concurrency/overselling, performance, security)? | Sections 1, 6 |
| Q-7 | What are the submission requirements (deliverables, rubric, deadline)? | Sections 1–2 |

### Non-blocking (can be resolved during design)

| # | Question |
|---|---|
| Q-8 | Single-train route booking or multi-leg journeys? |
| Q-9 | Is user registration mandatory, or guest booking? |
| Q-10 | Any design assets (Figma/penpot) — none found alongside sibling projects' resources? |

---

## Confirmed vs. Proposed — One-Page Summary

| Category | Count | Items |
|---|---|---|
| ✅ **Confirmed in-scope** | 2 | S-1 full-stack app, S-2 railway ticket booking core function |
| ✅ **Confirmed out-of-scope** | 3 | O-1 unsupported features, O-2 tech stack, O-3 code/install |
| ❌ **Confirmed user roles** | 0 | — |
| 💡 **Proposed ideas (unapproved)** | 8 | Section 7b — all awaiting approval |
| ❓ **Open questions** | 10 | Q-1 … Q-10 (7 blocking) |

---

## Recommendation

Finalizing this scope document requires the requirement documents. Until they are provided, Sections 3–5 cannot be completed and Section 1 cannot grow beyond its two confirmed items. Next step options:

1. **Provide the requirement documents** → I re-run analysis and complete this document with cited evidence.
2. **Approve selected items from 7b** → they move from "proposed" to "confirmed in-scope," each logged as an explicit decision.
3. **Answer Q-1 … Q-7 directly in chat** → I record answers as confirmed requirements with source noted as "requester statement, YYYY-MM-DD."
