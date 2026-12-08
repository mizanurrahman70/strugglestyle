'use client';

import { cn } from '@/utils/cn';
import { ceoClasses as c } from './classes';
import { useLetterReveal } from './useLetterReveal';

// The letter body. The first paragraph is always shown; the others (and the pull-quote) appear one
// at a time as the reader scrolls down, and go away again scrolling back up. `letter` entries are
// { type: 'paragraph', text } or { type: 'quote', text, emphasis }.
export function CeoLetter({ letter }) {
  const [first, ...rest] = letter;
  const { ready, count, items } = useLetterReveal(rest.length);

  return (
    <div className={c.letter}>
      <p className={c.paragraph(false)}>{first.text}</p>
      {rest.map((item, k) => {
        const shown = k < count;
        const state = ready && (shown ? c.entering : c.hidden);
        const ref = (el) => {
          items.current[k] = el;
        };
        if (item.type === 'quote') {
          return (
            <blockquote key={k} ref={ref} className={cn(c.quote, state)}>
              {item.text}
              <span className={c.quoteEmphasis}>{item.emphasis}</span>
            </blockquote>
          );
        }
        const prev = k === 0 ? first : rest[k - 1];
        return (
          <p key={k} ref={ref} className={cn(c.paragraph(prev.type === 'paragraph'), state)}>
            {item.text}
          </p>
        );
      })}
    </div>
  );
}
