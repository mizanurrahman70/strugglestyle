import { CeoCard } from './CeoCard';
import { CeoLetter } from './CeoLetter';

// "Message from the CEO": portrait card beside the letter and signature.
// "Message from the CEO" classes (legacy .ceo-*). The letter is set in the logo's serif.
export function CeoMessage({ ceo }) {
  return (
    <section className="pt-[72px] phone:pt-14" aria-labelledby="ceo-title">
      <div className="wrap grid grid-cols-[300px_1fr] items-start gap-[72px] lt-960:grid-cols-[1fr] lt-960:gap-12">
        <CeoCard ceo={ceo} />
        <div className="rv" style={{ '--d': '.1s' }}>
          <h2 id="ceo-title" className="mb-6 text-[clamp(28px,3vw,40px)]">
            {ceo.title}
          </h2>
          <p className="max-w-[680px] text-[20px] leading-[1.7] text-text">{ceo.first}</p>
          <CeoLetter letter={ceo.letter} />
          <div className="mt-10 max-w-[680px] border-t border-border pt-7">
            <b className="block font-head text-[22px] font-semibold">{ceo.signature.name}</b>
            <span className="text-[15px] text-muted">{ceo.signature.role}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
