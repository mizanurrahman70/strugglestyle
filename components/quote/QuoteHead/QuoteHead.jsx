import { Eyebrow } from '@/components/ui/Eyebrow';

// The page heading: eyebrow, h1 and the intro line.
// Quote page head and layout (legacy quote.html: .q-page, .q-head, .q-grid).
export function QuoteHead({ head }) {
  return (
    <div className="mb-10 max-w-[720px] phone:mb-6 phone:text-center">
      <Eyebrow dot className="text-[12.5px] font-semibold tracking-[.08em] text-green-700 uppercase">
        {head.eyebrow}
      </Eyebrow>
      <h1 className="mt-3 mb-[14px] text-[clamp(34px,4vw,52px)]">{head.title}</h1>
      <p className="max-w-[600px] phone:mx-auto text-[17px] text-muted phone:text-[15.5px]">{head.lead}</p>
    </div>
  );
}
