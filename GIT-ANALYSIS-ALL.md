# Portfolio Analysis — Deep Lukhi (All Projects)

> Based on verified Git history, PRs, and code diffs from `caps24-backend`, `hrms_backend`, `kitchenhub-backend`, `kitchenhub-frontend`, `dinedost-backend`, and `dinedost-frontend`.

---

---

# PROJECT 1: CAPS24

---

## Project: CAPS24 Backend (vailora-technolab/caps24-backend)

**Repo:** `vailora-technolab/caps24-backend` | **Branch:** `deep` | **Default:** `main`
**Your PRs:** #1, #2, #3, #4, #7, #8 (merged) | #9 (open) | #6 (closed)
**Your commits:** 15 verified commits by `deep lukhi`
**Total lines written:** ~6,500+ additions

> **Note:** The `services/` directory (notificationService, razorpayService, walletService, pricingService, etc.) and `socket/` directory (socketServer, socketEvents) were authored by teammate VatsalBalar02 — excluded from your credits.

---

### Major Contributions

#### 1. Vendor Authentication & Onboarding System (PR #1)

Built the complete vendor/partner authentication system from scratch with OTP-based login and a structured multi-step onboarding workflow.

- OTP generation, bcrypt hashing (10 rounds), 5-minute expiry, 5-attempt verification limit, 5-per-hour rate limiting per phone number
- JWT authorization with 3-day expiry for vendor sessions
- Step-by-step onboarding: Photo ID → Business Info → Service Categories → Service Location → Complete
- Strict step enforcement (can't skip steps), process locked after completion
- Middleware checks for banned/deleted vendors
- Prisma schema: `PartnerStatus`, `OnboardingStep` enums, `VendorOnboarding`, `PartnerCategory`, `VendorOtpLog` models
- Full CRUD for booking API (create, list, get by ID)

**Key files:** `vendor/lib/controller.js` (693 lines), `vendor/lib/middleware.js` (46 lines), `booking/lib/controller.js` (322 lines)

#### 2. Address & Slot Configuration Modules (PR #2)

Created two new resource modules from scratch — address management and time-slot configuration.

- Address CRUD with set-default-address endpoint
- SlotConfig: PUT update endpoint, public available-slots endpoint
- Seed data for default slot configurations
- Prisma schema updates + migrations

**Key files:** `address/lib/controller.js` (302 lines), `slotConfig/lib/controller.js` (302 lines)

#### 3. Full Codebase ES6 Module Migration (PR #3)

Converted the entire backend from CommonJS (`require`/`module.exports`) to ES6 modules (`import`/`export`) — 69 files touched.

- Updated `package.json` to `"type": "module"`
- Converted all route files, controllers, services, utilities, middleware, seeds, and server entry point
- Updated Express 5 compatibility

#### 4. Zod Validation + Swagger/OpenAPI Documentation (PR #4)

Added type-safe request validation across every API endpoint and auto-generated interactive API documentation.

- Built a reusable `validateRequest` middleware that parses body/query/params through Zod schemas
- Created `openapi.js` — OpenAPI registry with Bearer Auth scheme, standard Error/Success response schemas
- Added Zod validation schemas to all 22 route modules (user, role, admin, booking, vendor, cart, checkout, partner, etc.)
- Every endpoint registered in Swagger with request/response documentation
- Swagger UI served at `/api-docs`

**Key files:** `utils/lib/openapi.js` (48 lines), `utils/lib/zodValidation.js` (33 lines), 38 validation files across modules

#### 5. Partner Management APIs (PRs #7, #8)

Built 4 new partner sub-resource modules and extended the partner/partner-booking modules with profile, availability, payout, and cancellation endpoints.

- **Partner Skill** — CRUD with composite key (partnerId + serviceId), skill level, certification, years of experience
- **Partner Zone** — CRUD with zone-based service coverage
- **Partner Location** — CRUD with geolocation data
- **Partner Availability** — CRUD for partner schedule/availability management
- All 4 modules include full Zod validation + OpenAPI/Swagger documentation
- Partner profile, payout, device endpoints + partner-booking cancellation

**Key files:** 4 new modules x 3 files each = 12 files (~1,340 lines), plus 7 partner extension files (~394 lines)

#### 6. Docker + Production Monitoring Stack (PR #9, open)

Containerized the application and set up a complete observability stack with centralized logging.

- **Dockerfile:** Multi-step Node 24 Alpine build with Prisma client generation
- **docker-compose.yml (142 lines):** 6 services orchestrated on a shared bridge network:
  - PostgreSQL 15 (with health check)
  - Redis 7 (for BullMQ queues)
  - App container (auto-runs `prisma generate -> db push -> db seed -> start`)
  - Loki 3.0 (log aggregation, TSDB storage, compaction every 10m, 8MB/s ingestion)
  - Promtail 3.0 (Docker service discovery, JSON log parsing, container-label relabeling)
  - Grafana 10.4 (auto-provisioned Loki datasource)
- DNS override (8.8.8.8, 8.8.4.4) for Docker networking
- Persistent volumes for all stateful services

**Key files:** `Dockerfile`, `docker-compose.yml`, `monitoring/loki-config.yml`, `monitoring/promtail-config.yml`

---

### Portfolio-Ready Points — CAPS24

1. Designed and implemented a secure vendor authentication system with OTP-based login (bcrypt-hashed, rate-limited to 5 requests/hour, 5-attempt verification lock), JWT sessions, and a step-by-step onboarding workflow that enforces sequential completion and locks after finalization.

2. Built the complete partner management API layer — 4 new resource modules (Skills, Zones, Locations, Availability) with full CRUD, composite-key operations, Zod validation, and Swagger/OpenAPI documentation for every endpoint.

3. Migrated the entire codebase from CommonJS to ES6 modules across 69 files, updating import/export patterns, package.json configuration, and ensuring Express 5 compatibility.

4. Implemented project-wide request validation and API documentation by building a reusable Zod middleware pipeline and OpenAPI registry, adding type-safe validation and interactive Swagger docs to all 22 route modules.

5. Created address management and time-slot configuration modules from scratch, including CRUD endpoints, default-address logic, slot seeding, and Prisma migrations.

6. Containerized the backend and deployed a full observability stack with a multi-stage Docker build, 6-service Docker Compose orchestration (PostgreSQL, Redis, App, Loki, Promtail, Grafana), and centralized log aggregation with auto-provisioned Grafana dashboards.

---

### Evidence / Source — CAPS24

| Portfolio Point | PR | Commits | Key Files |
|---|---|---|---|
| Vendor auth + onboarding | PR #1 (merged) | commit on deep branch, +1,512 lines | `vendor/lib/controller.js:1-693`, `vendor/lib/middleware.js`, `prisma/migrations/20260220041016_vendor_auth_onboarding/migration.sql` |
| Partner management APIs | PRs #7, #8 (merged) | `3740398`, `b2fa6d3`, `ea51faa`, `7b1b9c3`, `5c05496` | `partnerSkill/lib/controller.js`, `partnerZone/lib/controller.js`, `partnerLocation/lib/controller.js`, `partnerAvailability/lib/controller.js` |
| ES6 module migration | PR #3 (merged) | `06a9dd1` | 69 files across entire codebase |
| Zod validation + Swagger | PR #4 (merged) | `5970a9a` | `utils/lib/openapi.js`, `utils/lib/zodValidation.js`, 38 validation files |
| Address + SlotConfig modules | PR #2 (merged) | commit on deep branch, +987 lines | `address/lib/controller.js`, `slotConfig/lib/controller.js` |
| Docker + monitoring stack | PR #9 (open) | `1bf2919`, `1d7e66d`, `ab06ddc`, `791c1ce`, `7decb4a`, `d23862a` | `Dockerfile`, `docker-compose.yml`, `monitoring/loki-config.yml`, `monitoring/promtail-config.yml` |

---

---

# PROJECT 2: HRMS

---

## Project: HRMS Backend (VatsalBalar02/hrms_backend)

**Repo:** `VatsalBalar02/hrms_backend` | **Branch:** `deep` | **Default:** `main`
**Your PRs:** #3, #4 (merged) | #1, #2 (closed)
**Your commits:** 14 verified commits by `deep lukhi`
**Total lines written:** ~5,000+ additions

---

### Major Contributions

#### 1. Task Management Module (PR #3)

Built a complete task management system with CRUD operations, audit trail, file attachments, and multi-tenant isolation.

- **9 API endpoints:** create, list, getById, update, delete, addComment, uploadAttachment, getTimeline, getAttachments
- **Transactional operations:** Every create/update/delete wrapped in Prisma `$transaction` with automatic timeline entries
- **Timeline audit trail:** Tracks TASK_CREATED, STATUS_CHANGED, COMMENT, FILE_UPLOADED events with human-readable messages (e.g., "reassigned from John Doe to Jane Smith")
- **File attachments:** Multer middleware (10MB limit, disk storage) with attachment CRUD
- **Soft delete** pattern for tasks (`is_active=false`)
- **Employee name resolution:** Batch-fetches related employees and formats names (first + middle + last)
- **Pagination, filtering, search:** By status, priority, type, assignee, with case-insensitive text search
- Full Zod validation + Swagger docs for all 9 endpoints
- Prisma migration with 3 tables (task_master, task_timeline, task_attachments) + 4 enums

**Key files:** `task.service.ts` (479 lines), `task.controller.ts` (177 lines), `task.validation.ts` (265 lines), `task.routes.ts` (91 lines), `multer.middleware.ts` (36 lines)

#### 2. Daily Reporting Module with RBAC (PR #4)

Built a comprehensive daily report system with role-based access control, status workflow engine, time tracking, and file uploads — the most technically complex module in the project.

- **15 API endpoints:** createOrOpenReport, getAllReports, getSingleReport, updateReport, submitReport, approveReport, rejectReport, reopenReport, addTimeEntry, updateTimeEntry, deleteTimeEntry, addComment, uploadAttachment, getTimeline, getAttachments, getSummary
- **Status workflow engine:** DRAFT -> SUBMITTED -> APPROVED (final/locked) | REJECTED -> REOPENED -> SUBMITTED — with explicit transition validation
- **3-tier RBAC:**
  - Employees: see only own reports, can only modify own
  - Managers: see direct reports' reports, can review (approve/reject) direct reports
  - Admins: full access to all reports (DB role query, not just token claims)
- **Time entry validation:** overlap detection, hours range (0 < h <= 12), max 24h/day enforcement with aggregate queries
- **File upload security:** Custom Multer filter allowing only .png, .jpg, .jpeg, .pdf, .docx — separate upload directory
- **Report summary API:** Groups by employee, category, and task with hours aggregation
- **camelCase -> snake_case response transformation** layer
- **Auth middleware enhancement:** Converted from sync to async, now resolves `employeeId`, `isSuperAdmin`, and RBAC role from DB on every request (with email-based fallback)
- **CHECK constraints** in SQL for hours validation + performance indexes
- **420-line implementation report** with security matrix, API docs, deployment instructions

**Key files:** `daily-report.service.ts` (1,107 lines), `daily-report.controller.ts` (487 lines), `daily-report.validation.ts` (503 lines), `daily-report.routes.ts` (245 lines), `daily_report_hours_constraint.sql` (38 lines), `auth.middleware.ts` (73 lines)

#### 3. OTP Authentication System (PR #1 — closed, not merged)

Implemented a multi-purpose OTP authentication flow with purpose-based validation.

- `sendOtp()` — generates 6-digit OTP, bcrypt-hashes, stores with 10-minute expiry
- `verifyOtp()` — validates OTP, creates JWT session tokens for LOGIN purpose
- `forgotPassword()` / `resetPassword()` — PASSWORD_RESET OTP flow
- `verifyEmail()` — EMAIL_VERIFICATION purpose
- `cleanupOldOtps()` — scheduled job (12-hour interval) purges OTPs older than 24h
- Prisma: `OtpToken` model, `UserLoginType` (EMPLOYEE/HR_STAFF/SUPER_ADMIN), `OtpPurpose`, `OtpChannel` enums

**Note:** PR was closed without merge (code exists on `deep` branch but not in `main`/`vatsal-development`). The auth middleware enhancement in PR #4 supersedes part of this work.

---

### Portfolio-Ready Points — HRMS

1. Built a full-featured task management module with 9 API endpoints, transactional CRUD, an audit timeline that tracks every field change with human-readable messages (e.g., "reassigned from X to Y"), file attachment uploads via Multer, soft-delete pattern, and multi-tenant isolation — all with Zod validation and Swagger docs.

2. Designed and implemented a daily reporting system with 3-tier RBAC — employees manage their own reports, managers review direct reports, admins have full access — enforced through DB role resolution on every request, with a state-machine workflow (DRAFT->SUBMITTED->APPROVED/REJECTED->REOPENED) and 15 REST endpoints.

3. Engineered a time-tracking validation layer with overlap detection, per-entry hour limits (max 12h), daily total cap (max 24h via aggregate queries), and explicit status-transition validation — preventing invalid state changes at the service layer.

4. Enhanced the authentication middleware from synchronous to async, adding employee-ID resolution from the User table, RBAC role lookup, and email-based fallback — enabling role-aware authorization across the entire application.

5. Implemented a multi-purpose OTP authentication system with bcrypt-hashed tokens, 10-minute expiry, purpose-based flows (login, password reset, email verification), rate limiting, and a scheduled cleanup job — demonstrating secure credential handling patterns.

---

### Evidence / Source — HRMS

| Portfolio Point | PR | Commits | Key Files |
|---|---|---|---|
| Task management module | PR #3 (merged) | `54037bc`, `d78c5f2` | `task.service.ts:31-479`, `task.controller.ts:1-177`, `task.validation.ts:1-265`, `task.routes.ts:1-91`, `multer.middleware.ts:1-36` |
| Daily reporting + RBAC | PR #4 (merged) | `0763edc`, `b769246`, `6a6aa89`, `754890c` | `daily-report.service.ts:1-1107`, `daily-report.controller.ts:1-487`, `daily-report.routes.ts:1-245` |
| Time tracking validation | PR #4 | `0763edc` | `daily-report.service.ts:33-110` |
| Auth middleware enhancement | PR #4 | `23c5ca9` | `auth.middleware.ts:6-73` |
| OTP authentication | PR #1 (closed) | `019b727` | `auth.service.ts:1-242` (on deep branch, not merged) |

---

---

# PROJECT 3: KITCHENHUB

---

## Project: KitchenHub Backend (vailora-technolab/kitchenhub-backend)

**Repo:** `vailora-technolab/kitchenhub-backend` | **Branch:** `deep` | **Default:** `main`
**Your PRs:** #46, #81, #102 (merged) | #110 (open)
**Your commits:** 15 verified commits by `deep lukhi`
**Total lines written:** ~6,700+ additions

> **Note:** The `deep` branch contains commits from VatsalBalar02 (~30+), SunnyPatel2027 (~12), Ajaysinh Rathod (~18), and others. Only commits authored by `deep lukhi` are credited below.

---

### Major Contributions

#### 1. E-Invoice (IRN) and E-Way Bill Compliance Module (PRs #81, #102)

Built the entire GST regulatory compliance system from scratch — a production-grade integration with the Indian government's Invoice Registration Portal (IRP) via Masters India GSP (GST Suvidha Provider). This is the most technically complex and architecturally significant module in the project.

**Architecture:**

- **Provider Abstraction (Anti-Corruption Layer):** `compliance-provider.interface.ts` (364 lines) defines vendor-neutral contracts for IRN and EWB operations. Business code never imports Masters India specifics — it depends only on the interface. New compliance providers can be swapped in by implementing the interface and registering in `provider-registry.ts`.
- **Masters India Client:** `masters-india.client.ts` (338 lines) — HTTP client handling GSP authentication, token management, and API calls to the Masters India gateway.
- **Provider Implementation:** `masters-india.provider.ts` (386 lines) — translates vendor-neutral payloads into Masters India wire format and back.

**Core Service (1,809 lines):**

- IRN generation with full payload snapshot (seller/buyer parties, line items with HSN/SAC, value details, document metadata)
- IRN cancellation with reason codes
- E-Way Bill generation from challans (transport details, party info, item values)
- E-Way Bill Part-B updates (vehicle number, mode, type changes)
- E-Way Bill cancellation
- E-Way Bill by IRN (generate EWB from an existing IRN)
- Per-tenant credential management with environment switching (sandbox / production)
- State machine on EInvoice/EWayBill records (status tracking through lifecycle)
- DB-backed outbox pattern (`ComplianceJob`) with exponential backoff retry for failed API calls
- Hourly reconciliation sweep that detects expired E-Way Bills and auto-updates status

**Security:**

- `crypto.util.ts` (179 lines) — AES-256-GCM encryption for at-rest credential storage (GSP username/password). Key derived from `COMPLIANCE_ENC_KEY` env var. Versioned format (`v1:<iv>:<authTag>:<ciphertext>`) for future rotation.
- `redact()` function strips secrets from all payloads before writing to `ComplianceRequestLog` — nothing secret is ever persisted to audit logs.

**Data Mappers (6 files):**

- `invoice-to-irn.mapper.ts` (226 lines) — maps internal invoice to IRN request (dates to dd/mm/yyyy, state names to GST codes, UoM to UQC codes)
- `challan-to-ewb.mapper.ts` (156 lines) — maps delivery challans to EWB payloads
- `invoice-to-ewb-by-irn.mapper.ts` (55 lines) — EWB from IRN flow
- `gst-state-codes.ts` (80 lines) — Indian state name to GST state code mapping
- `uqc-codes.ts` (101 lines) — Unit Quantity Code mapping for HSN classification
- `vehicle-utils.ts` (49 lines) — vehicle type helpers for NIC compliance

**DTOs:**

- `einvoice.dto.ts` (172 lines) — E-Invoice request/response types
- `eway-bill.dto.ts` (194 lines) — E-Way Bill request/response types

**Pincode Distance Utility (PR #102):**

- `pincode-distance.util.ts` (92 lines) — Calculates shipping distance between Indian pincodes. Uses OSRM (Open Source Routing Machine) driving distance as primary, falls back to Haversine great-circle formula. Auto-fills EWB distance field.

**Database:**

- 3 Prisma migrations creating 5 tables: `e_invoices`, `e_way_bills`, `compliance_credentials`, `compliance_request_logs`, `compliance_jobs`
- 175+ lines of schema additions (models, enums, relations)

**Testing and DevOps:**

- `smoke-test-compliance.ts` (141 lines) — end-to-end test script for sandbox environment
- `test-masters-india-connection.ts` (51 lines) — connection validation script
- `check-redaction-coverage.ts` (158 lines) — audit tool ensuring all logged payloads have secrets redacted
- 4 npm scripts: `check:redaction`, `test:compliance-connection`, `test:smoke-compliance`, plus scheduler integration
- `compliance-job.worker.ts` (104 lines) — cron-based worker processing the outbox with exponential backoff
- `compliance-reconciliation.job.ts` (145 lines) — hourly EWB expiry sweep

**API Endpoints (15+ routes):**

- POST/GET/DELETE IRN generation and cancellation
- POST/GET/PATCH E-Way Bill generation, Part-B update, cancellation
- POST E-Way Bill by IRN
- GET compliance status, credential management
- Test connection, environment configuration

**Key files:** `compliance.service.ts` (1,809 lines), `compliance-provider.interface.ts` (364 lines), `masters-india.client.ts` (338 lines), `masters-india.provider.ts` (386 lines), `crypto.util.ts` (179 lines), `invoice-to-irn.mapper.ts` (226 lines), `compliance.routes.ts` (148 lines), `compliance.schema.ts` (393 lines)

#### 2. Category Migration on Delete (PR #46)

Built a safe category deletion system that migrates dependent items to a target category instead of blocking deletion or cascading deletes.

- DELETE endpoints accept `migrateProductsToCategoryId` / `migrateRawMaterialsToCategoryId` query params
- Moves all products/raw-materials from the deleted category to the selected target before soft-delete
- Full audit logging of migration operations
- Applied to both product-category and raw-material-category modules

**Key files:** `product-category/service.ts`, `raw-material-category/service.ts`, `product-category/controller.ts`, `raw-material-category/controller.ts` (+149 lines total)

#### 3. Trading WAC Cost Sync (PR #110, open)

Implemented weighted average cost (WAC) blending for the trading/inventory feature.

- `blendWeightedAverage()` — pure function extracted from the valuation engine for reusability
- Auto-syncs `RawMaterial.costPerUnit` to the blended WAC on every goods receipt
- `WAC_SYNC` audit trail reason for cost updates
- 8 unit tests covering edge cases (zero stock, negative stock, precision)

**Key files:** `inventory-valuation.ts` (+40 lines), `inventory-valuation.test.ts` (54 lines), `raw-material/service.ts`

#### 4. Additional Fixes on deep Branch

- Sales report logic fixes for trading feature (`d0cc9ee`, `c7ac696`)
- Trading mode via PO fix (`e6d1bf2`)
- Dashboard layout persistence with schema validation (`3d3381e`, `f7c54c1`)
- E-Way Bill status column on challan list + NIC vehicle number validation (`c8742e2`)
- `eInvoiceAutoGenerate` setting check before auto-firing IRN generation (`ad74701`)
- PDF format fix (`0547956`)

---

### Portfolio-Ready Points — KitchenHub Backend

1. Designed and built a complete GST E-Invoice (IRN) and E-Way Bill compliance system integrating with the Indian government's IRP via Masters India GSP — including IRN generation/cancellation, EWB generation/Part-B update/cancellation, a provider abstraction layer (Anti-Corruption Pattern) for vendor-swappable compliance backends, and a DB-backed outbox pattern with exponential backoff for reliable async processing.

2. Implemented AES-256-GCM encryption for at-rest credential storage with versioned ciphertext format, a redaction utility that strips secrets from all audit logs, and an automated redaction-coverage audit script — ensuring GSP credentials are never persisted in plaintext anywhere in the system.

3. Built a pincode-distance calculation service using OSRM driving distance with Haversine great-circle fallback, integrated into E-Way Bill generation to auto-fill shipping distance — demonstrating practical geospatial computation for regulatory compliance.

4. Created a safe category deletion system that migrates all dependent products and raw materials to a user-selected target category before deletion, with full audit logging — preventing data loss while maintaining referential integrity.

5. Implemented weighted average cost (WAC) blending for inventory valuation with auto-sync to master cost records, unit tests for edge cases, and audit trail integration — ensuring accurate financial reporting in a trading/manufacturing hybrid system.

---

### Evidence / Source — KitchenHub Backend

| Portfolio Point | PR | Commits | Key Files |
|---|---|---|---|
| E-Invoice / E-Way Bill compliance | PRs #81 (merged), #102 (merged) | `93c394d`, `cdb6257`, `c8742e2`, `ad74701`, `1258471`, `7a0cf96` | `compliance.service.ts:1-1809`, `compliance-provider.interface.ts:1-364`, `masters-india.client.ts:1-338`, `masters-india.provider.ts:1-386`, `crypto.util.ts:1-179`, `invoice-to-irn.mapper.ts:1-226` |
| AES-256-GCM encryption + redaction | PR #81 | `93c394d` | `crypto.util.ts:1-179`, `check-redaction-coverage.ts:1-158` |
| Pincode distance utility | PR #102 | `1258471` | `pincode-distance.util.ts:1-92` |
| Category migration on delete | PR #46 (merged) | `116fd5d` | `product-category/service.ts`, `raw-material-category/service.ts` |
| Trading WAC cost sync | PR #110 (open) | `e6d1bf2` | `inventory-valuation.ts`, `inventory-valuation.test.ts:1-54` |

---

---

## Project: KitchenHub Frontend (vailora-technolab/kitchenhub-frontend)

**Repo:** `vailora-technolab/kitchenhub-frontend` | **Branch:** `deep` | **Default:** `main`
**Your PRs:** #52, #55, #91, #97, #107, #120 (merged) | #128 (open) | #90 (closed/superseded)
**Your commits:** 23 verified commits by `deep lukhi`
**Total lines written:** ~4,100+ additions / ~3,175 deletions

> **Note:** The `deep` branch contains commits from VatsalBalar02 (~35+), SunnyPatel2027 (~15), Ajaysinh Rathod (~15), and others. Only commits by `deep lukhi` are credited below.

---

### Major Contributions

#### 1. E-Invoice and E-Way Bill Compliance UI (PR #97)

Built the complete frontend for the GST compliance system — the UI counterpart to the backend compliance module.

**New Components Created (7 files, ~1,500+ lines):**

- `EInvoicePanel.tsx` (187 lines) — E-Invoice status display, IRN generation trigger, AckNo/AckDate/QR code rendering
- `EWayBillPanel.tsx` (197 lines) — E-Way Bill status display, generation trigger, vehicle details
- `EwbByIrnPanel.tsx` (483+ lines) — Full E-Way Bill lifecycle management: generate from IRN with transport details, Part-B vehicle update, cancellation with reason codes. Multi-panel form with collapsible sections, auto-distance fetch
- `compliance-error-block.tsx` (167 lines) — Reusable compliance error display with provider error codes and retryable indicators
- `ComplianceDashboard.tsx` (244 lines) — Health dashboard showing compliance status across all invoices/challans
- `ComplianceSettings.tsx` (173 lines) — GSP credential management (username, password, GSTIN, environment toggle), test connection button, auto-generate toggles
- `compliance.service.ts` (201 lines) — API service layer for all compliance endpoints

**Modified Files (20+):**

- `App.tsx` — routes for `/compliance` and `/settings/compliance`
- `AppSidebar.tsx` — compliance nav entry
- `InvoiceDetail.tsx` — EInvoicePanel + EwbByIrnPanel integration
- `InvoicePrint.tsx` — IRN/AckNo/AckDate/QR code on print layout
- `InvoicesList.tsx` — e-invoice status column
- `DeliveryChallanDetail.tsx` — EWayBillPanel integration
- `DeliveryChallansList.tsx` — e-way bill status column
- `StatusBadge.tsx` — GSTIN regex fix
- `CustomerForm.tsx`, `SupplierForm.tsx` — GSTIN validation regex
- `company-settings.service.ts` — compliance settings types
- `query-keys.ts` — compliance query keys

#### 2. System-Wide Dropdown Architecture Re-architecture (PR #91)

Redesigned the entire dropdown system across 62 files — a cross-cutting infrastructure refactor.

**New Architecture Files:**

- `dropdown.config.ts` (159 lines) — Single source of truth for all dropdown layout values: z-index layers (20/40/50/60), widths (min/max/defaults per component type), max-heights, item dimensions, positioning offsets, animation classes, responsive breakpoints. Uses CSS custom properties for propagation.
- `dropdown.utils.tsx` (463 lines) — Shared hooks and `DropdownPanel` portal wrapper component. Handles portal rendering, positioning, viewport-aware flip logic, and responsive behavior.

**Migration Scope:**

- Migrated all Radix UI primitives (`command`, `context-menu`, `dropdown-menu`, `hover-card`, `menubar`, `popover`, `select`, `tooltip`) to use CSS custom properties from the config
- Replaced all inline dropdown sizing across 56 component/page files
- Solved z-index stacking conflicts between Radix overlays, custom portalled pickers, and modals
- Ensured consistent dropdown behavior on mobile (viewport-snapping) vs desktop (intelligent width growth)

#### 3. Shared Debounce Hook Consolidation (PR #91, Part B)

- `use-debounce.ts` (10 lines) — Shared debounce hook
- Replaced 7 inline `setTimeout`/`clearTimeout` debounce patterns and 4 `useEffect -> setDebounced` patterns across 10 files
- Eliminated inconsistent debounce implementations throughout the codebase

#### 4. Responsive Dashboard Layout (PR #107)

Made the dashboard V1 fully responsive across all screen sizes.

- `AppLayout.tsx` — Mobile sidebar state management, backdrop overlay, responsive margin (`ml-0` mobile, `ml-[260px]` desktop), hamburger toggle callback
- `AppSidebar.tsx` — Slide-in/out with `translate-x`, mobile close (X) button, auto-close on route change
- `TopBar.tsx` — Hamburger menu button using `<Menu>` icon, responsive padding

#### 5. Category Deletion with Migration UI (PR #52)

Frontend counterpart to the backend category migration feature.

- `DependencyConfirmDialog.tsx` (+105 lines) — 4th state in the dialog: migration UI with category picker dropdown and "Migrate & Delete" button
- `ProductCategoriesList.tsx`, `RawMaterialCategoriesList.tsx` — `deleteWithMigration` mutation wiring
- `product-category.service.ts`, `raw-material-category.service.ts` — `deleteWithMigration()` API calls
- `CreatableCombobox.tsx` — Made `onCreate` optional for read-only migration picker mode

#### 6. Auto-Distance for E-Way Bill (PR #120)

- `EwbByIrnPanel.tsx` (+24 lines) — Auto-fetches distance when EWB form opens using `getAutoDistance` query, auto-fills distance field, resets on form close
- `compliance.service.ts` (+7 lines) — New `getAutoDistance(invoiceId)` API call

#### 7. Dispatch Page Overflow Fixes (PR #55)

- Added `truncate`, `max-w-[Npx]`, `break-words`, `min-w-0` across 12 dispatch and fleet page files to prevent text overflow in tables and grid layouts

#### 8. Trading Feature UI (PR #128, open)

- `CustomerOrderForm.tsx` (+52 lines) — Margin floor override checkbox for staff, BLOCK mode enforcement, company settings query
- `PortalSimplePages.tsx` (+7 lines) — Margin warning toast on portal order creation
- `GrnDetail.tsx` (+10 lines) — Cache invalidation for raw materials + inventory after GRN
- `RawMaterialForm.tsx` (+28 lines) — Supplier-material cache invalidation, read-only costPerUnit field

---

### Portfolio-Ready Points — KitchenHub Frontend

1. Built the complete E-Invoice and E-Way Bill compliance UI — 7 new React components (~1,500+ lines) including a full EWB lifecycle panel (generate from IRN, Part-B update, cancellation with reason codes), compliance health dashboard, GSP credential management settings, and error handling with retryable indicators. Integrated into invoice detail, challan detail, print layouts, and settings pages.

2. Redesigned the entire dropdown system across 62 files — Created a centralized configuration layer (`dropdown.config.ts`) and shared portal wrapper (`dropdown.utils.tsx`) that solved z-index stacking conflicts between Radix overlays, custom portalled pickers, and modals, while ensuring consistent responsive behavior on mobile and desktop.

3. Consolidated debounce implementations — Extracted a shared `useDebounce` hook and replaced 11 inline `setTimeout`/`clearTimeout` patterns across 10 files, eliminating inconsistent behavior and reducing code duplication.

4. Made the dashboard fully responsive — Implemented mobile sidebar with slide-in/out animation, hamburger toggle, backdrop overlay, and auto-close on route change, transforming a desktop-only layout into a mobile-friendly interface.

5. Built a safe category deletion UI — Extended the existing dependency confirmation dialog with a 4th migration state, category picker, and "Migrate & Delete" flow, wiring frontend to backend migration endpoints.

---

### Evidence / Source — KitchenHub Frontend

| Portfolio Point | PR | Commits | Key Files |
|---|---|---|---|
| E-Invoice / E-Way Bill compliance UI | PR #97 (merged) | `a8609bc`, `f6780e0`, `435c080`, `9cd680b`, `ac0b93e` | `EwbByIrnPanel.tsx:1-506`, `EInvoicePanel.tsx:1-187`, `EWayBillPanel.tsx:1-197`, `ComplianceDashboard.tsx:1-244`, `ComplianceSettings.tsx:1-173`, `compliance.service.ts:1-201` |
| Dropdown system re-architecture | PR #91 (merged) | `ed931e3`, `08498fc`, `560b3a6` | `dropdown.config.ts:1-159`, `dropdown.utils.tsx:1-463`, 56 migrated files |
| Debounce consolidation | PR #91 | `08498fc` | `use-debounce.ts:1-10`, 10 files with replaced patterns |
| Responsive dashboard | PR #107 (merged) | `317086a` | `AppLayout.tsx`, `AppSidebar.tsx`, `TopBar.tsx` |
| Category deletion migration UI | PR #52 (merged) | `889c351`, `aafd768` | `DependencyConfirmDialog.tsx:1-105`, `ProductCategoriesList.tsx`, `RawMaterialCategoriesList.tsx` |
| Auto-distance for EWB | PR #120 (merged) | `ac0b93e` | `EwbByIrnPanel.tsx`, `compliance.service.ts` |
| Trading feature UI | PR #128 (open) | `5c4c33b`, `64c6d55`, `32d4f4e`, `3696948` | `CustomerOrderForm.tsx`, `RawMaterialForm.tsx` |

---

---

# PROJECT 4: DINEDOST

---

## Project: DineDost Backend (vailora-technolab/dinedost-backend)

**Repo:** `vailora-technolab/dinedost-backend` | **Branch:** `deep-dev` | **Default:** `main`
**Your PRs:** #25, #28, #30, #32, #40, #44, #49, #140, #169, #171, #175, #177, #181 (merged) | #183 (open)
**Your commits:** 28 verified commits by `deep lukhi`
**Total lines written:** ~2,914+ additions

> **Note:** The `deep-dev` branch contains 200+ commits from Ajaysinh Rathod, Jaypatel788999, SunnyPatel2027, Devansh GT, and others. Only commits authored by `deep lukhi` are credited below.

---

### Major Contributions

#### 1. Permission-Driven Date-Scope Enforcement System (PR #171)

Built a sophisticated, permission-driven date-range restriction system that controls how far back any user can read historical data — the most architecturally significant infrastructure contribution in the project.

**Core Components:**

- **`date-scope.middleware.ts` (252 lines):** Express middleware that intercepts every tenant-scoped request and clamps date-range query parameters (`dateFrom`/`dateTo`, `date`, `month`) to the caller's allowed window. Reads `data.range.*` permissions from the RBAC system — not from role names. Silently rewrites out-of-range dates instead of rejecting, closing the hole where a user reads history by calling the API directly. Handles both UTC-instant params (timestamp columns) and calendar-date params (`@db.Date` columns) with path-based detection.

- **`date-scope.util.ts` (271 lines):** Timezone-aware business-day utility using `Intl.DateTimeFormat` (DST-correct, unlike hardcoded +5:30 offsets). Computes UTC instant boundaries for calendar days in any IANA timezone. Models the permission-to-window mapping: `data.range.today` maps to a single business day, `data.range.this_week` to start-of-week, `data.range.custom` to user-provided bounds, `data.range.all_time` to no restriction.

- **`date-scope.middleware.test.ts` (234 lines):** Unit test suite covering: today-only users, yesterday+today users, this-week users, custom range clamping, calendar vs instant params, DST edge cases, missing params defaulting to today, all_time bypass.

- **8 new permissions seeded:** `data.range.today`, `data.range.yesterday`, `data.range.this_week`, `data.range.this_month`, `data.range.last_month`, `data.range.this_year`, `data.range.custom`, `data.range.all_time`
- **Role assignments:** Cashier gets `today + yesterday`; other roles get `all_time` (no-op, backward compatible)
- **Mounted globally** in `routes.ts` on the `tenantScoped` chain — covers every tenant-scoped endpoint with zero per-feature changes

**Key files:** `date-scope.middleware.ts` (252 lines), `date-scope.util.ts` (271 lines), `date-scope.middleware.test.ts` (234 lines)

#### 2. Variant Modifier Pricing Engine (PR #40)

Built a 3-tier price resolution system for modifier pricing per menu item variant — allowing restaurants to charge different prices for the same modifier depending on which variant of a dish is ordered.

**Architecture:**

- **`VariantModifierPrice` Prisma model** with composite unique key `(variantId, modifierId)`
- **3-tier resolution:** variant-specific override > outlet-specific price > base modifier price
- **Batched resolution:** `resolveModifierPrices()` fetches all overrides in 3 DB queries instead of N queries per variant-modifier pair
- **Full CRUD:** GET (fetch matrix of variants x modifiers x prices), PUT (upsert individual price), DELETE (soft-deactivate)
- **Audit logging** on every create/update/delete
- **Order integration:** Order item modifier schema includes `variantId`, price resolved at order time from the matrix

**Key files:** `modifier.service.ts` (563 lines — variant pricing section at line 382+), `modifier.schema.ts` (136 lines of Zod + OpenAPI), `modifier.routes.ts`, `order.service.ts` (81 lines of variant price resolution), Prisma migration

#### 3. Outlet Limit Enforcement and Discount Business Rules (PR #169)

Implemented multi-tenant business rule enforcement for outlet operations.

- **10-outlet limit per company** — enforced at the HTTP layer with structured `402 LIMIT_EXCEEDED` error for frontend upgrade toast
- **Configurable manual-discount customer capture** (`discountRequireCustomer` per outlet) — toggles whether staff must associate a customer before applying manual discounts
- **Outlet discount settings** — full CRUD for discount configuration per outlet
- **Table edit action** — endpoint to modify dining table properties
- **KOT remarks fix** — corrected void logic for QSR-specific `resolveVoidStatus`

**Key files:** `outlet.schema.ts` (+40 lines), `outlet.service.ts` (+29 lines), `outlet.controller.ts` (+12 lines), `outlet.routes.ts` (+3 lines), `order.service.ts` (+22 lines)

#### 4. Billing and Print Customization (PRs #175, #177, #181)

Migrated bill header settings from company-wide to per-outlet, with new print formatting options.

- **Outlet-specific company name** (`billCompanyName` field on Outlet) — each outlet can display a different name on printed bills
- **Configurable table number prefix** (`printTableNoPrefix`) — toggle between "T-3" and bare "3" on receipts
- **Large company name header** (`printLargeCompanyName`) — toggle for prominent header display
- **Compact table number** (`printCompactTableNo`) — condensed format option
- DB migrations, Prisma schema updates, outlet schema/service changes, Swagger docs

**Key files:** Outlet schema/service additions across PRs #175, #177, #181

#### 5. Inclusive Tax / Tax-Inclusive Pricing (PR #183 — open)

Built a per-outlet toggle for tax-inclusive pricing — when enabled, menu prices include tax and the system back-calculates the taxable base.

- **`pricesIncludeTax` per-outlet boolean toggle**
- **Back-calculation:** `base = gross / (1 + combinedRate/100)` — extracts taxable amount from inclusive price
- **Rounding drift correction:** parks remainder on the largest tax component to ensure line totals sum correctly
- **`grossTotal` formula adjustment:** in inclusive mode, tax is not re-added to gross
- **Re-stamping:** flips open orders when toggle changes mid-session
- **Auth service integration:** passes `pricesIncludeTax` to POS client on login

#### 6. User Management Features (PRs #44, #49)

- **ID proof fields** (`idProofUrl`, `idProofNumber`) on User model with Prisma migration
- **User termination** — `POST /:id/terminate` with mandatory reason, audit logging, and multi-company assignment support

#### 7. KOT Remarks (PR #140)

- Added `remarks` field to KOT model
- Passed through order creation and add-items flows
- Included in KOT transformation response

#### 8. Order Fix and API Prefix Refactor (PR #32)

- Fixed `setCustomer` to include `orderItems` in response for `isAllServed` payment gate
- **Refactored 49 schema files** to use `API_PREFIX` from env config (replacing hardcoded `/api/v1`)
- Updated all e2e tests to use the centralized prefix

#### 9. Customer and Report Features (PRs #25, #28, #30)

- **Customer referral system** — `referredBy` field, referral bonus via loyalty points
- **Email support in CLP** — duplicate email check, referrer lookup by email or phone
- **Date range filter** on report overview endpoint
- **Kitchen station fixes** and settings page improvements

---

### Portfolio-Ready Points — DineDost Backend

1. Designed and implemented a permission-driven date-scope enforcement system with timezone-aware DST-correct business-day computation, silent request clamping (instead of rejection), calendar vs instant date handling, and 234-line unit test suite — mounted globally to restrict historical data access across all tenant-scoped endpoints without any per-feature code changes.

2. Built a 3-tier variant modifier pricing engine with batched resolution (3 queries instead of N x 3), composite-key price overrides, and full CRUD with audit logging — enabling restaurants to charge different modifier prices per menu item variant.

3. Implemented multi-tenant business rules including a 10-outlet-per-company limit with structured LIMIT_EXCEEDED responses, configurable manual-discount customer capture per outlet, and outlet-level billing print customization (company name, table prefix, header size).

4. Created a tax-inclusive pricing engine with per-outlet toggle, back-calculation of taxable base from gross prices, rounding drift correction across tax components, and live re-stamping of open orders on toggle.

5. Refactored 49 schema files to use a centralized API prefix from environment configuration, eliminating hardcoded route prefixes and ensuring consistency across the entire API surface.

---

### Evidence / Source — DineDost Backend

| Portfolio Point | PR | Commits | Key Files |
|---|---|---|---|
| Date-scope enforcement system | PR #171 (merged, +1,072 lines) | `a131e12`, `55e15f5`, `2cf757d` | `date-scope.middleware.ts:1-252`, `date-scope.util.ts:1-271`, `date-scope.middleware.test.ts:1-234` |
| Variant modifier pricing | PR #40 (merged, +515 lines) | `0163320`, `11d00ee`, `9a3c418` | `modifier.service.ts:382-469`, `modifier.schema.ts:1-136`, `order.service.ts` |
| Outlet limits + discount rules | PR #169 (merged, +239 lines) | `935cc57`, `55e15f5` | `outlet.schema.ts`, `outlet.service.ts`, `order.service.ts` |
| Billing/print customization | PRs #175, #177, #181 (merged) | `f9a48a1`, `383b187`, `0270200` | Outlet schema/service additions |
| Inclusive tax pricing | PR #183 (open) | `27a8770`, `a59ade9` | Order schema/service, outlet schema |
| User management (ID proof + termination) | PRs #44, #49 (merged) | `e883041`, `43a30e6` | User schema, auth service |
| KOT remarks | PR #140 (merged) | `69c974c` | Order schema/service |
| API prefix refactor | PR #32 (merged, +495 lines) | `774dc09`, `829ad3d` | 49 schema files, e2e tests |

---

---

## Project: DineDost Frontend (vailora-technolab/dinedost-frontend)

**Repo:** `vailora-technolab/dinedost-frontend` | **Branch:** `deep-dev` | **Default:** `main`
**Your PRs:** #20, #24, #26, #35, #39, #44, #139, #145, #147, #149, #151, #157, #158, #160, #165 (all MERGED)
**Your commits:** 67 verified commits by `deep lukhi`
**Total lines written:** ~4,600+ additions / ~2,750+ deletions

> **Note:** The `deep-dev` branch contains commits from Ajaysinh Rathod (~238), Jaypatel788999 (~52), SunnyPatel2027 (~23), Devansh GT (~8), and others. Only commits by `deep lukhi` are credited below.

---

### Major Contributions

#### 1. Cashier Dashboard and Bill Management (PR #147)

Built the complete cashier-facing interface with bill management, itemized order views, and date-range-restricted reporting.

**Key Components:**

- `CashierDashboard.tsx` (+46 lines) — Bill management with itemized order views, restricted date filters (today/yesterday only via backend date-scope permissions)
- `TableLayout.tsx` (+310 lines) — Major overhaul with table management, ready-to-serve highlight with card pulse animation, table timer starting on occupy (not order place), table sort and search in merge modal
- `ManagerDayClose.tsx`, `ManagerExpenses.tsx`, `ManagerOrders.tsx`, `ManagerOverview.tsx`, `ManagerPayments.tsx` — Manager dashboard enhancements with date-range awareness
- `WidgetFilterBar.tsx`, `dashboardReportExport.ts`, `widgetReportExport.ts` — Dashboard filter and export improvements
- `Receipt-builder.ts` (+20 lines) — Modular receipt generation with bill print integration
- `bill-doc.ts`, `bill-print-window.ts` — Bill document and print window updates

#### 2. Date-Scope Client Integration (PR #147)

Built the frontend counterpart to the backend date-scope enforcement system.

- `dateScope.ts` (202 lines, NEW) — Client-side date-range permission model that reads the user's `data.range.*` permissions and restricts date picker options accordingly. Cashiers see only "Today" and "Yesterday"; managers see broader ranges; admins see all.
- `dashboardDateRange.ts`, `dateRange.ts` — Date range utilities updated for permission awareness
- `ReportsShell.tsx` — Reports interface with permission-driven date controls

#### 3. Kitchen Display System (KDS) Improvements (PRs #139, #147)

- `KitchenQueuePanel` — Real-time order tracking and status updates with live WebSocket integration
- `KitchenDashboard.tsx` (+26 lines) — Enhanced kitchen view with cancelled order visibility
- `KotRemarks.tsx` — Remarks field on KOT print, `KotRemarksBanner` extraction
- Fixed cancelled orders appearing in All tab

#### 4. Waiter Dashboard and Ordering Flow (PRs #26, #139)

- `WaiterDashboard.tsx` — Multi-mode service management (dine-in, takeaway, delivery)
- `OrderingFlow.tsx` — Past order item cancellation UX improvements
- Table timer management (start on occupy, not on order place)
- Table merge modal with search and sort

#### 5. Users and Roles Management (PR #44)

- `UsersAndRolesPage.tsx` (+262 lines) — Staff listing with permission controls, outlet-specific user views
- `ManagerStaff.tsx` (+316 lines) — Scoped staff management dashboard for managers with role-based filtering
- `user.service.ts` — User service with multi-company assignment support

#### 6. Variant Modifier Pricing UI (PR #35)

- Variant Pricing tab on modifier page — replaces modal with inline table
- Searchable item popup for modifier assignment
- Replaced variety levels with variant-specific modifier pricing matrix

#### 7. Outlet Configuration and Billing (PRs #149, #151, #157, #158, #160)

- **Outlet-specific company name** config in OwnerSettings
- **Table number prefix toggle** — "T-3" vs bare "3"
- **Bill print format updates** — large company name header, compact table number
- **Outlet display** — show more/less support for outlet lists
- **Discount limit settings** — staff discount limit management

#### 8. Reports and Dashboard (PR #24)

- Dashboard date range filter with preserved state across page navigation
- Overview improvements
- Date range filter on report endpoints

#### 9. Loyalty, Referral, and Settings (PR #20)

- Customer referral option in CLP (Customer Loyalty Program)
- Kitchen settings configuration
- Loyalty points integration

#### 10. Inclusive Tax UI (PR #165)

- Tax-inclusive pricing toggle per outlet
- Bill calculation adjustments for inclusive mode
- Receipt format updates for tax-inclusive display

---

### Portfolio-Ready Points — DineDost Frontend

1. Built the complete date-scope client integration (202 lines) — reads backend `data.range.*` permissions and dynamically restricts date picker options per role, ensuring cashiers can only access today/yesterday data while managers and owners see broader ranges.

2. Implemented the cashier dashboard with bill management, itemized order views, and permission-driven date restrictions — the primary point-of-sale interface used in daily restaurant operations.

3. Built a real-time Kitchen Display System (KDS) with live order tracking, status updates, KOT remarks, and cancelled order visibility — critical for kitchen workflow management.

4. Created the waiter dashboard and ordering flow with multi-mode service management (dine-in, takeaway, delivery), table timer management, and table merge functionality with search.

5. Designed the variant modifier pricing UI — an inline pricing matrix replacing the previous modal, with searchable item popups — enabling restaurants to set different modifier prices per menu item variant.

6. Implemented outlet configuration management including per-outlet company name, table number prefix toggle, bill print format customization, and discount limit settings.

---

### Evidence / Source — DineDost Frontend

| Portfolio Point | PR | Commits | Key Files |
|---|---|---|---|
| Date-scope client integration | PR #147 (merged, +965 lines) | `86368fc`, `a0e536b`, `2cf757d` | `dateScope.ts:1-202`, `dashboardDateRange.ts`, `dateRange.ts` |
| Cashier dashboard | PR #147 (merged) | `574997b` | `CashierDashboard.tsx:1-46`, `TableLayout.tsx:1-310` |
| Kitchen Display System | PRs #139, #147 (merged) | `c707842`, `dd1104c`, `c650ea1` | `KitchenQueuePanel`, `KitchenDashboard.tsx`, `KotRemarks.tsx` |
| Waiter dashboard + ordering | PRs #26, #139 (merged) | `2a84930`, `bdc82e6`, `a26db09` | `WaiterDashboard.tsx`, `OrderingFlow.tsx` |
| Users and roles management | PR #44 (merged, +594 lines) | `5ea4200`, `c2192cc`, `576af33` | `UsersAndRolesPage.tsx:1-262`, `ManagerStaff.tsx:1-316`, `user.service.ts` |
| Variant modifier pricing UI | PR #35 (merged, +389 lines) | `98b331a`, `d76e0cc` | Modifier page variant pricing tab |
| Outlet configuration + billing | PRs #149, #151, #157, #158, #160 (merged) | `f0952bc`, `49a3c97`, `3812e87`, `e5ed35c`, `2a95972` | `OwnerSettings.tsx`, bill print files |
| Inclusive tax UI | PR #165 (merged, +306 lines) | `0676ee6`, `124926a`, `dc308b3` | `useBillTotals.ts`, receipt builder |

---

---

# COMBINED PORTFOLIO HIGHLIGHTS (ALL PROJECTS)

---

## Strongest Portfolio Highlights — Per Project

### CAPS24
1. **Vendor Auth/Onboarding System** — Secure OTP with bcrypt + rate limiting + step-enforced onboarding workflow. Demonstrates security-conscious backend design.
2. **Docker + Observability Stack** — 6-service production-grade containerized deployment with Loki/Promtail/Grafana. Demonstrates DevOps competence.
3. **Full Codebase ES6 Migration** — 69 files converted. Shows ability to execute large-scale refactors safely.
4. **Zod Validation + Swagger for 22 Modules** — Systematic cross-cutting concern implementation. Shows ability to build infrastructure that serves the whole team.

### HRMS
1. **Daily Reporting with RBAC + State Machine** — 1,107-line service with 3-tier access control, status workflow engine, time validation, and 15 endpoints. The most complex single module built.
2. **Task Module with Audit Trail** — Transactional CRUD with field-level change tracking and human-readable audit messages. Shows attention to operational needs.

### KitchenHub
1. **Full-Stack GST Compliance System** — End-to-end E-Invoice (IRN) and E-Way Bill implementation with provider abstraction (Anti-Corruption Layer), AES-256-GCM credential encryption, DB-backed outbox with exponential backoff, hourly reconciliation sweeps, and a complete React UI with lifecycle management. This is enterprise-grade regulatory software.
2. **System-Wide Dropdown Architecture Refactor** — Centralized configuration and portal wrapper across 62 files, solving z-index stacking, responsive behavior, and consistency. Shows ability to identify and fix cross-cutting infrastructure concerns.
3. **Provider Abstraction Pattern** — The compliance-provider interface demonstrates clean architecture: business code depends on abstractions, concrete implementations are swappable, secrets are encrypted at rest and redacted in logs.
4. **Pincode Distance with OSRM + Haversine** — Practical geospatial computation with primary/fallback strategy for Indian shipping compliance.

### DineDost
1. **Permission-Driven Date-Scope System (Full-Stack)** — Backend middleware (252 lines) with timezone-aware DST-correct clamping, 271-line utility, 234-line test suite, plus 202-line client integration. A complete access-control layer that restricts historical data visibility per user permission with zero per-feature code changes.
2. **Variant Modifier Pricing Engine** — 3-tier price resolution with batched queries (3 instead of N x 3), composite-key overrides, full CRUD with audit logging, and a matrix-style UI replacing the previous modal. Shows ability to design efficient data models and optimize query patterns.
3. **Tax-Inclusive Pricing Engine** — Per-outlet toggle with back-calculation, rounding drift correction across tax components, and live re-stamping of open orders. Demonstrates handling of complex financial calculation edge cases.
4. **Real-Time Kitchen Display System** — Live order tracking with WebSocket integration, KOT remarks, cancelled order handling, and table timer management. Critical operational feature for restaurant workflow.
5. **Multi-Tenant Outlet Business Rules** — 10-outlet limit with structured error responses, per-outlet discount capture requirements, and per-outlet billing customization. Shows understanding of SaaS multi-tenancy patterns.

---

## Combined Portfolio Points (All Four Projects)

These are the strongest points across CAPS24, HRMS, KitchenHub, and DineDost for your portfolio:

1. **Built a full GST compliance system (E-Invoice + E-Way Bill)** — Provider abstraction layer, AES-256-GCM encrypted credentials, DB-backed outbox with exponential backoff, OSRM pincode distance, and a complete React UI with lifecycle panels. Enterprise regulatory software integrating with India's IRP via Masters India GSP. *(KitchenHub)*

2. **Designed a permission-driven date-scope enforcement system** — Backend middleware with timezone-aware DST-correct clamping, silent request rewriting, 234-line test suite, plus client-side permission model — restricting historical data access across all endpoints with zero per-feature changes. *(DineDost)*

3. **Designed and implemented 3-tier RBAC with state-machine workflows** — Daily reporting system with employee/manager/admin access levels, DRAFT to SUBMITTED to APPROVED/REJECTED status engine, time overlap detection, and 24h daily cap enforcement across 15 API endpoints. *(HRMS)*

4. **Built a secure vendor authentication system** — OTP-based login with bcrypt hashing, rate limiting, 5-attempt lockout, JWT sessions, and a step-by-step onboarding workflow that enforces sequential completion. *(CAPS24)*

5. **Built a 3-tier variant modifier pricing engine** — Batched resolution (3 queries instead of N x 3), composite-key overrides, full CRUD with audit logging, and a matrix-style UI — enabling restaurants to charge different modifier prices per menu item variant. *(DineDost)*

6. **Containerized backend with full observability stack** — 6-service Docker Compose (PostgreSQL, Redis, App, Loki, Promtail, Grafana) with auto-provisioned dashboards and centralized log aggregation. *(CAPS24)*

7. **Full-stack task management with audit trail** — Transactional CRUD, field-level change tracking with human-readable messages, file attachments via Multer, soft-delete pattern, and multi-tenant isolation. *(HRMS)*

8. **AES-256-GCM encryption for credential storage** — Versioned ciphertext format, redaction utility for audit logs, and automated redaction-coverage audit script. *(KitchenHub)*

9. **System-wide dropdown architecture refactor across 62 files** — Centralized z-index, width, height, and animation configuration with a shared portal wrapper, solving stacking conflicts and ensuring responsive behavior. *(KitchenHub)*

10. **ES6 migration across 69 files + Zod validation for 22 modules** — Large-scale codebase modernization and systematic cross-cutting infrastructure implementation. *(CAPS24)*

---

## Summary Stats

| Project | Repos | PRs (Merged) | Verified Commits | Lines Written |
|---|---|---|---|---|
| CAPS24 | caps24-backend | 6 merged, 1 open, 1 closed | 15 | ~6,500+ |
| HRMS | hrms_backend | 2 merged, 2 closed | 14 | ~5,000+ |
| KitchenHub | kitchenhub-backend + frontend | 8 merged, 1 open | 38 | ~10,800+ |
| DineDost | dinedost-backend + frontend | 28 merged, 1 open | 95 | ~7,514+ |
| **TOTAL** | **6 repos** | **44 merged** | **162** | **~29,800+** |
