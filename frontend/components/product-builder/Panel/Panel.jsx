import { useBuilderText, useFieldPaths } from '../BuilderText';
import { colourSummary, fabricOf, lookCode, lookName, worn } from '../utils';
import { ColourRows } from './ColourRows';
import { Crumbs } from './Crumbs';
import { FabricPicker } from './FabricPicker';
import { GarmentPicker } from './GarmentPicker';
import { LookTitle } from './LookTitle';
import { OptionGroup } from './OptionGroup';

// The right-hand panel: breadcrumbs, the look's name and code, the garment, fabric and colour pickers, and the
// price calculator passed in as `children`.
// Product panel classes (legacy woven.html: .panel, .crumbs, .opt, .fabrics, .garments, .colour-rows).
export function Panel({ cat, state, actions, children }) {
  const { sel } = state;
  const fabric = fabricOf(cat, sel);
  const t = useBuilderText();
  const { wording } = useFieldPaths();
  return (
    <section
      className="pt-8 pr-[clamp(24px,4vw,64px)] pb-12 pl-[clamp(24px,4vw,64px)] lt-760:px-4 lt-760:pt-5 lt-760:pb-10"
      aria-labelledby="lookName"
    >
      <Crumbs name={cat.name} />
      <LookTitle name={lookName(cat, sel)} code={lookCode(cat, sel)} />
      <OptionGroup
        title={t.garments}
        titleAttr={wording('garments')}
        value={worn(cat, sel)
          .map((g) => g.label)
          .join(' + ')}
      >
        <GarmentPicker cat={cat} sel={sel} onPick={actions.pickGarment} />
      </OptionGroup>
      <OptionGroup title={t.fabric} titleAttr={wording('fabric')} value={`${fabric.label} · ${fabric.gsm}`}>
        <FabricPicker cat={cat} sel={sel} onPick={actions.pickFabric} />
      </OptionGroup>
      <OptionGroup title={t.colours} titleAttr={wording('colours')} value={colourSummary(cat, sel)}>
        <ColourRows cat={cat} sel={sel} onPick={actions.pickColour} />
      </OptionGroup>
      {children}
    </section>
  );
}
