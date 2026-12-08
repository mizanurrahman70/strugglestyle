import { CertLogos } from './CertLogos';
import { glanceClasses as c } from './classes';

// The white summary card: name, blurb, three headline numbers and the certifications.
export function FactoryCard({ factory }) {
  return (
    <div className={c.card}>
      <h3 className={c.cardTitle}>{factory.title}</h3>
      <p className={c.cardText}>{factory.text}</p>
      <div className={c.nums}>
        {factory.numbers.map((n) => (
          <div key={n.label}>
            <strong className={c.numValue}>{n.value}</strong>
            <span className={c.numLabel}>{n.label}</span>
          </div>
        ))}
      </div>
      <div className={c.certs}>
        <b className={c.certsLabel}>{factory.certsLabel}</b>
        {factory.certLogos.length > 0 ? (
          <CertLogos logos={factory.certLogos} />
        ) : (
          <span className={c.pending}>{factory.certsPending}</span>
        )}
      </div>
    </div>
  );
}
