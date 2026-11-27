# Deployment Guide — BBA Easy Notes

This document describes how to deploy **BBA Easy Notes** in a generic, provider-agnostic production environment.

---

## 1. Architecture

BBA Easy Notes consists of three independent components:

1. **Frontend (`frontend/`)** — Next.js App Router web application serving the public study portal and the `/admin` management UI.
   - Server-side components fetch from the backend using `API_URL`.
   - Browser-side requests (search, filters, contact/request forms, and `/admin` actions) call the backend using `NEXT_PUBLIC_API_URL`.
2. **Backend API (`backend/`)** — Node.js + Express 5 + Prisma 7 REST API serving `/api/*`.
   - Handles public read endpoints, form submissions, admin authentication (signed JWT stored in an `HttpOnly` cookie named `token`), CORS, origin verification, and IP-based rate limiting.
3. **PostgreSQL Database** — Stores universities, subjects, units, resources, notices, visitor messages, and admin accounts. Schema changes are managed with Prisma migrations (`backend/prisma/migrations`).

```text
Browser ──HTTPS──▶ Frontend (Next.js) ──HTTP/HTTPS (API_URL)──▶ Backend API (Express) ──▶ PostgreSQL
   │                                                                   ▲
   └──────────────────HTTPS (NEXT_PUBLIC_API_URL + cookies)────────────┘
```

---

## 2. Environment Variables

Never commit real `.env` files to version control. Configure these variables through your server's or platform's secret/environment configuration.

### Backend (`backend/`)

| Variable | Required | Example Placeholder | What It Does |
| --- | --- | --- | --- |
| `DATABASE_URL` | Required (production) | `postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require` | PostgreSQL connection string used by Prisma Client and `prisma migrate deploy`. |
| `JWT_SECRET` | Required | `<generate-64-byte-hex-secret>` | Signing secret for admin session JWTs. Must be at least 32 characters. Generate with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. |
| `FRONTEND_URL` | Required (production) | `https://example.com` | Exact frontend origin allowed by CORS and `checkOrigin` (for `POST`/`PATCH`/`PUT`/`DELETE` on `/api/auth` and `/api/admin`). Must be a valid `http://` or `https://` URL with **no trailing slash**. |
| `NODE_ENV` | Required (production) | `production` | Enables production validation, `Secure` cookies, compact request logs, and redacts internal/5xx error messages. |
| `PORT` | Optional | `4000` | TCP port the Express HTTP server listens on (defaults to `4000`). |
| `TRUST_PROXY` | Optional (set accurately in production) | `1` | Non-negative integer equal to the exact number of reverse proxies in front of the backend (defaults to `0`). See Section 6. |
| `JWT_EXPIRES_IN` | Optional | `8h` | Admin JWT and cookie lifetime (`<positive-int><s\|m\|h\|d>`, defaults to `8h`). |
| `COOKIE_SAMESITE` | Optional | `lax` | `SameSite` attribute for the admin `token` cookie. Allowed values: `lax` (default) or `none`. See Section 5. |

### Frontend (`frontend/`)

| Variable | Required | Example Placeholder | What It Does |
| --- | --- | --- | --- |
| `API_URL` | Required (production) | `https://api.example.com/api` | Backend API base URL (including `/api`) used by Next.js server components and server-side loaders (defaults to `http://localhost:4000/api`). |
| `NEXT_PUBLIC_API_URL` | Required (production, **at build time**) | `https://api.example.com/api` | Public backend API base URL (including `/api`) embedded into the browser bundle for client-side fetches and `/admin` requests (defaults to `http://localhost:4000/api`). Must be set before `npm run build`. |
| `SITE_URL` | Required (production) | `https://example.com` | Public base URL of the frontend (no trailing slash). Used for `metadataBase`, canonical URLs, Open Graph / Twitter image URLs, `robots.txt`, and `sitemap.xml` (defaults to `http://localhost:3000`). |
| `PORT` | Optional | `3000` | TCP port `next start` listens on (defaults to `3000`). |

---

## 3. Build and Start Commands

### Backend (`backend/`)

- **Install dependencies:** `npm ci`
- **Build (generate Prisma Client):** `npm run build` (`prisma generate`)
- **Run database migrations:** `npm run migrate:deploy` (`prisma migrate deploy`)
- **Start production server:** `npm start` (`node src/server.js`)
- **Create an admin user (interactive TTY):** `npm run create-admin` (`node scripts/createAdmin.js`)

### Frontend (`frontend/`)

- **Install dependencies:** `npm ci`
- **Build production bundle:** `npm run build` (`next build`) — make sure `NEXT_PUBLIC_API_URL`, `API_URL`, and `SITE_URL` are set in the build environment.
- **Start production server:** `npm start` (`next start`)

---

## 4. Deployment Order

Follow this exact sequence on initial deploy (and follow steps 2, 3, and 5 for subsequent releases):

1. **Provision PostgreSQL database**
   - Create a PostgreSQL database and dedicated database user with least-privilege access to that database.
   - Record the connection string for `DATABASE_URL` (require TLS/SSL if the database is accessed over a network).
2. **Apply database migrations**
   - In `backend/`, with `DATABASE_URL` set, run:
     ```bash
     npm ci
     npm run build
     npm run migrate:deploy
     ```
   - Confirm all Prisma migrations succeed cleanly before starting the app.
3. **Deploy and start the backend API**
   - Set all backend environment variables (`NODE_ENV=production`, `DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`, `TRUST_PROXY`, `PORT`, `JWT_EXPIRES_IN`, `COOKIE_SAMESITE`).
   - Run `npm run build` and start the server with `npm start`.
   - Verify the health check (`GET /api/health`) returns HTTP `200` with `{"status":"ok","database":"connected"}`.
4. **Create the admin user on the server**
   - Open an interactive terminal session on the backend host (with `DATABASE_URL` available) and run:
     ```bash
     npm run create-admin
     ```
   - Follow the hidden password prompt (minimum 12 characters). Passwords are never passed as CLI arguments or environment variables.
5. **Build and start the frontend**
   - Set `API_URL`, `NEXT_PUBLIC_API_URL`, and `SITE_URL` to your live production URLs.
   - In `frontend/`, run:
     ```bash
     npm ci
     npm run build
     npm start
     ```
   - Smoke-test public pages (`/`, `/notes`, `/universities`, `/privacy`, `/terms`, `/copyright`, `/robots.txt`, `/sitemap.xml`), submit a test contact form message, and sign in at `/admin/login`.

---

## 5. Production Cookie and CORS Settings

Admin authentication uses an `HttpOnly` cookie named `token` sent with `credentials: "include"` from the frontend to the backend.

### CORS and Origin Enforcement

- Set `FRONTEND_URL` on the backend to the **exact** public origin of the frontend (scheme + hostname + port if non-standard, **no trailing slash**), e.g. `https://example.com`.
- The backend enforces `FRONTEND_URL` in two places:
  1. `cors({ origin: FRONTEND_URL, credentials: true })`
  2. `checkOrigin` middleware, which rejects `POST`, `PATCH`, `PUT`, and `DELETE` requests to `/api/auth` and `/api/admin` if the `Origin` header does not match `FRONTEND_URL` exactly.

### Same-Site vs. Cross-Site Cookies

- **Recommended (shared registrable domain):** Host the frontend and backend under the same registrable domain over HTTPS—for example:
  - Frontend: `https://example.com` (or `https://www.example.com`)
  - Backend API: `https://api.example.com`
  - Because both share the same registrable domain (`example.com`), browsers treat requests between them as same-site. Keep `COOKIE_SAMESITE=lax` (the default). With `NODE_ENV=production`, the backend automatically sets `HttpOnly`, `Secure`, and `SameSite=Lax`.
- **Fallback when domains cannot be shared:** If the frontend and API must live on different registrable domains (for example `https://example.com` and `https://otherdomain.net`), browsers treat the cookie as cross-site:
  - Set `COOKIE_SAMESITE=none`.
  - Both frontend and backend **must** use HTTPS (`Secure` is automatically forced when `COOKIE_SAMESITE=none` or `NODE_ENV=production`).
  - Take extra care: `SameSite=None` weakens built-in CSRF protection (relying strictly on `checkOrigin` and exact `FRONTEND_URL`), and browsers with strict third-party cookie blocking may still block or partition the admin cookie. Whenever possible, use subdomains of the same registrable domain and keep `COOKIE_SAMESITE=lax`.

---

## 6. The `TRUST_PROXY` Rule

The backend passes `TRUST_PROXY` directly to Express (`app.set('trust proxy', N)`). It **must equal the exact number of reverse proxies** (load balancers, TLS terminators, CDNs) sitting in front of the Node.js process:

- `TRUST_PROXY=0` — No proxy in front of Node (local development or direct socket).
- `TRUST_PROXY=1` — One reverse proxy or load balancer in front of Node (most common single-hop production setup).
- `TRUST_PROXY=2` — Two proxies in front of Node (e.g., an external CDN proxy forwarding to an internal reverse proxy).

### What goes wrong when `TRUST_PROXY` is wrong

- **Too low (e.g. `0` when behind a proxy):** Express ignores `X-Forwarded-For` and sees the reverse proxy's internal IP address as `req.ip` for **every** visitor. All users share one rate-limit bucket, so normal traffic will trigger `429 Too Many Requests` and lock everyone out of the API, contact forms, and admin login.
- **Too high (e.g. `1` with no proxy, or `2` behind only 1 proxy):** Express trusts extra hops from the client-supplied `X-Forwarded-For` header. An attacker can send a forged `X-Forwarded-For` value on every request to spoof their IP address and completely bypass rate limits on login and form endpoints.

---

## 7. Health-Check URL

Configure your load balancer, container orchestrator, or uptime monitor to poll:

```text
GET https://<your-api-host>/api/health
```

- Excluded from the global rate limiter.
- Executes a fixed constant Prisma query (`university.findFirst({ select: { id: true } })`) to confirm database connectivity.
- **Healthy:** HTTP `200` — `{"status":"ok","database":"connected"}`
- **Unhealthy:** HTTP `503` — `{"status":"error","database":"unreachable"}`

---

## 8. Database Backup Reminder

- Enable **automated daily backups** of the PostgreSQL database (plus point-in-time recovery if available) stored off-host and encrypted at rest.
- Always take a manual backup (for example with `pg_dump --format=custom`) **immediately before** running `npm run migrate:deploy` or importing large batches of content.
- Test restoring a backup into a separate non-production database on a regular schedule to verify that backups are complete and readable.

---

## 9. Rollback Procedure

### Frontend-only rollback

1. Check out or select the previous known-good frontend release/commit.
2. Ensure `API_URL`, `NEXT_PUBLIC_API_URL`, and `SITE_URL` are set.
3. Rebuild and restart: `npm ci && npm run build && npm start` (or switch traffic back to the previous built release artifact).
4. Verify `/`, `/notes`, and `/admin/login` load cleanly.

### Backend rollback (no schema change in the failed release)

1. Check out or select the previous known-good backend release/commit.
2. Run `npm ci && npm run build` (`prisma generate`) and restart `npm start`.
3. Confirm `GET /api/health` returns HTTP `200` and test a public endpoint (e.g., `GET /api/universities`) plus admin auth.

### Backend rollback (when a Prisma migration was already applied)

Prisma does not run automatic down-migrations. Keep migrations additive whenever possible so the previous backend version remains compatible with the newer schema. If a breaking migration must be reverted:

1. Temporarily stop the backend (or put it behind a maintenance response) so no writes occur during recovery.
2. Restore the pre-deploy PostgreSQL backup taken before `prisma migrate deploy`.
3. Deploy the previous known-good backend release, run `npm ci && npm run build`, and start `npm start`.
4. Confirm `GET /api/health` returns HTTP `200` and verify subjects, units, notices, and admin login before restoring full traffic.
