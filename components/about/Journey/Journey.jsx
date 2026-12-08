import Link from 'next/link';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { TitleText } from '@/components/shared/PageTitle/TitleText';
import { aboutLink } from '../linkClasses';
import { JourneyMedia } from './JourneyMedia';
import { journeyClasses as c } from './classes';

// "Let's begin the journey with us": copy, three steps and two actions beside a linked photo.
export function Journey({ journey }) {
  return (
    <section className={c.section} aria-labelledby="journey-title">
      <div className={c.grid}>
        <div className="rv">
          <h2 id="journey-title" className={c.title}>
            <TitleText title={journey.title} emClass={c.em} />
          </h2>
          <p className={c.text}>{journey.text}</p>
          <ol className={c.steps}>
            {journey.steps.map((s, i) => (
              <li key={s.number} className={c.step(i === 0)}>
                <i className={c.stepNumber}>{s.number}</i>
                <b className={c.stepTitle}>{s.title}</b>
                <span className={c.stepText}>{s.text}</span>
              </li>
            ))}
          </ol>
          <div className={c.actions}>
            <Link href={journey.primary.href} className={c.button}>
              {journey.primary.label}
              <i className={c.buttonIcon}>
                <ArrowRightIcon />
              </i>
            </Link>
            <Link href={journey.secondary.href} className={aboutLink}>
              {journey.secondary.label}
            </Link>
          </div>
        </div>
        <JourneyMedia media={journey.media} />
      </div>
    </section>
  );
}
