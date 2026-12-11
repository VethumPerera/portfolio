# Visco Labs LIMS (SD06 Capstone, Curtin University Colombo, 2026)

## What it does

A web-based Laboratory Information Management System for water-testing labs. It covers sample registration, validated bulk result entry, trend charts against WHO limits, reagent stock alerts and a SHA-256 hash-chained audit ledger.

## Tech stack

- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS 4, Zustand, React Router 7, React Hook Form + Zod, Axios, ApexCharts / Recharts, MUI 7 and shadcn-style (Radix) UI components
- **Backend:** Node.js, Express 5 REST API (`/api/v1`), `pg` (no ORM), Zod validation, JWT access tokens with an HttpOnly refresh cookie, bcrypt, Helmet, server-sent events for live notifications, `qrcode` for sample QR codes, Nodemailer / SendGrid for email
- **Database:** PostgreSQL 16, with JSONB for runtime-defined test parameters
- **Testing:** Jest + Supertest (backend unit and API integration), Vitest + React Testing Library + MSW (frontend), Cypress (end-to-end)
- **Hardware:** None in the delivered system. Barcode/QR support is software only: QR generation and a scanned-code validation middleware on the API. The ESP32 sensor gateway was part of the CCP1 design and was not built.
- **Deployment:** Docker Compose with three containers (PostgreSQL, Express API, React app served by Nginx), and Bitbucket Pipelines CI running the test suites on every pull request

## Team

- Yenula Ranasinghe: Project Manager and Architect
- Dulyana Jayaweera: Security and Authentication
- Isumi Hettiarachchi: Core Backend
- Vethum Perera: Integration and QA Lead

## My role: Integration and QA Lead

I owned the integration layer between the frontend and the API, the notification system and the testing strategy. I was also Merge Master for Sprint 1.

Features and tickets I built:

| Ticket | Feature | Pull request |
| --- | --- | --- |
| UI-01 | Protected dashboard navigation shell, API client with silent token refresh, route guards | PR #5 |
| SCRUM-42 | SHA-256 master ledger hashing (hash on write, integrity check on read) | PR #13 |
| DATA-06 | Barcode / QR scanner middleware and sample QR code generation | PR #15 |
| UI-05 | Reagent management table, add/edit form and low-stock alerts | PR #20 |
| AUDIT-02 | Audit log viewer with date-range filtering and CSV export | PR #30 |
| MGMT-02 | User management page with role and status controls | PR #31 |
| NOTIF-01 | In-app notification panel with real-time server-sent event alerts | PR #43 |
| TEST-03 | Cypress end-to-end tests (login, sample entry, report downloads, notifications) | PR #45 |
| TEST-01 | Fix for stale frontend tests after plant scoping (commit 29a9d89) | No PR number |

## Final test counts

Run on the latest develop branch (commit 38bc295, same code as the v4.0 release), 6 December 2026:

- **Backend unit (Jest):** 358 / 358 passing (28 suites)
- **Backend API integration (Jest + Supertest):** 85 / 91 passing. The 6 failures come from the seed data (users assigned to "Site 7B" while the plant is named "Plant 7B"), not from application logic.
- **Frontend (Vitest):** 292 / 292 passing (29 files)
- **End-to-end (Cypress):** 14 tests in 4 spec files. Not re-run on 6 December (the Cypress binary could not be downloaded in that environment). The last full run passed 14 / 14 at Milestone 4 (11 October 2026).

## Screenshots

All screenshots use the demo seed accounts and demo data entered for the screenshots. No real lab or personal data is shown.

- `capstone-01-login.png`: Sign-in page.
- `capstone-02-dashboard.png`: Lab Manager dashboard for Plant 7B with turnaround time, critical alerts and sample throughput.
- `capstone-03-reagents.png`: Reagent inventory with stock levels, expiry dates and low-stock status.
- `capstone-04-reagent-form.png`: Add Reagent form with a live in-stock / low-stock preview.
- `capstone-05-notifications.png`: Notification panel with real-time low-stock alerts pushed to the Lab Manager.
- `capstone-06-audit-ledger.png`: Master Audit Ledger after Verify Chain confirmed the SHA-256 chain is valid.
- `capstone-07-user-management.png`: User management with roles, assigned plants and account status.
- `capstone-08-sample-registration.png`: Sample registration with an auto-generated sample ID, testing protocol and intake summary.
- `capstone-09-bulk-entry.png`: Bulk result entry checking each value against its limits and flagging an alert.
- `capstone-10-analytical-trends.png`: Analytical trends for pH with the WHO limit line, pass/fail split and statistical summary.
- `capstone-11-reporting-center.png`: Reporting & Export Center daily summary by batch and protocol, with PDF and CSV export.
- `capstone-12-dynamic-parameters.png`: Dynamic parameters, where the admin sets each analyte's unit and Min, Max, Alert and Critical limits at runtime.
- `capstone-13-plant-team-setup.png`: Plant and team setup with facility details and the users assigned to Plant 7B.
- `capstone-14-api-keys.png`: Scoped API keys for outside systems, shown with masked prefixes only.
- `capstone-15-system-health.png`: System health monitor with database pool, ingestion rate and live console.
- `capstone-16-archive.png`: Lab view of the audit ledger, with each committed result and its proof hash.
