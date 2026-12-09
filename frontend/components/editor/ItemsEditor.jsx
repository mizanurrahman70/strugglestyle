'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collections, validateProps } from '@strugglestyle/sections';
import { FieldList } from './fields/FieldList';
import { entryMatch, findField, focusField } from './focusField';
import { getEntryDraft, listEntries, publishEntry, saveEntryDraft } from './api';

const errorMap = (result) => (result.success ? {} : Object.fromEntries(result.errors.map((e) => [e.path, e.message])));

// "Manage items" for one collection (the steps of the order process, the categories, ...): a list of entries and a
// form for the chosen one. Saving an item publishes it, as items have no draft step of their own here.
function Collection({ name, click }) {
  const def = collections.get(name);
  const router = useRouter();
  const [list, setList] = useState(null);
  const [slug, setSlug] = useState(null);
  const [entry, setEntry] = useState(null); // { data, rev }
  const [state, setState] = useState({ busy: false, message: null });
  const [serverErrors, setServerErrors] = useState({});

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

  const open = async (next) => {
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

  const errors = entry ? { ...serverErrors, ...errorMap(validateProps(def, entry.data)) } : {};
  const save = async () => {
    setState({ busy: true, message: null });
    try {
      const saved = await saveEntryDraft(name, slug, entry.data, entry.rev);
      await publishEntry(name, slug);
      setEntry({ data: saved.data ?? entry.data, rev: saved.rev });
      setState({ busy: false, message: 'Saved and published' });
      router.refresh();
    } catch (e) {
      if (e.status === 422) setServerErrors(Object.fromEntries((e.details?.errors ?? []).map((x) => [x.path, x.message])));
      setState({ busy: false, message: e.message });
    }
  };

  return (
    <section data-items className="mt-6 border-t border-[#d8d2c4] pt-4">
      <h3 className="m-0 mb-2 text-[14px] font-semibold">{def.label}</h3>
      {!list ? <p className="text-[13px] text-muted">{state.message ?? 'Loading…'}</p> : (
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {list.map((item) => (
            <li key={item.slug}>
              <button
                type="button"
                onClick={() => open(item.slug)}
                className={`w-full rounded-md border px-3 py-2 text-left text-[13px] ${item.slug === slug ? 'border-green-700 bg-white' : 'border-[#d8d2c4] hover:bg-white'}`}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>
      )}
      {slug && (
        <div className="mt-4">
          {!entry ? <p className="text-[13px] text-muted">{state.message ?? 'Loading…'}</p> : (
            <>
              <FieldList fields={def.fields} value={entry.data} onChange={(data) => setEntry({ ...entry, data })} path={[]} errors={errors} />
              <button
                type="button"
                disabled={state.busy || Object.keys(errors).length > 0}
                onClick={save}
                className="rounded-md bg-green-800 px-4 py-2 text-[14px] font-medium text-white disabled:opacity-40"
              >
                {state.busy ? 'Saving…' : 'Save item'}
              </button>
              {state.message && <span className="ml-3 text-[13px] text-muted" role="status">{state.message}</span>}
            </>
          )}
        </div>
      )}
    </section>
  );
}

export function ItemsEditor({ names, click }) {
  return names.map((name) => <Collection key={name} name={name} click={click} />);
}
