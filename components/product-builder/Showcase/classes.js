// Showcase classes (legacy woven.html: .show, .scene, .fig, .chip, .rail, .fly, .dock, .zoom). The showcase root carries
// data-view (look | detail | fabric), data-zoomed, data-dragging and data-tilting; children read them through the
// named group `show`. Every class is written out in full so Tailwind can find it.
const glass = 'border border-[rgba(255,255,255,.75)] bg-[rgba(255,255,255,.7)] backdrop-blur-[16px]';
const swatch = '[background:var(--c)_center/220%] shadow-[inset_0_0_0_1px_rgba(0,0,0,.12)]';

export const showClasses = {
  root:
    'show group/show sticky top-[var(--hdr)] isolate h-[calc(100vh-var(--hdr))] min-h-[640px] overflow-hidden [perspective:1600px] [--feet:16%] ' +
    'bg-[radial-gradient(120%_80%_at_50%_0%,#FFFFFF_0%,#F3F2EE_55%,#E8E6DF_100%)] ' +
    'data-[zoomed=true]:cursor-grab data-[zoomed=true]:data-[dragging=true]:cursor-grabbing ' +
    'lt-760:relative lt-760:top-0 lt-760:aspect-[4/5.4] lt-760:h-auto lt-760:min-h-0 lt-760:[--feet:24%]',
  // With the denim style bar above, the showcase sticks below both and fits the window under them.
  rootBar:
    'top-[calc(var(--hdr)+60px)] h-[calc(100vh-var(--hdr)-60px)] gt-760:h-[calc(100svh-var(--hdr)-60px)] gt-760:min-h-[460px] ' +
    'lt-760:top-0 lt-760:h-auto lt-760:min-h-0',
  halo: '-z-[1] absolute top-[42%] left-1/2 aspect-square w-[58%] rounded-full opacity-70 blur-[90px] [background:var(--tint,#E9E4DA)] [transform:translate(-50%,-50%)] [transition:background-color_1s_var(--ease)]',
  floor:
    '-z-[1] absolute -right-1/2 -bottom-[8%] -left-1/2 h-[48%] origin-[50%_100%] [background-image:linear-gradient(rgba(17,64,42,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(17,64,42,.08)_1px,transparent_1px)] [background-size:60px_60px] [mask-image:linear-gradient(to_top,#000_5%,transparent_80%)] [transform:rotateX(78deg)]',
  scene:
    'absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transition:transform_.9s_var(--ease)] ' +
    'group-data-[tilting=true]/show:[transition:transform_.15s_linear] motion-reduce:[transform:none]! motion-reduce:[transition:opacity_.2s]!',
  pedestal:
    'absolute bottom-[var(--feet)] left-1/2 aspect-[4.2] w-[min(52%,440px)] rounded-[50%] bg-[radial-gradient(closest-side,#fff,rgba(255,255,255,.7)_55%,rgba(255,255,255,0))] ' +
    'shadow-[0_0_0_1px_rgba(17,64,42,.07),0_18px_30px_-18px_rgba(15,31,23,.25)] [transform:translate(-50%,50%)] [transition:opacity_.5s] ' +
    'group-data-[view=detail]/show:opacity-0 group-data-[view=fabric]/show:opacity-0 lt-760:w-[70%] ' +
    "after:absolute after:[inset:12%_7%] after:rounded-[50%] after:border-[1.5px] after:border-dashed after:border-[rgba(26,127,75,.45)] after:content-[''] after:[animation:spin_40s_linear_infinite] motion-reduce:after:[animation:none]",
  shadow:
    'absolute bottom-[var(--feet)] left-1/2 h-[30px] w-[min(22%,180px)] rounded-[50%] bg-[radial-gradient(closest-side,rgba(15,31,23,.35),transparent)] blur-[3px] [transform:translate(-50%,40%)] [transition:opacity_.5s] ' +
    'group-data-[view=detail]/show:opacity-0 group-data-[view=fabric]/show:opacity-0 lt-760:w-[30%]',
  fig:
    'absolute bottom-[calc(var(--feet)-3%)] left-1/2 aspect-[1230/1890] h-[78%] origin-[50%_26%] ' +
    '[transform:translateX(-50%)_translate(var(--panx,0px),var(--pany,0px))_scale(var(--zoom,1))] [transition:transform_1s_var(--ease),opacity_.5s] ' +
    'data-[anim=smooth]:[transition:transform_.35s_var(--ease),opacity_.5s] data-[anim=none]:[transition:opacity_.5s] ' +
    'group-data-[view=detail]/show:[transform:translateX(-50%)_translateY(14%)_translate(var(--panx,0px),var(--pany,0px))_scale(calc(1.75*var(--zoom,1)))] ' +
    'group-data-[view=fabric]/show:opacity-0 group-data-[view=fabric]/show:[transform:translateX(-50%)_scale(.94)] ' +
    'group-data-[zoomed=true]/show:touch-none group-data-[zoomed=true]/show:[&_img]:select-none group-data-[zoomed=true]/show:[&_img]:[-webkit-user-drag:none] lt-760:h-[68%]',
  layer:
    'absolute inset-0 size-full object-contain opacity-0 [transform:perspective(1000px)_rotateY(-16deg)_scale(.98)] [transition:opacity_.5s,transform_.8s_var(--ease)] ' +
    '[&.enter]:[transform:perspective(1000px)_rotateY(16deg)_scale(.98)] [&.enter]:[transition:none] [&.on]:opacity-100 [&.on]:[transform:none] ' +
    '[&.drape]:z-[1] [&.drape]:[transition:none] [&.drape]:[animation:drape_.9s_var(--ease)] motion-reduce:[transform:none]! motion-reduce:[transition:opacity_.2s]! motion-reduce:[&.drape]:[animation:none]',
  caption: 'sr',
  swcard:
    'pointer-events-none absolute top-[46%] left-1/2 aspect-square w-[min(56%,440px)] rounded-[28px] opacity-0 [background:var(--sw)_center/cover] ' +
    'shadow-[0_1px_0_rgba(255,255,255,.5)_inset,0_40px_80px_-30px_rgba(15,31,23,.5)] [transform:translate(-50%,-50%)_translateZ(-60px)_rotateX(18deg)_rotateZ(-6deg)] [transition:opacity_.5s,transform_1s_var(--ease)] ' +
    'group-data-[view=fabric]/show:opacity-100 group-data-[view=fabric]/show:[transform:translate(-50%,-50%)_translateZ(40px)_rotateX(8deg)_rotateZ(-3deg)] ' +
    "after:absolute after:inset-0 after:rounded-[inherit] after:bg-[linear-gradient(135deg,rgba(255,255,255,.35),transparent_45%)] after:content-['']",
};

export const chipClasses = {
  chip:
    'absolute z-[3] flex items-center gap-[10px] rounded-[16px] border border-[rgba(255,255,255,.75)] bg-[rgba(255,255,255,.6)] px-[14px] py-[10px] text-[12px] leading-[1.3] whitespace-nowrap text-muted ' +
    'shadow-[0_14px_30px_-14px_rgba(15,31,23,.35)] backdrop-blur-[18px] backdrop-saturate-[1.6] [&_b]:block [&_b]:text-[13px] [&_b]:font-semibold [&_b]:text-text ' +
    'lt-760:rounded-[12px] lt-760:px-[10px] lt-760:py-[7px] lt-760:text-[10.5px] lt-760:[&_b]:text-[11.5px]',
  code: 'top-[13%] left-[15%] [transform:translateZ(90px)] lt-1100:left-[6%] lt-760:top-3 lt-760:left-3 lt-760:[transform:none]',
  codeDot: 'size-2 flex-none rounded-full bg-leaf shadow-[0_0_0_4px_rgba(61,220,132,.25)]',
  moq: 'top-[24%] right-[11%] [transform:translateZ(60px)] lt-1100:hidden',
  fab: 'right-[9%] bottom-[24%] [transform:translateZ(130px)] lt-1100:right-[4%] lt-760:top-[62px] lt-760:right-3 lt-760:bottom-auto lt-760:[transform:none]',
  fabDot:
    'size-[34px] flex-none rounded-full [background:var(--sw)_center/240%] shadow-[inset_0_0_0_1px_rgba(0,0,0,.1),0_4px_10px_-4px_rgba(0,0,0,.4)] lt-760:size-6',
  flip: 'inline-block [animation:flip_.5s_var(--ease)] motion-reduce:[animation:none]',
};

export const railClasses = {
  rail:
    'absolute top-1/2 left-6 z-[4] flex flex-col gap-[10px] [transform:translateY(-50%)] ' +
    'lt-760:top-auto lt-760:right-3 lt-760:bottom-[70px] lt-760:left-auto lt-760:flex-row lt-760:gap-[6px] lt-760:[transform:none]',
  option:
    'flex h-[58px] w-[60px] flex-col items-center justify-center gap-[6px] rounded-[12px] bg-white text-[9.5px] font-semibold tracking-[.02em] text-text ' +
    'shadow-[0_6px_16px_-8px_rgba(15,31,23,.4)] [outline:2px_solid_transparent] outline-offset-[3px] [transition:outline-color_.2s,transform_.3s_var(--ease)] ' +
    'hover:[transform:translateX(3px)] aria-expanded:[outline-color:var(--text)] focus-visible:[outline-color:var(--green-600)] [&_svg]:size-[22px] ' +
    'lt-760:h-12 lt-760:w-[38px] lt-760:[&>span:last-child]:hidden',
  texture: 'size-[22px] rounded-full [background:var(--t)_center/cover] shadow-[inset_0_0_0_1px_rgba(0,0,0,.12)]',
  dots: 'flex',
  dot: 'size-[18px] rounded-full [background:var(--c)_center/220%] shadow-[0_0_0_2px_#fff,inset_0_0_0_1px_rgba(0,0,0,.12)]',
  dotOverlap: '-ml-[6px]',
  view:
    'relative aspect-[4/5] w-[60px] overflow-hidden rounded-[12px] bg-white shadow-[0_6px_16px_-8px_rgba(15,31,23,.4)] [outline:2px_solid_transparent] outline-offset-[3px] ' +
    '[transition:outline-color_.2s,transform_.3s_var(--ease)] hover:[transform:translateX(3px)] aria-pressed:[outline-color:var(--text)] ' +
    'focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2 lt-760:w-[38px]',
  viewImage: 'absolute inset-0 size-full object-contain',
  viewDetail:
    '[&_img]:object-cover [&_img]:[object-position:50%_20%] [&_img]:[transform:scale(1.6)] [&_img]:origin-[50%_18%]',
  viewFabric: '[&_img]:object-cover',
  viewLabel:
    'absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(0,0,0,.55))] px-0 pt-[10px] pb-1 text-center text-[9.5px] font-semibold tracking-[.04em] text-white lt-760:hidden',
};

export const flyClasses = {
  fly:
    'absolute left-[104px] z-[6] w-[280px] rounded-[16px] border border-[rgba(255,255,255,.8)] bg-[rgba(255,255,255,.94)] p-[14px] backdrop-blur-[16px] ' +
    'shadow-[0_24px_44px_-20px_rgba(15,31,23,.5)] [animation:flyIn_.25s_var(--ease)] [&[hidden]]:hidden lt-760:inset-x-3 lt-760:bottom-[130px] lt-760:w-auto lt-760:top-auto!',
  head: 'mb-[10px] flex items-center justify-between text-[13px]',
  close:
    'grid size-7 place-items-center rounded-full text-muted hover:bg-[rgba(15,31,23,.06)] hover:text-text [&_svg]:size-[14px]',
  body: 'grid gap-[6px]',
  row: 'flex items-center justify-between gap-[10px] px-[2px] py-[6px]',
  who: 'text-[12px] font-semibold [&_small]:block [&_small]:font-normal [&_small]:text-muted',
  swatches: 'flex gap-[2px]',
  option:
    'flex w-full items-center gap-[10px] rounded-[11px] border border-line bg-white px-[10px] py-2 text-left [transition:border-color_.2s,box-shadow_.2s] ' +
    'hover:border-[#B9C2BD] aria-checked:border-text aria-checked:shadow-[inset_0_0_0_1px_var(--text)]',
  texture:
    'size-[30px] flex-none rounded-[8px] [background:var(--t)_center/cover] shadow-[inset_0_0_0_1px_rgba(0,0,0,.08)]',
  name: 'block text-[12.5px] font-semibold',
  note: 'block text-[11px] text-muted',
  price: 'ml-auto text-[11.5px] font-semibold whitespace-nowrap text-muted not-italic',
};

export const dockClasses = {
  dock:
    `absolute bottom-[22px] left-1/2 z-[4] flex items-center gap-3 rounded-[999px] py-[6px] pr-[10px] pl-[14px] text-[12px] font-semibold whitespace-nowrap ${glass} ` +
    'shadow-[0_12px_26px_-16px_rgba(15,31,23,.45)] [transform:translateX(-50%)] lt-760:bottom-[14px]',
  group: 'flex items-center gap-[6px]',
  groupNext: 'border-l border-[rgba(15,31,23,.12)] pl-3',
  label: 'mr-[2px] text-[11px] font-medium text-muted lt-760:hidden',
};

// Colour swatch button, shared by the dock, the panel rows and the colour flyout.
export const swatchClasses = {
  button:
    'size-[30px] rounded-full border border-transparent p-[3px] [transition:border-color_.2s,transform_.2s_var(--spring)] hover:[transform:scale(1.12)] ' +
    'aria-checked:border-text focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2',
  dot: `block size-full rounded-full ${swatch}`,
};

export const zoomClasses = {
  root:
    `absolute top-5 right-5 z-[4] flex items-center gap-[2px] rounded-[999px] p-1 ${glass} shadow-[0_12px_26px_-16px_rgba(15,31,23,.45)] [transition:opacity_.3s] ` +
    'group-data-[view=fabric]/show:pointer-events-none group-data-[view=fabric]/show:opacity-0 lt-760:top-3 lt-760:right-3 lt-760:p-[3px]',
  button:
    'grid size-8 place-items-center rounded-full [transition:background_.2s,transform_.2s_var(--spring)] hover:enabled:bg-[rgba(15,31,23,.08)] active:enabled:[transform:scale(.94)] ' +
    'disabled:cursor-default disabled:opacity-30 focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2 [&_svg]:size-[15px] lt-760:size-7',
  value:
    'min-w-[42px] text-center text-[11.5px] font-semibold text-muted [font-variant-numeric:tabular-nums] lt-760:min-w-9 lt-760:text-[10.5px]',
};
