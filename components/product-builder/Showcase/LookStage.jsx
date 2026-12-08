import { showClasses as c } from './classes';
import { useLookLayers } from './useLookLayers';

// The avatar: two stacked renders (the visible one and the one loading) plus a screen-reader caption.
// `initial` is the first look, rendered into the page so it is there before scripts run.
export function LookStage({ figRef, url, alt, mode, caption, initial, pose, anim }) {
  const { first, second } = useLookLayers({ url, alt, mode });
  const style = { '--zoom': pose.zoom, '--panx': `${pose.panX}px`, '--pany': `${pose.panY}px` };
  return (
    <figure className={c.fig} ref={figRef} style={style} data-anim={anim || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element -- two layers swapped by script (design D8) */}
      <img ref={first} className={`${c.layer} on`} src={initial.url} alt={initial.alt} />
      {/* eslint-disable-next-line @next/next/no-img-element -- two layers swapped by script (design D8) */}
      <img ref={second} className={c.layer} alt="" />
      <figcaption className={c.caption} aria-live="polite">
        {caption}
      </figcaption>
    </figure>
  );
}
