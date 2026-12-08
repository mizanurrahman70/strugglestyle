import { cn } from '@/utils/cn';
import { DocumentIcon } from '@/components/ui/icons/DocumentIcon';
import { ShipIcon } from '@/components/ui/icons/ShipIcon';
import { Img } from '@/components/ui/Img';

// One box of the flow chart: a stage photo (or an icon tile for the first and last), its number,
// title and subtitle. Selecting it jumps to that stage.
export function FlowNode({ step, index, current, classes: c, onSelect, area }) {
  const { node } = step;
  const Icon = index === 0 ? DocumentIcon : ShipIcon;
  return (
    <button
      type="button"
      className={cn(c.node, node.terminal && c.nodeTerm, area, index < current && 'po-node-done')}
      data-step={index}
      data-on={index === current ? '' : undefined}
      aria-controls={`po-p${index + 1}`}
      aria-current={index === current ? 'step' : undefined}
      onClick={() => onSelect(index)}
    >
      {node.terminal ? (
        <i className={c.nodeIcon} aria-hidden="true">
          <Icon />
        </i>
      ) : (
        <Img src={node.image} alt="" className={c.nodeImg} loading="eager" />
      )}
      <span>
        <small className={node.terminal ? c.nodeNumberTerm : c.nodeNumber}>{node.number}</small>
        <b className={c.nodeTitle}>{node.title}</b>
        <em className={c.nodeSub}>{node.subtitle}</em>
      </span>
    </button>
  );
}
