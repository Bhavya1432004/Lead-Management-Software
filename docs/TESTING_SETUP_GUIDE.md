# Testing Setup Guide

**Status:** Recommendations only. No packages, test projects, scripts, or application files were added or changed. Obtain separate user approval before implementing this setup.

## Repository inspection

- `LMS_UI/package.json` defines Vite development, build, and preview scripts; it has no test script and no test framework configured.
- The inspected frontend has no test files.
- `LMSWebAPI/LMSWebAPI.sln` contains the `LMSWebAPI` application project only. No backend test project or test files were found.
- No automated test commands were available to run during this structural remediation.

## Recommended options

### React frontend

Consider Vitest with React Testing Library and `@testing-library/user-event` for component rendering, interactions, validation, and UI states. A DOM environment such as jsdom may be appropriate. Confirm versions compatible with the existing Vite/React setup before adding dependencies.

### ASP.NET Core backend

Consider xUnit for unit tests and `Microsoft.AspNetCore.Mvc.Testing` / `WebApplicationFactory` for API integration tests. Use isolated test configuration and sanitized fixtures; decide whether persistence tests use a disposable SQL Server instance or another explicitly approved test provider.

### Cross-stack integration

After unit/API tests exist, consider a separately approved browser/API end-to-end strategy (for example Playwright) for critical login and lead workflows. Do not point automated tests at production.

## Suggested approval and implementation sequence

1. User chooses the test frameworks and isolated database strategy.
2. User approves a Feature ID and the associated dependency changes.
3. Requirement Agent records measurable coverage criteria and `LMS-###` tasks.
4. Development Agent creates test projects/configuration only for approved tasks.
5. Testing Agent records the real commands, environment, results, and remaining gaps in `docs/TEST_REPORT.md`.

No commands in this guide are asserted to work today. Do not install packages or create test projects until separately approved.
