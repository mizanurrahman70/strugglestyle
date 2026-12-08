import { sideClasses as c } from './classes';

// "What happens next": the three numbered steps.
export function NextSteps({ copy }) {
  return (
    <div className={c.card}>
      <h3 className={c.title}>{copy.title}</h3>
      <ol className={c.steps}>
        {copy.steps.map((step) => (
          <li className={c.step} key={step.id}>
            <span>
              <b className={c.stepTitle}>{step.title}</b>
              {step.text}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
