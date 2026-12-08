// A labelled block of the panel: "Garments  Shirt + Trousers", "Fabric  Cotton poplin · 115 GSM"…
export function OptionGroup({ title, value, children }) {
  return (
    <div className="mt-[26px]">
      <div className="mb-3 flex items-baseline justify-between text-[13px] font-semibold [&_span]:font-normal [&_span]:text-muted">
        {title} <span>{value}</span>
      </div>
      {children}
    </div>
  );
}
