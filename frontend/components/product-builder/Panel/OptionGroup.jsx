// A labelled block of the panel: "Garments  Shirt + Trousers", "Fabric  Cotton poplin · 115 GSM"…
// `titleAttr` names the heading's wording field for the editor (data-field).
export function OptionGroup({ title, value, titleAttr, children }) {
  return (
    <div className="mt-[26px]">
      <div className="mb-3 flex items-baseline justify-between text-[13px] font-semibold [&_span]:font-normal [&_span]:text-muted">
        <em className="not-italic" {...titleAttr}>
          {title}
        </em>{' '}
        <span>{value}</span>
      </div>
      {children}
    </div>
  );
}
