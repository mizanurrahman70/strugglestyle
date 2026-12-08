// The factory fact sheet: a two-column list of term / value pairs.
export function SpecGrid({ specs }) {
  return (
    <dl className="grid grid-cols-[1fr_1fr] border-t border-border lt-760:grid-cols-[1fr]">
      {specs.map(([term, value]) => (
        <div key={term} className="border-b border-border pt-[22px] pr-6 pb-[22px] pl-0">
          <dt className="text-[13.5px] font-medium text-green-700">{term}</dt>
          <dd className="mt-1 font-body text-[17px] leading-[1.45] font-normal text-text">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
