import { useReducedMotion } from '@/hooks/useReducedMotion';

// A chip value that flips in when it changes (legacy `.flip`). Keyed on the text, so only a changed value
// replays the animation, and only once the visitor has changed something (`animate`).
export function ChipText({ text, animate }) {
  const reduced = useReducedMotion();
  return (
    <span
      key={text}
      className={
        animate && !reduced ? 'inline-block [animation:flip_.5s_var(--ease)] motion-reduce:[animation:none]' : undefined
      }
    >
      {text}
    </span>
  );
}
