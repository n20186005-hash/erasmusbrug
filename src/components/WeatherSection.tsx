import { useTranslations } from 'next-intl';

export default function WeatherSection() {
  const t = useTranslations('weather');

  return (
    <section id="weather" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mt-4" style={{ background: 'var(--accent)' }} />
        <p className="mt-4 max-w-xl" style={{ color: 'var(--text-secondary)' }}>{t('subtitle')}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://www.knmi.nl/nederland-nu/weer/verwachtingen/" className="inline-flex min-h-12 items-center rounded-lg px-4 py-2 font-semibold" style={{ background: 'var(--accent)', color: 'white' }}>
            {t('forecast')}
          </a>
          <a href="https://www.knmi.nl/nederland-nu/weer/waarschuwingen/" className="inline-flex min-h-12 items-center rounded-lg border px-4 py-2 font-semibold" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}>
            {t('warnings')}
          </a>
        </div>
      </div>
    </section>
  );
}
