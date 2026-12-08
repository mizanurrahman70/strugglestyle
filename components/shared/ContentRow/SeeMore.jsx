'use client';

import { useState } from 'react';
import { ChevronDownIcon } from '@/components/ui/icons/ChevronDownIcon';

// "See more / See less": expands the longer description under a row's intro (legacy .more).
export function SeeMore({ id, paragraphs }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="group/more" data-open={open ? '' : undefined}>
      <div
        className="grid max-w-[560px] grid-rows-[0fr] [transition:grid-template-rows_.45s_var(--ease)] data-[open]:grid-rows-[1fr]"
        id={id}
        data-open={open ? '' : undefined}
      >
        <div className="overflow-hidden">
          {paragraphs.map((text) => (
            <p
              key={text}
              className="pt-[14px] text-[17px] leading-[1.75] text-muted opacity-0 [transition:opacity_.35s] group-data-[open]/more:opacity-100"
            >
              {text}
            </p>
          ))}
        </div>
      </div>
      <button
        className="mt-[14px] inline-flex items-center gap-[6px] border-b-2 border-orange py-1 text-[15px] font-semibold text-green-700 [transition:color_.2s] hover:text-green-800"
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <span>{open ? 'See less' : 'See more'}</span>
        <ChevronDownIcon className="size-[14px] [transition:transform_.3s_var(--ease)] group-data-[open]/more:[transform:rotate(180deg)]" />
      </button>
    </div>
  );
}
