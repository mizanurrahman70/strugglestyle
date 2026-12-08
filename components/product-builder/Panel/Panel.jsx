import { colourSummary, fabricOf, lookCode, lookName, worn } from '../utils';
import { ColourRows } from './ColourRows';
import { Crumbs } from './Crumbs';
import { FabricPicker } from './FabricPicker';
import { GarmentPicker } from './GarmentPicker';
import { LookTitle } from './LookTitle';
import { OptionGroup } from './OptionGroup';
import { panelClasses as c } from './classes';

// The right-hand panel: breadcrumbs, the look's name and code, the garment, fabric and colour pickers, and the
// price calculator passed in as `children`.
export function Panel({ cat, state, actions, children }) {
  const { sel } = state;
  const fabric = fabricOf(cat, sel);
  return (
    <section className={c.panel} aria-labelledby="lookName">
      <Crumbs name={cat.name} />
      <LookTitle name={lookName(cat, sel)} code={lookCode(cat, sel)} />
      <OptionGroup
        title="Garments"
        value={worn(cat, sel)
          .map((g) => g.label)
          .join(' + ')}
      >
        <GarmentPicker cat={cat} sel={sel} onPick={actions.pickGarment} />
      </OptionGroup>
      <OptionGroup title="Fabric" value={`${fabric.label} · ${fabric.gsm}`}>
        <FabricPicker cat={cat} sel={sel} onPick={actions.pickFabric} />
      </OptionGroup>
      <OptionGroup title="Colours" value={colourSummary(cat, sel)}>
        <ColourRows cat={cat} sel={sel} onPick={actions.pickColour} />
      </OptionGroup>
      {children}
    </section>
  );
}
