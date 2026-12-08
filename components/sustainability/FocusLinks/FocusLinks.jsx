import { FocusIcon } from './FocusIcon';
import { focusClasses as c } from './classes';

// The focus areas as numbered links to each section below.
export function FocusLinks({ focus }) {
  return (
    <ul className={c.list} style={{ '--d': '.1s' }}>
      {focus.map((f) => (
        <li key={f.href}>
          <a href={f.href} className={c.link}>
            <i className={c.icon}>
              <FocusIcon name={f.icon} />
            </i>
            <b className={c.title}>{f.title}</b>
            <span className={c.text}>{f.text}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
