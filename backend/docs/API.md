# BBA Easy Notes — Backend API Reference

Base URL: `http://localhost:4000/api` (development)

All responses use the envelope shapes:
- **Success:** `{ "data": … }`
- **Error:** `{ "error": "message" }` (validation errors also include `"fields": { field: message }`)

---

## Auth

All auth cookies are `httpOnly`, `path=/`, and `Secure` in production.
`SameSite` is controlled by `COOKIE_SAMESITE` env var (`lax` default).

> **Origin policy:** `POST`, `PATCH`, `PUT`, and `DELETE` requests to `/api/auth` and `/api/admin` that include an `Origin` header must have that header match `FRONTEND_URL` exactly, or the request is rejected with `403`. Requests without an `Origin` header (e.g. curl, server-to-server) are always allowed.

---

### `POST /api/auth/login`

Authenticates an admin user and sets a session cookie.

**Rate limit:** 5 failed attempts per 15 minutes per IP. Successful logins do not count.

**Request body**

```json
{
  "email": "admin@example.com",
  "password": "secretpassword"
}
```

| Field    | Type   | Required | Notes                        |
|----------|--------|----------|------------------------------|
| email    | string | ✓        | Normalised to lowercase      |
| password | string | ✓        |                              |

**Success `200`**

Sets an `httpOnly` cookie named `token` (JWT, payload: `{ id, role }`).

```json
{
  "data": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

**Errors**

| Status | Condition                                           |
|--------|-----------------------------------------------------|
| 400    | Validation failed (missing or invalid fields)       |
| 401    | Email not found, wrong password, or not an admin    |
| 429    | Too many failed login attempts (rate limit)         |

> Both "email not found" and "wrong password" return the same `401` body — `{ "error": "Invalid email or password" }` — to prevent user enumeration.

---

### `POST /api/auth/logout`

Clears the session cookie. Safe to call even when not logged in.

**Success `200`**

```json
{ "data": { "message": "Logged out" } }
```

---

### `GET /api/auth/me`

Returns the currently authenticated admin user. Requires a valid session cookie.

**Success `200`**

```json
{
  "data": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

**Errors**

| Status | Condition                                      |
|--------|------------------------------------------------|
| 401    | Missing, invalid, or expired token             |
| 403    | Authenticated but role is not `admin`          |

---

## Admin (`/api/admin`)

Every route under `/api/admin` is protected by `checkOrigin` and `requireAdmin`:

- Reads the `token` cookie, verifies the JWT, loads the user fresh from the database on every request, and requires `role === "admin"`.
- Mutating requests (`POST`, `PATCH`, `PUT`, `DELETE`) with an `Origin` header must match `FRONTEND_URL` exactly (`403` otherwise).
- All bodies, params, and query strings are strictly validated with Zod (unknown fields are rejected, strings are trimmed except Markdown unit `content`, IDs must be positive integers).
- Slugs allow lowercase letters, digits, and hyphens only (`3`–`80` chars).
- URL fields must start with `http://` or `https://` (`max 500` chars).
- Admin responses return **all** records (including unpublished subjects and unapproved resources) and never expose `passwordHash`.
- List endpoints support `page` (default `1`) and `limit` (default `20`, max `100`) and return `meta: { page, limit, total, totalPages }`.
- Prisma errors are mapped centrally: unique constraint → `409` naming the field, not found → `404`, foreign key / restrict violation → `409`.

---

### Admin Universities

#### `GET /api/admin/universities`

Lists all universities with total `subjectCount` (including unpublished subjects).

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/universities?page=1&limit=20"
```

#### `POST /api/admin/universities`

Creates a university. `slug` must be unique (`409` on conflict). `type` is `"university"` (default) or `"autonomous_college"`.

**Example request**
```bash
curl -X POST -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/universities \
  -d '{
    "name": "Tribhuvan University",
    "shortName": "TU",
    "slug": "tribhuvan-university",
    "logoUrl": "https://example.com/tu-logo.png",
    "description": "Faculty of Management, Tribhuvan University",
    "type": "university"
  }'
```

#### `GET /api/admin/universities/:id`

Returns a single university with total `subjectCount` (`404` if not found).

**Example request**
```bash
curl -b cookies.txt http://localhost:4000/api/admin/universities/1
```

#### `PATCH /api/admin/universities/:id`

Partially updates a university (`404` if not found, `409` on duplicate `slug`).

**Example request**
```bash
curl -X PATCH -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/universities/1 \
  -d '{
    "description": "Updated description for TU BBA"
  }'
```

#### `DELETE /api/admin/universities/:id`

Deletes a university (`404` if not found, `409` if the university still has subjects).

**Example request**
```bash
curl -X DELETE -b cookies.txt http://localhost:4000/api/admin/universities/1
```

---

### Admin Subjects

#### `GET /api/admin/subjects`

Lists all subjects (published and unpublished) with `unitCount` and `resourceCount` (counting all items).
Query filters: `universityId`, `semester` (`1`–`8`), `isPublished` (`true` | `false`), `search`, `page`, `limit`.

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/subjects?universityId=1&semester=1&isPublished=false&search=management&page=1&limit=20"
```

#### `POST /api/admin/subjects`

Creates a subject. `universityId` must exist (`404` otherwise), `semester` must be `1`–`8`, `slug` must be unique (`409` otherwise), `sortOrder` must be an integer `0`–`999` (default `0`), `coverStyle` optional max `40` chars, `description` optional plain text string max `300` chars without HTML, `outline` optional array of up to 30 items (`{ unitNumber: positive integer, title: 1-200 chars, blurb: 0-200 chars }`, unique unitNumbers, plain text only, no HTML), `isPublished` defaults to `false`.

**Example request**
```bash
curl -X POST -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/subjects \
  -d '{
    "universityId": 1,
    "semester": 1,
    "name": "Principles of Management",
    "slug": "principles-of-management-tu",
    "courseCode": "MGT 201",
    "creditHours": 3,
    "internalMarks": 40,
    "boardMarks": 60,
    "domain": "Management",
    "description": "Core first-semester management course.",
    "outline": [
      { "unitNumber": 1, "title": "Nature of Management", "blurb": "Covers management concepts, principles, and functions." }
    ],
    "coverImageUrl": "https://example.com/covers/pom.png",
    "coverStyle": "A",
    "sortOrder": 10,
    "isPublished": false
  }'
```

#### `GET /api/admin/subjects/:id`

Returns a single subject (including `sortOrder`, `coverStyle`, and `outline`) with all its `units` (without `content`) and all its `resources` (including unapproved ones).

**Example request**
```bash
curl -b cookies.txt http://localhost:4000/api/admin/subjects/1
```

#### `PATCH /api/admin/subjects/:id`

Partially updates a subject (`404` if subject or new `universityId` not found, `409` on duplicate `slug`). Accepts any mutable subject field including `sortOrder` (0–999), `coverStyle` (max 40 chars), `description` (plain text string, max 300 chars, no HTML), and `outline` (array of up to 30 items with unique positive `unitNumber`s, `title` 1-200 chars, `blurb` 0-200 chars, no HTML).

**Example request**
```bash
curl -X PATCH -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/subjects/1 \
  -d '{
    "description": "Updated course summary.",
    "outline": [
      { "unitNumber": 1, "title": "Introduction", "blurb": "Overview of foundational principles." }
    ],
    "sortOrder": 20,
    "isPublished": true
  }'
```

#### `DELETE /api/admin/subjects/:id`

Deletes a subject and cascades its units and resources (`404` if not found).

**Example request**
```bash
curl -X DELETE -b cookies.txt http://localhost:4000/api/admin/subjects/1
```

---

### Admin Units

#### `GET /api/admin/subjects/:subjectId/units`

Lists all units for a subject ordered by `unitNumber` ascending, without `content`. Supports `page` and `limit`. Returns `isPublished` and server-computed `containsVerify` (`true` if content includes `"[VERIFY"`) without returning the `content` body.

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/subjects/1/units?page=1&limit=20"
```

**Success `200`**
```json
{
  "data": [
    {
      "id": 1,
      "createdAt": "2026-11-20T00:00:00.000Z",
      "updatedAt": "2026-11-20T00:00:00.000Z",
      "subjectId": 1,
      "unitNumber": 1,
      "title": "Introduction to Management",
      "summary": "Overview of management functions, roles, and skills.",
      "isPublished": true,
      "containsVerify": false
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 1,
    "totalPages": 1
  }
}
```

#### `POST /api/admin/subjects/:subjectId/units`

Creates a unit under a subject. `unitNumber` must be unique within the subject (`409` otherwise). `title` max `200` chars, `summary` optional max `1000` chars, `content` Markdown text max `200000` chars stored as-is. `isPublished` optional boolean (default `false`). If `isPublished: true` and `content` includes `"[VERIFY"`, replies `409 { "error": "Unit contains [VERIFY markers" }` unless `force: true` is included in the body.

**Example request**
```bash
curl -X POST -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/subjects/1/units \
  -d '{
    "unitNumber": 1,
    "title": "Introduction to Management",
    "summary": "Overview of management functions, roles, and skills.",
    "content": "# Unit 1: Introduction to Management\n\nManagement is the process of planning, organizing, leading, and controlling.",
    "isPublished": false
  }'
```

#### `POST /api/admin/subjects/:subjectId/units/publish`

Batch publish or unpublish units for a subject in a single transaction. Accepts either `all: true` or `unitNumbers: [...]` (array of 1 to 100 positive integers), along with `publish: boolean` and optional `force: boolean`.
If `publish: true` and any targeted unit contains `"[VERIFY"` in its content, returns `409 { "error": "Unit contains [VERIFY markers" }` unless `force: true` is set.

**Example request**
```bash
curl -X POST -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/subjects/1/units/publish \
  -d '{
    "all": true,
    "publish": true
  }'
```

**Success `200`**
```json
{
  "data": {
    "count": 5
  }
}
```

#### `GET /api/admin/units/:id`

Returns a single unit including its full Markdown `content` and `isPublished` flag (`404` if not found).

**Example request**
```bash
curl -b cookies.txt http://localhost:4000/api/admin/units/1
```

#### `PATCH /api/admin/units/:id`

Partially updates a unit (`404` if not found, `409` if `unitNumber` conflicts with another unit in the same subject). Accepts `unitNumber`, `title`, `summary`, `content`, `isPublished`, `publishAt` (a future ISO date string or `null`), and optional `force`.
When title, summary, or content is changed, the previous version is stored in `UnitRevision` and revisions beyond the newest 20 are pruned.
Publishing a unit whose content contains `"[VERIFY"` replies `409 { "error": "Unit contains [VERIFY markers" }` unless the body includes `force: true`.

**Example request**
```bash
curl -X PATCH -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/units/1 \
  -d '{
    "title": "Introduction to Modern Management",
    "publishAt": "2026-12-01T00:00:00.000Z",
    "isPublished": false
  }'
```

#### `DELETE /api/admin/units/:id`

Deletes a unit (`404` if not found). Revisions are cascade-deleted.

**Example request**
```bash
curl -X DELETE -b cookies.txt http://localhost:4000/api/admin/units/1
```

#### `GET /api/admin/units/:id/revisions`

Lists up to 20 recent revisions for a unit in reverse chronological order (`404` if unit not found). Excludes `content` and includes server-computed `wordCount`.

**Example request**
```bash
curl -b cookies.txt http://localhost:4000/api/admin/units/1/revisions
```

#### `GET /api/admin/units/:id/revisions/:revId`

Returns a single revision with its full Markdown `content` and `wordCount` (`404` if unit or revision not found).

**Example request**
```bash
curl -b cookies.txt http://localhost:4000/api/admin/units/1/revisions/5
```

#### `POST /api/admin/units/:id/revisions/:revId/restore`

Restores the unit's title, summary, and content from the specified revision (`404` if not found). Automatically saves the current version as a new revision before restoring, and prunes revisions beyond the newest 20.

**Example request**
```bash
curl -X POST -b cookies.txt http://localhost:4000/api/admin/units/1/revisions/5/restore
```

---

### Admin Resources

#### `GET /api/admin/resources`

Lists all resources (including unapproved items across all subjects) with pagination.
Query filters: `type` (`syllabus` | `past_paper` | `model_paper` | `student_note`), `isApproved` (`true` | `false`), `subjectId`, `search`, `page`, `limit`.

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/resources?isApproved=false&page=1&limit=20"
```

#### `GET /api/admin/subjects/:subjectId/resources`

Lists all resources for a subject (including unapproved items). Supports `page` and `limit`.

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/subjects/1/resources?page=1&limit=20"
```

#### `POST /api/admin/subjects/:subjectId/resources`

Creates a resource under a subject (`404` if subject not found).
Fields: `type` (`syllabus` | `past_paper` | `model_paper` | `student_note`), `title` (`3`–`200` chars), `url` (`http://` or `https://`, max `500` chars), `year?` (`1900`–`2200`), `sharedBy?` (max `100` chars), `isApproved` (defaults `false`).

**Example request**
```bash
curl -X POST -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/subjects/1/resources \
  -d '{
    "type": "past_paper",
    "title": "TU BBA 2025 Board Question Paper",
    "url": "https://example.com/files/pom-2025.pdf",
    "year": 2025,
    "sharedBy": "Aarav Sharma",
    "isApproved": false
  }'
```

#### `PATCH /api/admin/resources/:id`

Partially updates a resource (`404` if not found).

**Example request**
```bash
curl -X PATCH -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/resources/1 \
  -d '{
    "isApproved": true
  }'
```

#### `DELETE /api/admin/resources/:id`

Deletes a resource (`404` if not found).

**Example request**
```bash
curl -X DELETE -b cookies.txt http://localhost:4000/api/admin/resources/1
```

---

### Admin Notices

#### `GET /api/admin/notices`

Lists all notices (published and unpublished), pinned first then newest. Supports `page` and `limit`. Returns `tag` along with standard notice fields.

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/notices?page=1&limit=20"
```

#### `POST /api/admin/notices`

Creates a notice. When `isPublished` is `true`, `publishedAt` is automatically set to the current timestamp.
Fields: `title` (max `200` chars), `body?` (max `5000` chars), `tag?` (one of: `Exam`, `Update`, `Reminder`, `News`, `Result`, `Info`, `Welcome`, `Official`, or `null`; max `20` chars), `imageUrl?` (an `https` URL OR site-relative path matching `^/notices/[A-Za-z0-9._-]+\.(webp|png|jpg|jpeg|svg)$` without `..` or double slashes, max `500` chars), `videoUrl?` (`http://` or `https://`, max `500` chars), `type` (`notice` | `story`, default `notice`), `isPinned` (default `false`), `isPublished` (default `false`).

**Example request**
```bash
curl -X POST -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/notices \
  -d '{
    "title": "TU BBA 1st Semester Exam Routine 2026",
    "body": "Examinations begin from Jestha 15.",
    "tag": "Exam",
    "imageUrl": "/notices/routine-2026.png",
    "type": "notice",
    "isPinned": true,
    "isPublished": true
  }'
```

#### `PATCH /api/admin/notices/:id`

Partially updates a notice (`404` if not found). Accepts `title`, `body`, `tag` (or `null`), `imageUrl`, `videoUrl`, `type`, `isPinned`, `isPublished`. When `isPublished` becomes `true` and `publishedAt` is empty (`null`), `publishedAt` is set to the current timestamp.

**Example request**
```bash
curl -X PATCH -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/notices/1 \
  -d '{
    "tag": "Update",
    "imageUrl": "/notices/updated-schedule.webp",
    "isPublished": true
  }'
```

#### `DELETE /api/admin/notices/:id`

Deletes a notice (`404` if not found).

**Example request**
```bash
curl -X DELETE -b cookies.txt http://localhost:4000/api/admin/notices/1
```

---

### Public Notices (`GET /api/notices`)

Returns published notices, pinned first then newest `publishedAt`. Returns `tag` for each notice.

**Query parameters**
| Parameter | Type | Required | Notes |
|:---|:---|:---:|:---|
| limit | integer | | Default `10`, max `30` |
| type | string | | Filter by `notice` or `story` |

**Success `200`**
```json
{
  "data": [
    {
      "id": 1,
      "title": "TU BBA 1st Semester Exam Routine 2026",
      "body": "Examinations begin from Jestha 15.",
      "imageUrl": "/notices/routine-2026.png",
      "videoUrl": null,
      "type": "notice",
      "tag": "Exam",
      "isPinned": true,
      "publishedAt": "2026-05-15T09:00:00.000Z"
    }
  ]
}
```

---

### Admin Messages

#### `GET /api/admin/messages`

Lists messages newest first with pagination.
Query filters: `status` (`new` | `read` | `done`), `type` (`contact` | `request`), `page`, `limit`.

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/messages?status=new&type=request&page=1&limit=20"
```

#### `PATCH /api/admin/messages/:id`

Updates only the `status` of a message (`new` | `read` | `done`). Unknown or non-status fields are rejected (`400`). Returns `404` if not found.

**Example request**
```bash
curl -X PATCH -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/messages/1 \
  -d '{
    "status": "read"
  }'
```

#### `DELETE /api/admin/messages/:id`

Deletes a message (`404` if not found).

**Example request**
```bash
curl -X DELETE -b cookies.txt http://localhost:4000/api/admin/messages/1
```

---

### Admin Stats

#### `GET /api/admin/stats`

Returns dashboard counts for subjects (published and unpublished), units (published and draft), resources (approved and pending), notices, and messages with status `new`.

**Example request**
```bash
curl -b cookies.txt http://localhost:4000/api/admin/stats
```

**Success `200`**
```json
{
  "data": {
    "subjects": {
      "published": 12,
      "unpublished": 3,
      "total": 15
    },
    "units": {
      "published": 40,
      "draft": 8,
      "total": 48
    },
    "resources": {
      "approved": 30,
      "pending": 5,
      "total": 35
    },
    "notices": 8,
    "messages": {
      "new": 4
    }
  }
}
```

---

---

### Admin Settings

#### `GET /api/admin/settings`

Returns all site settings merged with default values.

**Example request**
```bash
curl -b cookies.txt http://localhost:4000/api/admin/settings
```

**Success `200`**
```json
{
  "data": {
    "announcement": {
      "enabled": false,
      "text": "",
      "linkUrl": null
    },
    "contact": {
      "email": null,
      "telegramUrl": null,
      "whatsappUrl": null,
      "facebookUrl": null,
      "instagramUrl": null,
      "youtubeUrl": null
    },
    "featureFlags": {
      "contactFormEnabled": true,
      "requestFormEnabled": true,
      "analyticsEnabled": true
    },
    "pageFlags": {
      "community": true,
      "support": false,
      "results": true,
      "noticeBoard": true
    },
    "maintenance": {
      "enabled": false,
      "message": "",
      "eta": null
    },
    "homeSections": {
      "items": [
        { "id": "hero", "visible": true, "order": 1 },
        { "id": "universities", "visible": true, "order": 2 },
        { "id": "studyResources", "visible": true, "order": 3 },
        { "id": "noticeBoard", "visible": true, "order": 4 },
        { "id": "practiceTests", "visible": true, "order": 5 },
        { "id": "bbaGlance", "visible": true, "order": 6 },
        { "id": "beforeYouStart", "visible": true, "order": 7 },
        { "id": "about", "visible": true, "order": 8 },
        { "id": "cta", "visible": true, "order": 9 }
      ]
    },
    "navigation": {
      "hidden": []
    },
    "seoPages": {
      "pages": []
    },
    "banner": {
      "enabled": false,
      "text": "",
      "linkUrl": null,
      "tone": "info"
    }
  }
}
```

#### `PUT /api/admin/settings/:key`

Upserts a setting record for a whitelisted key (`announcement`, `contact`, `featureFlags`, `pageFlags`, `maintenance`, `homeSections`, `navigation`, `seoPages`, or `banner`). Body is validated strictly by that key's Zod schema.

**Example request**
```bash
curl -X PUT -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/settings/banner \
  -d '{
    "enabled": true,
    "text": "New study materials uploaded for Semester 2!",
    "linkUrl": "/notes",
    "tone": "info"
  }'
```

---

### Admin Content Blocks

Editable content blocks for landing page sections and footer. Supported keys:
`content.hero` (or `hero`), `content.studyResources` (or `studyResources`), `content.bbaGlance` (or `bbaGlance`), `content.beforeYouStart` (or `beforeYouStart`), `content.about` (or `about`), `content.cta` (or `cta`), `content.practiceTests` (or `practiceTests`), `content.footer` (or `footer`), `content.bbaInfo` (or `bbaInfo`).

#### `GET /api/admin/content/:key`

Returns the saved content block object, or `null` if unedited (built-in default).

**Example request**
```bash
curl -b cookies.txt http://localhost:4000/api/admin/content/hero
```

**Success `200`**
```json
{
  "data": {
    "title": "Everything You Need to Ace BBA, in One Place",
    "subtitle": "...",
    "popularSubjects": [],
    "cards": []
  }
}
```
*(Or `{ "data": null }` if not edited)*

#### `PUT /api/admin/content/:key`

Saves or updates a content block. The body is validated strictly with the corresponding block's Zod schema (no HTML, sensible string lengths, bounded arrays, valid URLs, no unknown properties). Writes an audit log record with a concise summary (never the full text).

**Example request**
```bash
curl -X PUT -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/content/cta \
  -d '{
    "title": "Start studying smarter today",
    "subtitle": "Pick your university to get study material right away.",
    "primaryCta": { "label": "Choose university", "href": "/universities" },
    "secondaryCta": { "label": "Join Telegram group", "href": "https://t.me/bbaeasynotes" }
  }'
```

**Success `200`**
```json
{
  "data": {
    "key": "content.cta",
    "value": { ... }
  }
}
```

#### `DELETE /api/admin/content/:key`

Resets the content block to built-in default by removing its row in `site_settings`. Writes an audit log entry.

**Example request**
```bash
curl -X DELETE -b cookies.txt http://localhost:4000/api/admin/content/hero
```

**Success `200`**
```json
{
  "data": {
    "message": "Reset content block \"content.hero\" to default"
  }
}
```

---

### Admin Audit Log

#### `GET /api/admin/audit`

Returns audit log records for administrative mutations (create, update, delete, publish, restore, settings updates, auth events).
Query filters: `page` (default `1`), `limit` (default `20`, max `100`), `entity`, `action`.
Ordered by `createdAt` descending.

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/audit?entity=unit&page=1&limit=20"
```

---

### Admin Health

#### `GET /api/admin/health/content`

Returns content integrity metrics:
- Counts of published units containing `"[VERIFY"`
- Published units under 1,500 characters
- Published subjects with zero published units
- Subjects missing a description, overview, or outline
- Pending unapproved resources
- Unread contact/request messages
- Units with a `publishAt` scheduled timestamp
- Duplicate subject names within the same university

**Example request**
```bash
curl -b cookies.txt http://localhost:4000/api/admin/health/content
```

#### `GET /api/admin/health/system`

Returns system health diagnostics without exposing any secret or credential values:
- Database total size and top 10 biggest tables (tagged-template query)
- Analytics events row count and oldest event date
- Audit log row count
- Process uptime in seconds
- Node.js runtime version
- Heap memory used in MB
- `NODE_ENV`
- Security configuration booleans (`secureCookies`, `trustProxy`, `frontendUrl`)

**Example request**
```bash
curl -b cookies.txt http://localhost:4000/api/admin/health/system
```

---

### Admin Content Export

#### `GET /api/admin/export/content`

Streams a JSON snapshot containing subjects, units, resources, notices, and site settings.
Never includes users, passwords, or messages.
Rate limited to 5 requests per hour per IP and logged to the audit log.

**Example request**
```bash
curl -b cookies.txt -OJ http://localhost:4000/api/admin/export/content
```

---

### Admin Analytics

#### `GET /api/admin/analytics/summary`

Returns comprehensive analytics metrics for the specified `range` (`today`, `7d`, `30d`, `90d`, default: `7d`). All day grouping boundaries use the `Asia/Kathmandu` timezone.

Includes:
- `totals`: `{ pageviews, visitors, resourceClicks, searches }` (visitors is distinct daily visitor hash summed over days)
- `previous`: same totals for the previous period of equal length
- `series`: zero-filled daily series `[{ date, pageviews, visitors }]`
- `topPages`: top 10 viewed paths
- `topSubjects`: top 10 subjects derived from `/notes/<slug>` and `/notes/<slug>/read` joined to subjects
- `topReferrers`: top 10 external referrer hosts
- `devices`: device breakdown (`mobile`, `tablet`, `desktop`, `unknown`)
- `topSearches`: top 10 search queries
- `topResources`: top 10 clicked resources joined with resource title and subject name
- `liveNow`: distinct visitors in the last 5 minutes

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/analytics/summary?range=7d"
```

#### `GET /api/admin/analytics/funnel`

Returns distinct daily visitors summed over the range for each stage in the funnel:
- `home`: `/`
- `notes`: `/notes`
- `subject`: `/notes/:slug`
- `reader`: `/notes/:slug/read`

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/analytics/funnel?range=7d"
```

#### `GET /api/admin/analytics/heatmap`

Returns page views aggregated across weekday (`0` = Sunday through `6` = Saturday) and hour (`0` through `23`) in the `Asia/Kathmandu` timezone.

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/analytics/heatmap?range=7d"
```

#### `GET /api/admin/analytics/searches`

Returns top search query labels with their total search count and the count of searches that produced zero results (`zeroCount`).

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/analytics/searches?range=7d"
```

#### `GET /api/admin/analytics/top-units`

Returns most-read units on reader pages (`/notes/:slug/read`), including subject name, subject slug, unit number, and view count.

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/analytics/top-units?range=7d"
```

#### `GET /api/admin/analytics/resource-clicks`

Returns top clicked resources with their resource id, title, type, and total click count.

**Example request**
```bash
curl -b cookies.txt "http://localhost:4000/api/admin/analytics/resource-clicks?range=7d"
```

---

### Admin Account Security

#### `POST /api/admin/account/password`

Changes the admin password. Requires `currentPassword` and `newPassword` (min 12 chars, must differ from current password). Hashes with bcrypt cost 12, increments `tokenVersion`, and clears the cookie.

**Rate limit:** 5 requests per 15 minutes per IP.

**Example request**
```bash
curl -X POST -b cookies.txt -H "Content-Type: application/json" \
  http://localhost:4000/api/admin/account/password \
  -d '{
    "currentPassword": "old-admin-password-123",
    "newPassword": "new-admin-password-456"
  }'
```

#### `POST /api/admin/account/logout-all`

Increments `tokenVersion` in the database to invalidate all active JWT tokens across all devices, and clears the session cookie.

**Example request**
```bash
curl -X POST -b cookies.txt http://localhost:4000/api/admin/account/logout-all
```

---

## Public Settings & Analytics

### `GET /api/settings`

Returns public-safe settings (`announcement`, `contact`, `featureFlags`, `pageFlags`, `maintenance`, `homeSections`, `navigation`, `seoPages`, `banner`) merged with defaults.

**Success `200`**
```json
{
  "data": {
    "announcement": { "enabled": false, "text": "", "linkUrl": null },
    "contact": { "email": null, "telegramUrl": null, "whatsappUrl": null, "facebookUrl": null, "instagramUrl": null, "youtubeUrl": null },
    "featureFlags": { "contactFormEnabled": true, "requestFormEnabled": true, "analyticsEnabled": true },
    "pageFlags": { "community": true, "support": false, "results": true, "noticeBoard": true },
    "maintenance": { "enabled": false, "message": "", "eta": null },
    "homeSections": {
      "items": [
        { "id": "hero", "visible": true, "order": 1 },
        { "id": "universities", "visible": true, "order": 2 },
        { "id": "studyResources", "visible": true, "order": 3 },
        { "id": "noticeBoard", "visible": true, "order": 4 },
        { "id": "practiceTests", "visible": true, "order": 5 },
        { "id": "bbaGlance", "visible": true, "order": 6 },
        { "id": "beforeYouStart", "visible": true, "order": 7 },
        { "id": "about", "visible": true, "order": 8 },
        { "id": "cta", "visible": true, "order": 9 }
      ]
    },
    "navigation": { "hidden": [] },
    "seoPages": { "pages": [] },
    "banner": { "enabled": false, "text": "", "linkUrl": null, "tone": "info" }
  }
}
```

### `GET /api/content`

Public endpoint returning saved/customized content blocks only (an empty object `{}` when none were edited, falling back to frontend defaults).
Rate limited with `globalLimiter`. Rejects unexpected query parameters.

**Success `200`**
```json
{
  "data": {
    "content.hero": {
      "title": "Everything You Need to Ace BBA, in One Place",
      "subtitle": "Syllabus outlines, chapter notes, past questions, and model papers organized for TU, PU, KU, and Purbanchal University.",
      "popularSubjects": [
        { "label": "Financial Accounting", "href": "/notes?search=Financial+Accounting" }
      ],
      "cards": [
        {
          "id": "notes",
          "title": "Chapter Notes",
          "description": "Unit-by-unit concept breakdowns, formula sheets & numerical guides crafted for high GPA.",
          "image": "/slide-welcome.jpg"
        }
      ]
    }
  }
}
```

When no content blocks have been saved, returns:
```json
{
  "data": {}
}
```

### `POST /api/analytics/collect`

Public analytics collection endpoint. Body max 2 KB: `{ type, path, refId?, label?, referrer?, resultCount? }`.
- `refId`: For reader pageviews (`/notes/:slug/read`), the unit number as an integer between `1` and `500`. For `resource_click`, the positive integer resource ID.
- `resultCount`: For `search` events, the integer search result count between `0` and `10000`.
Rate limit: 120 requests per minute per IP.
Always replies `204 No Content` with an empty body. Never stores IP addresses, User-Agents, or sensitive tokens.

---

## Public Resources (`GET /api/resources`)

`GET /api/resources?type=syllabus|past_paper|model_paper|student_note&university=<slug>&semester=1-8&search=&page=&limit=` (limit default 20, max 50).
Returns only approved resources of published subjects, ordered by newest year first, then title.

**Success `200`**
```json
{
  "data": [
    {
      "id": 1,
      "type": "past_paper",
      "title": "TU BBA 2025 Board Question Paper",
      "url": "https://example.com/files/pom-2025.pdf",
      "year": 2025,
      "sharedBy": "Aarav Sharma",
      "subject": {
        "name": "Principles of Management",
        "slug": "principles-of-management-tu",
        "semester": 1,
        "university": {
          "name": "Tribhuvan University",
          "shortName": "TU",
          "slug": "tribhuvan-university"
        }
      }
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 1,
    "totalPages": 1
  }
}
```

---

## Public Subjects Sorting (`GET /api/subjects`)

`GET /api/subjects` accepts `sort` with values `recommended` (default), `files`, or `title`:

- **`sort=recommended`**: orders published subjects by **semester ascending**, then **sortOrder ascending**, then **name ascending**.
- **`sort=files`**: orders by approved resource count descending.
- **`sort=title`**: orders by subject name ascending.

Both `GET /api/subjects` and `GET /api/subjects/:slug` return `sortOrder` and `coverStyle` in the subject payload.
`GET /api/subjects/:slug` also returns `outline` (array of `{ unitNumber, title, blurb }`, which defaults to an empty array `[]` when null in the database). `GET /api/subjects` (the list) does NOT return `outline`.

**Unit Visibility & Publishing:**
Every public endpoint strictly filters units to those with `isPublished: true`:
- `unitCount` in `GET /api/subjects` counts only published units. Subjects with 0 published units display as "Coming soon" in user-facing views.
- `units` array in `GET /api/subjects/:slug` contains only published units (`id`, `unitNumber`, `title`, `summary`).
- `GET /api/subjects/:slug/units/:unitNumber` returns full unit details (`content`, `previousUnitNumber`, `nextUnitNumber`). If the unit is unpublished, it returns `404 { "error": "Unit not found" }`. `previousUnitNumber` and `nextUnitNumber` navigate only to adjacent published units.
- Unpublished units behave as if they do not exist anywhere public.

**Example request**
```bash
curl "http://localhost:4000/api/subjects?sort=recommended&page=1&limit=20"
```

---

## Public Question Papers (`/api/papers`)

Public endpoints for published question papers (both past examination papers and model papers).
Only papers belonging to published subjects, with `isPublished: true`, are returned.

**Cache policy:** `Cache-Control: public, max-age=60, stale-while-revalidate=300`

### `GET /api/papers/semester?university=<slug>&semester=<1-8>`

Returns published past and model papers for published subjects in the specified semester.

**Query parameters**
| Parameter | Type | Required | Notes |
|:---|:---|:---:|:---|
| university | string | ✓ | University slug (e.g. `tu`, `pu`) |
| semester | integer | ✓ | Semester number (`1` to `8`) |

**Success `200`**
```json
{
  "counts": {
    "past": 1,
    "model": 0
  },
  "past": [
    {
      "subject": {
        "name": "English - I",
        "slug": "tu-english-i"
      },
      "papers": [
        {
          "id": 1,
          "label": "2024 Fall Examination",
          "year": 2024,
          "thumb": "http://localhost:4000/media/papers/1/uuid-thumb.webp",
          "pageCount": 3,
          "pages": [
            {
              "src": "http://localhost:4000/media/papers/1/uuid-1.webp",
              "width": 1100,
              "height": 1424
            }
          ]
        }
      ]
    }
  ],
  "model": []
}
```

---

### `GET /api/papers/summary?university=<slug>`

Returns question paper counts per semester for published papers and subjects.

**Query parameters**
| Parameter | Type | Required | Notes |
|:---|:---|:---:|:---|
| university | string | ✓ | University slug (e.g. `tu`) |

**Success `200`**
```json
{
  "data": {
    "university": "tu",
    "semesters": {
      "1": { "past": 5, "model": 2, "total": 7 },
      "2": { "past": 0, "model": 0, "total": 0 },
      "3": { "past": 3, "model": 1, "total": 4 },
      "4": { "past": 0, "model": 0, "total": 0 },
      "5": { "past": 0, "model": 0, "total": 0 },
      "6": { "past": 0, "model": 0, "total": 0 },
      "7": { "past": 0, "model": 0, "total": 0 },
      "8": { "past": 0, "model": 0, "total": 0 }
    },
    "total": 11
  }
}
```

---

## Media Storage & Serving (`/media`)

Uploaded question paper images and thumbnails are served read-only at `/media`.

- **Cache policy:** `Cache-Control: public, max-age=31536000, immutable`
- **Security:** `X-Content-Type-Options: nosniff`, dotfiles denied (`404`), directory listings disabled (`404`), traversal blocked (`404`).

---

## Utility scripts

| Script                  | Command                   | Description                                           |
|-------------------------|---------------------------|-------------------------------------------------------|
| Create admin user       | `npm run create-admin`    | Interactive prompt (name, email, password × 2). Password is hidden and never logged. Min 12 chars, bcrypt cost 12. |
| Prune analytics         | `npm run prune-analytics` | Deletes analytics events older than 400 days and prints only the count. |
| Prune audit logs        | `npm run prune-audit`     | Deletes audit log records older than 365 days and prints only the count. |
| Prune orphan media      | `npm run prune-orphan-media` | Scans `UPLOAD_DIR` and DB references. Deletes orphans older than 1 hour with `--apply`. Prints counts only. |
| Watermark sample        | `npm run watermark-sample` | Generates side-by-side visual comparison in `content/watermark-compare/`. |
| Publish scheduled units | `npm run publish-scheduled` | Publishes units with passed `publishAt` dates and logs audit entry per unit. |
| Import TU books         | `npm run import-books`    | Imports confirmed syllabus subjects from `content/tu/subjects-final.json` into syllabus order (options: `--dry-run`, `--overwrite`). |
| Import subject summaries| `npm run import-summaries`| Imports subject descriptions and unit outlines from `content/tu/summaries.json` (options: `--dry-run`, `--overwrite`). |
