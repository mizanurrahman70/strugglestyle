import { CeoCard } from './CeoCard';
import { CeoLetter } from './CeoLetter';
import { ceoClasses as c } from './classes';

// "Message from the CEO": portrait card beside the letter and signature.
export function CeoMessage({ ceo }) {
  return (
    <section className={c.section} aria-labelledby="ceo-title">
      <div className={c.grid}>
        <CeoCard ceo={ceo} />
        <div className={c.copy} style={{ '--d': '.1s' }}>
          <h2 id="ceo-title" className={c.title}>
            {ceo.title}
          </h2>
          <p className={c.first}>{ceo.first}</p>
          <CeoLetter letter={ceo.letter} />
          <div className={c.sign}>
            <b className={c.signName}>{ceo.signature.name}</b>
            <span className={c.signRole}>{ceo.signature.role}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
