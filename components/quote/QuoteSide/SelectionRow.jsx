import { sideClasses as c } from './classes';

// One label and value pair in the selection list (value shown as text).
export function SelectionRow({ label, value }) {
  return (
    <>
      <dt className={c.term}>{label}</dt>
      <dd className={c.value}>{value}</dd>
    </>
  );
}
