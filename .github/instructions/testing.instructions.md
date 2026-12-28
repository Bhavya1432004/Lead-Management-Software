---
name: LMS Testing Standards
description: Test and document React, ASP.NET Core, API integration, regression, and security behavior.
applyTo: "LMS_UI/**/*.test.js,LMS_UI/**/*.test.jsx,LMS_UI/**/*.test.ts,LMS_UI/**/*.test.tsx,LMS_UI/**/*.spec.js,LMS_UI/**/*.spec.jsx,LMS_UI/**/*.spec.ts,LMS_UI/**/*.spec.tsx,LMSWebAPI/**/*Tests.cs,LMSWebAPI/**/*Test.cs"
---

# Testing instructions

## Repository status

Inspect the current test files, test projects, package scripts, and solution before selecting a runner. At the time these instructions were written, `LMS_UI/package.json` has no test script and `LMSWebAPI/LMSWebAPI.sln` has no test project. Do not assume test infrastructure exists; see `docs/TESTING_SETUP_GUIDE.md`.

## Test design

- Derive scenarios from approved requirements and measurable acceptance criteria in `docs/REQUIREMENTS.md` and `docs/TASKS.md`.
- Cover positive, negative, boundary, invalid-input, and regression cases as appropriate.
- Use repeatable, isolated tests and existing project conventions. Do not install frameworks or create test projects without separate user approval.
- Keep frontend, backend, and API integration checks distinguishable; do not report an unexecuted manual scenario as an automated test.

## Frontend (React)

Where infrastructure exists, verify rendering, conditional states, user interactions, form validation, loading/error states, routing, and API request/response handling. Cover unauthorized/forbidden responses and network/server failures when relevant. Check responsive/accessibility behavior for affected screens.

## Backend (ASP.NET Core)

Where infrastructure exists, verify controller routes and status codes, contracts, input validation, authentication/authorization, business rules, boundary behavior, EF Core persistence, and exception handling. Use isolated test data and never change production or real-user data.

## API integration

For changes spanning React and .NET, verify the actual endpoint, HTTP method, request/response contract, token handling, successful flow, validation errors, authorization failures, and server/network failures. Use local or disposable environments with sanitized fixtures only.

## Regression, execution, and reporting

- Identify commands from the real project configuration before running tests. Record exact commands and actual results; do not invent commands or claim success without execution.
- Do not run tests against production endpoints or with production credentials/data. Do not run destructive tests, migrations, or data-changing commands without explicit user approval.
- Never change application code or expected results to hide a defect. Testing may add or update test files and report documentation, but must not implement application fixes.
- Record cases and defects in `docs/TEST_REPORT.md`. Each defect uses a sequential ID such as `DEF-LMS-001` and references its parent `LMS-###` Task ID.
- Preserve failed results when retesting. Append retest date, fix/implementation reference, actual result, and status; do not erase prior evidence.
- Report each case as `PASS`, `FAIL`, `BLOCKED`, or `NOT EXECUTED`. If infrastructure is missing, record the limitation and do not claim a test pass.
- Final test verdict: `PASS` only when every mandatory acceptance criterion passes; otherwise use an accurate non-PASS verdict.
