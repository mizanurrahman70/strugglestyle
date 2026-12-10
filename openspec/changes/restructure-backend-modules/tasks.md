# Tasks

## 1. Safety net and tooling

- [x] 1.1 Record the baseline: run `npm test` in `backend/` on the current branch and note the pass count; verify it is all green before any file moves
- [x] 1.2 Add characterization tests in `test/app-contract.test.js` for behavior with no test today: 400 `invalid_request` with the current messages for `PATCH /pages/:key/draft` (sections not a list), `POST /collections/:name` and `PATCH /collections/:name/:slug/draft` (data not an object), 405 with `Allow` on `DELETE /pages/:key`, and `GET /pages/:key/draft` reaching the admin route, not the public one; verify they pass against the unchanged code
- [x] 1.3 Add the subpath `imports` map (`#config/*`, `#database/*`, `#common/*`, `#integrations/*`, `#modules/*`) to `backend/package.json` (design D4); verify with a scratch import of `#config/env.js` under `node --conditions=react-server -e` that it resolves
- [x] 1.4 Add ESLint 9 flat config (`@eslint/js`, `globals`, `argsIgnorePattern: '^_'`), Prettier config (`printWidth: 140`, single quotes, trailing commas) and `lint` / `format` / `format:check` scripts (design D6); verify `npm run lint` runs and lists only real findings, and fix those without changing behavior
- [ ] 1.5 Run `npm run format` as its own commit with no other edits; verify `npm test` is still green and `npm run format:check` passes

## 2. Shared foundation (common, config, database, integrations)

- [ ] 2.1 Move `lib/http-error.js` → `common/errors/http-error.js`, `middleware/error.js` → `common/middleware/error-handler.js`, and `rejectUnsafeKeys` → `common/middleware/reject-unsafe-keys.js`; extract `SAFE_METHODS`/`originOf` into `common/utils/origin.js`; update importers; verify `npm test` is green
- [ ] 2.2 Add `common/middleware/validate.js` (`validate({ body, params, query })` on zod, 400 `invalid_request` with a custom message plus `details.issues`, no coercion) with unit tests in `test/common/validate.test.js`; verify the tests cover a pass, a failing body with its exact message, and an untouched `req.body` on success
- [ ] 2.3 Move `db/connect.js` → `database/connect.js`, and `services/storage/*` and `services/revalidate.js` → `integrations/`; update importers in `src/`, `scripts/` and `test/` to the `#…` aliases; verify `npm test` is green

## 3. Content module

- [ ] 3.1 Create `modules/content/`: move `services/content/*` (with `index.js` → `content.service.js`, `core.js` → `content.core.js`, `adapters.js` → `content.adapters.js`), `services/public-content.js` → `public-content.service.js` and `models/version.js` → `version.model.js`, and add `index.js` with the module's public API (design D1, D5); verify `npm test` is green
- [ ] 3.2 Move `models/page.js` → `modules/pages/page.model.js` and `models/entry.js` → `modules/collections/entry.model.js`, and point the content engine at them through those modules' model files; verify no file imports another module's internals except through `index.js` or `*.model.js` (`grep -rn "modules/[a-z]*/" src` shows only those) and `npm test` is green

## 4. Pages and collections modules

- [ ] 4.1 Build `modules/pages/` with `pages.schemas.js`, `pages.controller.js`, `pages.routes.js` (admin routes before the public `GET /:key`, guards on each route) and `index.js`, replacing `routes/pages.js` and `routes/admin-pages.js`; verify the 1.2 contract tests, `admin-pages.test.js` and `public-api.test.js` pass unchanged
- [ ] 4.2 Build `modules/collections/` the same way, replacing `routes/collections.js` and `routes/admin-collections.js`; verify the 1.2 contract tests and the collection cases in `public-api.test.js` pass unchanged

## 5. Auth, media and health modules

- [ ] 5.1 Build `modules/auth/`: `services/auth/index.js` → `auth.service.js`, auth parts of `middleware/auth.js` → `auth.middleware.js`, `lib/cookies.js` → `auth.cookies.js`, `admin.model.js`, `session.model.js`, a login body schema, controller, routes and `index.js`; verify `auth.test.js` passes unchanged and nothing outside `modules/auth` imports `auth.cookies.js`
- [ ] 5.2 Build `modules/media/` (`services/media/store.js` → `media.service.js`, `models/media.js` → `media.model.js`, `index.js`) and `modules/health/` (`health.routes.js`, `index.js`); verify the seed tests and `app.test.js` health cases pass

## 6. App assembly and entry point

- [ ] 6.1 Replace `models/index.js` with `database/models.js`, which imports every module's models; rewrite `app.js` to mount the module routers from one ordered list while keeping the `createApp` signature (design D5); verify `app.test.js` and `admin-pages.test.js` pass and that the old `routes/`, `services/`, `models/`, `lib/`, `middleware/`, `db/` folders are empty and removed
- [ ] 6.2 Rename `src/index.js` → `src/server.js` with the same startup order and error messages, update the `dev`/`start` scripts and `cli/create-admin.js` imports; verify `npm run dev` starts against a local replica set and `GET /health` answers `{ status: 'ok', db: 'up' }`, and that a missing `.env` still prints the same two lines and exits 1

## 7. Tests, scripts and docs

- [ ] 7.1 Move the tests into `test/modules/<name>/`, `test/common/` and `test/integrations/` (helpers stay in `test/helpers/`), rewriting only imports to `#…` aliases; verify the pass count equals the 1.1 baseline plus the new tests
- [ ] 7.2 Update `scripts/seed.js` and `scripts/seed/**` imports to the `#…` aliases; verify the seed tests pass and `npm run seed` completes against a local DB
- [ ] 7.3 Add a "Project structure" section to `backend/README.md` (folder tree, the file-role table, the dependency rule, and "how to add a module" with a short example); verify every path it names exists and the example's commands run as written
- [ ] 7.4 Update the backend file paths named in `add-node-cms-inline-editor/tasks.md` tasks 4.2 and 5.1 to the new module locations; verify `openspec validate add-node-cms-inline-editor` still passes

## 8. Final integration check

- [ ] 8.1 Run `npm run lint`, `npm run format:check` and `npm test` in `backend/`, then start the backend and frontend together, log in at `/login`, open `/edit`, save and publish a draft; verify all three commands are clean and the publish shows on the public page
