import { panelClasses as c } from './classes';

// The look's name (the page heading) and its style code.
export function LookTitle({ name, code }) {
  return (
    <>
      <h1 id="lookName" className={c.title}>
        {name}
      </h1>
      <div className={c.code}>{code}</div>
    </>
  );
}
