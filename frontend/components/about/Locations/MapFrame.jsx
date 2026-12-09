import { ArrowUpRightIcon } from '@/components/ui/icons/ArrowUpRightIcon';
import { mapEmbedUrl, mapOpenUrl } from './utils';

// The Google Maps embed for an office, with an "Open in Google Maps" link.
export function MapFrame({ query, title, openLabel }) {
  return (
    <div
      className="relative min-h-[460px] rv overflow-hidden rounded-big bg-green-100 shadow-lg lt-960:min-h-[380px] phone:min-h-[320px]"
      style={{ '--d': '.1s' }}
    >
      <iframe
        className="absolute inset-0 size-full border-0"
        title={title}
        src={mapEmbedUrl(query)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <a
        className="absolute bottom-4 left-4 z-[2] inline-flex h-[42px] items-center gap-2 rounded-[999px] bg-white px-[18px] text-[14px] font-semibold text-green-800 shadow-card [transition:background_.2s,color_.2s] hover:bg-green-700 hover:text-white [&_svg]:size-[15px]"
        href={mapOpenUrl(query)}
        target="_blank"
        rel="noopener"
      >
        {openLabel} <ArrowUpRightIcon />
      </a>
    </div>
  );
}
