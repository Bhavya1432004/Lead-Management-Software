---
name: LMS ASP.NET Core Backend Standards
description: Conventions for the existing ASP.NET Core 8 Web API, controllers, EF Core, and SQL Server.
applyTo: "LMSWebAPI/**/*.cs"
---

# Backend instructions

- Work in the existing `LMSWebAPI/` solution and `LMSWebAPI/LMSWebAPI/` application project. Inspect the relevant controller, model, `Program.cs`, and `Data/AppDbContext.cs` before changing behavior.
- The current structure uses API controllers, dependency injection in `Program.cs`, EF Core `AppDbContext`, and SQL Server. Follow these patterns and existing entity mappings.
- There is no established service or repository layer in the current application. Do not force a service/repository refactor; introduce one only when an approved task requires it and explain the scope.
- Keep routes, request/response shapes, and HTTP status codes consistent with existing APIs and approved requirements. Use request/response DTOs where appropriate without gratuitous rewrites.
- Use async EF Core operations, database constraints, and parameterized APIs; validate inputs and return clear client errors without leaking internal exceptions.
- Apply authentication and authorization on the backend for protected operations. Do not treat frontend route protection as an authorization boundary.
- Register dependencies through the existing dependency injection setup. Keep controllers focused where practical without restructuring unrelated endpoints.
- Follow the existing migration conventions when a task requires a schema change, but never execute a migration against a shared or production database without explicit approval.
- Never hardcode or log secret values. Do not inspect or alter database dumps as part of routine code work.
- Follow `.github/instructions/testing.instructions.md` for matching backend tests.
