import { CertTile } from './CertTile';

// Two rows scrolling in opposite directions (the second row in reverse order). Each row repeats the
// set twice so it is always wider than the screen, then once more as an aria-hidden copy for a
// seamless loop (legacy: certSetA/certSetB).
export function CertMarquee({ certs, label }) {
  const rows = [
    {
      key: 'a',
      items: certs,
      className:
        'flex w-max gap-4 [animation:mq_50s_linear_infinite] group-hover/mq:[animation-play-state:paused] group-data-[filtered]/mq:w-auto group-data-[filtered]/mq:flex-wrap group-data-[filtered]/mq:justify-center group-data-[filtered]/mq:px-8 group-data-[filtered]/mq:[animation:none]',
    },
    {
      key: 'b',
      items: [...certs].reverse(),
      className: `${'flex w-max gap-4 [animation:mq_50s_linear_infinite] group-hover/mq:[animation-play-state:paused] group-data-[filtered]/mq:w-auto group-data-[filtered]/mq:flex-wrap group-data-[filtered]/mq:justify-center group-data-[filtered]/mq:px-8 group-data-[filtered]/mq:[animation:none]'} ${'[animation:mq_58s_linear_infinite_reverse]'}`,
    },
  ];
  return (
    <div
      className="group/mq relative mt-0 grid rv gap-4 [mask-image:linear-gradient(90deg,transparent_0,#000_12%,#000_88%,transparent_100%)] [-webkit-mask-image:linear-gradient(90deg,transparent_0,#000_12%,#000_88%,transparent_100%)] data-[filtered]:[mask-image:none] data-[filtered]:[-webkit-mask-image:none]"
      style={{ '--d': '.1s' }}
      id="certs"
      aria-label={label}
    >
      {rows.map(({ key, items, className }) => {
        const tiles = [...items, ...items];
        return (
          <div className={className} key={key} id={key === 'a' ? 'certA' : 'certB'}>
            {tiles.map((cert, i) => (
              <CertTile key={`${cert.id}-${i}`} cert={cert} />
            ))}
            <div className="contents" aria-hidden="true">
              {tiles.map((cert, i) => (
                <CertTile key={`${cert.id}-${i}`} cert={cert} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
