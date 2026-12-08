'use client';

import { KitTray } from './KitTray';
import { PinkedDefs } from './PinkedDefs';
import { SwatchCard } from './SwatchCard';
import { SwatchPicker } from './SwatchPicker';
import { studioClasses as c } from './classes';
import { useSwatchStudio } from './useSwatchStudio';

// "Feel the fabric before you sample": pick a fabric and colourway, inspect it, and build a free swatch
// kit (kept in localStorage `ss-kit`). Hidden on the live site, exactly as in legacy (`hidden`); this is
// the whole widget so it works the moment `hidden` is removed. The sample specs are in data/swatches.js.
export function SwatchStudio({ swatches, intro }) {
  const studio = useSwatchStudio(swatches);
  return (
    <section className={c.section} id="fabrics" hidden>
      <PinkedDefs />
      <div className={c.grid}>
        <div className={c.head}>
          <h2 className={c.title}>{intro.title}</h2>
          <p className={c.lead}>{intro.lead}</p>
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
      <p className={c.note}>{intro.note}</p>
    </section>
  );
}
