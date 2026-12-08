// Lookbook classes (legacy 4c: .lookbook-sec, .lb-*, .ring, .look, .inlook, .pieces, .il-facts).
// Only the ≤700px-tall tier of the panel is live in legacy: its ≤820 block sits before the base .inlook/.pieces/
// .ring-ui rules in the source, so those later base rules win and the 820 tier never shows. It is not ported.
// Exception: the button padding (.inlook .btn) has higher specificity, so its 820 and 700 values are live.
export const lookbookClasses = {
  section: 'border-t border-border p-0 scroll-mt-0 gt-1180:snap-start',
  srOnly: 'sr-only',
  stage:
    'rv grid h-[680px] grid-cols-[minmax(0,1fr)_clamp(380px,26vw,460px)] border-y border-border bg-[radial-gradient(80%_80%_at_50%_30%,#FFFFFF_0%,#F5F1E9_60%,#EAE3D6_100%)] ' +
    'gt-1180:h-[max(500px,calc(100svh-84px))] gt-1180:max-h-[1100px] lt-1180:h-auto lt-1180:grid-cols-1',
  left: 'relative isolate z-0 overflow-hidden [--cx:50%] gt-1180:[--lw:clamp(140px,calc((100svh-84px)*.27),340px)] lt-1180:h-[540px]',
  pad: 'pr-7 pl-[max(28px,calc((100vw_-_var(--max))_/_2_+_32px))]',
  word:
    'pointer-events-none absolute inset-x-0 top-[46%] z-0 text-center font-head text-[clamp(90px,12vw,190px)] leading-[1] font-black tracking-[-.04em] whitespace-nowrap text-transparent ' +
    '[-webkit-text-stroke:1.5px_rgba(43,36,28,.13)] [transform:translateY(-50%)] [transition:opacity_.4s]',
  wordSwap: 'opacity-0',
  ring: 'absolute inset-0 phone:h-[500px] cursor-grab touch-pan-y outline-none select-none data-[dragging=true]:cursor-grabbing',
  platform:
    'absolute bottom-[6%] left-[var(--cx)] z-[1] aspect-[1/.22] w-[96%] rounded-[50%] bg-[radial-gradient(closest-side,#FFFFFF_0%,#F2EDE3_70%,#E6DDCC_100%)] [transform:translateX(-50%)] ' +
    'shadow-[0_30px_60px_-20px_rgba(43,36,28,.25),inset_0_-10px_30px_rgba(43,36,28,.08)] ' +
    "before:absolute before:inset-[12%] before:rounded-[50%] before:border before:border-dashed before:border-[rgba(43,36,28,.16)] before:content-[''] " +
    "after:absolute after:inset-[30%] after:rounded-[50%] after:border after:border-solid after:border-[rgba(43,36,28,.08)] after:content-['']",
  spin: 'absolute inset-0 rounded-[50%] bg-[conic-gradient(from_var(--spin,0deg),transparent_0_20deg,rgba(140,107,39,.10)_30deg,transparent_60deg_200deg,rgba(140,107,39,.07)_210deg,transparent_240deg)]',
  look:
    'group/look absolute bottom-[9%] left-[var(--cx)] -ml-[100px] w-[200px] origin-[50%_100%] will-change-[transform,opacity] ' +
    'gt-1180:ml-[calc(var(--lw)/-2)] gt-1180:w-[var(--lw)]',
  photo:
    'relative aspect-[3/4.3] overflow-hidden rounded-[26px] bg-[#ddd] shadow-[0_40px_50px_-30px_rgba(0,0,0,.4)] ' +
    'group-data-[front=true]/look:[outline:3px_solid_var(--leaf)] group-data-[front=true]/look:outline-offset-[5px]',
  image: 'pointer-events-none size-full object-cover [object-position:center_15%]',
  label:
    'absolute bottom-[14px] left-[14px] flex h-8 items-center rounded-[999px] bg-[rgba(255,255,255,.92)] px-[14px] text-[13px] font-semibold opacity-0 [transition:opacity_.3s] ' +
    'group-data-[front=true]/look:opacity-100',
  shadow:
    'absolute inset-x-[10%] -bottom-[14px] -z-[1] h-5 rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,.28),transparent)]',
  ui: 'absolute inset-x-0 bottom-5 z-[300]',
  uiRow: 'flex items-center justify-between',
  hint: 'flex items-center gap-[10px] text-[13px] font-semibold text-muted',
  hintIcon:
    'grid size-10 place-items-center rounded-full border border-border bg-white [animation:nudge_2.4s_ease-in-out_infinite] [&_svg]:size-[18px]',
  nav: 'flex items-center gap-[10px]',
  count: 'mr-[6px] font-head text-[15px] font-semibold text-muted [font-variant-numeric:tabular-nums] [&_b]:text-text',
  navButton:
    'grid size-[50px] place-items-center rounded-full border-0 bg-green-100 [transition:background_.25s,color_.25s,border-color_.25s] hover:bg-green-700 hover:text-white [&_svg]:size-[18px]',
};

export const panelClasses = {
  panel:
    'relative z-[1] flex min-w-0 flex-col justify-start border-l border-border bg-white px-10 pt-10 pb-8 ' +
    'gt-1180:overflow-y-auto gt-1180:[overscroll-behavior:contain] lt-1180:border-t lt-1180:border-l-0 lt-1180:px-8 lt-1180:py-7 ' +
    ' wide-short-700:px-7 wide-short-700:pt-4 wide-short-700:pb-3',
  top: 'mb-[14px] flex items-center justify-between',
  number: 'font-head text-[14px] font-semibold tracking-[.02em] text-green-700',
  pieceCount: 'rounded-[999px] bg-green-100 px-[11px] py-[5px] text-[12px] font-semibold text-green-700',
  name: 'text-[28px] leading-[1.05] tracking-[-.02em] [animation:pieceIn_.45s_var(--ease)_both] wide-short-700:text-[22px]',
  category: 'mt-[6px] mb-[18px] text-[14px] text-muted [&_b]:text-text wide-short-700:mt-[2px] wide-short-700:mb-[6px]',
  heading: 'mb-[6px] font-body text-[12.5px] font-semibold text-muted',
  pieces: 'mb-[18px] list-none border-t border-border wide-short-700:mb-2',
  piece:
    'grid grid-cols-[44px_1fr_auto] items-center gap-3 border-b border-border py-[10px] [animation:pieceIn_.45s_var(--ease)_both] [animation-delay:calc(var(--k)*.06s)] ' +
    ' wide-short-700:gap-[10px] wide-short-700:py-1',
  swatch:
    'size-11 rounded-[12px] bg-soft object-cover shadow-[inset_0_0_0_1px_rgba(0,0,0,.06)] wide-short-700:size-[30px] wide-short-700:rounded-[8px]',
  pieceName: 'block text-[14px] leading-[1.3] font-semibold',
  pieceDetail: 'mt-[2px] block text-[12.5px] text-muted',
  pieceMoq: 'text-right text-[11.5px] leading-[1.3] font-semibold whitespace-nowrap text-muted not-italic',
  pieceMoqValue: 'block text-[13.5px] text-text',
  button: 'w-full wide-mid-820:py-3 wide-short-700:py-[10px]',
  facts: 'mt-[18px] border-t border-border wide-short-700:mt-[6px]',
  fact: 'flex justify-between gap-4 border-b border-border py-[10px] wide-short-700:py-1',
  factLabel: 'text-[13px] text-muted',
  factValue: 'text-right text-[13.5px] leading-[1.3] font-semibold',
};
