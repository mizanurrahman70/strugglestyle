import { Suspense } from 'react';
import { CardSkeleton } from '@/components/loading/CardSkeleton';
import { SectionBoundary } from '@/components/shared/SectionBoundary';
import { SECTION_VIEWS } from './registry';
import { Resolved } from './Resolved';

// A page's sections in their stored order. Hidden sections are skipped; a type this site does not know is
// logged and skipped, so a newer API never breaks an older site. `data-section-id` lets the editor find a
// section (it does not change the layout: the wrapper is `display: contents`).
export function SectionList({ sections, context }) {
  return sections.map((section) => {
    if (section.hidden) return null;
    const view = SECTION_VIEWS[section.type];
    if (!view) {
      console.error(`[cms] unknown section type "${section.type}" (section ${section.id}) skipped`);
      return null;
    }
    const body = <Resolved section={section} view={view} context={context} />;
    return (
      <div key={section.id} data-section-id={section.id} style={{ display: 'contents' }}>
        <SectionBoundary>
          {view.defer ? <Suspense fallback={view.fallback ?? <CardSkeleton label={view.defer} />}>{body}</Suspense> : body}
        </SectionBoundary>
      </div>
    );
  });
}
