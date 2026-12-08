import { cn } from '@/utils/cn';
import { DocumentIcon } from '@/components/ui/icons/DocumentIcon';
import { ShipIcon } from '@/components/ui/icons/ShipIcon';
import { Photo } from '@/components/ui/Photo';
import { pick } from '@/utils/pick';

// One box of the flow chart: a stage photo (or an icon tile for the first and last), its number,
// title and subtitle. Selecting it jumps to that stage.
export function FlowNode({ step, index, current, mode, onSelect, area }) {
  const { node } = step;
  const Icon = index === 0 ? DocumentIcon : ShipIcon;
  return (
    <button
      type="button"
      className={cn(
        pick(mode, {
          page: 'relative z-[2] grid w-full grid-cols-[52px_minmax(0,1fr)] items-center gap-3 rounded-[16px] border-[1.5px] border-border bg-white py-[10px] pr-[14px] pl-[10px] text-left shadow-card [transition:border-color_.25s,box-shadow_.25s,transform_.25s_var(--ease)] hover:[transform:translateY(-2px)] hover:border-green-600 data-[on]:border-green-700 data-[on]:shadow-[0_0_0_4px_var(--green-100),var(--shadow-lg)] desk-tall:grid-cols-[40px_minmax(0,1fr)] desk-tall:gap-2 desk-tall:py-2 desk-tall:pr-[10px] desk-tall:pl-2 desk-taller:grid-cols-[52px_minmax(0,1fr)] desk-taller:gap-3 desk-taller:py-[10px] desk-taller:pr-[14px] desk-taller:pl-[10px]',
          home: 'relative z-[2] grid w-full grid-cols-[52px_minmax(0,1fr)] items-center gap-3 rounded-[16px] border-[1.5px] border-border bg-white py-[10px] pr-[14px] pl-[10px] text-left shadow-card [transition:border-color_.25s,box-shadow_.25s,transform_.25s_var(--ease)] hover:[transform:translateY(-2px)] hover:border-green-600 data-[on]:border-green-700 data-[on]:shadow-[0_0_0_4px_var(--green-100),var(--shadow-lg)]',
        }),
        node.terminal &&
          pick(mode, {
            page: 'w-[min(340px,100%)] justify-self-center py-3 pr-[18px] pl-3 desk-tall:py-[10px] desk-tall:pr-[14px] desk-tall:pl-[10px] desk-taller:py-3 desk-taller:pr-[18px] desk-taller:pl-3',
            home: 'w-[min(340px,100%)] justify-self-center py-3 pr-[18px] pl-3',
          }),
        area,
        index < current && 'po-node-done',
      )}
      data-step={index}
      data-on={index === current ? '' : undefined}
      aria-controls={`po-p${index + 1}`}
      aria-current={index === current ? 'step' : undefined}
      onClick={() => onSelect(index)}
    >
      {node.terminal ? (
        <i
          className={pick(mode, {
            page: 'grid size-[52px] place-items-center rounded-[14px] bg-green-700 text-white desk-tall:size-10 desk-taller:size-[52px] [&_svg]:size-6',
            home: 'grid size-[52px] place-items-center rounded-[14px] bg-green-700 text-white [&_svg]:size-6',
          })}
          aria-hidden="true"
        >
          <Icon />
        </i>
      ) : (
        <Photo
          src={node.image}
          alt=""
          width={52}
          height={52}
          className={pick(mode, {
            page: 'size-[52px] rounded-[11px] object-cover desk-tall:size-10 desk-taller:size-[52px]',
            home: 'size-[52px] rounded-[11px] object-cover',
          })}
          loading="eager"
        />
      )}
      <span>
        <small
          className={
            node.terminal
              ? 'mb-1 inline-flex h-5 items-center rounded-[999px] bg-green-100 px-2 font-head text-[11px] font-semibold tracking-[.08em] text-green-700'
              : 'block font-head text-[12px] font-semibold tracking-[.06em] text-green-600'
          }
        >
          {node.number}
        </small>
        <b
          className={pick(mode, {
            page: 'block font-head text-[15px] leading-[1.25] font-medium text-text desk-tall:text-[13px] desk-taller:text-[15px]',
            home: 'block font-head text-[15px] leading-[1.25] font-medium text-text',
          })}
        >
          {node.title}
        </b>
        <em
          className={pick(mode, {
            page: 'mt-[2px] block text-[12.5px] leading-[1.35] text-muted not-italic desk-tall:text-[11.5px] desk-taller:text-[12.5px]',
            home: 'mt-[2px] block text-[12.5px] leading-[1.35] text-muted not-italic',
          })}
        >
          {node.subtitle}
        </em>
      </span>
    </button>
  );
}
