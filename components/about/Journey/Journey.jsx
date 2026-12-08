import Link from 'next/link';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { TitleText } from '@/components/shared/PageTitle/TitleText';
import { JourneyMedia } from './JourneyMedia';

// "Let's begin the journey with us": copy, three steps and two actions beside a linked photo.
// The underlined text link used on About (legacy .j-link): journey "Request a quote" and team "Work with our team".
// "Let's begin the journey" band (legacy .journey, .j-*).
export function Journey({ journey }) {
  return (
    <section
      className="journey relative overflow-hidden border-t border-border bg-soft py-28 text-text phone:py-[88px]"
      aria-labelledby="journey-title"
    >
      <div className="relative z-[1] wrap grid grid-cols-[1fr_1.05fr] items-center gap-[88px] lt-960:grid-cols-[1fr] lt-960:gap-16">
        <div className="rv">
          <h2
            id="journey-title"
            className="mt-[22px] mb-[26px] text-[clamp(38px,4.6vw,64px)] leading-[1.02] tracking-[-.04em] text-text"
          >
            <TitleText title={journey.title} emClass={'not-italic text-green-700'} />
          </h2>
          <p className="max-w-[470px] text-[17px] leading-[1.75] text-muted">{journey.text}</p>
          <ol className="mt-11 grid list-none grid-cols-[repeat(3,1fr)] border-t border-border phone:grid-cols-[1fr]">
            {journey.steps.map((s, i) => (
              <li
                key={s.number}
                className={
                  i === 0
                    ? 'pt-5 pr-[18px] phone:border-b phone:border-border phone:py-4 phone:pr-0'
                    : 'border-l border-border pt-5 pl-[18px] phone:border-b phone:border-l-0 phone:py-4 phone:pl-0'
                }
              >
                <i className="block font-head text-[13px] font-semibold tracking-[.06em] text-orange not-italic">
                  {s.number}
                </i>
                <b className="mt-[6px] block font-head text-[17px] font-semibold text-text">{s.title}</b>
                <span className="text-[13.5px] leading-[1.45] text-muted">{s.text}</span>
              </li>
            ))}
          </ol>
          <div className="mt-11 flex flex-wrap items-center gap-7">
            <Link
              href={journey.primary.href}
              className="group/jb inline-flex h-[60px] items-center gap-4 rounded-[999px] bg-green-700 pr-[10px] pl-[30px] text-[15.5px] font-semibold text-white [transition:background_.3s,box-shadow_.3s] hover:bg-green-800 hover:shadow-[0_14px_34px_-12px_rgba(140,107,39,.5)]"
            >
              {journey.primary.label}
              <i className="grid size-[42px] place-items-center rounded-full bg-white text-green-700 [transition:transform_.35s_var(--ease),background_.3s] group-hover/jb:[transform:rotate(-45deg)] [&_svg]:size-[18px]">
                <ArrowRightIcon />
              </i>
            </Link>
            <Link
              href={journey.secondary.href}
              className="border-b-2 border-orange pb-[3px] text-[15px] font-medium text-green-800 [transition:color_.2s,border-color_.2s] hover:text-green-700"
            >
              {journey.secondary.label}
            </Link>
          </div>
        </div>
        <JourneyMedia media={journey.media} />
      </div>
    </section>
  );
}
