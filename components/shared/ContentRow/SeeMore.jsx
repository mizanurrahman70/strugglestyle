'use client';

import { useState } from 'react';
import { ChevronDownIcon } from '@/components/ui/icons/ChevronDownIcon';
import { rowClasses as c } from './classes';

// "See more / See less": expands the longer description under a row's intro (legacy .more).
export function SeeMore({ id, paragraphs }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="group/more" data-open={open ? '' : undefined}>
      <div className={c.moreWrap} id={id} data-open={open ? '' : undefined}>
        <div className="overflow-hidden">
          {paragraphs.map((text) => (
            <p key={text} className={c.morePara}>
              {text}
            </p>
          ))}
        </div>
      </div>
      <button
        className={c.moreButton}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <span>{open ? 'See less' : 'See more'}</span>
        <ChevronDownIcon className={c.moreIcon} />
      </button>
    </div>
  );
}
