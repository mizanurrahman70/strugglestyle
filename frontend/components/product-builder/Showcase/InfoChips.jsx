import { ChipText } from './ChipText';
import { cn } from '@/utils/cn';
import { useBuilderText, useFieldPaths } from '../BuilderText';

// The three glass chips floating around the avatar at different depths: look name and code, MOQ, fabric.
// `info` carries the display strings, `animate` is true once the look has been changed.
export function InfoChips({ info, animate, swatchSmall }) {
  const t = useBuilderText();
  const { wording } = useFieldPaths();
  return (
    <>
      <div
        className={cn(
          'absolute z-[3] flex items-center gap-[10px] rounded-[16px] border border-[rgba(255,255,255,.75)] bg-[rgba(255,255,255,.6)] px-[14px] py-[10px] text-[12px] leading-[1.3] whitespace-nowrap text-muted shadow-[0_14px_30px_-14px_rgba(15,31,23,.35)] backdrop-blur-[18px] backdrop-saturate-[1.6] lt-760:rounded-[12px] lt-760:px-[10px] lt-760:py-[7px] lt-760:text-[10.5px] [&_b]:block [&_b]:text-[13px] [&_b]:font-semibold [&_b]:text-text lt-760:[&_b]:text-[11.5px]',
          'top-[13%] left-[15%] [transform:translateZ(90px)] lt-1100:left-[6%] lt-760:top-3 lt-760:left-3 lt-760:[transform:none]',
        )}
        aria-hidden="true"
      >
        <i className="size-2 flex-none rounded-full bg-leaf shadow-[0_0_0_4px_rgba(61,220,132,.25)]" />
        <div>
          <b>
            <ChipText text={info.name} animate={animate} />
          </b>
          <span>
            <ChipText text={info.code} animate={animate} />
          </span>
        </div>
      </div>
      <div
        className={cn(
          'absolute z-[3] flex items-center gap-[10px] rounded-[16px] border border-[rgba(255,255,255,.75)] bg-[rgba(255,255,255,.6)] px-[14px] py-[10px] text-[12px] leading-[1.3] whitespace-nowrap text-muted shadow-[0_14px_30px_-14px_rgba(15,31,23,.35)] backdrop-blur-[18px] backdrop-saturate-[1.6] lt-760:rounded-[12px] lt-760:px-[10px] lt-760:py-[7px] lt-760:text-[10.5px] [&_b]:block [&_b]:text-[13px] [&_b]:font-semibold [&_b]:text-text lt-760:[&_b]:text-[11.5px]',
          'top-[24%] right-[11%] [transform:translateZ(60px)] lt-1100:hidden',
        )}
        aria-hidden="true"
      >
        <div>
          <span {...wording('moq')}>{t.moq}</span>
          <b>
            <ChipText text={info.moq} animate={animate} />
          </b>
        </div>
      </div>
      <div
        className={cn(
          'absolute z-[3] flex items-center gap-[10px] rounded-[16px] border border-[rgba(255,255,255,.75)] bg-[rgba(255,255,255,.6)] px-[14px] py-[10px] text-[12px] leading-[1.3] whitespace-nowrap text-muted shadow-[0_14px_30px_-14px_rgba(15,31,23,.35)] backdrop-blur-[18px] backdrop-saturate-[1.6] lt-760:rounded-[12px] lt-760:px-[10px] lt-760:py-[7px] lt-760:text-[10.5px] [&_b]:block [&_b]:text-[13px] [&_b]:font-semibold [&_b]:text-text lt-760:[&_b]:text-[11.5px]',
          'right-[9%] bottom-[24%] [transform:translateZ(130px)] lt-1100:right-[4%] lt-760:top-[62px] lt-760:right-3 lt-760:bottom-auto lt-760:[transform:none]',
        )}
        aria-hidden="true"
      >
        <span
          className="size-[34px] flex-none rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.1),0_4px_10px_-4px_rgba(0,0,0,.4)] [background:var(--sw)_center/240%] lt-760:size-6"
          style={{ '--sw': `url('${swatchSmall}')` }}
        />
        <div>
          <b>
            <ChipText text={info.fabric} animate={animate} />
          </b>
          <span>
            <ChipText text={info.gsm} animate={animate} />
          </span>
        </div>
      </div>
    </>
  );
}
