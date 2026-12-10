import './globals.css';
import { buildViewport } from '@/services/seo';
import { getSiteSettings } from '@/services/settings';
import { RevealObserver } from '@/components/layout/RevealObserver';
import { AdminBar } from '@/components/layout/AdminBar';
import { SiteHeader } from '@/components/layout/Header/SiteHeader';

export async function generateMetadata() {
  const { seo } = await getSiteSettings();
  return {
    title: seo.defaultTitle,
    description: seo.defaultDescription,
    icons: { icon: { url: '/images/logo-gold.svg', type: 'image/svg+xml' } },
  };
}

export async function generateViewport() {
  return buildViewport('home');
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Home-page intro (zipper): a blocking script so the overlay is up before first paint. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- must block: the overlay has to exist before first paint */}
        <script src="/scripts/intro.js" />
        {/* The body/heading font's Latin file is needed on every page: fetch it before the CSS asks. */}
        <link rel="preload" href="/fonts/jost-normal-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body suppressHydrationWarning>
        <SiteHeader />
        <RevealObserver />
        {children}
        <AdminBar />
      </body>
    </html>
  );
}
