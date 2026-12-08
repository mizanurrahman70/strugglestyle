// "What happens next": the three numbered steps.
export function NextSteps({ copy }) {
  return (
    <div className="rounded-[20px] border border-border bg-white p-6">
      <h3 className="mb-[14px] text-[16px]">{copy.title}</h3>
      <ol className="grid list-none gap-[14px] [counter-reset:s]">
        {copy.steps.map((step) => (
          <li
            className="grid grid-cols-[30px_1fr] gap-3 text-[13.5px] text-muted before:grid before:size-[30px] before:place-items-center before:rounded-full before:border before:border-border before:text-[12.5px] before:font-semibold before:text-green-700 before:content-[counter(s)] before:[counter-increment:s]"
            key={step.id}
          >
            <span>
              <b className="block text-[14px] text-text">{step.title}</b>
              {step.text}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
