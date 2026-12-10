# Proposal

## Why

The backend in `backend/src` is organized by layer: `routes/`, `services/`, `models/`, `lib/`, `middleware/`. To follow one feature (for example auth) you have to open five folders. Request handling, validation and business logic are mixed inside route files. Some imports also point the wrong way (`lib/cookies.js` imports from `services/auth`). Most of the remaining backend work in `add-node-cms-inline-editor` (media routes, more collections) is still ahead. Reorganizing now, while the code is small (about 2,500 lines), means that work lands in a clean, predictable structure instead of extending the current one.

## What Changes

- Reorganize `backend/src` into **feature modules** under `src/modules/` (`auth`, `pages`, `collections`, `content`, `media`, `health`). Each module keeps its routes, controller, service, validation schemas and models together, and exposes a single `index.js`.
- Move code that is not about one feature into `src/common/` (errors, shared middleware, small helpers), `src/config/`, `src/database/` and `src/integrations/` (file storage, website revalidation).
- Split each route file into a **routes** file (paths, guards, validation) and a **controller** (reads the request, calls the service, sends the response). Business logic stays in services.
- Replace hand-written request-body checks with **zod schemas** and a shared `validate()` middleware. zod is already a dependency. Error status, code and message stay the same.
- Use Node **subpath imports** (`#common/*`, `#modules/*`, …) in `package.json` instead of long `../../..` paths. This needs no build step.
- Rename `src/index.js` to `src/server.js`. `app.js` assembles the module routers from one list.
- Add **ESLint and Prettier** as dev dependencies with `npm run lint` and `npm run format` scripts, and format the code once.
- Update the imports in `test/` and `scripts/` and group the tests by module. Update `backend/README.md` with a "Project structure" section.
- **No change** to the HTTP API (paths, status codes, response bodies, cookies), the database schema, environment variables or npm script names.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a pure refactor: no externally observable behavior changes, so the change sets `skip_specs: true`.

## Impact

- **Code**: every file under `backend/src` moves or is renamed. Every file under `backend/test` and `backend/scripts` gets new import paths.
- **Dependencies**: adds the dev-only packages `eslint`, `@eslint/js`, `globals` and `prettier`. No runtime dependency changes.
- **In-flight work**: the remaining backend tasks in `add-node-cms-inline-editor` (4.2 collection schemas, 5.1 media routes) will target the new module paths. Their file references need a light update once this change lands.
- **Frontend**: none. The `/cms` API contract does not change.
