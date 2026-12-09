import { ProcessWidget } from './ProcessWidget';
import { pick } from '@/utils/pick';

// "From purchase order to shipped cartons". `mode`: page (Manufacturing: fills the screen, h1) or
// home (a plain section, h2). Heading, intro and the data come from the content layer.
export function ProcessFlow({ process, mode = 'home' }) {
  const Heading = mode === 'page' ? 'h1' : 'h2';
  return (
    <section
      className={pick(mode, {
        page: 'po-sec min-h-[calc(100svh-var(--header-h))] bg-bg pt-8 pb-16 lt-760:pt-6 lt-760:pb-14 desk-tall:h-[calc(100svh-var(--header-h))] desk-tall:min-h-0 desk-tall:overflow-hidden desk-tall:py-4',
        home: 'po-sec bg-bg py-28 lt-760:pt-[72px] lt-760:pb-20',
      })}
      id={mode === 'page' ? 'procurement' : 'process'}
      aria-labelledby="po-title"
    >
      <div className={pick(mode, { page: 'wrap desk-tall:flex desk-tall:h-full desk-tall:flex-col', home: 'wrap' })}>
        <div
          className={pick(mode, {
            page: 'mb-8 grid rv grid-cols-1 justify-items-center gap-[14px] text-center lt-1100:gap-5 lt-760:mb-7 lt-760:gap-[14px] desk-tall:mb-4 desk-tall:gap-2',
            home: 'mb-14 grid rv grid-cols-1 justify-items-center gap-[18px] text-center lt-1100:gap-5',
          })}
        >
          <div>
            <Heading
              id="po-title"
              className={pick(mode, {
                page: 'mt-2 max-w-none text-[clamp(32px,3.6vw,48px)] leading-[1.1] font-medium tracking-[-.02em] text-balance phone:tracking-[-.015em] desk-tall:mt-0 desk-tall:text-[clamp(28px,3vw,40px)]',
                home: 'm-0 max-w-none leading-[1.1] font-medium tracking-[-.02em] text-balance phone:tracking-[-.015em]',
              })}
            >
              {process.intro.title}
            </Heading>
          </div>
          <p
            className={pick(mode, {
              page: 'lead mx-auto max-w-[860px] leading-[1.7] text-balance desk-tall:text-[15px] desk-tall:leading-[1.45]',
              home: 'lead mx-auto max-w-[860px] leading-[1.7] text-balance',
            })}
          >
            {process.intro.lead}
          </p>
        </div>
        <ProcessWidget intro={process.intro} steps={process.steps} mode={mode} />
      </div>
    </section>
  );
}
