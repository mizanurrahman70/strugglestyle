import { SwatchButton } from './SwatchButton';
import { colourOf, fabricOf } from './utils';

// The colour choices of the current fabric for one garment; the dock, the panel rows and the flyout all use it.
export function GarmentSwatches({ cat, sel, garment, onPick, className }) {
  const fabric = fabricOf(cat, sel);
  const chosen = colourOf(cat, sel, garment.id);
  return fabric.colours.map(([id, label]) => (
    <SwatchButton
      key={id}
      cat={cat}
      fabricId={fabric.id}
      colourId={id}
      label={`${garment.label} ${label}`}
      checked={id === chosen}
      onPick={() => onPick(garment.id, id)}
      className={className}
    />
  ));
}
