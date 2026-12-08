// The fabric view: the swatch as a floating card in front of the pedestal.
export function SwatchCard({ swatch }) {
  return (
    <div
      className={
        "pointer-events-none absolute top-[46%] left-1/2 aspect-square w-[min(56%,440px)] [transform:translate(-50%,-50%)_translateZ(-60px)_rotateX(18deg)_rotateZ(-6deg)] rounded-[28px] opacity-0 shadow-[0_1px_0_rgba(255,255,255,.5)_inset,0_40px_80px_-30px_rgba(15,31,23,.5)] [background:var(--sw)_center/cover] [transition:opacity_.5s,transform_1s_var(--ease)] group-data-[view=fabric]/show:[transform:translate(-50%,-50%)_translateZ(40px)_rotateX(8deg)_rotateZ(-3deg)] group-data-[view=fabric]/show:opacity-100 after:absolute after:inset-0 after:rounded-[inherit] after:bg-[linear-gradient(135deg,rgba(255,255,255,.35),transparent_45%)] after:content-['']"
      }
      style={{ '--sw': `url('${swatch}')` }}
      aria-hidden="true"
    />
  );
}
