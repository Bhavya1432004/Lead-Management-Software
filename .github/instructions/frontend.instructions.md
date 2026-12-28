---
name: LMS React Frontend Standards
description: Conventions for the existing React, TypeScript, Vite, routing, and UI code.
applyTo: "LMS_UI/**/*.{js,jsx,ts,tsx}"
---

# Frontend instructions

- Work in the existing `LMS_UI/` Vite application and inspect nearby components before changing structure.
- The current UI uses React functional components, TypeScript, React Router, and an `AuthProvider` context. Preserve these conventions unless an approved task requires a change.
- Keep components focused and reusable. Keep UI state and rendering in components; keep future API communication in a focused API/helper module rather than duplicating request logic across pages.
- Do not assume the current demo login or role routing is connected to the ASP.NET API. Verify the actual implementation and approved API contract before integrating it.
- Validate user input and handle loading, empty, success, and error states. Display actionable errors without exposing secrets or internal server details.
- Follow existing state/context patterns, use meaningful types, and avoid unnecessary re-renders and dependencies.
- Keep responsive behavior and accessible labels/controls in mind for affected screens.
- Follow the test framework and commands actually configured in the repository. Do not claim tests exist or passed if they were not found or run.
- Follow `.github/instructions/testing.instructions.md` when working with matching test files.
