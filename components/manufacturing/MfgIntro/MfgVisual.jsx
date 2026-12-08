import { Img } from '@/components/ui/Img';
import { FactoryIcon } from '@/components/ui/icons/FactoryIcon';
import { ShieldCheckIcon } from '@/components/ui/icons/ShieldCheckIcon';

// The photo stack: main photo with the location label, the inset photo, and the quality badge.
export function MfgVisual({ images, label, badge }) {
  return (
    <div className="group/vis relative rv pr-14 pb-14 lt-960:max-w-[620px] phone:pr-7 phone:pb-10">
      <div
        className={
          "relative aspect-[4/5] overflow-hidden rounded-big after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(30,25,21,.5)_0%,transparent_30%)] after:content-['']"
        }
      >
        <Img
          media={images.main}
          className="size-full object-cover [transition:transform_1.6s_var(--ease)] group-hover/vis:[transform:scale(1.04)]"
        />
        <div className="absolute top-[22px] right-[22px] left-[22px] z-[2] flex items-center gap-3 text-white">
          <i className="grid size-[42px] shrink-0 place-items-center rounded-[12px] border border-[rgba(255,255,255,.3)] bg-[rgba(255,255,255,.18)] backdrop-blur-[10px] [&_svg]:size-5">
            <FactoryIcon strokeWidth="1.8" />
          </i>
          <div>
            <b className="block font-head text-[18px] font-semibold">{label.title}</b>
            <span className="text-[13.5px] text-[rgba(255,255,255,.85)]">{label.text}</span>
          </div>
        </div>
      </div>
      <div className="absolute right-0 bottom-0 aspect-square w-[48%] overflow-hidden rounded-std border-8 border-soft shadow-lg [&_img]:size-full [&_img]:object-cover">
        <Img media={images.inset} />
      </div>
      <div className="absolute bottom-[84px] left-6 z-[2] flex items-center gap-[14px] rounded-std bg-white px-5 py-4 shadow-lg phone:bottom-14 phone:left-[14px] phone:px-[14px] phone:py-3">
        <span className="relative grid size-[46px] flex-none cursor-default place-items-center rounded-full bg-green-800 text-[13px] text-white [&_svg]:size-[22px]">
          <ShieldCheckIcon strokeWidth="1.8" />
        </span>
        <div>
          <b className="block font-head text-[16px]">{badge.title}</b>
          <span className="text-[13px] text-muted">{badge.text}</span>
        </div>
      </div>
    </div>
  );
}
