# Project Context

This repository contains a React/Vite frontend and an ASP.NET Core 8 Web API. Follow the actual structure and verify behavior in source before making claims or proposing changes.

## Canonical project documents

Use these paths; do not create root-level duplicates:

- `docs/PROJECT_OVERVIEW.md` — repository-verified current state.
- `docs/PROJECT_ROADMAP.md` — proposals and explicit user approval status.
- `docs/REQUIREMENTS.md` — requirements for approved features only.
- `docs/TASKS.md` — approved, dependency-aware work items using `LMS-001`, `LMS-002`, etc.
- `docs/IMPLEMENTATION_LOG.md` — implementation diffs and actual commands/results.
- `docs/TEST_REPORT.md` — independent test evidence, defects, and retest history.
- `docs/TESTING_SETUP_GUIDE.md` — recommendations only if test infrastructure is not configured.

## Agent responsibilities and handoffs

- **Planning Agent:** verify current project facts; create/update overview and roadmap; mark every proposal `NOT APPROVED`; never implement.
- **Requirement Agent:** process only a feature explicitly approved by the user; create requirements and tasks; never implement.
- **Development Agent:** implement only an approved, user-selected Task ID and update the implementation log; report actual checks; do not mark a task `DONE`.
- **Testing Agent:** independently test that Task ID, record actual results and `DEF-LMS-###` defects, preserve failed history, and retest fixes; do not implement application changes.

Use manual handoffs through these shared documents. VS Code does not automatically orchestrate this workflow. The user approves features and tasks, selects each agent, and provides the relevant Task/Feature/Defect ID.

## Approval and completion rules

- Roadmap proposals start `NOT APPROVED`. No requirements or tasks may be created until the user explicitly approves a Feature ID.
- Task IDs are sequential `LMS-###` identifiers and must never be reused. Keep dependencies and acceptance criteria measurable.
- A task becomes `DONE` only after independent testing confirms all mandatory acceptance criteria pass. Failed checks remain visible in retest history.
- Request clarification rather than guessing when approval, scope, or acceptance criteria are ambiguous.

## General engineering and safety

- Inspect existing code and configuration before proposing or implementing changes; preserve established patterns and avoid unnecessary dependencies or refactors.
- Keep frontend and backend responsibilities separate. Do not introduce a service/repository layer unless an approved task calls for it.
- Never hardcode, print, or copy secret values into documentation or chat. Redact values and report only their locations when relevant.
- Do not access production systems/data, run destructive commands, modify production configuration, migrate shared databases, publish, or deploy without explicit user approval for the specific action. Prefer local disposable test environments and sanitized fixtures.
- Tool permissions are not path-level sandboxing. Agent role restrictions are instructions, not filesystem isolation; review changed-file lists, especially for documentation and testing roles.
- Never claim a build, test, or runtime check passed unless it was actually executed and its result recorded.
