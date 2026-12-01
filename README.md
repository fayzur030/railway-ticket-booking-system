<<<<<<< HEAD
=======
# Railway Ticket Booking System — Backend (`server/`)

**TypeScript** + Express.js + MongoDB Atlas (native driver), part of the single-project monorepo:

```
railway-ticket-booking/
├── client/     # Frontend — Next.js + TypeScript   (untouched by this folder)
├── server/     # Backend — this project
├── docs/       # Approved planning documents (01–07)
├── README.md
└── .gitignore
```

**Stack:** Node.js · Express · **TypeScript (ES Modules / NodeNext)** · **MongoDB native driver (`mongodb`) — Mongoose is NOT used** · JWT (HTTP-only cookie, later phase) · Stripe Test Mode (later phase).

---

## Folder structure

```
server/
├── src/                     # Application source code (TypeScript)
│   ├── config/              # DB connection (config/db.ts — MongoClient)
│   ├── models/              # MongoDB collection access (data layer)
│   ├── routes/              # API route definitions (/api/v1/...)
│   ├── controllers/         # Request handlers
│   ├── services/            # Business logic (booking, fares, holds, payments)
│   ├── middleware/          # Auth (JWT/RBAC), validation, error handler
│   ├── validators/          # Input validation rules
│   ├── types/               # Shared TS types (roles, auth, errors)
│   ├── utils/               # Helpers (PNR, responses, dates)
│   ├── app.ts               # Express app: middleware + routes + error handling
│   └── server.ts            # Entry point: env → DB connect → listen
├── scripts/                 # CLI tools — seed & reset (FR-070/071)
├── package.json             # Scripts & dependencies (type: module)
├── tsconfig.json            # TypeScript configuration (strict, NodeNext)
├── .env                     # Your local secrets — git-ignored, never committed
├── .env.example             # Environment variable template (no secrets)
├── .gitignore               # Ignores .env, node_modules, dist, logs
└── README.md                # This file
```

---

## Getting started

```bash
cd server
npm install
cp .env.example .env      # then fill in real values (MONGODB_URI, JWT_SECRET)
npm run dev               # development — tsx watch (auto-restart on change)
```

### Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Development: runs `src/server.ts` directly with **tsx** (fast, auto-restart) |
| `npm run build` | Compiles TypeScript: `src/` → `dist/` |
| `npm start` | Production: runs the compiled `dist/server.js` (run `npm run build` first) |
| `npm run typecheck` | Type-checks without emitting files |

Server runs at `http://localhost:<PORT>` (default `4000`).

---

## Environment variables

| Variable | Purpose |
|---|---|
| `NODE_ENV` | `development` / `production` |
| `PORT` | HTTP port (default 4000) |
| `CLIENT_URL` | Frontend origin for CORS + cookies |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret for signing JWTs |
| `JWT_EXPIRES_IN` | Token lifetime |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | Test-mode payment (added in payment phase) |

> 🔒 **Never commit secrets.** `.env` is git-ignored; only `.env.example` (placeholders) belongs in the repo — NFR-006.

---

## TypeScript configuration

- `tsconfig.json`: `strict: true`, `module: NodeNext` (ESM — **relative imports carry `.js` extensions**, even in `.ts` files), `outDir: dist`, `rootDir: src`, source maps enabled.
- Types live in `src/types/index.ts`: `UserRole`, `AuthUser`, `HttpError`, plus Express `Request.user` augmentation.
- Type declarations for `express`, `cors`, `cookie-parser`, `jsonwebtoken`, and `node` are installed as dev dependencies.

---

## Current status

Basic scaffolding only, per plan:

- ✅ Express app (`src/app.ts`) with CORS, JSON, cookie parser
- ✅ Server bootstrap (`src/server.ts`) with fail-fast DB connect + graceful shutdown
- ✅ MongoDB `MongoClient` connection (`src/config/db.ts`) — typed `Db` handle
- ✅ 404 + centralized error handler (`src/middleware/errorHandler.ts`) — error envelope matches `docs/planning/06-api-architecture.md` §7
- ✅ TypeScript config (`tsconfig.json`) + typed shared types (`src/types/`)
- ⬜ Route modules, auth, business logic — **not yet implemented** (next phase)

## References

- API design: `docs/planning/06-api-architecture.md`
- Functional requirements: `docs/planning/03-functional-requirements.md`
- Non-functional requirements: `docs/planning/04-non-functional-requirements.md`
>>>>>>> 438784b08c60eb8f0a0bdd19b028da563e43c204
# railway-ticket-booking-system
