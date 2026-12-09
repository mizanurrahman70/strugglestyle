// The line under a field. It only appears when the input needs fixing.
export function FieldHint({ text }) {
  return text ? <small className="mt-[5px] block text-[11.5px] text-[#B4541A]">{text}</small> : null;
}
