'use client';

import { cn } from '@/utils/cn';
import { useLetterReveal } from './useLetterReveal';

// The letter body. The first paragraph is always shown; the others (and the pull-quote) appear one
// at a time as the reader scrolls down, and go away again scrolling back up. `letter` entries are
// { type: 'paragraph', text } or { type: 'quote', text, emphasis }.
const PARAGRAPH = 'max-w-[680px] font-letter text-[20px] leading-[1.7] font-medium tracking-[.01em] text-muted';
const QUOTE =
  "relative my-10 max-w-[680px] pt-11 font-letter text-[clamp(22px,2.2vw,30px)] leading-[1.35] font-medium tracking-[.01em] text-green-800 before:absolute before:top-[-6px] before:left-[-4px] before:font-['Georgia',serif] before:text-[96px] before:leading-none before:text-leaf before:content-['“'] phone:pt-10";

export function CeoLetter({ letter }) {
  const [first, ...rest] = letter;
  const { ready, count, items } = useLetterReveal(rest.length);

  return (
    <div className="mt-5">
      <p className={PARAGRAPH}>{first.text}</p>
      {rest.map((item, k) => {
        const shown = k < count;
        const state = ready && (shown ? '[animation:ceoIn_.9s_var(--ease)_both]' : 'hidden');
        const ref = (el) => {
          items.current[k] = el;
        };
        if (item.type === 'quote') {
          return (
            <blockquote key={k} ref={ref} className={cn(QUOTE, state)}>
              {item.text}
              <span className="text-green-600">{item.emphasis}</span>
            </blockquote>
          );
        }
        const prev = k === 0 ? first : rest[k - 1];
        return (
          <p key={k} ref={ref} className={cn(PARAGRAPH, prev.type === 'paragraph' && 'mt-5', state)}>
            {item.text}
          </p>
        );
      })}
    </div>
  );
}
