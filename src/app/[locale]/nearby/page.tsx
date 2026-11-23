import ScenicPhoto from '@/components/ScenicPhoto';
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
      <Header />
      <main>
        <section className="relative isolate flex min-h-[26rem] items-end overflow-hidden bg-water-900 text-white">
          <ScenicPhoto src="/gallery/erasmusbrug-1.jpg" alt="" priority />
          <div className="relative z-10 w-full max-w-6xl mx-auto px-4 pt-36 pb-14 sm:px-6 sm:pb-20">
            <h1 className="font-display font-bold text-4xl sm:text-6xl">{title}</h1>
            <p className="mt-4 text-xl">{subtitle}</p>
          </div>
        </section>
        <NearbySection locale={locale} all />
      </main>
      <Footer />
    </>
  );
}
