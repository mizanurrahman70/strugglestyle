import { FactoryRows } from './FactoryRows';
import { mfgClasses as c } from './classes';

// The capability grid: a labelled row per factory (four figures each) and the combined total.
export function FactoryFigures({ factories, total }) {
  return (
    <div className={c.caps}>
      {factories.map((factory, i) => (
        <FactoryRows key={factory.name} factory={factory} first={i === 0} />
      ))}
      <p className={c.total}>
        <strong className={c.totalValue}>{total.value}</strong> {total.text}
      </p>
    </div>
  );
}
