import { ArticleEyebrow } from './ArticleEyebrow';
import { TitleText } from './TitleText';
import { titleClasses } from './classes';

// The page title band. `variant`: about | news | article | sustainability (each page's legacy look).
// `children` render after the title block (Sustainability's four focus links).
export function PageTitle({ variant, title, lead, titleId, eyebrow, reveal = true, children }) {
  const c = titleClasses[variant];
  const rv = reveal ? 'rv' : '';

  if (variant === 'sustainability') {
    return (
      <section className={`page-title ${c.section}`}>
        <div className="wrap">
          <div className={`${c.head} ${rv}`}>
            <div>
              <h1 className={c.h1}>{title}</h1>
            </div>
            <p className={c.lead}>{lead}</p>
          </div>
          {children}
        </div>
      </section>
    );
  }

  return (
    <section className={`page-title ${c.section}`} aria-labelledby={titleId}>
      <div className={`wrap ${rv}`}>
        {eyebrow && <ArticleEyebrow {...eyebrow} classes={c} />}
        <h1 id={titleId} className={c.h1}>
          <TitleText title={title} emClass={c.em} />
        </h1>
        {lead && <p className={c.lead}>{lead}</p>}
        <span className={c.rule} aria-hidden="true" />
      </div>
    </section>
  );
}
