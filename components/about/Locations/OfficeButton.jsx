import { PinIcon } from '@/components/ui/icons/PinIcon';
import { locClasses as c } from './classes';

// One office in the list. Pressing it shows that office on the map.
export function OfficeButton({ office, pressed, onSelect }) {
  return (
    <button type="button" className={c.item} aria-pressed={pressed} onClick={onSelect}>
      <i className={c.icon}>
        <PinIcon aria-hidden="true" />
      </i>
      <b className={c.name}>{office.name}</b>
      <em className={c.place}>{office.place}</em>
      <span className={c.address}>{office.address}</span>
    </button>
  );
}
