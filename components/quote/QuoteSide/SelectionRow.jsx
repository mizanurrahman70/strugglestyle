// One label and value pair in the selection list (value shown as text).
export function SelectionRow({ label, value }) {
  return (
    <>
      <dt className="text-[rgba(255,255,255,.55)]">{label}</dt>
      <dd className="text-right font-medium text-white">{value}</dd>
    </>
  );
}
