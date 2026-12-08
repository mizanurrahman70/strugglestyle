'use client';

import { KitTray } from './KitTray';
import { PinkedDefs } from './PinkedDefs';
import { SwatchCard } from './SwatchCard';
import { SwatchPicker } from './SwatchPicker';
import { useSwatchStudio } from './useSwatchStudio';

// "Feel the fabric before you sample": pick a fabric and colourway, inspect it, and build a free swatch
// kit (kept in localStorage `ss-kit`). Hidden on the live site, exactly as in legacy (`hidden`); this is
// the whole widget so it works the moment `hidden` is removed. The sample specs are in data/swatches.js.
// Swatch studio classes (legacy "4b. Swatch studio"). Every swatch element reads `--c` (colour while the
// photo loads) and `--img` (the photo) from its style. Runtime state is a data attribute: `data-on`
// (meter bar), `data-zoom` (loupe), `aria-pressed` (picker and colour dots).
// Pinked edge plus a soft sheen over the weave.
export function SwatchStudio({ swatches, intro }) {
  const studio = useSwatchStudio(swatches);
  return (
    <section className="bg-soft" id="fabrics" hidden>
      <PinkedDefs />
      <div
        className={
          "wrap grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] grid-rows-[auto_auto_1fr] gap-x-[72px] [grid-template-areas:'head_stage'_'picker_stage'_'kit_stage'] lt-1180:grid-cols-[minmax(0,1fr)] lt-1180:[grid-template-areas:'head'_'picker'_'stage'_'kit']"
        }
      >
        <div className="rv [grid-area:head]">
          <h2 className="mb-4">{intro.title}</h2>
          <p className="lead mb-8">{intro.lead}</p>
        </div>
        <SwatchPicker
          swatches={swatches}
          selected={studio.selected}
          picked={studio.picked}
          onSelect={studio.selectSwatch}
        />
        <KitTray swatches={swatches} studio={studio} />
        <SwatchCard swatches={swatches} studio={studio} />
      </div>
      <p className="wrap mt-10! text-[13px] text-muted">{intro.note}</p>
    </section>
  );
}
