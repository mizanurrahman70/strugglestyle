import { PinIcon } from '@/components/ui/icons/PinIcon';

// One office in the list. Pressing it shows that office on the map.
export function OfficeButton({ office, pressed, onSelect }) {
  return (
    <button
      type="button"
      className="group/loc grid w-full grid-cols-[44px_1fr] gap-x-4 gap-y-1 rounded-std border-0 bg-white p-[22px] text-left phone:grid-cols-[40px_1fr] phone:p-[18px]"
      aria-pressed={pressed}
      onClick={onSelect}
    >
      <i className="row-span-3 grid size-11 place-items-center rounded-[12px] bg-green-100 text-green-700 [transition:background_.25s,color_.25s] [&_svg]:size-5">
        <PinIcon aria-hidden="true" />
      </i>
      <b
        className={
          "relative justify-self-start pb-2 font-head text-[18px] font-semibold tracking-[-.01em] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:origin-left after:[transform:scaleX(0)] after:rounded-[2px] after:bg-orange after:content-[''] after:[transition:transform_.35s_var(--ease)] group-hover/loc:after:[transform:scaleX(1)] group-aria-pressed/loc:after:[transform:scaleX(1)]"
        }
      >
        {office.name}
      </b>
      <em className="text-[13px] font-semibold text-green-700 not-italic">{office.place}</em>
      <span className="text-[14.5px] leading-[1.55] text-[#4A4237]">{office.address}</span>
    </button>
  );
}
