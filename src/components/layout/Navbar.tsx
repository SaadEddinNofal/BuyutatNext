'use client';
import { BrandLogo } from '@/components/ui/BrandLogo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import type { Locale, Messages } from '@/lib/i18n';
import { Arrow, SunMoon } from '@/components/ui/Icon';
export function Navbar({ locale, t }: { locale: Locale; t: Messages['nav'] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const anchorBase = pathname.replace(/\/$/, '') === `/${locale}` ? '' : `/${locale}/`;
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  const links = [
    ['home', t.home],
    ['about', t.about],
    ['features', t.features],
    ['how', t.how],
    ['contact', t.contact],
  ];
  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-is-open' : ''}`}
    >
      <div className="nav-shell">
        <Link
          className="brand"
          href={`/${locale}/#home`}
          aria-label={locale === 'ar' ? 'بيوتات، الرئيسية' : 'Buyutat home'}
        >
          <BrandLogo
            alt={
              locale === 'ar'
                ? 'بيوتات للعقارات | Buyutat Real Estate'
                : 'Buyutat Real Estate | بيوتات للعقارات'
            }
            priority
          />
        </Link>
        <nav className="desktop-nav" aria-label={t.menu}>
          {links.map(([id, label]) => (
            <a key={id} href={`${anchorBase}#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-controls">
          {/* Each language has its own root document and theme initialization script. */}
          <a
            href={pathname.replace(`/${locale}`, `/${locale === 'ar' ? 'en' : 'ar'}`)}
            hrefLang={locale === 'ar' ? 'en' : 'ar'}
            className="language-toggle"
            aria-label={`${t.language} — ${t.switchLanguage}`}
            onClick={(e) => {
              const h = window.location.hash;
              if (h) {
                e.currentTarget.href = `${pathname.replace(`/${locale}`, `/${locale === 'ar' ? 'en' : 'ar'}`)}${h}`;
              }
            }}
          >
            {t.language}
          </a>
          <button
            className="icon-button theme-toggle"
            type="button"
            aria-label={t.toggleTheme}
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          >
            <span className="light-theme-icon">
              <SunMoon sun={false} />
            </span>
            <span className="dark-theme-icon">
              <SunMoon sun />
            </span>
          </button>
          <a href="https://buyutat.com/" className="nav-cta">
            {t.explore}
            <Arrow diagonal />
          </a>
          <button
            className="menu-toggle icon-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label={t.menu} hidden={!open}>
        {links.map(([id, label], i) => (
          <a href={`${anchorBase}#${id}`} key={id} onClick={() => setOpen(false)}>
            <span className="mono">0{i + 1}</span>
            {label}
            <Arrow diagonal />
          </a>
        ))}
        <a className="button button-gold" href="https://buyutat.com/">
          {t.explore}
          <Arrow />
        </a>
      </nav>
    </header>
  );
}
