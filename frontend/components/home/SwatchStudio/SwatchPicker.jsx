import { swatchStyle } from './utils';

// The fabric library: one thumbnail per fabric, showing the colourway currently picked for it.
// Pinked edge plus a soft sheen over the weave.
export function SwatchPicker({ swatches, selected, picked, onSelect }) {
  return (
    <div
      className="sw-picker mb-6 grid rv grid-cols-4 gap-[10px] [grid-area:picker] phone:-mx-4 phone:mb-5 phone:[scrollbar-width:none] phone:auto-cols-[104px] phone:grid-flow-col phone:grid-cols-none phone:overflow-x-auto phone:px-4 phone:pt-1 phone:pb-2"
      id="swPicker"
      role="group"
      aria-label="Fabric library"
    >
      {swatches.map((s, i) => (
        <button
          key={s.id}
          type="button"
          className="th group/th flex flex-col gap-[14px] rounded-small p-2 text-left"
          aria-pressed={i === selected}
          style={{ '--i': i }}
          onClick={() => onSelect(i)}
        >
          <span
            className={`${'fab-sh relative block [filter:drop-shadow(0_6px_10px_rgba(33,28,22,.16))] [transition:transform_.45s_var(--ease)]'} ${'group-hover/th:[transform:perspective(420px)_rotateX(12deg)_translateY(-3px)]'}`}
          >
            <span
              className={
                "relative block aspect-square bg-(color:--c) bg-(image:--img) bg-cover bg-center [clip-path:url(#pinked)] after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(120%_90%_at_15%_0%,rgba(255,255,255,.14),transparent_55%),linear-gradient(160deg,transparent_60%,rgba(0,0,0,.12))] after:content-['']"
              }
              style={swatchStyle(s, picked[i], true)}
            />
          </span>
          <span>
            <small className="block text-[11px] font-semibold tracking-[.08em] text-green-600">{s.code}</small>
            <b className="block text-[13px] leading-[1.3] font-semibold group-aria-pressed/th:text-green-800">
              {s.name}
            </b>
          </span>
        </button>
      ))}
    </div>
  );
}
