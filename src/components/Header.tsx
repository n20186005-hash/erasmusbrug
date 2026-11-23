'use client';

import { useTranslations, useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';

export default function Header({ solid = false }: { solid?: boolean }) {
  const t = useTranslations('header');
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 50);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const home = `/${locale}`;
  const nearby = `${home}/nearby`;
  const nearbyActive = pathname === nearby || pathname.startsWith(`${nearby}/`);
  const opaque = solid || scrolled;
  const items = [
    { label: t('gallery'), href: `${home}#gallery` },
    { label: t('reviews'), href: `${home}#reviews` },
    { label: t('map'), href: `${home}#map` },
    { label: t('nearby'), href: nearby },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
      style={{
        background: opaque ? 'var(--bg-secondary)' : 'linear-gradient(rgba(10,20,15,.65), transparent)',
        color: opaque ? 'var(--text-primary)' : '#fff',
        boxShadow: opaque ? '0 1px 0 var(--border-color)' : undefined,
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
        <a href={home} className="h-16 flex items-center justify-self-start font-display text-lg font-semibold tracking-tight">
          Erasmusbrug
        </a>
        <nav aria-label={t('navigation')} className="col-span-2 row-start-2 grid grid-cols-4 items-stretch h-12 md:col-span-1 md:row-start-1 md:col-start-2 md:flex md:h-16 md:gap-2">
          {items.map(({ label, href }) => (
            <a key={href} href={href}
              aria-current={href === nearby && nearbyActive ? (pathname === nearby ? 'page' : 'location') : undefined}
              className="flex items-center justify-center px-1 md:px-3 text-center text-xs sm:text-sm font-medium border-b-2 border-transparent hover:border-current aria-[current]:border-current"
            >{label}</a>
          ))}
        </nav>
        <div className="col-start-2 row-start-1 flex items-center justify-self-end gap-2 md:col-start-3">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
