import { PauseIcon } from '@/components/ui/icons/PauseIcon';
import { PlayIcon } from '@/components/ui/icons/PlayIcon';
import { heroClasses as c } from './classes';
import { pauseLabel } from './utils';

// The slideshow pause / play toggle. Shows the icon for the action it will take.
export function PlayPause({ paused, onToggle }) {
  return (
    <button
      type="button"
      className={c.playPause}
      id="heroPP"
      aria-label={pauseLabel(paused)}
      aria-pressed={paused}
      onClick={onToggle}
    >
      {paused ? <PlayIcon aria-hidden="true" /> : <PauseIcon aria-hidden="true" />}
    </button>
  );
}
