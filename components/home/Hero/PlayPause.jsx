import { PauseIcon } from '@/components/ui/icons/PauseIcon';
import { PlayIcon } from '@/components/ui/icons/PlayIcon';
import { pauseLabel } from './utils';

// The slideshow pause / play toggle. Shows the icon for the action it will take.
export function PlayPause({ paused, onToggle }) {
  return (
    <button
      type="button"
      className="grid size-6 place-items-center text-[rgba(255,255,255,.75)] [transition:color_.2s] hover:text-white focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&_svg]:size-3 [&_svg]:fill-current"
      id="heroPP"
      aria-label={pauseLabel(paused)}
      aria-pressed={paused}
      onClick={onToggle}
    >
      {paused ? <PlayIcon aria-hidden="true" /> : <PauseIcon aria-hidden="true" />}
    </button>
  );
}
