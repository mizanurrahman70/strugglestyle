import { Button } from '@/components/ui/Button/Button';
import { cn } from '@/utils/cn';
import { ColourDots } from './ColourDots';
import { Meter } from './Meter';
import { addLabel, meterRows } from './utils';

// The right half of the swatch card: name, specs, meters, colourways, uses and the add-to-kit button.
// Pinked edge plus a soft sheen over the weave.
export function SwatchInfo({ swatch, colour, has, full, onColour, onToggle }) {
  return (
    <div>
      <span className="text-[12px] font-semibold tracking-[.08em] text-green-600 uppercase">{swatch.category}</span>
      <h3 className="mt-1 mb-[14px] text-[23px]" id="swName">
        {swatch.name}
      </h3>
      <dl className="mb-4 grid grid-cols-[auto_1fr] gap-x-[14px] gap-y-[6px] text-[13.5px]">
        <dt className="text-muted">Composition</dt>
        <dd className="font-medium">{swatch.composition}</dd>
        <dt className="text-muted">Weight</dt>
        <dd className="font-medium">{swatch.gsm}</dd>
        <dt className="text-muted">Build</dt>
        <dd className="font-medium">{swatch.build}</dd>
      </dl>
      <div>
        {meterRows(swatch).map(([label, value]) => (
          <Meter key={label} label={label} value={value} />
        ))}
      </div>
      <div className="mt-[18px] mb-4">
        <p className="mb-[10px] text-[13px] text-muted">
          Colour · <b className="font-semibold text-text">{swatch.colors[colour][0]}</b>
        </p>
        <ColourDots colours={swatch.colors} current={colour} onPick={onColour} />
      </div>
      <div className="mb-5 flex flex-wrap gap-[6px]">
        {swatch.uses.map((use) => (
          <span
            key={use}
            className="inline-flex h-7 items-center rounded-[999px] bg-green-100 px-3 text-[12.5px] font-semibold text-green-700"
          >
            {use}
          </span>
        ))}
      </div>
      <Button
        className={cn(
          'w-full disabled:cursor-not-allowed disabled:opacity-50',
          has && 'bg-green-100! bg-none! text-green-800! shadow-none!',
        )}
        onClick={onToggle}
        disabled={!has && full}
      >
        {addLabel(has, full)}
      </Button>
    </div>
  );
}
