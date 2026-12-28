---
name: feature-development
description: Implement one user-approved LMS-### task in the existing React and ASP.NET Core architecture, verify available checks, and record actual results.
---

# Feature development workflow

1. Read `docs/PROJECT_OVERVIEW.md`, `docs/REQUIREMENTS.md`, and `docs/TASKS.md`; inspect the relevant source files.
2. Confirm the requested Task ID exists, its state is `APPROVED` or `IN_PROGRESS`, its parent feature was approved by the user, and all dependencies are satisfied. If not, stop and ask.
3. Read the full acceptance criteria. State a brief scope and plan before editing. For a test defect, also read its `DEF-LMS-###` entry in `docs/TEST_REPORT.md`.
4. Inspect the existing React/Vite and ASP.NET Core controller/DbContext patterns. Avoid unrelated changes and do not introduce new architectural layers without an approved requirement.
5. Implement only the assigned task and update tests only where supported by existing infrastructure. Do not install packages or create test projects unless separately approved.
6. Run appropriate configured build/test commands; record the exact commands and actual outcomes. If no test command exists, state that explicitly.
7. Review changed files for task scope, regressions, secrets, and accidental configuration/data changes.
8. Update `docs/IMPLEMENTATION_LOG.md` with Task ID, summary, files, API/database/dependency changes, commands/results, limitations, and outstanding defect IDs.
9. Set task state to `IMPLEMENTED` or `IN_TEST`; never set `DONE`. Independent testing must pass mandatory criteria before completion.

## Safety and handoff

- Do not implement unapproved or unrelated features.
- Do not execute destructive commands, migrations on shared systems, production tests, publishing, or deployment without specific user approval.
- Prefer local/disposable environments and sanitized data.
- The edit tool is not path-scoped; the workflow is not filesystem isolation. Review the diff and reject unrelated edits.
- The user manually selects Testing Agent and supplies the Task ID and documentation context; do not assume automatic agent orchestration.
