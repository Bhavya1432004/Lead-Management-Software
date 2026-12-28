---
name: test-design
description: Independently design and execute tests for an approved LMS-### task, report defects, and preserve retest history.
---

# Test design and execution workflow

1. Read `docs/REQUIREMENTS.md`, `docs/TASKS.md`, `docs/IMPLEMENTATION_LOG.md`, the existing `docs/TEST_REPORT.md`, and relevant source/test files.
2. Confirm the Task ID is approved and implemented/in test. Identify each mandatory acceptance criterion.
3. Independently inspect the implementation; do not use the implementation log as proof of correctness.
4. Map criteria to positive, negative, boundary, validation, authorization, integration, and regression scenarios as applicable. Include preconditions, steps, input, and expected result.
5. Inspect current project configuration for test frameworks and commands. At present, no frontend test script or backend test project is configured. Do not install packages, create test projects, or invent execution results.
6. If infrastructure is available, run only relevant tests in a local/disposable environment with sanitized data. Never test against production endpoints or credentials.
7. Record exact commands and actual results in `docs/TEST_REPORT.md`. Mark unavailable tests `NOT EXECUTED` or `BLOCKED`, not PASS.
8. Assign each defect a sequential ID such as `DEF-LMS-001`, link it to the original `LMS-###` Task ID, and record severity, reproduction steps, expected/actual behavior, and evidence.
9. Preserve every failed result. After an approved fix, append a retest record with date, implementation-log reference, actual result, and status; do not replace the original result.
10. Recommend `DONE` only after all mandatory acceptance criteria pass independent retesting. Otherwise keep the task in test or blocked and hand the defect ID and Task ID to Development Agent.

## Independence and scope

- Do not modify application implementation, production data, test expectations, or project configuration to hide defects.
- Test-file/report edits may be appropriate. The edit tool is not path-scoped, so review every changed file and reject application implementation changes.
- The user manually hands the Task ID and shared documents to the next agent; VS Code does not automatically run this workflow.
