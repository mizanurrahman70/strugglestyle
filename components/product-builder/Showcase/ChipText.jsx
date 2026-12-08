import { chipClasses as c } from './classes';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// A chip value that flips in when it changes (legacy `.flip`). Keyed on the text, so only a changed value
// replays the animation, and only once the visitor has changed something (`animate`).
export function ChipText({ text, animate }) {
  const reduced = useReducedMotion();
  return (
    <span key={text} className={animate && !reduced ? c.flip : undefined}>
      {text}
    </span>
  );
}
