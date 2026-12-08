import { FlowNode } from './FlowNode';
import { pick } from '@/utils/pick';

// A team lane: a dashed box with a header and its stage nodes.
export function FlowLane({ id, area, icon: Icon, title, team, steps, offset, current, mode, onSelect }) {
  return (
    <div
      className={`${pick(mode, { page: 'flex flex-col gap-[30px] rounded-std border-[1.5px] border-dashed border-[#E6D7B5] bg-soft p-4 desk-tall:gap-[14px] desk-tall:p-3 desk-taller:gap-[30px] desk-taller:p-4', home: 'flex flex-col gap-[30px] rounded-std border-[1.5px] border-dashed border-[#E6D7B5] bg-soft p-4' })} ${area}`}
      id={id}
    >
      <div className={'-mt-[2px] -mb-3 flex items-center gap-[10px] px-1'}>
        <i
          className={
            'grid size-[30px] flex-none place-items-center rounded-[9px] bg-green-100 text-green-700 [&_svg]:size-4'
          }
        >
          <Icon />
        </i>
        <div>
          <b className={'block font-head text-[14.5px] leading-[1.2] font-medium text-green-800'}>{title}</b>
          <span className={'block text-[12.5px] text-muted'}>{team}</span>
        </div>
      </div>
      {steps.map((step, i) => (
        <FlowNode key={step.id} step={step} index={offset + i} current={current} mode={mode} onSelect={onSelect} />
      ))}
    </div>
  );
}
