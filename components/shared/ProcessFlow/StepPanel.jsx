import { CameraIcon } from '@/components/ui/icons/CameraIcon';
import { ShieldCheckIcon } from '@/components/ui/icons/ShieldCheckIcon';
import { Img } from '@/components/ui/Img';
import { cn } from '@/utils/cn';

// One stage's detail panel: photo with caption, step count, title, text, "What we do" and the
// sign-off / delivery box. Only the current panel is shown (hidden otherwise, like the legacy tabs).
export function StepPanel({ step, index, count, active, entering, classes: c }) {
  const n = String(index + 1).padStart(2, '0');
  const Icon = step.you.label === 'You receive' ? CameraIcon : ShieldCheckIcon;
  return (
    <article
      className={cn(c.panel, entering && 'po-enter')}
      role="tabpanel"
      id={`po-p${index + 1}`}
      aria-labelledby={`po-t${index + 1}`}
      tabIndex={0}
      hidden={!active}
    >
      <figure className={c.media}>
        <Img src={step.image.url} alt={step.image.alt} className={c.mediaImg} />
        <span className={c.big} aria-hidden="true">
          {n}
        </span>
        <figcaption className={c.caption}>{step.caption}</figcaption>
      </figure>
      <div className={c.body}>
        <span className={c.count}>
          Step {n} of {String(count).padStart(2, '0')}
        </span>
        <h3 className={c.title}>{step.title}</h3>
        <p className={c.text}>{step.text}</p>
        <div className={c.cols}>
          <div>
            <h4 className={c.colHeading}>What we do</h4>
            <ul className={c.list}>
              {step.does.map((item) => (
                <li key={item} className={c.item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={c.you}>
            <h4 className={c.youHeading}>
              <Icon />
              {step.you.label}
            </h4>
            <p className={c.youText}>{step.you.text}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
