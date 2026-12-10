import { notFound } from 'next/navigation';
import { PAGES, PAGE_KEYS, collections, editPathFor } from '@strugglestyle/sections';
import { EditorShell } from '@/components/editor/EditorShell';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { Resolved } from '@/components/sections/Resolved';
import { SECTION_VIEWS } from '@/components/sections/registry';
import { cmsUrl } from '@/services/cms/api';

// The inline editor (spec: inline-page-editor). Always drawn fresh from the draft, never cached, never indexed.
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Edit page', robots: { index: false, follow: false, nocache: true } };

// Every page with a public path opens in the editor, so the header and footer links never drop out of edit mode.
const ENABLED = PAGE_KEYS.filter((k) => PAGES[k].path !== null);

// The footer each page has on the site.
const FOOTERS = { home: 'home', about: 'doc', sustainability: 'doc', products: 'doc' };

const keyFor = (segments = []) => PAGE_KEYS.find((k) => PAGES[k].path !== null && PAGES[k].path === `/${segments.join('/')}`.replace(/\/$/, '') || (k === 'home' && segments.length === 0));

async function loadDraft(key) {
  const res = await fetch(`${cmsUrl()}/pages/${key}/draft`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`The draft of "${key}" could not be loaded (${res.status}). Is the API running with DEV_ADMIN_BYPASS=true?`);
  return res.json();
}

export default async function EditPage({ params, searchParams }) {
  const { path } = await params;
  const { section, from } = await searchParams;
  const key = keyFor(path);
  if (!key || !ENABLED.includes(key) || !cmsUrl()) notFound();
  const draft = await loadDraft(key);
  // Linked sections are drawn from their source's draft content (resolvedSections); the editor edits the stored sections.
  const canvas = draft.resolvedSections.map((section) => {
    const view = SECTION_VIEWS[section.type];
    return { id: section.id, node: view ? <Resolved section={section} view={view} fresh /> : null };
  });
  // Arrived from a linked section: select it (an unknown id selects nothing) and offer a way back.
  const selectId = typeof section === 'string' && draft.sections.some((s) => s.id === section) ? section : null;
  const backKey = typeof from === 'string' ? PAGE_KEYS.find((k) => PAGES[k].path === from) : null;
  const back = backKey ? { label: PAGES[backKey].label, href: editPathFor(backKey) } : null;
  // The collections each section type shows, for its "Manage items" lists.
  const manages = Object.fromEntries(Object.entries(SECTION_VIEWS).map(([type, v]) => [type, (v.needs ?? []).filter((n) => collections.get(n))]));
  return (
    <EditorShell
      key={`${key}:${selectId}`}
      initialSelectedId={selectId}
      back={back}
      manages={manages}
      editable={ENABLED}
      pageKey={key}
      initialSections={draft.sections}
      rev={draft.rev}
      canvas={canvas}
      hasUnpublished={draft.hasUnpublishedChanges}
      exitHref={PAGES[key].path}
    >
      <SiteFooter variant={FOOTERS[key] ?? 'base'} />
    </EditorShell>
  );
}
