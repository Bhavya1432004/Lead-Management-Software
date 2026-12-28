# Requirements

**Status:** Requirements recorded for user-approved features FTR-002 and FTR-003. LMS-001 is implemented and awaiting independent testing; LMS-002 is approved but blocked pending API URL confirmation; LMS-003 through LMS-007 remain proposed and require individual task approval in `docs/TASKS.md`. Open decisions below block affected work; they must not be guessed.

## Feature FTR-002 — Connect frontend authentication to the API

- **Approval status:** APPROVED
- **Approval evidence/date:** User explicitly approved FTR-002 on 2026-11-25; recorded in `docs/PROJECT_ROADMAP.md`.
- **Business objective:** Replace demo-only frontend sign-in and fake token state with authentication against the existing ASP.NET Core API.
- **Verified current behavior:** `LMS_UI/src/auth.tsx` maps demo usernames to UI roles, accepts any non-empty password, creates `fake-jwt-token`, and routes locally. `LMS_UI/src/pages/LoginPage.tsx` asks for a username. No frontend API call was found.
- **Verified backend contract:** `POST /api/Registration/login` accepts `UserEmail` and `UserPassword`; the request model requires both, validates the email format, and has no client-supplied `Role`. With `[ApiController]`, invalid/missing request data is rejected with HTTP 400. Invalid credentials return HTTP 401 with `Invalid Credentials`. Success returns HTTP 200 with `{ "token": "<JWT>" }`; the JWT's identity and role claims come from the matched stored user and it expires after one hour.
- **Verified development configuration:** Vite uses port 5173; backend launch settings include HTTPS 7028 and HTTP 5133; backend CORS currently allows `http://localhost:3000`. This does not match the Vite origin.
- **In scope:** Align and document the login request/response contract; configure a local frontend-to-API connection; call the backend login endpoint; represent authenticated state and errors; map backend roles to existing UI routes where approved; attach the bearer token to protected API requests used by FTR-003.
- **Out of scope:** User registration/bootstrap, password-storage algorithm changes, production identity-provider integration, permanent browser token persistence unless approved, and test-framework installation.

### Functional requirements

| ID | Requirement | Priority | Verification |
|---|---|---|---|
| FTR002-FR-01 | The login form shall collect an email address and password and submit them to `POST /api/Registration/login`; the client shall not choose or assert the authenticated user's role. | Must | Local API request and browser flow |
| FTR002-FR-02 | The login API contract shall accept the credential fields without requiring a client-supplied role. The server shall derive identity and role from the matched account. | Must | Contract/request validation |
| FTR002-FR-03 | On successful login, the frontend shall accept only a successful response containing a non-empty JWT, establish authenticated state, and route according to an approved backend-role mapping. | Must | Positive login flow |
| FTR002-FR-04 | On invalid credentials or API failure, the UI shall remain unauthenticated, show a useful non-sensitive error, and not route to a protected dashboard. | Must | Invalid credentials, server/network failures |
| FTR002-FR-05 | Protected frontend API requests shall send the token as a Bearer credential. The backend remains the authorization authority; frontend route guards are not security controls. | Must | Authenticated and unauthenticated API requests |
| FTR002-FR-06 | Logout shall clear in-memory authenticated state and subsequent protected API calls shall not reuse the cleared token. | Must | Logout and subsequent request |
| FTR002-FR-07 | Expired/invalid-token responses from protected API calls shall clear or invalidate the frontend session and provide a recoverable sign-in path. | Must | Expired/invalid token scenario |
| FTR002-FR-08 | The local frontend origin at `http://localhost:5173` shall be able to call the selected local API HTTPS endpoint without broad wildcard CORS access. | Must | Browser preflight and request |

### Non-functional, API, and security requirements

- Keep frontend API access in a reusable typed client/helper rather than duplicating raw requests in pages.
- Configure the API base URL outside source code using Vite's public, non-secret environment configuration. Do not commit credentials or tokens.
- Use an exact development CORS origin; production origins are not authorized by this feature and must be configured separately.
- Display errors without exposing internal exceptions, response secrets, or credential values.
- Do not persist the JWT in local/session storage unless the user approves that behavior and its threat model.
- Do not treat decoded JWT claims as proof of authenticity. Client-side role information may only drive presentation/routing; API authorization must validate the token.
- Preserve the API's existing claims and token expiry unless a requirement-approved contract change is necessary.
- No database schema change is currently known to be required.

### Acceptance criteria

| ID | Measurable criterion |
|---|---|
| FTR002-AC-01 | A valid local test account can sign in through the React UI using its email/password; the browser request targets the configured login endpoint and the response contains a non-empty token. |
| FTR002-AC-02 | Invalid credentials produce an unauthenticated UI state and visible error; no protected route is reached. |
| FTR002-AC-03 | The request does not rely on a client-selected role; backend role mapping behavior is correct for each approved role, including the resolved Superuser decision. |
| FTR002-AC-04 | A protected request includes the Bearer token and succeeds for an authorized local account; omitting/invalidating the token does not grant API access. |
| FTR002-AC-05 | Logout clears the session and prevents further requests from using the previous token. |
| FTR002-AC-06 | The frontend at Vite's configured local origin can make a browser request to the configured API endpoint with no CORS error and no wildcard origin. |
| FTR002-AC-07 | Network/server errors and expired tokens are reported without falsely showing an authenticated state. |

## Feature FTR-003 — Integrate lead workflows into the dashboards

- **Approval status:** APPROVED
- **Approval evidence/date:** User explicitly approved FTR-003 on 2026-11-25; recorded in `docs/PROJECT_ROADMAP.md`.
- **Business objective:** Replace dashboard placeholder text with authenticated lead listing, creation, and status-update workflows using existing API capabilities.
- **Verified current behavior:** `AdminDashboard`, `ManagerDashboard`, and `SalesDashboard` render introductory content and logout controls; no lead API calls or forms were found.
- **Verified API surface:** `GET api/Lead/all-leads` and `PUT api/Lead/updateStatus/{id}` have `[Authorize]`. `POST api/Lead/add-lead` checks for a name-identifier claim in the action but lacks an `[Authorize]` attribute. The list returns a projection of lead identifiers, contact/source fields, assignee, and status. Status updates accept a string body. Lead creation accepts the `Lead` model and separately records an assignment based on the token claim.
- **In scope:** Authenticated UI/API integration for listing leads, creating leads, and updating lead status; appropriate loading/empty/error states; API response mapping; backend authentication and role/data-access rules required for those operations.
- **Out of scope:** User administration, activity-log screens, unrelated dashboard analytics, schema redesign, and test-infrastructure installation.

### Functional requirements

| ID | Requirement | Priority | Verification |
|---|---|---|---|
| FTR003-FR-01 | The authorized dashboard shall retrieve leads from `GET /api/Lead/all-leads` using the FTR-002 authenticated API client and display the fields returned by the API through an explicit UI mapping. | Must | Local authorized request and rendered list |
| FTR003-FR-02 | The lead view shall distinguish loading, empty, success, and API error states. | Must | State-specific UI checks |
| FTR003-FR-03 | An authorized user shall be able to submit a lead with the approved required fields (name, email, and source); optional phone handling and assignment policy must follow the approved contract. | Must | Valid and invalid creation |
| FTR003-FR-04 | The backend shall derive the authenticated actor from validated JWT claims and shall not trust a client-supplied actor/assignee to bypass the approved assignment policy. | Must | Request tampering and ownership checks |
| FTR003-FR-05 | An authorized user shall be able to update a lead to one of the defined statuses: `New`, `Contacted`, `FollowUp`, `Converted`, or `Lost`. | Must | Valid/invalid status requests |
| FTR003-FR-06 | The UI shall update or refresh the affected lead only after API success and shall preserve/report the prior state on failure. | Must | Success and failure scenarios |
| FTR003-FR-07 | The backend shall enforce the approved role and record-visibility policy for listing, creating, and updating leads; client-side route guards alone are insufficient. | Must | Role matrix tests |
| FTR003-FR-08 | All lead API calls shall use the configured API base URL and Bearer token; unauthenticated or unauthorized requests shall not expose lead data or mutate records. | Must | Anonymous/unauthorized API checks |

### API and data requirements

- Preserve existing route/methods unless implementation inspection identifies a contract change needed for safe integration:
  - `GET /api/Lead/all-leads`
  - `POST /api/Lead/add-lead`
  - `PUT /api/Lead/updateStatus/{id}`
- Confirm actual JSON casing/serialization in a local response and map it to typed frontend data; do not infer casing solely from C# property names.
- Validate required lead values and status values at the API boundary.
- Apply authentication at the API boundary to lead creation, not only an in-action claim check.
- Maintain the current entity/table model unless an approved requirement demonstrates a schema need. No schema change is currently identified.
- Keep user and activity-log endpoints out of this feature.

### Acceptance criteria

| ID | Measurable criterion |
|---|---|
| FTR003-AC-01 | An authenticated user with an approved role sees exactly the leads permitted by the approved visibility policy; an anonymous request receives no lead data. |
| FTR003-AC-02 | The UI renders API-returned lead name, email, source, status, and permitted assignment information; empty and failed responses render distinct states. |
| FTR003-AC-03 | Valid authorized lead creation persists one lead and the expected assignment under the approved assignment policy; invalid input is rejected with a client error and creates no lead. |
| FTR003-AC-04 | Valid authorized status changes persist one of the five supported statuses; unknown lead IDs and invalid statuses return appropriate errors and do not silently succeed. |
| FTR003-AC-05 | Anonymous and disallowed-role requests cannot list, create, or update leads. Frontend visibility and backend enforcement agree with the approved role matrix. |
| FTR003-AC-06 | API/network errors are visible and do not falsely display successful creation or status updates. |
| FTR003-AC-07 | No user-management or activity-log UI/API integration is added under this feature. |

## Open decisions requiring user input

1. **Superuser routing:** The backend role enum includes `Superuser`; the current UI has no Superuser route. Should Superuser use the Admin UI, have a separate UI, or be denied frontend access?
2. **Lead role matrix:** Which of Admin, Manager, SalesRepresentative, and Superuser can list, create, and update leads? Should SalesRepresentative see only assigned leads, Managers their team, and Admin all leads? These are examples, not assumed policy.
3. **Lead assignment:** Should creation assign a lead to the authenticated creator, allow an authorized manager/admin to choose an assignee, or follow another rule? Current request model and assignment record may differ.
4. **Session persistence:** Should login survive a page reload? The secure baseline is in-memory token state; persistent storage requires a separately agreed design.
5. **Development URL — BLOCKING:** Direct HTTPS was selected, but the supplied `https://localhost:5173` is Vite's frontend port; Vite is currently configured for HTTP. The backend launch settings identify `https://localhost:7028` as the API HTTPS endpoint. Confirm whether the intended API URL is `https://localhost:7028`; keep the frontend browser origin `http://localhost:5173`.
6. **Login request role — decision recorded:** Use email/password credentials only; the server derives role from the stored account. No in-repository frontend API consumer was found. External consumers cannot be verified from this repository and must not be assumed.
7. **Automated testing:** Test infrastructure is absent and FTR-001 remains unapproved. Confirm whether to keep this feature's verification manual for now or separately approve test infrastructure before implementation.
8. **Lead response and UX:** Confirm whether all three dashboards need the same lead screens/actions or role-specific views, once the permission matrix is set.

## Dependencies and delivery tasks

- FTR-003 depends on FTR-002 authentication and the shared configured API client.
- Tasks `LMS-001` through `LMS-007` are listed in `docs/TASKS.md`: LMS-001 is `APPROVED` and ready for handoff; LMS-002 is user-approved but `BLOCKED` pending API URL confirmation; LMS-003 through LMS-007 remain `PROPOSED` and `NOT APPROVED`.
- Role, assignment, Superuser, session-persistence, and test-strategy decisions must be resolved before approving affected tasks.
- No automated test framework, package, test project, database migration, or schema change is authorized by these requirements.
