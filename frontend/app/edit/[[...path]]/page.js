import { notFound, redirect } from 'next/navigation';
import { PAGES, PAGE_KEYS, collections, defaultProps, editPathFor, isProductPageKey, pageKeyForPath, pageOf, registry } from '@strugglestyle/sections';
import { EditorShell } from '@/components/editor/EditorShell';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { HeaderShell } from '@/components/layout/Header/HeaderShell';
import { Resolved } from '@/components/sections/Resolved';
import { SECTION_VIEWS } from '@/components/sections/registry';
import { adminFetch } from '@/services/cms/admin';
import { cmsUrl } from '@/services/cms/api';
import { getSiteSettings } from '@/services/settings';
import { applySiteContent } from '@/services/settings/siteContent';

// The inline editor (spec: inline-page-editor). Always drawn fresh from the draft, never cached, never indexed.
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Edit page', robots: { index: false, follow: false, nocache: true } };

// Every page with a public path opens in the editor, so the header and footer links never drop out of edit mode.
// Product pages added under "Product categories" open too (the CMS answers 404 for a product that does not exist).
const ENABLED = PAGE_KEYS.filter((k) => PAGES[k].path !== null);

// The footer each page has on the site.
const FOOTERS = { home: 'home', about: 'doc', sustainability: 'doc', products: 'doc' };
const footerFor = (key) => (isProductPageKey(key) ? 'product' : (FOOTERS[key] ?? 'base'));

// The header and footer wording lives on the "settings" page, which has no public path: it opens at /edit/settings.
const SETTINGS_SECTIONS = ['siteHeader', 'siteFooter'];
const SETTINGS_IDS = { siteHeader: 'header', siteFooter: 'footer' };

const keyFor = (segments = []) => (segments.length === 1 && segments[0] === 'settings' ? 'settings' : pageKeyForPath(`/${segments.join('/')}`));

async function loadDraft(key) {
  const res = await adminFetch(`/pages/${key}/draft`);
  if (res.status === 401) redirect('/login'); // the session ended since proxy.js checked it
  if (res.status === 404 && isProductPageKey(key)) notFound(); // no such product category
  if (!res.ok) throw new Error(`The draft of "${key}" could not be loaded (${res.status}). Is the API running?`);
  return res.json();
}

// The first time the header and footer are edited, their sections are created from the current wording.
async function ensureSettingsDraft(draft) {
  if (draft.sections.length > 0) return draft;
  const sections = SETTINGS_SECTIONS.map((type) => ({ id: SETTINGS_IDS[type], type, v: registry.get(type).version, hidden: false, props: defaultProps(registry.get(type)) }));
  const res = await adminFetch('/pages/settings/draft', {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ sections, baseRev: draft.rev }),
  });
  if (!res.ok) throw new Error(`The header and footer could not be set up (${res.status}).`);
  return loadDraft('settings');
}

// Sections saved before a field existed get its default, so the form shows what the site shows.
const withNewFields = (draft) => ({
  ...draft,
  sections: draft.sections.map((s) => (registry.get(s.type) ? { ...s, props: { ...defaultProps(registry.get(s.type)), ...s.props } } : s)),
});

export default async function EditPage({ params, searchParams }) {
  const { path } = await params;
  const { section, from, story, type } = await searchParams;
  const key = keyFor(path);
  if (!key || !(ENABLED.includes(key) || isProductPageKey(key) || key === 'settings') || !cmsUrl()) notFound();
  const draft = key === 'settings' ? withNewFields(await ensureSettingsDraft(await loadDraft(key))) : await loadDraft(key);
  // Linked sections are drawn from their source's draft content (resolvedSections); the editor edits the stored sections.
  const canvas = draft.resolvedSections.map((section) => {
    const view = SECTION_VIEWS[section.type];
    return { id: section.id, node: view ? <Resolved section={section} view={view} fresh /> : null };
  });
  // Arrived from a linked section: select it (an unknown id selects nothing) and offer a way back.
  const storySlug = typeof story === 'string' ? story : null;
  const selectId = typeof section === 'string' && draft.sections.some((s) => s.id === section)
    ? section
    : typeof type === 'string' ? draft.sections.find((s) => s.type === type)?.id ?? null : null;
  const backKey = typeof from === 'string' ? pageKeyForPath(from) : null;
  const back = backKey ? { label: pageOf(backKey).label, href: editPathFor(backKey) } : null;
  // The collections each section type shows, for its "Manage items" lists.
  const manages = Object.fromEntries(Object.entries(SECTION_VIEWS).map(([type, v]) => [type, (v.needs ?? []).filter((n) => collections.get(n))]));
  // The footer on every page shows the settings page's draft, so edits made in the footer panel appear straight away.
  const footerSettings = key === 'settings' ? undefined : applySiteContent(await getSiteSettings(), (await loadDraft('settings').catch(() => ({ sections: [] }))).sections);
  return (
    <EditorShell
      key={`${key}:${selectId}:${storySlug}`}
      initialSelectedId={selectId}
      initialStory={storySlug}
      headerNode={footerSettings ? <HeaderShell settings={footerSettings} /> : null}
      back={back}
      manages={manages}
      editable={ENABLED}
      pageKey={key}
      initialSections={draft.sections}
      rev={draft.rev}
      canvas={canvas}
      hasUnpublished={draft.hasUnpublishedChanges}
      exitHref={pageOf(key).path ?? (typeof from === 'string' && from.startsWith('/') ? from : '/')}
      isSettings={key === 'settings'}
    >
      {key !== 'settings' && <SiteFooter variant={footerFor(key)} settings={footerSettings} />}
    </EditorShell>
  );
}
