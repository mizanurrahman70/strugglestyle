import { ArrowUpRightIcon } from '@/components/ui/icons/ArrowUpRightIcon';
import { locClasses as c } from './classes';
import { mapEmbedUrl, mapOpenUrl } from './utils';

// The Google Maps embed for an office, with an "Open in Google Maps" link.
export function MapFrame({ query, title, openLabel }) {
  return (
    <div className={c.map} style={{ '--d': '.1s' }}>
      <iframe
        className={c.frame}
        title={title}
        src={mapEmbedUrl(query)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <a className={c.open} href={mapOpenUrl(query)} target="_blank" rel="noopener">
        {openLabel} <ArrowUpRightIcon />
      </a>
    </div>
  );
}
