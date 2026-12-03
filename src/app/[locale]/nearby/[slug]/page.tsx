import ScenicPhoto from '@/components/ScenicPhoto';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { absUrl, languageAlternates, type AppLocale } from '@/config/site';
import { lodgingBase, nearbyLabels, nearbyPlaces, nearbyWalk, placeHours, placeMap, placeName, walkingDirections } from '@/data/nearby';

import { nearbyVisit, placeQuestions } from '@/data/nearby-visit';
import { admissionByPlace, guideLabels, visitorLabels, visitTypes } from '@/data/nearby-guide-labels';

type Props = { params: Promise<{ locale: AppLocale; slug: string }> };

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ slug }));
}

function findPlace(slug: string) {
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = findPlace(slug);
  const name = placeName(place, locale);
  const title = `${name} | Erasmusbrug`;
  const description = place.copy[locale];
  const path = `/nearby/${slug}`;
  const url = absUrl(locale, path);
  const images = [{ url: place.photo.src, alt: name }];
  return {
    title, description, alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: { title, description, url, images },
    twitter: { title, description, images: images.map(({ url }) => url) },
    other: {
      'geo.region': 'NL-ZH',
      'geo.placename': `${name}, Rotterdam`,
      ...(place.geo ? { 'geo.position': place.geo, ICBM: place.geo.replace(';', ',') } : {}),
    },
  };
}

export default async function AttractionPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = findPlace(slug);
  const name = placeName(place, locale);
  const map = placeMap(place);
  const hours = placeHours(place, locale);
  const [index, , highlights, info, address, manager, , venue, outdoors, station, travel,
    stop, ret, reviews, readReviews, openMap, photoSource, explore, walk] = nearbyLabels[locale];
  const guide = guideLabels[locale];
  const visit = nearbyVisit[locale];
  const placeQuestion = placeQuestions[slug]?.[locale];
  const labels = visitorLabels[locale];
  const visitType = visitTypes[locale][place.access];
  const country = new Intl.DisplayNames(locale, { type: 'region' }).of('NL');
  const admission = admissionByPlace[slug];
  const openingNote = place.access === 'venue' ? labels.visitorHours : place.access === 'station' ? labels.transitHours : labels.exteriorHours;
  const ticketNote = slug === 'markthal' ? labels.publicTicket : place.access === 'venue' ? labels.venueTicket : place.access === 'station' ? labels.stationTicket : labels.publicTicket;
  const itinerary = nearbyWalk(place);
  const related = itinerary.filter((entry) => entry.slug !== slug);
  const formattedAdmission = admission && new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(admission.euros);
  const visitSite = place.source;
  const bookingSite = admission?.source ?? (slug === 'nieuwe-instituut'
    ? 'https://nieuweinstituut.nl/en/projects/plan-uw-bezoek/tickets-prijzen'
    : visitSite);
  const accessText = place.access === 'venue' ? venue : place.access === 'station' ? station : outdoors;
  const photoTip = `${place.viewpoint} · ${place.shot[locale]}`;
  const externalClass = 'text-[var(--accent)] font-semibold underline underline-offset-4';

  return (
    <>
      <Header />
      <main>
        <article>
          <section className="relative isolate flex min-h-[32rem] items-end overflow-hidden bg-water-900 text-white sm:min-h-[38rem]">
            <ScenicPhoto src={place.photo.src} alt={name} priority />
            <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-36 sm:px-6 sm:pb-16">
              <div className="max-w-3xl">
                <Link href={`/${locale}/nearby`} className="text-sm font-semibold underline underline-offset-4">{index}</Link>
                <h1 className="font-display text-4xl font-bold leading-tight sm:text-6xl mt-4">{name}</h1>
                <p className="mt-3 text-lg max-w-2xl">{place.copy[locale]}</p>
                <div className="mt-5 flex flex-wrap gap-2 text-sm">
                  <span className="rounded-full bg-black/35 px-4 py-2">{place.address}</span>
                  {hours && <span className="rounded-full bg-black/35 px-4 py-2">{hours}</span>}
                  <a className="rounded-full bg-white px-4 py-2 font-semibold text-water-900" href={map}>{openMap}</a>
                  <a className="rounded-full bg-black/35 px-4 py-2 underline underline-offset-4" href={map}>{readReviews}</a>
                </div>
              </div>
              <a className="absolute bottom-4 right-4 text-xs underline underline-offset-4 sm:right-6" href={place.photo.source}>{photoSource} · Wikimedia Commons</a>
            </div>
          </section>
          <section className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
              <p className="text-sm font-semibold text-[var(--text-secondary)]">{guide.about}</p>
              <h2 className="font-display text-3xl mt-1">{name}</h2>
              {place.manager && <p className="mt-3 text-lg">
                <strong>{guide.operated} · </strong>
                <a href={place.managerSource ?? visitSite} className={externalClass}>{place.manager}</a>
              </p>}
              <p className="mt-3 max-w-3xl leading-relaxed">{place.history[locale]}</p>
            </div>
          </section>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
            <section className="max-w-3xl">
              <h2 className="font-display text-3xl mb-3">{labels.intro} · {name}</h2>
              <p className="leading-relaxed text-lg text-[var(--text-secondary)]">{place.copy[locale]}</p>
            </section>
            <section className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 sm:p-6">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{guide.plan}</h2>
              <p>{accessText} {openingNote}</p>
            </section>
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{labels.features}</h2>
              <p>{place.shot[locale]}.</p>
            </section>
            <section>
              <h2 className="font-display text-2xl mb-4">{info}</h2>
              <table className="w-full max-w-3xl table-fixed text-left border-collapse">
                <tbody>
                  {[
                    [labels.type, visitType],
                    [address, `${place.address}, Rotterdam`],
                    [manager, place.manager],
                    [stop, place.stop],
                  ].filter(([, value]) => value).map(([label, value]) => (
                    <tr key={label} className="border-b border-[var(--border-color)]">
                      <th scope="row" className="w-1/3 p-3 align-top">{label}</th>
                      <td className="p-3">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <div className="grid gap-4 md:grid-cols-2">
              <section className="rounded-xl bg-[var(--card-bg)] border border-[var(--border-color)] p-5">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{labels.hours}</h2>
                {hours && <p className="font-semibold mb-1">{hours}</p>}
                <p>{openingNote}</p>
                <a href={visitSite} className={`block mt-2 ${externalClass}`}>{visit.information}</a>
              </section>
              <section className="rounded-xl bg-[var(--card-bg)] border border-[var(--border-color)] p-5">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{labels.tickets}</h2>
                {formattedAdmission && <p className="font-semibold mb-1">{labels.adult} · {formattedAdmission}</p>}
                <p>{ticketNote}</p>
                {place.access === 'venue' && <a href={bookingSite} className={`block mt-2 ${externalClass}`}>{visit.booking}</a>}
              </section>
            </div>
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{travel}</h2>
              <p>{stop} · <strong>{place.stop}</strong>. {walk}</p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                <a className={externalClass} href="https://www.ret.nl/">{ret}</a>
                <a className={externalClass} href={walkingDirections(place, place.stop)}>{guide.directions}</a>
              </div>
            </section>
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{highlights}</h2>
              <figure className="border-l-4 border-water-500 pl-4">
                <figcaption className="font-semibold">{guide.background}</figcaption>
                <p className="max-w-3xl mt-1">{place.history[locale]}</p>
              </figure>
            </section>
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{guide.route}</h2>
              <ol className="list-decimal pl-6 space-y-3">
                <li>{stop} · {place.stop}</li>
                {itinerary.map((entry, i) => (
                  <li key={entry.slug}>
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      {entry.slug === slug ? <strong>{name}</strong> : (
                        <Link className={externalClass} href={`/${locale}/nearby/${entry.slug}`}>{placeName(entry, locale)}</Link>
                      )}
                      <a className="text-sm underline underline-offset-4" href={walkingDirections(entry, itinerary[i - 1] ?? place.stop)}>{guide.directions}</a>
                    </div>
                    <p className="mt-1 text-[var(--text-secondary)]">{entry.address}</p>
                  </li>
                ))}
                {slug === 'delfshaven' && <li>{guide.waterfront}</li>}
              </ol>
            </section>
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{labels.notes}</h2>
              <p>{guide.notices}</p>
            </section>
            <section className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 sm:p-6">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{guide.photos}</h2>
              <p>{photoTip}</p>
            </section>
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{labels.lodging}</h2>
              <p>{labels.lodgingTip} <strong>{lodgingBase(place)}</strong> {labels.lodgingTransit}</p>
            </section>
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{reviews}</h2>
              <a className={externalClass} href={map}>{readReviews}</a>
            </section>
            <section className="bg-[var(--bg-secondary)] rounded-xl p-5 sm:p-6">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{labels.map}</h2>
              <p>{place.address}, Rotterdam, {country}</p>
              <a className={`inline-block mt-3 ${externalClass}`} href={map}>{openMap}</a>
            </section>
            <section>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{guide.faq}</h2>
              <dl className="space-y-4">
                <div><dt className="font-semibold">{guide.access}</dt><dd>{hours && `${hours}. `}{accessText}</dd></div>
                <div><dt className="font-semibold">{guide.transit}</dt><dd><a className={externalClass} href={walkingDirections(place, place.stop)}>{place.stop}</a></dd></div>
                <div><dt className="font-semibold">{visit.entry}</dt><dd>
                  <a className={externalClass} href={map}>{place.address}</a>
                  {place.access === 'outdoors' && <p>{visit.walkOutside}</p>}
                </dd></div>
                <div><dt className="font-semibold">{visit.ticket}</dt><dd>
                  {formattedAdmission && <p>{labels.adult} · {formattedAdmission}</p>}
                  <p>{ticketNote}</p>
                  {place.access === 'venue' && <a className={externalClass} href={bookingSite}>{visit.booking}</a>}
                </dd></div>
                <div><dt className="font-semibold">{visit.photo}</dt><dd>{photoTip}</dd></div>
                {placeQuestion && <div><dt className="font-semibold">{placeQuestion[0]}</dt><dd>{placeQuestion[1]}</dd></div>}
                <div><dt className="font-semibold">{guide.continue}</dt><dd>
                  {related.length ? related.map((entry) => placeName(entry, locale)).join(' · ') : guide.waterfront}
                </dd></div>
              </dl>
            </section>
            {related.length > 0 && <section>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{explore}</h2>
              <ul className="flex flex-wrap gap-3">
                {related.map((entry) => (
                  <li key={entry.slug}>
                    <Link className="inline-block rounded-lg border border-[var(--border-color)] px-3 py-2" href={`/${locale}/nearby/${entry.slug}`}>{placeName(entry, locale)}</Link>
                  </li>
                ))}
              </ul>
            </section>}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
