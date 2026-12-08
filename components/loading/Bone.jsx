import { skeletonClasses as c } from './classes';

// One shimmering placeholder bar. Size and top margin are set per bar, as in legacy.
export function Bone({ width, height, minWidth, marginTop }) {
  return <i className={c.bone} style={{ width, height, minWidth, marginTop }} />;
}
