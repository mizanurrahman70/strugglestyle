import { Img } from '@/components/ui/Img';

// One look on the ring. The ring hook positions it (transform, stacking, blur) through `cardRef`;
// `front` only switches the label and the gold outline on.
export function LookCard({ look, front, cardRef, onSelect }) {
  return (
    <div
      className={`look ${'group/look absolute bottom-[9%] left-[var(--cx)] -ml-[100px] w-[200px] origin-[50%_100%] will-change-[transform,opacity] gt-1180:ml-[calc(var(--lw)/-2)] gt-1180:w-[var(--lw)]'}`}
      data-front={front}
      data-editor-live
      ref={cardRef}
      onClick={onSelect}
    >
      <div className="relative aspect-[3/4.3] overflow-hidden rounded-[26px] bg-[#ddd] shadow-[0_40px_50px_-30px_rgba(0,0,0,.4)] group-data-[front=true]/look:[outline:3px_solid_var(--leaf)] group-data-[front=true]/look:outline-offset-[5px]">
        <Img
          media={look.image}
          alt={look.image.alt || look.name}
          draggable="false"
          className="pointer-events-none size-full object-cover [object-position:center_15%]"
        />
        <span className="absolute bottom-[14px] left-[14px] flex h-8 items-center rounded-[999px] bg-[rgba(255,255,255,.92)] px-[14px] text-[13px] font-semibold opacity-0 [transition:opacity_.3s] group-data-[front=true]/look:opacity-100">
          {look.name}
        </span>
      </div>
      <span className="absolute inset-x-[10%] -bottom-[14px] -z-[1] h-5 rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,.28),transparent)]" />
    </div>
  );
}
