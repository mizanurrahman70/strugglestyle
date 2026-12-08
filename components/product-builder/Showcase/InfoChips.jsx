import { ChipText } from './ChipText';
import { chipClasses as c } from './classes';
import { cn } from '@/utils/cn';

// The three glass chips floating around the avatar at different depths: look name and code, MOQ, fabric.
// `info` carries the display strings, `animate` is true once the look has been changed.
export function InfoChips({ info, animate, swatchSmall }) {
  return (
    <>
      <div className={cn(c.chip, c.code)} aria-hidden="true">
        <i className={c.codeDot} />
        <div>
          <b>
            <ChipText text={info.name} animate={animate} />
          </b>
          <span>
            <ChipText text={info.code} animate={animate} />
          </span>
        </div>
      </div>
      <div className={cn(c.chip, c.moq)} aria-hidden="true">
        <div>
          <span>MOQ</span>
          <b>
            <ChipText text={info.moq} animate={animate} />
          </b>
        </div>
      </div>
      <div className={cn(c.chip, c.fab)} aria-hidden="true">
        <span className={c.fabDot} style={{ '--sw': `url('${swatchSmall}')` }} />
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
