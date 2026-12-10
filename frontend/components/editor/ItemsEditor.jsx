'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collections, defaultEntry, productPageKey, slugify, validateProps } from '@strugglestyle/sections';
import { Dialog } from './Dialog';
import { FieldList } from './fields/FieldList';
import { entryMatch, findField, focusField } from './focusField';
import { announceOpen, useEditorSelect } from './sync';
import { createEntry, deleteEntry, getEntryDraft, listEntries, publishEntry, saveEntryDraft } from './api';

const STALE = 'Saved. The public site could not be refreshed yet and may take a few minutes to show it.';
const errorMap = (result) => (result.success ? {} : Object.fromEntries(result.errors.map((e) => [e.path, e.message])));

// "Manage items" for one collection (the steps of the order process, the categories, ...): a list of entries and a
// form for the chosen one. Saving an item publishes it, as items have no draft step of their own here.
function Collection({ name, click, openSlug }) {
  const def = collections.get(name);
  const router = useRouter();
  const [list, setList] = useState(null);
  const [slug, setSlug] = useState(null);
  const [entry, setEntry] = useState(null); // { data, rev }
  const [state, setState] = useState({ busy: false, message: null });
  const [serverErrors, setServerErrors] = useState({});
  const [ask, setAsk] = useState(null); // 'add' | 'remove': the dialog that is open

  useEffect(() => {
    let live = true;
    listEntries(name).then((r) => live && setList(r.entries)).catch((e) => live && setState({ busy: false, message: e.message }));
    return () => { live = false; };
  }, [name]);

  // A click on the page that no field of the section itself holds: open the item that holds that text.
  useEffect(() => {
    if (!click.text || !list) return undefined;
    let live = true;
    (async () => {
      await new Promise((r) => setTimeout(r, 150));
      if (!live || findField(click.text, { outside: true })) return;
      const drafts = await Promise.all(list.slice(0, 40).map((item) => getEntryDraft(name, item.slug).catch(() => null)));
      let best = null;
      drafts.forEach((d) => {
        const score = d ? entryMatch(d.data, click.text) : 0;
        if (score > (best?.score ?? 0)) best = { score, d };
      });
      if (!live || !best) return;
      setSlug(best.d.slug);
      setServerErrors({});
      setState({ busy: false, message: null });
      setEntry({ data: best.d.data, rev: best.d.rev });
      focusField(click.text, { tries: 12 });
    })();
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only a new click should start a search
  }, [click.n, list]);

  const BTN = 'rounded-md border border-[#d8d2c4] px-3 py-1.5 text-[13px] hover:bg-white disabled:opacity-40';
  // Adding to a collection with a locked slug (the categories) asks for a name first: the slug, which is the
  // product page's address, is made from it once and never changes.
  const add = async (title) => {
    const itemField = def.fields[def.itemLabel];
    const body = def.slug.locked ? { data: { ...defaultEntry(def), [def.itemLabel]: title.slice(0, itemField.max ?? 300) } } : {};
    setAsk(null);
    setState({ busy: true, message: null });
    try {
      const made = await createEntry(name, body);
      const out = await publishEntry(name, made.slug);
      setList((await listEntries(name)).entries);
      router.refresh();
      setState({ busy: false, message: null });
      await open(made.slug);
      if (out.revalidated === false) setState({ busy: false, message: STALE });
    } catch (e) {
      setState({ busy: false, message: e.message });
    }
  };
  const remove = async () => {
    setAsk(null);
    setState({ busy: true, message: null });
    try {
      await deleteEntry(name, slug);
      setList((await listEntries(name)).entries);
      setSlug(null);
      setEntry(null);
      router.refresh();
      setState({ busy: false, message: null });
    } catch (e) {
      setState({ busy: false, message: e.message });
    }
  };

  const open = async (next) => {
    announceOpen(name, null, { slug: next });
    setEdits(0);
    setSlug(next);
    setEntry(null);
    setServerErrors({});
    setState({ busy: false, message: null });
    try {
      const draft = await getEntryDraft(name, next);
      setEntry({ data: draft.data, rev: draft.rev });
    } catch (e) {
      setState({ busy: false, message: e.message });
    }
  };

  // Arrived from a story on another page (the home page's Latest news): open that story's form.
  useEffect(() => {
    if (openSlug && list?.some((i) => i.slug === openSlug)) open(openSlug);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the list arrives
  }, [openSlug, list]);

  // The page's own controls (flow chart, stage list) chose a step: open it here.
  useEditorSelect(name, null, ({ slug: picked }) => picked && picked !== slug && open(picked));

  const errors = entry ? { ...serverErrors, ...errorMap(validateProps(def, entry.data)) } : {};
  const save = async () => {
    setState({ busy: true, message: null });
    try {
      const saved = await saveEntryDraft(name, slug, entry.data, entry.rev);
      const out = await publishEntry(name, slug);
      setEntry({ data: saved.data ?? entry.data, rev: saved.rev });
      setState({ busy: false, message: out.revalidated === false ? STALE : 'Saved and published' });
      router.refresh();
    } catch (e) {
      if (e.status === 422) setServerErrors(Object.fromEntries((e.details?.errors ?? []).map((x) => [x.path, x.message])));
      setState({ busy: false, message: e.message });
    }
  };

  // Live preview: a moment after typing stops, a valid item is saved and published so the page on the left
  // shows it. `edits` counts changes made in the panel; loading an item does not count.
  const [edits, setEdits] = useState(0);
  const latest = useRef({});
  useEffect(() => {
    latest.current = { entry, slug, errors, busy: state.busy };
  });
  useEffect(() => {
    if (!edits) return undefined;
    const timer = setTimeout(async () => {
      const { entry: e, slug: s, errors: errs } = latest.current;
      if (!e || !s || Object.keys(errs).length) return;
      try {
        const saved = await saveEntryDraft(name, s, e.data, e.rev);
        const out = await publishEntry(name, s);
        // Only the revision moves on: the text in the form is whatever has been typed since.
        setEntry((cur) => (cur && slug === s ? { ...cur, rev: saved.rev } : cur));
        setState({ busy: false, message: out.revalidated === false ? STALE : 'Saved and published' });
        router.refresh();
      } catch (err) {
        if (err.status === 422) setServerErrors(Object.fromEntries((err.details?.errors ?? []).map((x) => [x.path, x.message])));
        setState({ busy: false, message: err.message });
      }
    }, 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only a new edit should restart the timer
  }, [edits]);

  const form = (
      <div className="mt-2 mb-1 rounded-md border border-[#d8d2c4] bg-white/60 p-3">
          {!entry ? <p className="text-[13px] text-muted">{state.message ?? 'Loading…'}</p> : (
            <>
              <FieldList fields={def.fields} value={entry.data} onChange={(data) => { setEntry({ ...entry, data }); setEdits((n) => n + 1); }} path={[]} errors={errors} />
              <button
                type="button"
                disabled={state.busy || Object.keys(errors).length > 0}
                onClick={save}
                className="rounded-md bg-green-800 px-4 py-2 text-[14px] font-medium text-white disabled:opacity-40"
              >
                {state.busy ? 'Saving…' : 'Save item'}
              </button>
              {state.message && <span className="ml-3 text-[13px] text-muted" role="status">{state.message}</span>}
              {name === 'categories' && (
                <button
                  type="button"
                  className={`${BTN} mt-3 block`}
                  onClick={() => window.dispatchEvent(new CustomEvent('editor:go', { detail: productPageKey(slug) }))}
                >
                  Edit its product page →
                </button>
              )}
            </>
          )}
        </div>
  );

  return (
    <section data-items className="mt-6 border-t border-[#d8d2c4] pt-4">
      <h3 className="m-0 mb-2 text-[14px] font-semibold">{def.label}</h3>
      {!list ? <p className="text-[13px] text-muted">{state.message ?? 'Loading…'}</p> : (
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {list.map((item) => (
            <li key={item.slug}>
              <button
                type="button"
                aria-expanded={item.slug === slug}
                onClick={() => (item.slug === slug ? setSlug(null) : open(item.slug))}
                className={`w-full rounded-md border px-3 py-2 text-left text-[13px] ${item.slug === slug ? 'border-green-700 bg-white' : 'border-[#d8d2c4] hover:bg-white'}`}
              >
                {item.title}
              </button>
              {item.slug === slug && form}
            </li>
          ))}
        </ul>
      )}
      {list && (def.canCreate || def.canDelete) && (
        <div className="mt-2 flex gap-2">
          {def.canCreate && <button type="button" className={BTN} disabled={state.busy} onClick={() => (def.slug.locked ? setAsk('add') : add(''))}>+ Add</button>}
          {def.canDelete && slug && (
            <button type="button" className={BTN} disabled={state.busy || list.length <= def.min} onClick={() => setAsk('remove')}>Remove selected</button>
          )}
        </div>
      )}
      {ask === 'add' && (
        <Dialog
          title={`Add to ${def.label}`}
          message="Its card appears in the slider and its product page is created from the example."
          field={{
            label: 'Name',
            placeholder: 'For example Swimwear',
            max: def.fields[def.itemLabel].max,
            validate: (v) => (v && !slugify(v) ? 'Use letters or digits' : list?.some((i) => i.slug === slugify(v)) ? 'A product with this name exists' : null),
            hint: (v) => (v ? `Page address: /products/${slugify(v)} (cannot be changed later)` : ''),
          }}
          confirmLabel="Add"
          onConfirm={add}
          onCancel={() => setAsk(null)}
        />
      )}
      {ask === 'remove' && (
        <Dialog
          title={`Remove "${list.find((i) => i.slug === slug)?.title ?? slug}"?`}
          message={name === 'categories' ? 'Its card and its product page are removed from the site. This cannot be undone.' : 'It is removed from the site. This cannot be undone.'}
          confirmLabel="Remove"
          danger
          onConfirm={remove}
          onCancel={() => setAsk(null)}
        />
      )}
      {!entry && state.message && list && <p className="mt-2 text-[13px] text-red-600" role="alert">{state.message}</p>}
    </section>
  );
}

export function ItemsEditor({ names, click, openSlug }) {
  return names.map((name) => <Collection key={name} name={name} click={click} openSlug={name === 'news' ? openSlug : null} />);
}
