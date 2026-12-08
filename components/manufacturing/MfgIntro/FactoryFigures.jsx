import { FactoryRows } from './FactoryRows';

// The capability grid: a labelled row per factory (four figures each) and the combined total.
export function FactoryFigures({ factories, total }) {
  return (
    <div className="mb-9 grid grid-cols-[repeat(4,1fr)] gap-x-6 gap-y-[22px] border-t border-border pt-7 phone:grid-cols-[1fr_1fr]">
      {factories.map((factory, i) => (
        <FactoryRows key={factory.name} factory={factory} first={i === 0} />
      ))}
      <p className="col-span-full rounded-small border border-border bg-white px-[18px] py-[14px] text-[14.5px] text-muted">
        <strong className="mr-1 font-head text-[18px] font-semibold text-green-800">{total.value}</strong> {total.text}
      </p>
    </div>
  );
}
