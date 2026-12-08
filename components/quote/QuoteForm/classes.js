// Quote form classes (legacy quote.html: .q-form, .q-block, .q-step, .q-row, .q-f, .q-chips, .q-drop,
// .q-files, .q-consent, .q-submit, .q-done). A field's error state is the `data-bad` attribute on its
// wrapper (`group/f`), which reproduces `.q-f.bad input, .q-f.bad select` and `.q-f.bad .err`.
const control =
  'h-12 w-full rounded-[12px] border border-[#DDD6CA] bg-white px-[14px] text-[15px] text-text ' +
  '[font-family:inherit] [font-weight:inherit] [line-height:inherit] ' +
  '[transition:border-color_.2s,box-shadow_.2s] focus:border-green-600 focus:shadow-[0_0_0_3px_rgba(154,117,48,.15)] focus:outline-0';

export const formClasses = {
  card: 'rounded-[24px] border border-border bg-white p-9 shadow-[0_30px_60px_-40px_rgba(30,25,21,.35)] phone:rounded-[18px] phone:px-[18px] phone:py-[22px]',
  block: 'not-first:mt-[30px] not-first:border-t not-first:border-border not-first:pt-[30px]',
  step: 'mb-[18px] flex items-center gap-3 font-head text-[18px] font-semibold',
  stepNum: 'grid size-7 place-items-center rounded-full bg-green-100 text-[13px] text-green-700',
  row: 'grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-4 gap-y-[14px] phone:grid-cols-[1fr]',
  rowThree: 'grid grid-cols-[repeat(3,minmax(0,1fr))] gap-x-4 gap-y-[14px] phone:grid-cols-[1fr]',
  field: 'group/f flex min-w-0 flex-col gap-[6px]',
  full: '[grid-column:1/-1]',
  label: 'text-[12.5px] font-semibold text-text [&_small]:font-normal [&_small]:text-muted',
  input: `${control} group-data-[bad]/f:border-[#C2410C]!`,
  select: `${control} group-data-[bad]/f:border-[#C2410C]!`,
  textarea: `${control} h-auto min-h-[120px] resize-y py-3`,
  err: 'hidden text-[12px] text-[#C2410C] group-data-[bad]/f:block',
  chips: 'flex flex-wrap gap-2',
  chip: 'group/chip relative cursor-pointer',
  chipInput: 'peer pointer-events-none absolute opacity-0',
  chipText:
    'inline-flex h-10 items-center rounded-[999px] border border-[#DDD6CA] px-4 text-[14px] font-medium ' +
    '[transition:border-color_.2s,background_.2s,color_.2s] group-hover/chip:border-green-600 ' +
    'peer-checked:border-green-800! peer-checked:bg-green-800 peer-checked:text-white ' +
    'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-green-600',
  drop:
    'flex cursor-pointer items-center gap-[14px] rounded-[14px] text-[12.5px] font-semibold text-text border-[1.5px] border-dashed border-[#DDD2BE] bg-soft p-[18px] ' +
    '[transition:border-color_.2s,background_.2s] hover:border-green-600 hover:bg-[#F7F0E0]',
  dropOver: 'border-green-600 bg-[#F7F0E0]',
  dropIcon: 'size-[34px] flex-none rounded-[10px] bg-white p-[7px] text-green-700',
  dropTitle: 'block text-[14px]',
  dropNote: 'text-[12.5px] font-normal text-muted',
  dropInput: 'absolute size-px opacity-0',
  files: 'mt-2 flex flex-wrap gap-[6px]',
  file: 'rounded-[999px] bg-green-100 px-[10px] py-1 text-[12px] text-green-800',
  consent: 'mt-[22px] flex items-start gap-[10px] text-[13px] text-muted',
  consentBox: 'mt-[3px] accent-green-700',
  submit: 'mt-6 flex flex-wrap items-center justify-between gap-4',
  submitBtn: 'px-7 phone:w-full',
  submitNote: 'text-[12.5px] text-muted',
  done: 'animate-[pieceIn_.5s_var(--ease)_both] px-6 py-12 text-center',
  doneIcon: 'mb-[18px] size-16 rounded-full bg-green-100 p-4 text-green-700',
  doneTitle: 'mb-[10px] text-[30px]',
  doneText: 'mx-auto mb-[22px] max-w-[440px] text-muted',
};
