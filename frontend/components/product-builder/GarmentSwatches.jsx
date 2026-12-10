import { SwatchButton } from './SwatchButton';
import { colourOf, fabricOf } from './utils';
import { useFieldPaths } from './BuilderText';

// The colour choices of the current fabric for one garment; the dock, the panel rows and the flyout all use it.
export function GarmentSwatches({ cat, sel, garment, onPick, className }) {
  const fabric = fabricOf(cat, sel);
  const chosen = colourOf(cat, sel, garment.id);
  const { field } = useFieldPaths();
  const at = cat.fabrics.indexOf(fabric);
  return fabric.colours.map(([id, label], index) => (
    <SwatchButton
      key={id}
      cat={cat}
      fabricId={fabric.id}
      colourId={id}
      label={`${garment.label} ${label}`}
      checked={id === chosen}
      onPick={() => onPick(garment.id, id)}
      className={className}
      fieldAttr={field(`fabrics[${at}].colours[${index}].label`)}
    />
  ));
}
