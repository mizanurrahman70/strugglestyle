import { getCollection } from '@/services/cms/api';

// One section's view, with the collections it shows fetched (cached by tag) and resolved into component props.
// Shared by the public page (SectionList) and the editor, so both draw a section the same way.
export async function Resolved({ section, view }) {
  const entries = await Promise.all(view.needs.map(async (name) => [name, await getCollection(name)]));
  const resolved = view.resolve(section.props, Object.fromEntries(entries), section.display);
  return view.render(resolved, view.extra ? await view.extra() : undefined);
}
