import { getMessages, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import WeatherSection from '@/components/WeatherSection';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import AmenitiesSection from '@/components/AmenitiesSection';
import InfoSection from '@/components/InfoSection';
import RouteSection from '@/components/RouteSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import FaqSection from '@/components/FaqSection';
import { buildTouristAttractionJsonLd, buildFaqJsonLd } from '@/config/seo';
import type { AppLocale } from '@/config/site';
import { NearbySection } from '@/components/NearbySection';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = await getMessages() as {
    meta?: { description?: string };
    faq?: { items?: Array<{ q: string; a: string }> };
  };
  const schemas = [buildTouristAttractionJsonLd({ description: messages.meta?.description ?? '' })];
  const faq = messages.faq?.items;
  const jsonLd = faq?.length ? [...schemas, buildFaqJsonLd(faq)] : schemas;

  return (
    <>
      {jsonLd.map((entry) => (
        <script key={entry['@type']} type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(entry).replace(/</g, '\\u003c'),
        }} />
      ))}
      <Header />
      <main>
        <Hero />
        <Intro />
        <BasicInfo />
        <WeatherSection />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <AmenitiesSection />
        <InfoSection />
        <RouteSection />
        <PhotoSpotsSection />
        <Gallery />
        <Reviews />
        <MapEmbed />
        <FaqSection />
        <NearbySection locale={locale as AppLocale} />
      </main>
      <Footer />
    </>
  );
}
