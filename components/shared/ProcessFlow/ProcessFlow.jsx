import { ProcessWidget } from './ProcessWidget';
import { processClasses } from './classes';

// "From purchase order to shipped cartons". `mode`: page (Manufacturing: fills the screen, h1) or
// home (a plain section, h2). Heading, intro and the data come from the content layer.
export function ProcessFlow({ process, mode = 'home' }) {
  const c = processClasses(mode);
  const Heading = mode === 'page' ? 'h1' : 'h2';
  return (
    <section className={c.section} id={mode === 'page' ? 'procurement' : 'process'} aria-labelledby="po-title">
      <div className={c.wrap}>
        <div className={c.head}>
          <div>
            <Heading id="po-title" className={c.title}>
              {process.intro.title}
            </Heading>
          </div>
          <p className={c.lead}>{process.intro.lead}</p>
        </div>
        <ProcessWidget intro={process.intro} steps={process.steps} mode={mode} />
      </div>
    </section>
  );
}
