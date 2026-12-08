import { pick } from '@/utils/pick';

// "Locations" column: one address block per office.
export function FooterLocations({ offices, variant }) {
  return (
    <div className={pick(variant, { 'base home doc product': 'grid content-start gap-[18px]', article: '' })}>
      <h5
        className={pick(variant, {
          'base home product': 'mb-0 text-[15px] font-semibold text-white',
          doc: 'mb-0 text-[15px] font-medium text-white',
          article: 'mb-[18px] font-body text-[15px] font-semibold text-white',
        })}
      >
        Locations
      </h5>
      {offices.map((office) => (
        <address
          key={office.id}
          className={pick(variant, {
            'base doc product': 'pl-0 text-[14px] leading-[1.6] not-italic',
            home: 'pl-0 text-[14px] leading-[1.6] tracking-[.04em] not-italic',
            article: 'mb-[10px] text-[13px] leading-[1.7] not-italic',
          })}
        >
          <b className={'block font-semibold text-white'}>{office.name}</b>
          {office.address}
        </address>
      ))}
    </div>
  );
}
