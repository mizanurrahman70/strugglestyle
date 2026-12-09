import { CertLogos } from './CertLogos';

// The white summary card: name, blurb, three headline numbers and the certifications.
export function FactoryCard({ factory }) {
  return (
    <div
      className={
        "relative rounded-big border border-border bg-white p-9 before:pointer-events-none before:absolute before:inset-[10px] before:rounded-[calc(var(--r-lg)_-_8px)] before:border before:border-dashed before:border-[rgba(140,107,39,.28)] before:content-[''] phone:px-[22px] phone:py-7"
      }
    >
      <h3 className="mb-3 text-[clamp(26px,2.4vw,32px)]">{factory.title}</h3>
      <p className="text-[15.5px] text-muted">{factory.text}</p>
      <div className="my-7 grid grid-cols-[repeat(3,1fr)] gap-4 border-y border-border py-6">
        {factory.numbers.map((n) => (
          <div key={n.label}>
            <strong className="block font-head text-[36px] leading-none font-semibold tracking-[-.03em] text-green-800 phone:text-[24px]">
              {n.value}
            </strong>
            <span className="mt-2 block text-[14px] text-muted">{n.label}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <b className="mb-[2px] w-full text-[13.5px] font-semibold">{factory.certsLabel}</b>
        {factory.certLogos.length > 0 ? (
          <CertLogos logos={factory.certLogos} />
        ) : (
          <span className="inline-flex h-[30px] items-center rounded-[999px] border border-dashed border-border bg-soft px-3 text-[13px] font-medium text-muted">
            {factory.certsPending}
          </span>
        )}
      </div>
    </div>
  );
}
