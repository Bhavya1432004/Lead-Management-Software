# Test Report

Record independent evidence for a specific approved `LMS-###` task. Preserve every failed result when fixes are retested.

## Current test infrastructure status

At the repository inspection for this workflow, `LMS_UI/package.json` contained no test script or frontend test files, and `LMSWebAPI/LMSWebAPI.sln` contained only the API project with no test project or test files. No automated or functional application test cases had been executed for this baseline. See `docs/TESTING_SETUP_GUIDE.md`. Do not describe this limitation as a test pass.

### LMS-001 — Align login API contract

- **Task state:** IN_TEST
- **Parent Feature ID:** FTR-002
- **Requirements and acceptance criteria:** `docs/REQUIREMENTS.md` — FTR-002, FTR002-FR-02
- **Task record:** `docs/TASKS.md` — LMS-001
- **Implementation record:** `docs/IMPLEMENTATION_LOG.md` — LMS-001
- **Test date and tester:** 2026-11-25; Testing Agent
- **Environment:** Windows, repository source inspection and local build commands only. No API process, browser flow, database, test account, or live endpoint used.
- **Test framework/version:** NOT CONFIGURED. Frontend package has no test script; backend solution has no test project. No matching frontend or backend test files were found.
- **Commands executed:**
  - `npm run build` from repository root — NOT RUN; PowerShell blocked `npm.ps1` under the current execution policy.
  - `npm.cmd run build` from repository root — FAILED to locate `package.json` because the frontend manifest is in `LMS_UI/`; this was a working-directory error, not an application failure.
  - `Push-Location LMS_UI; npm.cmd run build; $result = $LASTEXITCODE; Pop-Location; exit $result` — PASSED; TypeScript compilation and Vite production build completed, 40 modules transformed.
  - `dotnet build LMSWebAPI\LMSWebAPI.sln --no-restore` — PASSED; API solution built with 0 warnings and 0 errors on this run.

#### Test cases

| Test Case ID | Scenario / type | Preconditions and input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| LMS-001-T01 | Request contract / static inspection | Inspect `LoginRequest.cs` | Verify credential fields, validation attributes, and absence of a client role property | Email and password are required; email format is validated; no `Role` field is required or declared | Source contains required `UserEmail` with `[EmailAddress]` and required `UserPassword`; no role property | PASS |
| LMS-001-T02 | Successful login / positive integration | Local API with a sanitized test account and isolated database | POST credentials without `Role`; inspect status, JSON body, password exposure, and token | HTTP 200; non-empty token; no password returned | NOT EXECUTED: no local test database/account or running API was established; no test harness is configured | NOT EXECUTED |
| LMS-001-T03 | Invalid credentials / negative integration | Local API and isolated test database | Submit an unknown email or incorrect password | HTTP 401; no token issued | Controller source returns `Unauthorized("Invalid Credentials")` for the failed lookup/password branch; HTTP behavior was not executed | NOT EXECUTED |
| LMS-001-T04 | Missing/invalid request data / boundary and validation | Local API | Submit missing email, missing password, empty values, and malformed email | Client error; no database login success or token | Source has `[Required]` on both fields, `[EmailAddress]` on email, and controller has `[ApiController]`; framework response behavior was not exercised | NOT EXECUTED |
| LMS-001-T05 | Token identity and role / security integration | Local API and sanitized account with known persisted ID, email, and role | Authenticate and inspect validated token claims against that account | Token identity and role match the persisted account, not request-supplied role | Source inspection shows lookup by email and JWT creation from the matched `existingUser`; runtime token issuance/claims were not checked | NOT EXECUTED |
| LMS-001-T06 | In-repository caller compatibility / regression inspection | Search frontend and backend source for login DTO/API use | Search for `LoginRequest` and login endpoint callers | No in-repository caller depends on a client-supplied role | Search found the DTO/controller and documentation references, but no frontend API caller or other source caller | PASS |
| LMS-001-T07 | Backend compilation / build | .NET dependencies available from existing assets | Build the backend solution without restoring | Build succeeds | `dotnet build LMSWebAPI\LMSWebAPI.sln --no-restore` succeeded with 0 warnings and 0 errors | PASS |
| LMS-001-T08 | Frontend regression smoke / build | Existing frontend dependencies in `LMS_UI/node_modules` | Run the configured production build from `LMS_UI` | TypeScript check and Vite production build succeed | `npm.cmd run build` completed successfully; 40 modules transformed | PASS |

#### Defects

No reproducible application defect was established for LMS-001. Runtime acceptance checks remain unexecuted, so this is not evidence that login behavior passes. No defect ID is assigned without a reproduced failure.

#### Retest history

| Date | Defect ID | Implementation log reference | Retest steps | Expected / actual | Status |
|---|---|---|---|---|---|
| N/A | N/A | N/A | No prior defect retest for LMS-001 | No prior LMS-001 failed test record exists | NOT EXECUTED |

#### Scope and limitations

- This report evaluates LMS-001, the only task currently recorded as `IN_TEST`. It does not certify the complete application or the unapproved/proposed LMS-003 through LMS-007 work.
- The frontend still uses demo authentication and LMS-002 remains blocked; those are outside LMS-001's approved implementation scope. No browser-to-API integration test was possible.
- The API build and frontend production build are compilation/smoke checks only; neither validates login outcomes, database behavior, CORS, token contents at runtime, or authorization.
- The PowerShell `npm.ps1` execution-policy failure and root-directory npm manifest lookup failure were retried successfully from the frontend project using `npm.cmd`; these are recorded as command/environment issues, not application defects.

#### Final testing verdict

**BLOCKED** — compilation and static contract checks passed, but mandatory login integration cases (valid credentials, invalid credentials, request validation, and runtime token claims) were not executed. Keep LMS-001 in `IN_TEST`; do not mark it `DONE`. Retest in an explicitly local/disposable environment with a sanitized account/database, or after approved test infrastructure is available.

## Test report template

### LMS-NNN — <task title>

- **Task state:** IN_TEST / BLOCKED
- **Parent Feature ID:**
- **Requirements and acceptance criteria:** `docs/REQUIREMENTS.md`
- **Task record:** `docs/TASKS.md`
- **Implementation record:** `docs/IMPLEMENTATION_LOG.md`
- **Test date and tester:**
- **Environment:** Local/disposable only; identify OS/runtime/browser/database without secrets
- **Test framework/version:** Or NOT CONFIGURED
- **Commands executed:** Exact commands and actual exit/result

#### Test cases

| Test Case ID | Scenario / type | Preconditions and input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|
| | Positive / Negative / Boundary / Integration / Regression | | | | NOT EXECUTED | NOT EXECUTED |

Allowed case statuses: `PASS`, `FAIL`, `BLOCKED`, `NOT EXECUTED`.

#### Defects

| Defect ID | Task ID | Severity | Description | Reproduction steps | Expected / actual | Evidence | Status |
|---|---|---|---|---|---|---|---|
| DEF-LMS-NNN | LMS-NNN | Critical / High / Medium / Low | | | | | Open |

#### Retest history

Append each retest; do not delete or overwrite prior failure records.

| Date | Defect ID | Implementation log reference | Retest steps | Expected / actual | Status |
|---|---|---|---|---|---|
| | | | | | NOT EXECUTED |

#### Final testing verdict

Choose and justify one: `PASS`, `PASS WITH ISSUES`, `FAIL`, or `BLOCKED`. Use `PASS` only when every mandatory acceptance criterion has passed. Any unexecuted mandatory check prevents a PASS. Set Task state to `DONE` only after the required independent tests pass.

## Baseline

- **Task ID:** None
- **Test cases executed:** None
- **Actual result:** NOT EXECUTED
- **Verdict:** BLOCKED for automated execution until test infrastructure is approved and configured; no application behavior is claimed as passed.
