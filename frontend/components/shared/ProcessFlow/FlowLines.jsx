import { cn } from '@/utils/cn';
import { edgeState } from './utils';

// The SVG connectors (drawn from measured geometry by FlowChart) and their two arrowhead markers.
export function FlowLines({ edges, current, mode }) {
  return (
    <svg
      className={'pointer-events-none absolute inset-0 z-[1] size-full overflow-visible'}
      id="po-lines"
      aria-hidden="true"
    >
      <defs>
        {[
          ['po-ah', '#E2D3B2'],
          ['po-ah-on', 'var(--green-600)'],
        ].map(([id, fill]) => (
          <marker
            key={id}
            id={id}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0L10 5L0 10z" style={{ fill }} />
          </marker>
        ))}
      </defs>
      <g>
        {edges.map(({ d, to }, i) => {
          const s = edgeState(to, current);
          return (
            <path
              key={i}
              d={d}
              className={cn(
                'fill-none stroke-[#E2D3B2] stroke-2 [stroke-linecap:round] [stroke-linejoin:round] [transition:stroke_.4s]',
                s.done && 'stroke-green-600',
                s.live && `${'stroke-green-600'} po-live`,
              )}
              markerEnd={`url(#po-ah${s.arrow === 'on' ? '-on' : ''})`}
            />
          );
        })}
      </g>
    </svg>
  );
}
