'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Burger } from './Burger';
import { Logo } from './Logo';
import { MainNav } from './MainNav';
import { MobileNav } from './MobileNav';
import { SCROLL_THRESHOLD, headerVariant, isSolid } from './utils';
import { pick } from '@/utils/pick';

// The <header>: owns scroll and menu state; chooses its look from the route (design D4).
export function HeaderShell({ settings }) {
  const pathname = usePathname();
  const variant = headerVariant(pathname);
  const [scrolled, setScrolled] = useState(false);
  // The menu is open only on the page it was opened on, so any navigation closes it
  // (a full page load did this in legacy).
  const [menuPath, setMenuPath] = useState(null);
  const open = menuPath === pathname;

  // Home only: solid after 40px of scroll (legacy: hdr.classList.toggle('scrolled', scrollY > 40)).
  useEffect(() => {
    if (variant !== 'home') return undefined;
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [variant]);

  const solid = isSolid({ variant, scrolled, open });
  const close = () => setMenuPath(null);
  const logo = variant === 'article' ? settings.logo.single : variant === 'product' ? settings.logo.product : null;

  return (
    <header
      id="hdr"
      className={pick(variant, {
        home: "group/hdr fixed inset-x-0 top-0 z-50 border-b border-[rgba(255,255,255,.14)] bg-transparent [transition:background_.35s,border-color_.35s,backdrop-filter_.35s] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-bottom-[40px] before:-z-10 before:bg-[linear-gradient(to_bottom,rgba(0,0,0,.55)_0%,rgba(0,0,0,.32)_60%,transparent_100%)] before:content-[''] before:[transition:opacity_.35s] data-[solid]:border-border data-[solid]:bg-[rgba(252,250,245,.92)] data-[solid]:backdrop-blur-[16px] data-[solid]:backdrop-saturate-[1.4] data-[solid]:before:opacity-0",
        'solid doc':
          'group/hdr fixed inset-x-0 top-0 z-50 border-b border-[rgba(255,255,255,.14)] bg-transparent [transition:background_.35s,border-color_.35s,backdrop-filter_.35s] data-[solid]:border-border data-[solid]:bg-[rgba(252,250,245,.92)] data-[solid]:backdrop-blur-[16px] data-[solid]:backdrop-saturate-[1.4]',
        article:
          'fixed inset-x-0 top-0 z-50 border-b border-border bg-[rgba(252,250,245,.94)] backdrop-blur-[16px] backdrop-saturate-[1.4]',
        product:
          'fixed inset-x-0 top-0 z-50 border-b border-border bg-[rgba(251,252,248,.92)] backdrop-blur-[16px] backdrop-saturate-[1.4]',
      })}
      data-solid={solid ? '' : undefined}
      data-open={open ? '' : undefined}
    >
      <div
        className={pick(variant, {
          'home solid doc article': 'wrap flex h-[84px] items-center justify-between gap-6 phone:h-[72px]',
          product: 'wrap flex h-[var(--hdr)] items-center justify-between gap-6',
        })}
      >
        <Logo logo={settings.logo} single={logo} variant={variant} label={`${settings.name} home`} />
        <MainNav
          nav={settings.nav}
          cta={settings.cta}
          pathname={pathname}
          variant={variant}
          arrow={variant !== 'article'}
        />
        <Burger open={open} onToggle={() => setMenuPath(open ? null : pathname)} variant={variant} />
      </div>
      <MobileNav
        nav={settings.nav}
        cta={settings.cta}
        pathname={pathname}
        open={open}
        onNavigate={close}
        variant={variant}
      />
    </header>
  );
}
