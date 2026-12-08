import { calcClasses as c } from './classes';

// The line under a field. It only appears when the input needs fixing.
export function FieldHint({ text }) {
  return text ? <small className={c.hint}>{text}</small> : null;
}
