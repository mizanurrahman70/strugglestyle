import { CameraIcon } from '@/components/ui/icons/CameraIcon';
import { ShieldCheckIcon } from '@/components/ui/icons/ShieldCheckIcon';
import { Photo } from '@/components/ui/Photo';
import { cn } from '@/utils/cn';
import { pick } from '@/utils/pick';

// One stage's detail panel: photo with caption, step count, title, text, "What we do" and the
// sign-off / delivery box. Only the current panel is shown (hidden otherwise, like the legacy tabs).
export function StepPanel({ step, index, count, active, entering, mode }) {
  const n = String(index + 1).padStart(2, '0');
  const Icon = step.you.label === 'You receive' ? CameraIcon : ShieldCheckIcon;
  return (
    <article
      className={cn(
        pick(mode, {
          page: 'po-panel grid min-h-[460px] grid-cols-1 gt-1100:min-h-0 desk-tall:min-h-0 desk-tall:flex-1 desk-tall:grid-rows-[auto_minmax(0,1fr)] desk-tall:overflow-hidden desk-taller:flex-none desk-taller:grid-rows-[auto_auto] desk-taller:overflow-visible [&[hidden]]:hidden',
          home: 'po-panel grid min-h-[460px] grid-cols-1 gt-1100:min-h-0 [&[hidden]]:hidden',
        }),
        entering && 'po-enter',
      )}
      role="tabpanel"
      id={`po-p${index + 1}`}
      aria-labelledby={`po-t${index + 1}`}
      tabIndex={0}
      hidden={!active}
    >
      <figure
        className={pick(mode, {
          page: "po-media relative m-0 h-80 overflow-hidden bg-green-900 after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(30,25,21,.6)_0%,transparent_45%)] after:content-[''] lt-760:h-[220px] gt-1100:aspect-[2/1] gt-1100:h-auto desk-tall:aspect-[3/1]",
          home: "po-media relative m-0 h-80 overflow-hidden bg-green-900 after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(30,25,21,.6)_0%,transparent_45%)] after:content-[''] lt-760:h-[220px] gt-1100:aspect-[2/1] gt-1100:h-auto",
        })}
      >
        <Photo
          src={step.image.url}
          alt={step.image.alt}
          sizes="(max-width: 1100px) 100vw, 560px"
          className="absolute inset-0 size-full object-cover"
        />
        <span
          className={
            'absolute top-[14px] right-5 z-[2] hidden font-head text-[72px] leading-none font-bold tracking-[-.05em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.6)] lt-760:top-3 lt-760:right-4 lt-760:text-[52px]'
          }
          aria-hidden="true"
        >
          {n}
        </span>
        <figcaption
          className={
            "absolute bottom-5 left-5 z-[2] inline-flex h-[34px] items-center gap-2 rounded-[999px] border border-[rgba(255,255,255,.35)] bg-[rgba(255,255,255,.16)] px-[14px] text-[13px] font-semibold text-white backdrop-blur-[10px] before:size-[7px] before:rounded-full before:bg-leaf before:content-['']"
          }
        >
          {step.caption}
        </figcaption>
      </figure>
      <div
        className={pick(mode, {
          page: 'po-body flex flex-col px-12 pt-12 pb-10 lt-760:px-5 lt-760:pt-7 lt-760:pb-6 gt-1100:px-9 gt-1100:pt-8 gt-1100:pb-[30px] desk-tall:min-h-0 desk-tall:overflow-y-auto desk-taller:min-h-0 desk-taller:overflow-visible',
          home: 'po-body flex flex-col px-12 pt-12 pb-10 lt-760:px-5 lt-760:pt-7 lt-760:pb-6 gt-1100:px-9 gt-1100:pt-8 gt-1100:pb-[30px]',
        })}
      >
        <span className={'text-[13px] font-semibold tracking-[.08em] text-green-600 uppercase'}>
          Step {n} of {String(count).padStart(2, '0')}
        </span>
        <h3
          className={pick(mode, {
            page: 'mt-[10px] mb-[14px] text-[clamp(26px,2.4vw,34px)] leading-[1.15] font-medium tracking-[-.02em] phone:tracking-[-.015em] desk-tall:mt-[6px] desk-tall:mb-2 desk-tall:text-[28px]',
            home: 'mt-[10px] mb-[14px] text-[clamp(26px,2.4vw,34px)] leading-[1.15] font-medium tracking-[-.02em] phone:tracking-[-.015em]',
          })}
        >
          {step.title}
        </h3>
        <p
          className={pick(mode, {
            page: 'max-w-[560px] text-[16.5px] text-muted desk-tall:text-[14.5px] desk-tall:leading-[1.45]',
            home: 'max-w-[560px] text-[16.5px] text-muted',
          })}
        >
          {step.text}
        </p>
        <div
          className={
            'mt-7 grid grid-cols-[1.2fr_1fr] gap-5 lt-760:grid-cols-1 gt-1100:mt-[22px] gt-1100:grid-cols-1 gt-1100:gap-[18px]'
          }
        >
          <div>
            <h4
              className={pick(mode, {
                page: 'mb-3 text-[13px] font-medium tracking-[.06em] text-muted uppercase desk-tall:mb-[6px]',
                home: 'mb-3 text-[13px] font-medium tracking-[.06em] text-muted uppercase',
              })}
            >
              What we do
            </h4>
            <ul
              className={pick(mode, {
                page: 'grid list-none gap-[10px] desk-tall:gap-[6px]',
                home: 'grid list-none gap-[10px]',
              })}
            >
              {step.does.map((item) => (
                <li
                  key={item}
                  className={pick(mode, {
                    page: 'po-check-li flex gap-[10px] text-[15px] leading-[1.45] text-[#3A3128] desk-tall:text-[13.5px]',
                    home: 'po-check-li flex gap-[10px] text-[15px] leading-[1.45] text-[#3A3128]',
                  })}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div
            className={pick(mode, {
              page: 'self-start rounded-small border border-border bg-white px-5 py-[18px] shadow-card desk-tall:px-[14px] desk-tall:py-[10px]',
              home: 'self-start rounded-small border border-border bg-white px-5 py-[18px] shadow-card',
            })}
          >
            <h4
              className={pick(mode, {
                page: 'mb-3 flex items-center gap-2 text-[13px] font-medium tracking-[.06em] text-green-700 uppercase desk-tall:mb-[6px] [&_svg]:size-4',
                home: 'mb-3 flex items-center gap-2 text-[13px] font-medium tracking-[.06em] text-green-700 uppercase [&_svg]:size-4',
              })}
            >
              <Icon />
              {step.you.label}
            </h4>
            <p className={'text-[15px] leading-[1.5] font-medium text-text'}>{step.you.text}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
