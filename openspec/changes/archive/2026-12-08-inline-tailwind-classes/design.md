# Design

## Context

Components import objects of class strings from `classes.js` (some folders have two, such as PostCard's `classes.js` and `newsClasses.js` for its two variants, or Header's `classesAlt.js`). Multi-line comments in those files explain the odd classes.

## Goals / Non-Goals

**Goals:** classes inline in JSX; classes files deleted; output identical.
**Non-Goals:** no switch to `style={{}}`; no Tailwind removal; no class renames or cleanup.

## Decisions

1. **Copy strings verbatim.** No value changes, so the generated CSS is the same. Prettier's Tailwind plugin may reorder classes, which doesn't change output.
2. **Variants become `cn()` branches.** Where one component had two class maps (PostCard home/news), shared classes stay in one string and only the differing parts are branched.
3. **Keep explanatory comments** from the classes files, moved above the component.
4. **Over the 250-line limit:** split the JSX into sub-components in the same folder rather than reintroducing a classes file.
5. **One feature folder per commit**, starting with `components/news/PostCard` as the pilot.

## Risks / Trade-offs

- [Long JSX lines in heavy components like `Showcase` (136 lines of classes) and Header] → split into sub-components.
- [Typos when copying] → check with `npm run build`, `npm run lint` and the parity script per folder.
