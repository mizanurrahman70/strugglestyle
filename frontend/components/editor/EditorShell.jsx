'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { editPathFor, isProductPageKey, pageKeyForPath, pageOf, registry, validateProps } from '@strugglestyle/sections';
import { openPath } from './fieldPaths';
import { clickedText, focusField } from './focusField';
import { discardDraft, publishPage } from './api';
import { EditableSection } from './EditableSection';
import { EditPill } from './EditPill';
import { FooterPanel } from './FooterPanel';
import { SidePanel } from './SidePanel';
import { Toolbar } from './Toolbar';
import { useAutosave } from './useAutosave';
import { useHistory } from './useHistory';

// Errors for the selected section's props, keyed by field path. Linked sections have no props of their own.
function errorsFor(section, serverErrors, index) {
  if (!section || section.link) return {};
  const result = validateProps(registry.get(section.type), section.props);
  const own = result.success ? {} : Object.fromEntries(result.errors.map((e) => [e.path, e.message]));
  const prefix = `sections[${index}].props`;
  const fromServer = Object.fromEntries(
    Object.entries(serverErrors).filter(([p]) => p.startsWith(prefix)).map(([p, m]) => [p.slice(prefix.length).replace(/^\./, ''), m]),
  );
  return { ...fromServer, ...own };
}

const isValid = (sections) => sections.every((s) => s.link || validateProps(registry.get(s.type), s.props).success);

// Product pages: the canvas already starts below the toolbar and the header, so the builder drops the header margin it
// has on the site, and its sticky style bar and showcase stop below the toolbar (56px) as well as the header.
const PRODUCT_CSS =
  '[data-section-id] [data-pdp-top]{margin-top:0!important}' +
  '@media (min-width:761px){[data-section-id] nav[data-pdp-top]{top:calc(56px + var(--hdr))!important}' +
  '[data-section-id] #show{top:calc(56px + var(--hdr))!important}[data-section-id] #show[data-bar]{top:calc(56px + var(--hdr) + 60px)!important}}';

// The editor: the page drawn on the server (`canvas`, one node per section) with a panel for the selected section.
// Edits go through a history (undo and redo), are checked with the registry, and autosave to the draft.
export function EditorShell({ pageKey, initialSections, rev, canvas, hasUnpublished, exitHref, initialSelectedId = null, initialStory = null, headerNode = null, back = null, isSettings = false, manages = {}, editable = [], children }) {
  const router = useRouter();
  const history = useHistory(initialSections);
  const sections = history.value;
  const [selectedId, setSelectedId] = useState(initialSelectedId);
  const [preview, setPreview] = useState(false);
  const [site, setSite] = useState(null); // 'siteHeader' | 'siteFooter': that part of the site is open in the panel (its content is the settings page's)
  const [siteEdited, setSiteEdited] = useState(false);
  const footerOpen = site !== null;
  const [click, setClick] = useState({ text: '', n: 0 }); // the text last clicked on the canvas
  // A notice (Publishing…, Published) belongs to the content it was shown for: the next edit clears it.
  const [noticeFor, setNoticeFor] = useState({ text: null, sections: null });
  const [publishedSections, setPublishedSections] = useState(hasUnpublished ? null : initialSections);
  const valid = useMemo(() => isValid(sections), [sections]);
  const autosave = useAutosave({ pageKey, sections, valid, initialRev: rev });

  const index = sections.findIndex((s) => s.id === selectedId);
  const selected = sections[index] ?? null;
  const errors = useMemo(() => errorsFor(selected, autosave.serverErrors, index), [selected, autosave.serverErrors, index]);
  const nodeById = useMemo(() => Object.fromEntries(canvas.map((c) => [c.id, c.node])), [canvas]);

  const notice = noticeFor.sections === sections ? noticeFor.text : null;
  const setNotice = (text) => setNoticeFor({ text, sections });
  const setProps = (props) => history.set(sections.map((s) => (s.id === selectedId ? { ...s, props } : s)));

  // On arrival from a linked section, bring the selected section into view.
  useEffect(() => {
    if (initialSelectedId) document.querySelector(`[data-section-id="${initialSelectedId}"]`)?.scrollIntoView({ block: 'start' });
  }, [initialSelectedId]);

  // Every page with a public path, and every product page (products added under "Product categories" included).
  const canEdit = (key) => editable.includes(key) || isProductPageKey(key);

  // A linked section is edited on its source page: save here first, then go straight there.
  const select = async (id, clicked, fieldPath = null) => {
    const section = sections.find((s) => s.id === id);
    if (section?.link) {
      if (!(await autosave.flush())) return;
      const from = pageKey === 'home' ? '/' : pageOf(pageKey).path;
      const target = editPathFor(section.link.page);
      if (target) {
        router.push(`${target}?section=${encodeURIComponent(section.link.sectionId)}&from=${encodeURIComponent(from)}`);
        return;
      }
    }
    // Latest news is the News page's content: a click anywhere on it goes to that page's editor (with the story open if one was clicked).
    if (section?.type === 'latestNews' && canEdit('news')) {
      const story = clicked?.closest?.('a[href^="/news/"]')?.getAttribute('href')?.split('/').filter(Boolean)[1];
      if (!(await autosave.flush())) return;
      const from = pageKey === 'home' ? '/' : pageOf(pageKey).path;
      router.push(`${editPathFor('news')}?type=newsGrid${story ? `&story=${encodeURIComponent(story)}` : ''}&from=${encodeURIComponent(from)}`);
      return;
    }
    setSite(null);
    setSelectedId(id);
    // A page element that names its field opens that field, through any lists it sits in.
    if (fieldPath) {
      openPath(fieldPath);
      return;
    }
    const text = clickedText(clicked);
    setClick((c) => ({ text, n: c.n + 1 }));
    if (text) focusField(text, { outside: true });
  };

  // Navigating with the site header or footer stays in edit mode: an internal link to an editable page opens
  // that page's editor (saving this one first).
  const flushRef = useRef(autosave.flush);
  useEffect(() => {
    flushRef.current = autosave.flush;
  });
  useEffect(() => {
    const onClick = async (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || a.target === '_blank' || a.closest('[data-section-id]') || a.closest('[data-editor-chrome]')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname.startsWith('/edit')) return;
      const path = url.pathname.replace(/\/$/, '') || '/';
      const key = pageKeyForPath(path);
      if (!key || !canEdit(key)) return;
      e.preventDefault();
      e.stopPropagation(); // keep next/link from also navigating to the public page
      if (await flushRef.current()) router.push(editPathFor(key));
    };
    // The panel asks to open another page's editor (a product category's page): save this one first.
    const onGo = async (e) => {
      if (canEdit(e.detail) && (await flushRef.current())) router.push(editPathFor(e.detail));
    };
    // Capture phase: next/link has already called preventDefault by the time a bubbling listener runs.
    document.addEventListener('click', onClick, true);
    window.addEventListener('editor:go', onGo);
    return () => [document.removeEventListener('click', onClick, true), window.removeEventListener('editor:go', onGo)];
    // eslint-disable-next-line react-hooks/exhaustive-deps -- canEdit only reads `editable`
  }, [editable, router]);

  // The site footer is edited in place, in its own panel (its content belongs to the settings page).
  const openSite = (type, clicked) => {
    setSelectedId(null);
    setClick((c) => ({ text: clickedText(clicked), n: c.n + 1 }));
    setSite(type);
  };

  const publish = async () => {
    setNotice('publishing');
    try {
      if (!(await autosave.flush())) return setNotice(null);
      await publishPage(pageKey);
      if (siteEdited) {
        await publishPage('settings');
        setSiteEdited(false);
      }
      setPublishedSections(sections);
      setNotice('published');
    } catch (error) {
      setNotice(null);
      window.alert(`Could not publish: ${error.message}`);
    }
  };

  const discard = async () => {
    if (!window.confirm('Throw away all unpublished changes to this page?')) return;
    try {
      await discardDraft(pageKey);
      window.location.reload();
    } catch (error) {
      window.alert(`Could not discard: ${error.message}`);
    }
  };

  return (
    <>
      {/* The site header is fixed to the viewport: move it below the toolbar and stop it at the side panel. */}
      <style>{`${preview ? '' : '[data-selected] [class*="animation:mq_"]{animation:none!important;transform:none!important}'}${isSettings || headerNode ? 'body>#hdr{display:none!important}' : ''}#hdr{top:56px!important;right:${(selected || footerOpen) && !preview ? 380 : 0}px!important;left:0!important}${PRODUCT_CSS}`}</style>
      {headerNode && !isSettings && (
        <div
          data-editor-header
          onClickCapture={(e) => {
            // The menu links keep taking you to that page's editor; the Edit button opens the header's panel.
            if (preview || !e.target.closest?.('[data-editor-edit]')) return;
            e.preventDefault();
            e.stopPropagation();
            openSite('siteHeader', null);
          }}
        >
          {headerNode}
          {!preview && <EditPill label="header" className="fixed top-[calc(56px+42px-20px)] left-3 z-[60]" />}
        </div>
      )}
      <Toolbar
        status={notice ?? autosave.status}
        hasChanges={sections !== publishedSections || siteEdited}
        canUndo={history.canUndo}
        canRedo={history.canRedo}
        onUndo={history.undo}
        onRedo={history.redo}
        onPublish={publish}
        onDiscard={discard}
        exitHref={exitHref}
        back={back}
        preview={preview}
        onTogglePreview={() => setPreview((p) => !p)}
      />
      <div className={`${isSettings ? 'pt-14' : 'pt-[calc(56px+var(--hdr,85px))]'} ${(selected || footerOpen) && !preview ? 'mr-[380px]' : ''}`}>
        <main data-headings="500">
          {sections.map((section) => (
            <EditableSection
              key={section.id}
              id={section.id}
              label={registry.get(section.type)?.label ?? section.type}
              badge={section.link ? `From ${pageOf(section.link.page)?.label ?? section.link.page}` : null}
              hidden={section.hidden}
              selected={!preview && section.id === selectedId}
              preview={preview}
              pillClass={isSettings ? 'absolute bottom-0 left-1/2 z-[70] -translate-x-1/2 translate-y-1/2' : undefined}
              onSelect={select}
            >
              {nodeById[section.id]}
            </EditableSection>
          ))}
        </main>
        {children && (
          <div
            className="relative"
            onClickCapture={(e) => {
              if (preview || isSettings) return;
              e.preventDefault();
              e.stopPropagation();
              openSite('siteFooter', e.target.closest?.('[data-editor-edit]') ? null : e.target);
            }}
          >
            {!preview && !isSettings && <EditPill label="footer" className="absolute bottom-3 left-1/2 z-[70] -translate-x-1/2" />}
            {children}
          </div>
        )}
      </div>
      {!preview && footerOpen && !isSettings && <FooterPanel key={site} type={site} click={click} onClose={() => setSite(null)} onEdited={() => setSiteEdited(true)} />}
      {!preview && !footerOpen && <SidePanel
        section={selected}
        errors={errors}
        click={click}
        openSlug={initialStory}
        collectionNames={selected ? manages[selected.type] ?? [] : []}
        onChange={setProps}
        onClose={() => setSelectedId(null)}
        source={selected?.link ? { label: pageOf(selected.link.page)?.label ?? selected.link.page, href: pageOf(selected.link.page)?.path } : null}
      />}
    </>
  );
}
