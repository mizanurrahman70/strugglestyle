// The inline error under a field. Always in the DOM, like legacy; it shows when the field's
// wrapper carries `data-bad`.
export function FieldError({ children }) {
  return <span className="hidden text-[12px] text-[#C2410C] group-data-[bad]/f:block">{children}</span>;
}
