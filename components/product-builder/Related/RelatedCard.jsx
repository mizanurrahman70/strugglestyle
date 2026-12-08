'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { Img } from '@/components/ui/Img';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { cn } from '@/utils/cn';
import { useTilt } from '../useTilt';
import { relatedClasses as c } from './classes';

// One recommendation: the photo (a fabric swatch fades in on hover), its category tag, and name with MOQ.
// The card leans toward the pointer on hover devices.
export function RelatedCard({ item }) {
  const ref = useRef(null);
  useTilt({ elRef: ref, targetRef: ref, degrees: 8 });
  return (
    <Link href={item.href} className={c.card} ref={ref}>
      <div className={c.photo}>
        <span className={c.tag}>{item.cat}</span>
        <Img src={item.photo} alt={item.label} className={c.image} />
        <Img src={item.alt} alt="" className={cn(c.image, c.imageAlt)} />
        <span className={c.go}>
          <ArrowRightIcon aria-hidden="true" />
        </span>
      </div>
      <div className={c.caption}>
        <small>
          {item.cat} · MOQ {item.moq}
        </small>
        <b>{item.label}</b>
      </div>
    </Link>
  );
}
