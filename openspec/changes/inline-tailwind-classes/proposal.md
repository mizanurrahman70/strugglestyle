# Proposal

## Why

Each component keeps its Tailwind class strings in a separate `classes.js` file (34 files, about 1,340 lines), so reading a component means opening two files. The owner wants the classes written directly in the JSX `className`, with Tailwind kept as is.

## What Changes

- Move every class string out of `classes*.js` / `newsClasses.js` files into the component JSX as `className="..."` (using `cn()` where a class depends on props or state).
- Delete each `classes*.js` file once nothing imports it.
- Keep Tailwind, `postcss.config.mjs`, `tailwind-merge`, `cn()` and the global styles unchanged.
- Rollout: pilot on `components/news/PostCard` first (done), then the rest, one feature folder at a time.

## Capabilities

### New Capabilities
- `component-styling`: where component Tailwind classes live (in the component's JSX, not in a separate classes file).

### Modified Capabilities

None.

## Impact

- Code: the 34 `classes*.js` files under `components/` and their importers.
- No dependency, config or visual change.
- Constraint: the project's 250-line file limit and one-component-per-file rule still apply, so very large components may need splitting into sub-components.
