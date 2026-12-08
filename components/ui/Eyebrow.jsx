import { cn } from '@/utils/cn';

// The small uppercase label above a heading. Legacy styles differ by section, so each section passes
// its own classes; `dot` adds the pulsing-style gold dot used by the quote page (`.eyebrow i`).
export function Eyebrow({ as: Tag = 'span', dot = false, className, children }) {
  return (
    <Tag className={cn('inline-flex items-center gap-2', className)}>
      {dot && <i className="size-2 rounded-full bg-leaf shadow-[0_0_0_4px_rgba(212,175,95,.2)]" />}
      {children}
    </Tag>
  );
}
