import Link from 'next/link';
import type { AppLocale } from '@/config/site';
import { nearbyLabels, nearbyPlaces, placeName } from '@/data/nearby';

export function NearbySection({ locale, all = false }: { locale: AppLocale; all?: boolean }) {
  const [label] = nearbyLabels[locale];
  const places = all ? nearbyPlaces : nearbyPlaces.filter(({ slug }) =>
    ['hotel-new-york', 'fenix', 'euromast', 'depot-boijmans', 'oude-haven', 'cube-houses'].includes(slug)
  );

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12" aria-label={label}>
      {!all && <h2 className="font-display text-3xl mb-6">{label}</h2>}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((place) => (
          <li key={place.slug} className="gallery-item rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--card-bg)]">
            <Link href={`/${locale}/nearby/${place.slug}`} className="block h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]">
              {place.photo && (
                // Wikimedia photos are served at display size and retain separate attribution on the detail page.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={place.photo.src} alt="" loading="lazy" className="aspect-video w-full object-cover" />
              )}
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold">{placeName(place, locale)}</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{place.address}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {!all && <Link href={`/${locale}/nearby`} className="inline-block mt-6 font-semibold text-[var(--accent)] underline">{label}</Link>}
    </section>
  );
}
