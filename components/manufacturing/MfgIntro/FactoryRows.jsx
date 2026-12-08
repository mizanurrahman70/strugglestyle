import { Figure } from './Figure';
import { mfgClasses as c } from './classes';

// One factory's labelled row followed by its four figures. Renders straight into the parent grid.
export function FactoryRows({ factory, first }) {
  return (
    <>
      <p className={c.capsRow(first)}>
        <b className={c.capsKind}>{factory.name}</b>
        {factory.kind}
      </p>
      {factory.figures.map((figure) => (
        <Figure key={figure.label} figure={figure} />
      ))}
    </>
  );
}
