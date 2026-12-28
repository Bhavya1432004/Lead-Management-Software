---
name: requirement-breakdown
description: Turn only an explicitly user-approved roadmap Feature ID into measurable requirements and sequential, dependency-aware LMS-### tasks.
---

# Requirement breakdown workflow

1. Read `docs/PROJECT_OVERVIEW.md`, `docs/PROJECT_ROADMAP.md`, and existing `docs/REQUIREMENTS.md` and `docs/TASKS.md`.
2. Confirm the selected Feature ID is marked `APPROVED` with explicit user approval. If it is proposed, not approved, or ambiguous, stop and ask rather than drafting tasks.
3. Inspect relevant source to establish current behavior, affected files, routes/contracts, database entities, and test configuration. Do not invent implementation details.
4. Document business objectives, functional and non-functional requirements, frontend/backend/API/database changes, validation/error handling, security constraints, open questions, and measurable acceptance criteria in `docs/REQUIREMENTS.md`.
5. Decompose the approved scope into small independently executable tasks in implementation order. Give each task the next unused sequential ID: `LMS-001`, `LMS-002`, and so on. Never reuse IDs.
6. For every task record parent Feature ID, description, owner, priority, dependencies, affected areas, acceptance criteria, testing requirements, approval/state, implementation reference, test report reference, and defect references.
7. Use only `PROPOSED`, `APPROVED`, `IN_PROGRESS`, `BLOCKED`, `IMPLEMENTED`, `IN_TEST`, `DONE`, or `CANCELLED` as task lifecycle states. Do not mark a task `APPROVED` without user approval or `DONE` without independent test evidence.
8. Keep unapproved features out of both documents. Check IDs, dependencies, and all canonical `docs/` references for consistency.

## Handoff and restrictions

- Hand off only a user-approved Task ID with complete criteria and satisfied dependencies to the Development Agent.
- Do not modify application code, tests, project configuration, or database schemas; do not run commands or claim test results.
- The edit tool is not path-scoped. Review the changed-file list; these instructions do not enforce filesystem isolation.
- The user manually selects agents and passes the shared documents and IDs. Do not assume automatic VS Code orchestration.
