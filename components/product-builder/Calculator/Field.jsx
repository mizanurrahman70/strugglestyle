import { cn } from '@/utils/cn';
import { FieldHint } from './FieldHint';
import { calcClasses as c } from './classes';

// A labelled control: label, the bordered control (input or select) with an optional unit, and its hint.
export function Field({ id, label, unit, bad, hint, wide, children }) {
  return (
    <div className={cn(c.field, wide && c.fieldWide)}>
      <label htmlFor={id} className={c.label}>
        {label}
      </label>
      <div className={cn(c.control, bad && c.controlBad)}>
        {children}
        {unit && <span className={c.unit}>{unit}</span>}
      </div>
      <FieldHint text={hint} />
    </div>
  );
}
