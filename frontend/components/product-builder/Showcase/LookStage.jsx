import { useLookLayers } from './useLookLayers';

// The avatar: two stacked renders (the visible one and the one loading) plus a screen-reader caption.
// `initial` is the first look, rendered into the page so it is there before scripts run.
export function LookStage({ figRef, url, alt, mode, caption, initial, pose, anim, fieldAttr }) {
  const { first, second } = useLookLayers({ url, alt, mode });
  const style = { '--zoom': pose.zoom, '--panx': `${pose.panX}px`, '--pany': `${pose.panY}px` };
  return (
    <figure
      className="absolute bottom-[calc(var(--feet)-3%)] left-1/2 aspect-[1230/1890] h-[78%] origin-[50%_26%] [transform:translateX(-50%)_translate(var(--panx,0px),var(--pany,0px))_scale(var(--zoom,1))] [transition:transform_1s_var(--ease),opacity_.5s] group-data-[view=detail]/show:[transform:translateX(-50%)_translateY(14%)_translate(var(--panx,0px),var(--pany,0px))_scale(calc(1.75*var(--zoom,1)))] group-data-[view=fabric]/show:[transform:translateX(-50%)_scale(.94)] group-data-[view=fabric]/show:opacity-0 group-data-[zoomed=true]/show:touch-none data-[anim=none]:[transition:opacity_.5s] data-[anim=smooth]:[transition:transform_.35s_var(--ease),opacity_.5s] lt-760:h-[68%] group-data-[zoomed=true]/show:[&_img]:select-none group-data-[zoomed=true]/show:[&_img]:[-webkit-user-drag:none]"
      ref={figRef}
      style={style}
      data-anim={anim || undefined}
      {...fieldAttr}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- two layers swapped by script (design D8) */}
      <img
        ref={first}
        className={`${'absolute inset-0 size-full [transform:perspective(1000px)_rotateY(-16deg)_scale(.98)] object-contain opacity-0 [transition:opacity_.5s,transform_.8s_var(--ease)] motion-reduce:[transform:none]! motion-reduce:[transition:opacity_.2s]! [&.drape]:z-[1] [&.drape]:[animation:drape_.9s_var(--ease)] [&.drape]:[transition:none] motion-reduce:[&.drape]:[animation:none] [&.enter]:[transform:perspective(1000px)_rotateY(16deg)_scale(.98)] [&.enter]:[transition:none] [&.on]:[transform:none] [&.on]:opacity-100'} on`}
        src={initial.url}
        alt={initial.alt}
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- two layers swapped by script (design D8) */}
      <img
        ref={second}
        className="absolute inset-0 size-full [transform:perspective(1000px)_rotateY(-16deg)_scale(.98)] object-contain opacity-0 [transition:opacity_.5s,transform_.8s_var(--ease)] motion-reduce:[transform:none]! motion-reduce:[transition:opacity_.2s]! [&.drape]:z-[1] [&.drape]:[animation:drape_.9s_var(--ease)] [&.drape]:[transition:none] motion-reduce:[&.drape]:[animation:none] [&.enter]:[transform:perspective(1000px)_rotateY(16deg)_scale(.98)] [&.enter]:[transition:none] [&.on]:[transform:none] [&.on]:opacity-100"
        alt=""
      />
      <figcaption className="sr" aria-live="polite">
        {caption}
      </figcaption>
    </figure>
  );
}
