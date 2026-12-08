import { ArticleEyebrow } from './ArticleEyebrow';
import { TitleText } from './TitleText';
import { pick } from '@/utils/pick';

// The page title band. `variant`: about | news | article | sustainability (each page's legacy look).
// `children` render after the title block (Sustainability's four focus links).
export function PageTitle({ variant, title, lead, titleId, eyebrow, reveal = true, children }) {
  const rv = reveal ? 'rv' : '';

  if (variant === 'sustainability') {
    return (
      <section
        className={`page-title ${pick(variant, { 'about news article': 'border-b border-border bg-soft pt-[100px] pb-16 text-center phone:pt-[88px] phone:pb-12', sustainability: 'border-b border-border bg-soft pt-[84px] pb-24 phone:pt-[72px] phone:pb-16' })}`}
      >
        <div className="wrap">
          <div
            className={`${pick(variant, { 'about news article': undefined, sustainability: 'grid grid-cols-1 justify-items-center gap-5 text-center lt-960:gap-4' })} ${rv}`}
          >
            <div>
              <h1
                className={pick(variant, {
                  about:
                    'mx-auto max-w-[22ch] text-[clamp(32px,3.6vw,48px)] leading-[1.12] tracking-[-.03em] text-balance desk-tall:text-[clamp(28px,3vw,40px)]',
                  'news article':
                    'mx-auto mb-[14px] max-w-[22ch] text-[clamp(32px,3.6vw,48px)] leading-[1.12] tracking-[-.03em] text-balance',
                  sustainability:
                    'mt-4 text-[clamp(32px,3.6vw,48px)] tracking-[-.035em] desk-tall:text-[clamp(28px,3vw,40px)]',
                })}
              >
                {title}
              </h1>
            </div>
            <p
              className={pick(variant, {
                about: undefined,
                news: 'lead mx-auto max-w-[640px]',
                article: 'lead mx-auto max-w-[720px] text-[18px] text-pretty text-muted phone:text-[16px]',
                sustainability: 'lead mx-auto max-w-[720px] text-balance',
              })}
            >
              {lead}
            </p>
          </div>
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      className={`page-title ${pick(variant, { 'about news article': 'border-b border-border bg-soft pt-[100px] pb-16 text-center phone:pt-[88px] phone:pb-12', sustainability: 'border-b border-border bg-soft pt-[84px] pb-24 phone:pt-[72px] phone:pb-16' })}`}
      aria-labelledby={titleId}
    >
      <div className={`wrap ${rv}`}>
        {eyebrow && <ArticleEyebrow {...eyebrow} variant={variant} />}
        <h1
          id={titleId}
          className={pick(variant, {
            about:
              'mx-auto max-w-[22ch] text-[clamp(32px,3.6vw,48px)] leading-[1.12] tracking-[-.03em] text-balance desk-tall:text-[clamp(28px,3vw,40px)]',
            'news article':
              'mx-auto mb-[14px] max-w-[22ch] text-[clamp(32px,3.6vw,48px)] leading-[1.12] tracking-[-.03em] text-balance',
            sustainability:
              'mt-4 text-[clamp(32px,3.6vw,48px)] tracking-[-.035em] desk-tall:text-[clamp(28px,3vw,40px)]',
          })}
        >
          <TitleText
            title={title}
            emClass={pick(variant, { about: 'not-italic text-green-700', 'news article sustainability': undefined })}
          />
        </h1>
        {lead && (
          <p
            className={pick(variant, {
              about: undefined,
              news: 'lead mx-auto max-w-[640px]',
              article: 'lead mx-auto max-w-[720px] text-[18px] text-pretty text-muted phone:text-[16px]',
              sustainability: 'lead mx-auto max-w-[720px] text-balance',
            })}
          >
            {lead}
          </p>
        )}
        <span
          className={pick(variant, {
            'about news article': 'mx-auto mt-7 block h-[6px] w-24 rounded-[3px] bg-orange',
            sustainability: undefined,
          })}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
