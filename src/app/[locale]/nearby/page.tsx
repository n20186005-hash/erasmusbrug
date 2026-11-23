import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { NearbySection } from '@/components/NearbySection';
import { absUrl, languageAlternates, type AppLocale } from '@/config/site';
import { nearbyLabels } from '@/data/nearby';

type Props = { params: Promise<{ locale: AppLocale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const [title, description] = nearbyLabels[locale];
  const url = absUrl(locale, '/nearby');
  return {
    title: `${title} | Erasmusbrug`, description,
    alternates: { canonical: url, languages: languageAlternates('/nearby') },
    openGraph: { title, description, url },
    twitter: { title, description },
    other: { 'geo.placename': 'Rotterdam' },
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [title, subtitle] = nearbyLabels[locale];
  return (
    <>
      <Header solid />
      <main className="pt-16">
        <section className="bg-water-900 text-white py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h1 className="font-display text-4xl sm:text-6xl">{title}</h1>
            <p className="mt-4 text-xl">{subtitle}</p>
          </div>
        </section>
        <NearbySection locale={locale} all />
      </main>
      <Footer />
    </>
  );
}
