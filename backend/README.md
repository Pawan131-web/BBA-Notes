# BBA Easy Notes — Backend API

REST API backend for **BBA Easy Notes**, a study materials platform for BBA students in Nepal. Built with **Express 5** (plain JavaScript, ES modules), **Prisma 7** (`@prisma/adapter-pg` + PostgreSQL), and **Zod**.

It serves:
- **Public read endpoints** for universities, published subjects, unit notes, published notices/stories, and contact/request submissions.
- **Cookie-authenticated admin endpoints** (`/api/auth` and `/api/admin`) for managing universities, subjects, units, resources, notices, messages, and dashboard statistics.

---

## Environment Variables

Copy `.env.example` to `.env` and fill in your values. Never commit `.env`.

| Variable | Required | Default | Description |
|---|---|---|---|
| `DATABASE_URL` | **Yes** (in prod) | — | PostgreSQL connection string (`postgresql://USER:PASSWORD@HOST:5432/DATABASE`). Required in production. |
| `JWT_SECRET` | **Yes** | — | Secret key used to sign admin session JWTs. **Must be at least 32 characters** (server refuses to start otherwise). |
| `PORT` | No | `4000` | HTTP port the server listens on |
| `FRONTEND_URL` | **Yes** (in prod) | `http://localhost:3000` (dev) | Exact frontend origin allowed by CORS and `checkOrigin` (must be a valid URL with **no trailing slash**; required in production) |
| `NODE_ENV` | No | `development` | Set to `production` in production (enables `Secure` cookies, `'tiny'` logs, strict env checks, and hides 5xx error details) |
| `TRUST_PROXY` | No | `0` | Non-negative integer that **must equal the number of reverse proxies in front of the server** (`0` locally, usually `1` on hosting platforms). Passed to Express `trust proxy` so rate limiters identify client IPs accurately via `req.ip`. |
| `JWT_EXPIRES_IN` | No | `8h` | Session JWT and cookie lifetime: a positive integer plus `s`, `m`, `h`, or `d` (e.g. `8h`, `30m`, `7d`). Validated at startup. |
| `COOKIE_SAMESITE` | No | `lax` | Cookie `SameSite` attribute: `lax` or `none`. Setting `none` always enables the `Secure` cookie flag (and warns outside production). |

Generate a strong `JWT_SECRET` with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

---

## Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Generate the Prisma client:**
   ```bash
   npm run build
   ```

3. **Apply database migrations:**
   ```bash
   npm run migrate:deploy
   ```

4. **Start the development server** (auto-reloads on file changes):
   ```bash
   npm run dev
   ```

5. **Start in production:**
   ```bash
   npm start
   ```

---

## Creating an Admin User

Run the interactive CLI script from an interactive terminal:

```bash
npm run create-admin
```

You will be prompted for the admin's full name, email address, and password twice (input is hidden, minimum 12 characters, hashed with `bcryptjs` cost 12). Passwords are never read from CLI arguments or environment variables.

---

## API Documentation

Full endpoint documentation, validation rules, and example requests are available in [`docs/API.md`](./docs/API.md).
