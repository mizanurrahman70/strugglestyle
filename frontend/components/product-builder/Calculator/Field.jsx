import { cn } from '@/utils/cn';
import { FieldHint } from './FieldHint';

// A labelled control: label, the bordered control (input or select) with an optional unit, and its hint.
// `labelAttr` names the label's wording field for the editor (data-field).
export function Field({ id, label, labelAttr, unit, bad, hint, wide, children }) {
  return (
    <div className={cn('min-w-0', wide && '[grid-column:1/-1]')}>
      <label
        htmlFor={id}
        {...labelAttr}
        className="mb-[5px] block text-[11.5px] font-semibold tracking-[.04em] text-muted uppercase"
      >
        {label}
      </label>
      <div
        className={cn(
          'flex h-11 items-center rounded-[11px] border border-[#D3D9D5] bg-white [transition:border-color_.2s,box-shadow_.2s] focus-within:border-green-600 focus-within:shadow-[0_0_0_3px_rgba(31,148,87,.15)]',
          bad && 'border-[#D9822B] focus-within:border-[#D9822B]',
        )}
      >
        {children}
        {unit && <span className="pr-3 text-[12px] text-muted">{unit}</span>}
      </div>
      <FieldHint text={hint} />
    </div>
  );
}
