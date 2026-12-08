import { Button } from '@/components/ui/Button/Button';
import { cn } from '@/utils/cn';
import { ColourDots } from './ColourDots';
import { Meter } from './Meter';
import { studioClasses as c } from './classes';
import { addLabel, meterRows } from './utils';

// The right half of the swatch card: name, specs, meters, colourways, uses and the add-to-kit button.
export function SwatchInfo({ swatch, colour, has, full, onColour, onToggle }) {
  return (
    <div>
      <span className={c.cat}>{swatch.category}</span>
      <h3 className={c.name} id="swName">
        {swatch.name}
      </h3>
      <dl className={c.specs}>
        <dt className={c.specTerm}>Composition</dt>
        <dd className={c.specValue}>{swatch.composition}</dd>
        <dt className={c.specTerm}>Weight</dt>
        <dd className={c.specValue}>{swatch.gsm}</dd>
        <dt className={c.specTerm}>Build</dt>
        <dd className={c.specValue}>{swatch.build}</dd>
      </dl>
      <div>
        {meterRows(swatch).map(([label, value]) => (
          <Meter key={label} label={label} value={value} />
        ))}
      </div>
      <div className={c.colours}>
        <p className={c.coloursLabel}>
          Colour · <b className={c.coloursName}>{swatch.colors[colour][0]}</b>
        </p>
        <ColourDots colours={swatch.colors} current={colour} onPick={onColour} />
      </div>
      <div className={c.uses}>
        {swatch.uses.map((use) => (
          <span key={use} className={c.use}>
            {use}
          </span>
        ))}
      </div>
      <Button className={cn(c.add, has && c.added)} onClick={onToggle} disabled={!has && full}>
        {addLabel(has, full)}
      </Button>
    </div>
  );
}
