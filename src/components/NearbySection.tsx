import Link from 'next/link';
import type { AppLocale } from '@/config/site';
import { nearbyAreas, nearbyLabels, nearbyPlaces, placeName } from '@/data/nearby';
import { nearbyVisit } from '@/data/nearby-visit';

const featured = ['hotel-new-york', 'fenix', 'euromast', 'depot-boijmans', 'oude-haven', 'cube-houses'];

export function NearbySection({ locale, all = false }: { locale: AppLocale; all?: boolean }) {
  const [label] = nearbyLabels[locale];
  const groups = all ? nearbyAreas : [featured];
  const titles = nearbyVisit[locale].areas;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12" aria-label={label}>
      {all ? (
        <nav aria-label={label} className="mb-10">
          <ul className="flex flex-wrap gap-3">
            {titles.map((title, index) => (
              <li key={title}>
                <a className="inline-block rounded-lg border border-[var(--border-color)] px-3 py-2 underline underline-offset-4" href={`#area-${index + 1}`}>{title}</a>
              </li>
            ))}
          </ul>
        </nav>
      ) : <h2 className="font-display text-3xl mb-6">{label}</h2>}
      {groups.map((slugs, index) => (
        <div key={slugs[0]} id={all ? `area-${index + 1}` : undefined} className={all ? 'mb-12 scroll-mt-28' : undefined}>
          {all && <h2 className="font-display text-3xl mb-6">{titles[index]}</h2>}
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {nearbyPlaces.filter(({ slug }) => slugs.includes(slug)).map((place) => (
              <li key={place.slug} className="gallery-item rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--card-bg)]">
                <Link href={`/${locale}/nearby/${place.slug}`} className="block h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]">
                  {/* The detail page retains the Wikimedia Commons attribution. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={place.photo.src} alt="" loading="lazy" className="aspect-video w-full object-cover" />
                  <div className="p-5">
                    <h3 className="font-display text-xl font-semibold">{placeName(place, locale)}</h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{place.address}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {!all && <Link href={`/${locale}/nearby`} className="inline-block mt-6 font-semibold text-[var(--accent)] underline">{label}</Link>}
    </section>
  );
}
