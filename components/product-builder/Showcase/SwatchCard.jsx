import { showClasses as c } from './classes';

// The fabric view: the swatch as a floating card in front of the pedestal.
export function SwatchCard({ swatch }) {
  return <div className={c.swcard} style={{ '--sw': `url('${swatch}')` }} aria-hidden="true" />;
}
