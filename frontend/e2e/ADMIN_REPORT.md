# Admin Panel End-to-End Test Report (Task ADMT1) — BBA Easy Notes

**Generated:** `2026-11-28T04:46:32.183Z`  
**Overall Status:** ❌ **6 TEST(S) FAILED**  
**Summary:** 0 Passed, 6 Failed, 0 Skipped (6 Total)

---

## Test Execution Summary

| Metric | Count | Percentage |
| :--- | :---: | :---: |
| **Passed** | 0 | 0.0% |
| **Failed** | 6 | 100.0% |
| **Skipped** | 0 | 0.0% |
| **Total Tests** | 6 | 100% |

---

## Detailed Test Results

| Suite / Test Case | Status | Duration (s) | Details / Screenshots / Failure Reason |
| :--- | :---: | :---: | :--- |
| Desktop Chromium > 01-access.spec.js > Admin Suite 01: Access, Security & Authentication > every sidebar route redirects to /admin/login without a session | ❌ FAIL | 1.89 | **Error:** `Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3100/admin Call log: [2m  - navigating to "http://localhost:3100/admin", waiting until "domcontentloaded"[22m ` <br>[Screenshot](../test-results/01-access-Admin-Suite-01-A-d1b33-min-login-without-a-session-Desktop-Chromium/test-failed-1.png) |
| Desktop Chromium > 01-access.spec.js > Admin Suite 01: Access, Security & Authentication > browser API calls without session return 401 | ❌ FAIL | 0.10 | **Error:** `AggregateError: apiRequestContext.get: connect ECONNREFUSED ::1:4100 connect ECONNREFUSED 127.0.0.1:4100 Call log: [2m  - → GET http://localhost:4100/api/auth/me[22m [2m    - user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/53` |
| Desktop Chromium > 01-access.spec.js > Admin Suite 01: Access, Security & Authentication > login with wrong password displays error message | ❌ FAIL | 1.25 | **Error:** `Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3100/admin/login Call log: [2m  - navigating to "http://localhost:3100/admin/login", waiting until "domcontentloaded"[22m ` <br>[Screenshot](../test-results/01-access-Admin-Suite-01-A-8bc92-word-displays-error-message-Desktop-Chromium/test-failed-1.png) |
| Desktop Chromium > 01-access.spec.js > Admin Suite 01: Access, Security & Authentication > login with valid credentials reaches dashboard and session is HttpOnly | ❌ FAIL | 1.54 | **Error:** `Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3100/admin Call log: [2m  - navigating to "http://localhost:3100/admin", waiting until "domcontentloaded"[22m ` <br>[Screenshot](../test-results/01-access-Admin-Suite-01-A-9e0ea-ard-and-session-is-HttpOnly-Desktop-Chromium/test-failed-1.png) |
| Desktop Chromium > 01-access.spec.js > Admin Suite 01: Access, Security & Authentication > logout clears session and redirects to /admin/login | ❌ FAIL | 1.30 | **Error:** `Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3100/admin Call log: [2m  - navigating to "http://localhost:3100/admin", waiting until "domcontentloaded"[22m ` <br>[Screenshot](../test-results/01-access-Admin-Suite-01-A-f70b2-nd-redirects-to-admin-login-Desktop-Chromium/test-failed-1.png) |
| Desktop Chromium > 01-access.spec.js > Admin Suite 01: Access, Security & Authentication > public pages have no links to /admin and /admin has noindex | ❌ FAIL | 1.26 | **Error:** `Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3100/ Call log: [2m  - navigating to "http://localhost:3100/", waiting until "domcontentloaded"[22m ` <br>[Screenshot](../test-results/01-access-Admin-Suite-01-A-b0b1e-admin-and-admin-has-noindex-Desktop-Chromium/test-failed-1.png) |

---

## Execution Command

To execute this admin test suite against the local test database:

```bash
# 1. Reset and re-seed deterministic fixtures
npm --prefix backend run test:db:reset
npm --prefix backend run test:seed

# 2. Run Admin E2E Test Suite
npm --prefix frontend run test:e2e:admin
```

To view the interactive HTML report:
```bash
npx --prefix frontend playwright show-report playwright-report-admin
```
