'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BuilderFields, BuilderText } from './BuilderText';
import { LookBuilder } from './LookBuilder';
import { StyleBar } from './StyleBar/StyleBar';
import { STYLE_REPEAT } from './StyleBar/utils';

// The look builder (client root): the collection tabs on top, then the showcase on the left and the panel with the
// calculator on the right. `tabs` are { id, label, thumb, catalogue, style }:
//   - CMS page: every tab has its own catalogue (garments, fabrics, prices, pictures), so choosing a tab swaps the
//     whole builder below; it starts again on that tab's first look.
//   - Local data: the tabs share one catalogue and only put their `style` (a top and a bottom) on the avatar, which
//     turns to the new outfit as before.
// `text` is the wording. `styleRepeat` shows each tab that many times (the legacy placeholder repeats them; the CMS
// page shows each once, as the editor lists them).
// In the editor the tabs and the builder stay live (data-editor-live), and a tab chosen on the page opens that
// collection in the side panel (and the other way round).
export function ProductBuilder({ tabs, text, styleRepeat = STYLE_REPEAT }) {
  const [active, setActive] = useState(0);
  const tab = tabs[Math.min(active, tabs.length - 1)];
  const shared = tabs.every((t) => t.catalogue === tabs[0].catalogue);
  // Field links (data-field) only in the editor, and only when each tab is a collection of the section.
  const editing = usePathname().startsWith('/edit');
  const linked = !shared && editing;
  return (
    <BuilderText.Provider value={text}>
      <StyleBar
        styles={tabs}
        repeat={styleRepeat}
        linked={linked}
        onPick={(picked) => setActive(Math.max(0, tabs.indexOf(picked)))}
      />
      <BuilderFields.Provider value={linked ? `collections[${tabs.indexOf(tab)}]` : null}>
        <LookBuilder key={shared ? 'shared' : tab.id} cat={tab.catalogue} style={tab.style} />
      </BuilderFields.Provider>
    </BuilderText.Provider>
  );
}
