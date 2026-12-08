'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Burger } from './Burger';
import { Logo } from './Logo';
import { MainNav } from './MainNav';
import { MobileNav } from './MobileNav';
import { articleClasses, productClasses } from './classesAlt';
import { docClasses, headerClasses } from './classes';
import { SCROLL_THRESHOLD, headerVariant, isSolid } from './utils';

const SKINS = {
  home: headerClasses.home,
  solid: headerClasses.solid,
  doc: docClasses,
  article: articleClasses,
  product: productClasses,
};

// The <header>: owns scroll and menu state; chooses its look from the route (design D4).
export function HeaderShell({ settings }) {
  const pathname = usePathname();
  const variant = headerVariant(pathname);
  const classes = SKINS[variant];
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
    <header id="hdr" className={classes.header} data-solid={solid ? '' : undefined} data-open={open ? '' : undefined}>
      <div className={classes.nav}>
        <Logo logo={settings.logo} single={logo} classes={classes.logo} label={`${settings.name} home`} />
        <MainNav
          nav={settings.nav}
          cta={settings.cta}
          pathname={pathname}
          classes={classes}
          arrow={variant !== 'article'}
        />
        <Burger open={open} onToggle={() => setMenuPath(open ? null : pathname)} classes={classes} />
      </div>
      <MobileNav
        nav={settings.nav}
        cta={settings.cta}
        pathname={pathname}
        open={open}
        onNavigate={close}
        classes={classes}
      />
    </header>
  );
}
