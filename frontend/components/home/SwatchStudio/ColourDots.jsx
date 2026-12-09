// The colourway dots. Clicking a dot passes the element too, so the dye can spread from it.
// Pinked edge plus a soft sheen over the weave.
export function ColourDots({ colours, current, onPick }) {
  return (
    <div className="flex gap-[10px]" id="swColors" role="group" aria-label="Colourways">
      {colours.map(([name, hex], i) => (
        <button
          key={name}
          type="button"
          className="size-[30px] rounded-full bg-(color:--c) shadow-[inset_0_0_0_1px_rgba(0,0,0,.14)] [transition:transform_.2s_var(--ease),box-shadow_.2s] hover:[transform:scale(1.1)] aria-pressed:shadow-[0_0_0_2px_#fff,0_0_0_4px_var(--green-700)]"
          style={{ '--c': hex }}
          aria-label={name}
          aria-pressed={i === current}
          onClick={(e) => i !== current && onPick(i, e.currentTarget)}
        />
      ))}
    </div>
  );
}
