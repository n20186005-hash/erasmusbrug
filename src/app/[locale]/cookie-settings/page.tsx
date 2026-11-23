import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import CookieSettingsClient from './CookieSettingsClient';
import { buildLegalPageMetadata } from '@/config/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLegalPageMetadata({
    locale,
    path: '/cookie-settings',
    docKey: 'cookieSettings',
    fallbackTitle: 'Cookie Settings',
  });
}

export default async function CookiePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (<>
    <Header solid />
    <main className="pt-28 md:pt-16"><CookieSettingsClient /></main>
    <Footer />
  </>);
}
