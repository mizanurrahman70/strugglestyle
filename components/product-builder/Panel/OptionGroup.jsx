import { panelClasses as c } from './classes';

// A labelled block of the panel: "Garments  Shirt + Trousers", "Fabric  Cotton poplin · 115 GSM"…
export function OptionGroup({ title, value, children }) {
  return (
    <div className={c.group}>
      <div className={c.groupHead}>
        {title} <span>{value}</span>
      </div>
      {children}
    </div>
  );
}
