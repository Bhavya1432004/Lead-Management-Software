# Development Tasks

**Status:** LMS-001 is `IN_TEST` after implementation; independent testing remains outstanding. LMS-002 is user-approved but `BLOCKED` because its selected URL conflicts with the repository's configured frontend/API ports. LMS-003 through LMS-007 remain `PROPOSED` and `NOT APPROVED`. Feature approval does not approve individual tasks.

## Approval and lifecycle

- Only tasks belonging to a user-approved Feature ID may be listed here.
- The user must approve a task before Development Agent starts it.
- Allowed lifecycle states: `PROPOSED`, `APPROVED`, `IN_PROGRESS`, `BLOCKED`, `IMPLEMENTED`, `IN_TEST`, `DONE`, `CANCELLED`.
- Development Agent may move an approved task through implementation, but must not set it to `DONE`.
- Testing Agent records independent results. `DONE` requires all mandatory acceptance criteria to pass.
- Failed results remain in `docs/TEST_REPORT.md`; defects use sequential `DEF-LMS-###` IDs and reference their original task.
- Task IDs are sequential and never reused. The next task is `LMS-001`.

## Dependency overview

```text
LMS-001 ─┐
         ├─> LMS-003 ─> LMS-005 ─> LMS-007
LMS-002 ┘       │           ▲
                └─> LMS-006 │
LMS-001 ─> LMS-004 ─────────┘
                ├─> LMS-005
                └─> LMS-006
```

LMS-002 is gated by the local API URL/proxy decision; LMS-003 by role routing and session-persistence decisions; LMS-004 by the role, visibility, and assignment policy. These decisions are recorded in `docs/REQUIREMENTS.md`. Downstream tasks must not be approved until their dependencies and relevant business decisions are resolved.

## LMS-001 — Align login API contract

- **Parent Feature ID:** FTR-002
- **Description:** Align the backend login request contract with email/password authentication and document the successful/error response shape.
- **Business objective:** Allow the React client to authenticate without supplying or choosing the user's role.
- **Owner:** Development Agent; independent verification by Testing Agent.
- **Priority:** High
- **Complexity:** Low
- **Lifecycle state:** IN_TEST
- **Approval status:** APPROVED
- **Approval evidence/date:** User approval, 2026-11-25.
- **Dependencies:** None
- **Affected areas:** Backend, API, documentation, manual verification
- **Affected files/modules:** `LMSWebAPI/LMSWebAPI/Models/LoginRequest.cs`, `LMSWebAPI/LMSWebAPI/Controllers/RegistrationController.cs`
- **Acceptance criteria:**
  - [ ] Login accepts required email and password without a client-selected role.
  - [ ] Successful login returns HTTP 200 with a non-empty token and does not return the password.
  - [ ] Invalid credentials return HTTP 401; missing/invalid request data is rejected with a client error.
  - [ ] Role and user identity in the issued token are derived from the matched persisted account.
  - [ ] No other in-repository API caller is found to depend on a client-supplied `Role`; the login contract derives role from the stored account. Any external consumer remains explicitly unknown.
- **Testing requirements:** Manual local API checks for valid credentials, invalid credentials, missing fields, response shape, and token claims. No test framework exists; do not add one under this task.
- **Decision:** Use an email/password-only login request; the backend derives role from the matched stored account. No in-repository frontend API caller was found. External consumers cannot be verified from this repository and must not be assumed.
- **Blockers/open questions:** None identified for the repository's frontend integration. If an external consumer is discovered, review compatibility before releasing a breaking contract change.
- **Implementation reference:** `docs/IMPLEMENTATION_LOG.md` — LMS-001 entry
- **Test report reference:** `docs/TEST_REPORT.md` — LMS-001; verdict BLOCKED pending runtime API checks
- **Defect references:** None

## LMS-002 — Configure local frontend-to-API connectivity

- **Parent Feature ID:** FTR-002
- **Description:** Configure a non-secret Vite API base URL and an exact backend CORS origin for local development.
- **Business objective:** Permit browser requests from the actual Vite origin to the local API without wildcard CORS.
- **Owner:** Development Agent; independent verification by Testing Agent.
- **Priority:** High
- **Complexity:** Low
- **Lifecycle state:** BLOCKED
- **Approval status:** APPROVED
- **Approval evidence/date:** User approval, 2026-11-25.
- **Dependencies:** None
- **Affected areas:** Frontend configuration, backend configuration, documentation
- **Affected files/modules:** `LMS_UI/` Vite environment/configuration; `LMSWebAPI/LMSWebAPI/Program.cs`
- **Acceptance criteria:**
  - [ ] Frontend API base URL is configurable via Vite environment configuration and contains no credentials.
  - [ ] Local configuration documents the selected API URL; recommended current HTTPS launch URL is `https://localhost:7028`.
  - [ ] API CORS allows the exact Vite origin `http://localhost:5173` (or an explicitly approved Vite proxy is configured); no wildcard origin is introduced.
  - [ ] Browser preflight and an API request succeed from the local UI with the development certificate trusted.
  - [ ] No production origin or production setting is added by this task.
- **Testing requirements:** Verify the actual browser origin, OPTIONS/preflight behavior, request URL, TLS certificate behavior, and no CORS console error. Do not use production.
- **Blockers/open questions:** User selected direct HTTPS but specified `https://localhost:5173`. In the inspected repository, port 5173 is the Vite frontend and is configured for HTTP; the backend HTTPS launch URL is `https://localhost:7028`. Confirm the API URL before implementation. The expected browser origin remains `http://localhost:5173`.
- **Implementation reference:** `docs/IMPLEMENTATION_LOG.md` — NOT STARTED
- **Test report reference:** `docs/TEST_REPORT.md` — NOT STARTED
- **Defect references:** None

## LMS-003 — Connect frontend login and authenticated state

- **Parent Feature ID:** FTR-002
- **Description:** Replace demo username/password routing and fake token with the aligned login API contract; add reusable authenticated request behavior.
- **Business objective:** Establish a real authenticated frontend session for subsequent lead API requests.
- **Owner:** Development Agent; independent verification by Testing Agent.
- **Priority:** High
- **Complexity:** Medium
- **Lifecycle state:** PROPOSED
- **Approval status:** NOT APPROVED
- **Dependencies:** LMS-001, LMS-002
- **Affected areas:** Frontend, API integration, documentation/manual verification
- **Affected files/modules:** `LMS_UI/src/auth.tsx`, `LMS_UI/src/pages/LoginPage.tsx`, `LMS_UI/src/App.tsx`, new focused API client/module under `LMS_UI/src/`
- **Acceptance criteria:**
  - [ ] Login UI collects email and password and calls `POST /api/Registration/login`.
  - [ ] Successful response establishes state only when a non-empty token is returned; failed/network requests do not create an authenticated state.
  - [ ] API helper sends `Authorization: Bearer <token>` for protected requests.
  - [ ] Logout clears in-memory token/state; invalid/expired-token responses clear the session and return the user to login.
  - [ ] Backend roles map only according to the user-approved mapping; no default-to-Sales fallback remains.
  - [ ] Client-side route checks are treated as UX only; protected backend endpoints continue to enforce authorization.
  - [ ] Token persistence follows the explicit decision recorded in `docs/REQUIREMENTS.md`; no persistent storage is introduced by assumption.
- **Testing requirements:** Manual local flows for valid/invalid credentials, network failure, role routes, bearer header, logout, and invalid/expired token. Automated tests are unavailable unless separately approved.
- **Blockers/open questions:** Resolve Superuser route policy and session persistence before task approval.
- **Implementation reference:** `docs/IMPLEMENTATION_LOG.md` — NOT STARTED
- **Test report reference:** `docs/TEST_REPORT.md` — NOT STARTED
- **Defect references:** None

## LMS-004 — Enforce lead API authorization and assignment policy

- **Parent Feature ID:** FTR-003
- **Description:** Align lead list/create/status endpoints with the approved role visibility and assignment policy; enforce authentication and authorization at the API boundary.
- **Business objective:** Ensure lead integration does not expose or modify records outside approved user permissions.
- **Owner:** Development Agent; independent verification by Testing Agent.
- **Priority:** High
- **Complexity:** Medium
- **Lifecycle state:** PROPOSED
- **Approval status:** NOT APPROVED
- **Dependencies:** LMS-001
- **Affected areas:** Backend, API, database behavior, security, manual verification
- **Affected files/modules:** `LMSWebAPI/LMSWebAPI/Controllers/LeadController.cs`, `LMSWebAPI/LMSWebAPI/Models/Lead.cs`, potentially request DTOs; no schema change presumed
- **Acceptance criteria:**
  - [ ] All lead list/create/update actions require a valid authenticated identity.
  - [ ] Role-based permissions and record visibility match the role matrix approved by the user.
  - [ ] Lead creation derives actor/assignment from validated claims or an explicitly authorized assignment request; client data cannot impersonate another actor.
  - [ ] Invalid lead fields, unknown IDs, and unsupported statuses are rejected without unintended persistence.
  - [ ] Existing supported statuses remain `New`, `Contacted`, `FollowUp`, `Converted`, and `Lost`.
  - [ ] No database schema migration is added unless separately required and approved.
- **Testing requirements:** Manual local anonymous/authorized/disallowed-role checks, record visibility, create-assignment integrity, invalid input/status, and unknown lead ID. Use sanitized disposable data only.
- **Blockers/open questions:** Requires the approved role matrix, visibility rules, assignment policy, and Superuser decision from `docs/REQUIREMENTS.md`.
- **Implementation reference:** `docs/IMPLEMENTATION_LOG.md` — NOT STARTED
- **Test report reference:** `docs/TEST_REPORT.md` — NOT STARTED
- **Defect references:** None

## LMS-005 — Display authorized leads in dashboards

- **Parent Feature ID:** FTR-003
- **Description:** Add a typed API-backed lead list to the dashboard(s) selected by the approved role policy.
- **Business objective:** Replace placeholder dashboard text with useful, authorized lead data.
- **Owner:** Development Agent; independent verification by Testing Agent.
- **Priority:** High
- **Complexity:** Medium
- **Lifecycle state:** PROPOSED
- **Approval status:** NOT APPROVED
- **Dependencies:** LMS-003, LMS-004
- **Affected areas:** Frontend, API integration, regression/manual verification
- **Affected files/modules:** `LMS_UI/src/pages/AdminDashboard.tsx`, `ManagerDashboard.tsx`, `SalesDashboard.tsx`, shared API/types/components under `LMS_UI/src/`
- **Acceptance criteria:**
  - [ ] Only dashboards authorized by the approved role matrix request/display lead data.
  - [ ] Displayed fields are mapped from the observed API response and include the approved lead fields.
  - [ ] Loading, empty, success, and error states are distinct and usable.
  - [ ] API failure does not display stale or fabricated success-shaped data.
- **Testing requirements:** Manual role-specific list checks, empty result, API error, unauthorized response, and regression of dashboard routing/logout.
- **Blockers/open questions:** Dashboard-to-role mapping and lead visibility policy; confirm whether each dashboard needs a lead list.
- **Implementation reference:** `docs/IMPLEMENTATION_LOG.md` — NOT STARTED
- **Test report reference:** `docs/TEST_REPORT.md` — NOT STARTED
- **Defect references:** None

## LMS-006 — Integrate lead creation form

- **Parent Feature ID:** FTR-003
- **Description:** Add a validated UI flow for creating leads through the authenticated API.
- **Business objective:** Let permitted users add lead records without bypassing server-side authorization or assignment rules.
- **Owner:** Development Agent; independent verification by Testing Agent.
- **Priority:** Medium
- **Complexity:** Medium
- **Lifecycle state:** PROPOSED
- **Approval status:** NOT APPROVED
- **Dependencies:** LMS-003, LMS-004
- **Affected areas:** Frontend, backend API contract, manual verification
- **Affected files/modules:** Relevant dashboard/page and reusable form/API client under `LMS_UI/src/`; `LeadController` or request DTO only if contract alignment requires it
- **Acceptance criteria:**
  - [ ] The form exposes only fields and actions allowed by the approved assignment policy.
  - [ ] Required fields are validated in the UI and backend; server remains authoritative.
  - [ ] Valid requests use the documented create endpoint and bearer token.
  - [ ] UI confirms success only after API success and refreshes the authorized list.
  - [ ] Duplicate/invalid input and API/network failures show an error and do not claim a lead was created.
- **Testing requirements:** Manual valid create, missing/invalid fields, duplicate email, unauthorized request, server failure, and assignment verification using sanitized local data.
- **Blockers/open questions:** Assignment policy and role permissions must be approved.
- **Implementation reference:** `docs/IMPLEMENTATION_LOG.md` — NOT STARTED
- **Test report reference:** `docs/TEST_REPORT.md` — NOT STARTED
- **Defect references:** None

## LMS-007 — Integrate lead status updates

- **Parent Feature ID:** FTR-003
- **Description:** Add authorized status updates for listed leads using the existing status endpoint and supported status values.
- **Business objective:** Allow permitted users to progress leads through the defined lifecycle.
- **Owner:** Development Agent; independent verification by Testing Agent.
- **Priority:** Medium
- **Complexity:** Medium
- **Lifecycle state:** PROPOSED
- **Approval status:** NOT APPROVED
- **Dependencies:** LMS-003, LMS-004, LMS-005
- **Affected areas:** Frontend, backend API contract, regression/manual verification
- **Affected files/modules:** Lead list/dashboard UI and API client under `LMS_UI/src/`; existing `LeadController.UpdateLeadStatus`
- **Acceptance criteria:**
  - [ ] Status controls are available only to roles allowed by the approved role matrix.
  - [ ] Requests use `PUT /api/Lead/updateStatus/{id}` and the exact agreed JSON body contract.
  - [ ] Only `New`, `Contacted`, `FollowUp`, `Converted`, and `Lost` are selectable/submitted.
  - [ ] UI reflects the new status only after API success; errors preserve the prior displayed status and explain failure.
  - [ ] Unauthorized, unknown-lead, and invalid-status responses are handled without reporting success.
- **Testing requirements:** Manual valid transition, invalid status, unknown ID, missing/expired token, disallowed role, API failure, and list refresh.
- **Blockers/open questions:** Role-based status permissions and exact UI availability need approval.
- **Implementation reference:** `docs/IMPLEMENTATION_LOG.md` — NOT STARTED
- **Test report reference:** `docs/TEST_REPORT.md` — NOT STARTED
- **Defect references:** None
