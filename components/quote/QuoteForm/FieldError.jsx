import { formClasses as c } from './classes';

// The inline error under a field. Always in the DOM, like legacy; it shows when the field's
// wrapper carries `data-bad`.
export function FieldError({ children }) {
  return <span className={c.err}>{children}</span>;
}
