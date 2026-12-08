// The look's name (the page heading) and its style code.
export function LookTitle({ name, code }) {
  return (
    <>
      <h1
        id="lookName"
        className="mt-[18px] mb-[6px] font-head text-[clamp(24px,2.3vw,30px)] leading-[1.15] font-semibold tracking-[-.02em]"
      >
        {name}
      </h1>
      <div className="text-[12px] tracking-[.08em] text-muted [font-variant-numeric:tabular-nums]">{code}</div>
    </>
  );
}
