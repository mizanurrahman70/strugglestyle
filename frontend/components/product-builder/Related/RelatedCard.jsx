'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { Img } from '@/components/ui/Img';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { cn } from '@/utils/cn';
import { useTilt } from '../useTilt';

// One recommendation: the photo (a fabric swatch fades in on hover), its category tag, and name with MOQ.
// The card leans toward the pointer on hover devices.
// "You may also like" classes (legacy woven.html: .more, .recs, .rec).
export function RelatedCard({ item }) {
  const ref = useRef(null);
  useTilt({ elRef: ref, targetRef: ref, degrees: 8 });
  return (
    <Link
      href={item.href}
      className="group/rec block [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d] [transition:transform_.6s_var(--ease)] data-[tilting=true]:[transition:transform_.12s_linear] motion-reduce:[transform:none]! motion-reduce:[transition:opacity_.2s]! lt-760:flex-[0_0_72%] lt-760:snap-start"
      ref={ref}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#EFEDE6] shadow-[0_18px_36px_-24px_rgba(15,31,23,.45)] [transition:box-shadow_.4s] group-hover/rec:shadow-[0_30px_50px_-24px_rgba(15,31,23,.55)]">
        <span className="absolute top-[14px] left-[14px] z-[1] rounded-[999px] bg-[rgba(255,255,255,.85)] px-[10px] py-[5px] text-[11px] font-semibold backdrop-blur-[8px]">
          {item.cat}
        </span>
        <Img
          src={item.photo}
          alt={item.label}
          className="absolute inset-0 size-full object-cover [transition:opacity_.5s,transform_.9s_var(--ease)]"
        />
        <Img
          src={item.alt}
          alt=""
          className={cn(
            'absolute inset-0 size-full object-cover [transition:opacity_.5s,transform_.9s_var(--ease)]',
            '[transform:scale(1.08)] opacity-0 group-hover/rec:[transform:none] group-hover/rec:opacity-100',
          )}
        />
        <span className="absolute right-[14px] bottom-[14px] z-[1] grid size-10 [transform:translateY(8px)] place-items-center rounded-full bg-white opacity-0 [transition:opacity_.3s,transform_.4s_var(--spring)] group-hover/rec:[transform:none] group-hover/rec:opacity-100 [&_svg]:size-4">
          <ArrowRightIcon aria-hidden="true" />
        </span>
      </div>
      <div className="px-1 pt-[14px] pb-0 [&_b]:mt-[2px] [&_b]:block [&_b]:font-head [&_b]:text-[16px] [&_b]:leading-[1.3] [&_b]:font-semibold [&_small]:text-[12px] [&_small]:text-muted">
        <small>
          {item.cat} · MOQ {item.moq}
        </small>
        <b>{item.label}</b>
      </div>
    </Link>
  );
}
