# Project Overview

**Status:** Repository inspection baseline; this document records static source/configuration findings, not runtime verification.  
**Last reviewed:** 2026-11-22

## Project description

Lead Management Software (LMS) is a full-stack application repository with a React/Vite user interface and an ASP.NET Core 8 Web API for user, lead, and activity-log operations.

## Technology stack

- Frontend: React 18, TypeScript, Vite, React Router.
- Backend: ASP.NET Core 8 Web API.
- Persistence: Entity Framework Core with the SQL Server provider.
- Authentication support in the API: JWT bearer authentication.
- Test frameworks: None configured in the inspected frontend package or backend solution.

## Repository structure

```text
LMS_UI/
  package.json
  src/
    App.tsx
    auth.tsx
    main.tsx
    pages/
LMSWebAPI/
  LMSWebAPI.sln
  LMSWebAPI/
    Controllers/
    Data/AppDbContext.cs
    Models/
    Program.cs
    LMSWebAPI.csproj
.github/
  agents/
  instructions/
  skills/
docs/
```

The backend solution currently contains the `LMSWebAPI` application project. The frontend and backend are separate projects in the repository; the solution file does not include the frontend.

## Frontend architecture

The frontend is a Vite React application using TypeScript and React Router. `App.tsx` defines `/login`, `/admin`, `/sales`, and `/manager` routes with a `ProtectedRoute` component. `auth.tsx` holds user state in React context and chooses a dashboard based on a username-to-role mapping.

The inspected frontend login currently creates a placeholder token and performs client-side role routing; it does not call the backend login endpoint. The three dashboards display introductory text and logout controls. They are UI screens, not evidence that lead or user data is integrated.

## Backend architecture

The ASP.NET Core project uses controller-based routes under `Controllers/`, dependency injection in `Program.cs`, and an EF Core `AppDbContext` in `Data/`. Controller actions access the context directly; no service or repository layer was found in the inspected project structure. Follow this existing pattern unless an approved task explicitly changes it.

Controller routes defined in source include:

- `RegistrationController`: register, bootstrap a first superuser, login, update/delete users, and list users.
- `UserController`: return role-filtered users.
- `LeadController`: add a lead, update lead status, and list leads.
- `ActivityLogController`: list activity logs and retrieve one by ID.

These are statically observed routes/actions; this overview does not assert that they were run successfully.

## API communication

The backend exposes HTTP controller endpoints. No frontend API client or HTTP request to these endpoints was found in the inspected `LMS_UI/src/` files. End-to-end API integration is therefore not verified and the current UI login is demo-only.

## Database overview

`Program.cs` configures `AppDbContext` with EF Core's SQL Server provider. The context maps users, leads, lead status logs, lead assignments, and activity logs. Connection values and database contents are outside this overview; no database was accessed.

## Existing functionality verified from source

- React routes for login and admin, sales, and manager dashboard screens.
- In-memory frontend auth state, demo username-based role routing, and logout.
- API controller actions for user registration/login and user management.
- API controller actions for lead creation, status changes, and listing.
- API controller actions for activity-log listing and retrieval.
- EF Core entity mappings for users, leads, lead logs, lead assignments, and activity logs.

“Verified” here means the relevant source code was inspected, not that the behavior was executed or tested.

## Technical strengths

- Separate frontend and backend projects with recognizable framework conventions.
- Typed React components and explicit routing/auth context.
- Backend controller routes, dependency injection, async EF Core calls, and entity constraints are present.
- API-side JWT bearer authentication and role attributes are present in the backend code.

## Known gaps and risks

- Frontend authentication uses a placeholder token and is not connected to the API.
- Dashboard content is currently introductory/placeholder UI rather than evidence of integrated user or lead workflows.
- No frontend test script, frontend test files, backend test project, or test files were found.
- No service/repository layer is present; do not assume one exists.
- Endpoint behavior, database connectivity, authentication flows, and deployment behavior have not been runtime-verified.

## Unknowns

- Whether the configured local database is available and contains representative data.
- Whether every controller action succeeds for its intended inputs and roles.
- Whether the UI/API integration is planned or an intentional demo limitation.
- Which testing frameworks and isolated test database approach the user prefers.
- Whether any untracked local files or environment configuration affect runtime behavior.
