import { glanceClasses as c } from './classes';

// The factory fact sheet: a two-column list of term / value pairs.
export function SpecGrid({ specs }) {
  return (
    <dl className={c.grid}>
      {specs.map(([term, value]) => (
        <div key={term} className={c.gridItem}>
          <dt className={c.term}>{term}</dt>
          <dd className={c.desc}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
