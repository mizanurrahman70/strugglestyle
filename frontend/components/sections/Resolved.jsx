import { getCollection } from '@/services/cms/api';

// One section's view, with the collections it shows fetched (cached by tag) and resolved into component props.
// Shared by the public page (SectionList) and the editor, so both draw a section the same way.
// `fresh` skips the cache: the editor always shows the items as they are now.
// `context` is what only the page knows (the Quote page's search params) and is handed to the view's `render`.
export async function Resolved({ section, view, context, fresh = false }) {
  const entries = await Promise.all(view.needs.map(async (name) => [name, await getCollection(name, { fresh })]));
  const resolved = view.resolve(section.props, Object.fromEntries(entries), section.display, section);
  return view.render(resolved, view.extra ? await view.extra() : undefined, context);
}
