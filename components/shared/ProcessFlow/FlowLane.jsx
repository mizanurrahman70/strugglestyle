import { FlowNode } from './FlowNode';

// A team lane: a dashed box with a header and its stage nodes.
export function FlowLane({ id, area, icon: Icon, title, team, steps, offset, current, classes: c, onSelect }) {
  return (
    <div className={`${c.lane} ${area}`} id={id}>
      <div className={c.laneHead}>
        <i className={c.laneIcon}>
          <Icon />
        </i>
        <div>
          <b className={c.laneTitle}>{title}</b>
          <span className={c.laneTeam}>{team}</span>
        </div>
      </div>
      {steps.map((step, i) => (
        <FlowNode key={step.id} step={step} index={offset + i} current={current} classes={c} onSelect={onSelect} />
      ))}
    </div>
  );
}
