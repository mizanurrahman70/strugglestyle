import { mediaUrl } from '@/utils/media';

// A still copy of the site header for the settings editor (the live header is fixed to the viewport).
export function HeaderPreview({ settings }) {
  return (
    <div className="bg-green-900">
      <div className="wrap flex h-[84px] items-center justify-between gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="block h-[64px] w-auto" src={mediaUrl(settings.logo.onDark.url)} alt={settings.logo.onDark.alt} />
        <ul className="flex list-none gap-1 lt-1100:hidden">
          {settings.nav.map((item) => (
            <li key={item.id} className="px-4 py-[10px] text-[15px] font-medium text-white">{item.label}</li>
          ))}
        </ul>
        <span className="inline-flex h-[44px] items-center rounded-[999px] bg-leaf px-5 text-[14px] font-semibold whitespace-nowrap text-green-900 [background:var(--leaf)] lt-1100:hidden">
          {settings.cta.label}
        </span>
      </div>
    </div>
  );
}
