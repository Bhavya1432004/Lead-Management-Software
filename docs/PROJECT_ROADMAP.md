# Project Roadmap

**Status:** FTR-002 and FTR-003 are approved by the user; FTR-001 remains unapproved.  
**Approval rule:** A feature becomes eligible for requirements work only after explicit user approval is recorded here. Planning Agent must not change this status on the user's behalf.

## Current project context

See `docs/PROJECT_OVERVIEW.md` for repository-verified architecture and limits. In particular, the frontend login is demo-only, backend controller actions exist, and no automated test framework or test project was found.

## Roadmap features

### FTR-001 — Establish automated test foundations

- **Approval status:** NOT APPROVED
- **Business value:** Make future changes repeatable to verify and reduce regressions.
- **Problem:** No frontend test script/test files or backend test project were found.
- **Technologies:** Candidate frontend stack: Vitest and React Testing Library. Candidate backend stack: xUnit and ASP.NET Core `WebApplicationFactory`. These are recommendations only; no dependencies have been installed.
- **Complexity:** Medium.
- **Dependencies:** User approval and a decision on test frameworks, isolated data, and CI expectations.
- **Priority:** High.
- **Suggested sequence:** If separately approved, establish early for automated regression coverage. It is not a prerequisite for FTR-002 or FTR-003; those features require documented manual verification while automated infrastructure is absent.
- **Portfolio value:** Demonstrates maintainable quality practices across frontend, backend, and API boundaries.

### FTR-002 — Connect frontend authentication to the API

- **Approval status:** APPROVED
- **Approval evidence/date:** User explicitly approved FTR-002 on 2026-11-25.
- **Business value:** Make sign-in and role routing reflect backend authentication instead of demo username mapping.
- **Problem:** The current frontend creates a placeholder token and makes no observed API request; the backend defines a login endpoint that returns a JWT.
- **Technologies:** React/TypeScript, existing API contract, ASP.NET Core JWT login.
- **Complexity:** Medium.
- **Dependencies:** Confirm API request/response contract and role mapping. FTR-001 is recommended for automated regression coverage but is not a prerequisite; manual verification remains necessary if FTR-001 is not approved.
- **Priority:** High.
- **Suggested sequence:** After the login contract, role mapping, and local API connection decisions are resolved. If FTR-001 remains unapproved, verify manually and record the missing automated coverage.
- **Portfolio value:** Shows cross-stack authentication integration and state/error handling.

### FTR-003 — Integrate lead workflows into the dashboards

- **Approval status:** APPROVED
- **Approval evidence/date:** User explicitly approved FTR-003 on 2026-11-25.
- **Business value:** Let intended users view and manage leads through the React UI.
- **Problem:** The backend defines lead operations, while current dashboard screens contain introductory text and no observed API calls.
- **Technologies:** React/TypeScript, React Router, existing lead endpoints, ASP.NET Core API.
- **Complexity:** High.
- **Dependencies:** FTR-002 authentication and an approved role/record-visibility/assignment policy. FTR-001 is recommended for automated regression coverage but is not a prerequisite.
- **Priority:** High.
- **Suggested sequence:** After FTR-002 authentication and the lead authorization/assignment policy are ready. FTR-001 is optional prerequisite work for automated regression coverage, not a feature dependency.
- **Portfolio value:** Demonstrates practical full-stack CRUD/workflow integration, authorization-aware UX, and error handling.

## Proposed implementation sequence

1. FTR-002 and FTR-003 have been explicitly approved by the user; FTR-001 remains unapproved.
2. Record requirements and proposed `LMS-###` tasks for approved FTR-002 and FTR-003; resolve the listed API, role, and assignment questions before approving affected tasks.
3. Implement and verify authentication integration (FTR-002) before using authenticated lead APIs (FTR-003).
4. FTR-001 remains a separate unapproved proposal. Do not install test frameworks or create test projects under this approval; use available/manual checks and record limitations until separately approved.

## Technical improvement ideas and approval boundary

FTR-002 and FTR-003 are approved for requirements and task breakdown. That approval does not approve their individual tasks or authorize implementation. FTR-001 remains `NOT APPROVED`; automated test infrastructure, dependency installation, and test project creation remain out of scope unless the user separately approves FTR-001.

## Approval record

| Feature ID | Decision | Approval evidence/date | User notes |
|---|---|---|---|
| FTR-001 | NOT APPROVED | Not recorded | |
| FTR-002 | APPROVED | User approval, 2026-11-25 | Authentication API integration |
| FTR-003 | APPROVED | User approval, 2026-11-25 | Lead workflow API integration; depends on FTR-002 |
