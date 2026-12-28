---
name: project-analysis
description: Inspect this repository and produce a verified LMS project overview plus a prioritized, explicitly unapproved improvement roadmap.
---

# Project analysis workflow

1. Inventory the repository without reading database dumps or exposing secret values. Inspect `LMS_UI/`, `LMSWebAPI/`, `LMSWebAPI/LMSWebAPI.sln`, project/package configuration, and relevant source files.
2. Read existing `docs/PROJECT_OVERVIEW.md` and `docs/PROJECT_ROADMAP.md` before changing them; preserve useful project-specific facts and note the source or evidence.
3. Verify frontend pages, routing/state, API calls, backend routes, authorization, entities, database provider, and available test infrastructure from source. Do not infer behavior from names alone.
4. Write `docs/PROJECT_OVERVIEW.md` with current verified facts, clearly separating working behavior, placeholders, and unknowns.
5. Identify gaps and risks from evidence. Do not make application changes or represent a recommendation as an existing feature.
6. Write `docs/PROJECT_ROADMAP.md`. Give each proposal a stable Feature ID (for example `FTR-001`) and explain the problem/business value, technologies/areas, complexity, dependencies, priority, suggested sequence, and portfolio value.
7. Set every proposed feature to `NOT APPROVED`. Only the user may approve a feature; do not create requirements or tasks during analysis.
8. Check both documents for unsupported claims, secret values, and consistency of Feature IDs and `docs/` paths.

## Handoff

The Requirement Agent may process only a Feature ID the user explicitly marks `APPROVED` in `docs/PROJECT_ROADMAP.md`. The user manually selects the next agent and provides context; do not assume VS Code automatically orchestrates agents.

## Scope boundary

Do not modify application code, tests, or project configuration. The edit tool is not path-level isolation, so review the changed-file list and reject any out-of-scope modification.
