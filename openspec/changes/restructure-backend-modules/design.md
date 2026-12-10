# Design

## Context

`backend/` is an Express 5 + Mongoose 9 API written in ESM JavaScript. It runs on Node 22 and is tested with `node --test` against `mongodb-memory-server`. Its current layout:

```
src/
  index.js  app.js
  config/env.js            db/connect.js          cli/create-admin.js
  lib/{http-error,cookies}.js
  middleware/{auth,error}.js
  models/{page,entry,version,media,admin,session,index}.js
  routes/{auth,pages,admin-pages,collections,admin-collections,health}.js
  services/
    auth/index.js  public-content.js  revalidate.js
    content/{index,core,adapters,sections,links,media-refs}.js
    media/store.js
    storage/{index,local,keys}.js
```

What we observed and need to keep in mind:

- The code quality is already good: small files, JSDoc, factory functions with injected dependencies (`createApp`, `createContentService`, `createAuthService`), and one error format. The problem is how the code is organized, not how it is written. The refactor should keep these patterns.
- Express 5 forwards rejected promises from async handlers to the error handler. The code relies on this, so no `asyncHandler` wrapper is needed.
- Mount order matters: the admin `/pages` routers are mounted before the public ones, so `/pages/:key/draft` is not caught by `/pages/:key`.
- `lib/cookies.js` imports the token TTLs from `services/auth`. A shared helper depends on a feature here, which is backwards.
- Public reads (`services/public-content.js`) are module-level functions, while admin reads go through the injected content service. Both use the same content engine (`links.js`, `sections.js`).
- Body checks are inline `if (...) throw new HttpError(400, 'invalid_request', ...)` in the route files. No test covers those 400 responses yet.
- Tests import internal paths directly, for example `../src/services/content/sections.js` and `../src/db/connect.js`. `scripts/seed/**` imports models and services the same way.

## Goals / Non-Goals

**Goals:**
- One folder per feature, so a reader can find everything about auth, pages and so on in one place.
- A fixed role for each file kind (routes / controller / service / schema / model) and one naming rule.
- Dependencies that only point downward: `modules` → `common`/`integrations`/`database`/`config`. A module uses another module only through that module's `index.js`.
- Short, stable imports with no `../../..`.
- Lint and format rules that run with one command.

**Non-Goals:**
- No TypeScript, bundler or build step.
- No change to the API contract, database documents or indexes, environment variables or npm script names.
- No bug fixes or behavior changes. Anything found along the way is written down for a follow-up (see Open Questions).
- No change to how `scripts/seed/` is laid out inside. Only its imports change.
- No dependency injection container or framework (NestJS, etc.). Plain factory functions stay.

## Decisions

### D1. Target folder structure

```
backend/src/
  server.js                    # entry point (was index.js): config → db → services → app.listen, graceful shutdown
  app.js                       # createApp(): global middleware, then mounts module routers from one list
  config/
    env.js                     # loadConfig(), ConfigError (unchanged)
  database/
    connect.js                 # connectDatabase, isDatabaseReady, … (was db/connect.js)
    models.js                  # imports every module's models so their collections and indexes are created (was models/index.js)
  common/
    errors/http-error.js
    middleware/
      error-handler.js         # notFound + errorHandler
      reject-unsafe-keys.js
      validate.js              # NEW: validate({ body, params, query }) built on zod
    utils/
      origin.js                # SAFE_METHODS, originOf (used by auth guards)
  integrations/
    storage/{index,local,keys}.js
    revalidate.js
  modules/
    auth/
      index.js                 # public API: createAuthService, createAuthRouter, requireAdmin, requireCsrf
      auth.routes.js  auth.controller.js  auth.service.js
      auth.middleware.js       # requireAdmin, requireAllowedOrigin, requireCsrf, loginRateLimits
      auth.cookies.js          # was lib/cookies.js; now sits next to the TTLs it uses
      auth.schemas.js          # login body
      admin.model.js  session.model.js
    content/                   # the shared draft/publish/version engine used by pages and collections
      index.js                 # createContentService, public read functions
      content.service.js       # was services/content/index.js
      content.core.js  content.adapters.js  sections.js  links.js  media-refs.js
      public-content.service.js
      version.model.js
    pages/
      index.js  pages.routes.js  pages.controller.js  pages.schemas.js  page.model.js
    collections/
      index.js  collections.routes.js  collections.controller.js  collections.schemas.js  entry.model.js
    media/
      index.js  media.service.js (was services/media/store.js)  media.model.js
    health/
      index.js  health.routes.js
  cli/
    create-admin.js
```

**Why `content` is a separate module from `pages` and `collections`:** pages and entries share the same draft/publish/version/link logic through `core` and the adapters. If that logic were split between the two modules, either the code would be duplicated or each would import from the other. A dedicated `content` module owns the engine and the `Version` model. `pages` and `collections` are thin HTTP layers over it, and each owns its own model.

**Why one routes file per resource with both public and admin routes** (instead of the current four files): it shows the whole `/pages` surface in one place. The current order, admin routes before the catch-all public `GET /:key`, is kept inside the file. Guards stay on each route, never on the whole router, as they are today.

Alternatives considered: keep layers and only tidy up (does not solve "five folders per feature"); a domain/application/infrastructure layout (too heavy for an API of this size).

### D2. File roles and naming

`<feature>.<role>.js`, kebab-case, named exports only:

| Role | Contains | Must not |
|---|---|---|
| `*.routes.js` | `createXRouter(deps)`: paths, guards, `validate(schema)`, then a controller method | contain logic or touch `req.body` |
| `*.controller.js` | `createXController(deps)`: reads params/body (already validated) and `req.admin`, calls the service, sets the status, sends `res.json` | query models directly |
| `*.service.js` | business rules, model access, `HttpError`s for domain failures | know about `req`/`res` |
| `*.schemas.js` | zod schemas for request bodies, params and queries | |
| `*.model.js` | one Mongoose model, registered with the `mongoose.models.X ?? mongoose.model(...)` guard | |
| `index.js` | the module's public API | re-export internals that other modules don't need |

Routers and controllers stay factories that take their dependencies (`{ content, guard }`, `{ auth, config, rateLimit }`), so tests can inject fakes as they do today.

### D3. Request validation with zod

`common/middleware/validate.js` exports `validate({ body, params, query })`. It parses with the given schemas, replaces `req.body` (etc.) with the parsed values, and on failure throws `HttpError(400, 'invalid_request', <message>, { issues })`. Each schema keeps the message used today (for example `sections must be a list`, `data must be an object`) through zod's custom error messages, so clients see the same status, code and message as before. The added `details.issues` is extra data only. It is allowed because the error format already lists `details` as optional, and the frontend reads only `code`/`message`.

Section and entry *content* validation stays in the content service against the shared registry. That is domain validation, not request-shape validation, and it already returns 422 `validation_failed`.

Alternative considered: keep the inline checks. That works today, but it scatters input rules across handlers, and the coming media routes (5.1) need query/params validation anyway.

### D4. Subpath imports instead of relative chains

```json
"imports": {
  "#config/*": "./src/config/*",
  "#database/*": "./src/database/*",
  "#common/*": "./src/common/*",
  "#integrations/*": "./src/integrations/*",
  "#modules/*": "./src/modules/*"
}
```

These are native to Node (`package.json#imports`), so they need no build, loader or bundler config, and they also resolve under `node --test` and `--conditions=react-server`. Inside a module, imports stay relative (`./auth.service.js`). Across modules they go through the module's index (`#modules/content/index.js`). ESLint's `import`-free setup is enough. We don't add `eslint-plugin-import`, to keep dependencies small.

Alternative considered: a `jsconfig`/bundler alias. Node itself does not understand those, so we would need a build step or a loader.

### D5. Module boundaries and app assembly

Each module's `index.js` exposes what others need. `app.js` keeps its signature `createApp({ config, dbReady, storage, content, auth, rateLimit, log, mount })`, so `test/helpers` and every app test keep working, and it builds a route table in order:

```
health   → always
/auth    → when auth is given
/pages, /collections → admin routes included when auth && content are given; public routes always
```

`server.js` keeps the current startup order and error messages word for word, because people rely on them when setting up (README). The cookie module moves into `auth`, which removes the `lib → services` inversion.

### D6. Lint and format

- ESLint 9 flat config (`eslint.config.js`): `@eslint/js` recommended plus `globals.node`, and `no-unused-vars` with `argsIgnorePattern: '^_'`. That pattern makes the existing four-argument error handler pass without an inline disable.
- Prettier: `printWidth: 140`, `singleQuote: true`, `trailingComma: 'all'`. This matches the current style (long single-line routes and single quotes), so the one-time format produces a small diff.
- Scripts: `lint`, `format`, `format:check`. Formatting goes in its own commit, so a reviewer can tell file moves from logic edits.

### D7. Tests follow the modules

The test runner glob stays `test/**/*.test.js`. Files move into `test/modules/<name>/`, `test/common/` and `test/integrations/`, and `test/helpers/` stays. Test bodies don't change: only imports are rewritten (to the `#…` aliases). Before any file moves, a small set of **characterization tests** pins the behavior nobody has tested yet: the 400 `invalid_request` responses of the admin routes, the 405 on `DELETE /pages/:key`, and the order of the `/pages/:key/draft` and `/pages/:key` routes. That way the refactor is checked by tests that already pass.

## Risks / Trade-offs

- [A big-bang move breaks many imports at once] → Move one module per step, in dependency order (common → integrations/database → content → pages/collections → auth → media/health → app/server). Run `npm test` after each step, and use `git mv` so `git log --follow` keeps file history.
- [Conflicts with in-flight `add-node-cms-inline-editor` work on the backend] → Land this change before 4.2/5.1 start. No other backend files are open in the working tree today (the git status shows only frontend changes). Afterwards, update the paths those tasks mention.
- [A tiny response difference from zod (message wording, coercion)] → Use custom messages that match today's text exactly. Don't coerce (no `z.coerce`). The characterization tests from D7 catch drift.
- [`details.issues` is a new field on 400 errors] → It is optional per the existing error format, and the frontend ignores it. If that turns out to matter, drop it. Nothing else depends on it.
- [Prettier churn hides real edits] → Format in a separate commit with no logic changes.
- [The seed script and tests import internals that have moved] → They switch to the same `#…` aliases. `npm run seed` against an in-memory DB is covered by the existing seed tests.

## Migration Plan

This is a source-only change: no data migration, no environment or deploy change. `npm start`/`npm run dev` keep their names, and their target changes from `src/index.js` to `src/server.js`. To roll back, revert the commits. Because the API and the data don't change, the frontend and the database need nothing.

## Open Questions

- The admin routes do not pass `req.admin.id` to `saveDraft`/`publish`/`discard`/`restore`, so `updatedBy`/`publishedBy` are always `null`. The controllers introduced here are the natural place to fix it, but that changes stored data. It should be a separate follow-up change, not part of this refactor.
- `openspec/specs/cms-backend/spec.md` still describes the earlier PostgreSQL backend. That gets reconciled when `add-node-cms-inline-editor` is archived, not here.
