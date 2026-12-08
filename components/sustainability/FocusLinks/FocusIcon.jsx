import { GaugeIcon } from '@/components/ui/icons/GaugeIcon';
import { LeafDropIcon } from '@/components/ui/icons/LeafDropIcon';
import { RecycleIcon } from '@/components/ui/icons/RecycleIcon';
import { WindIcon } from '@/components/ui/icons/WindIcon';

const ICONS = { leaf: LeafDropIcon, cloud: WindIcon, recycle: RecycleIcon, gauge: GaugeIcon };

// The icon for a focus link, chosen by the `icon` name in the content data.
export function FocusIcon({ name }) {
  const Icon = ICONS[name];
  return Icon ? <Icon /> : null;
}
