'use client';

import { useLocale, useTranslations } from 'next-intl';

// The public build-time override may supply an official attributed booking URL.
// An empty or invalid override keeps the offer hidden.
const bookingUrl = process.env.NEXT_PUBLIC_SPIDO_AFFILIATE_URL ?? 'https://www.viator.com/tours/Rotterdam/Rotterdam-Harbour-Tour/d4211-69611P1?pid=P00339361&mcid=42383&medium=link&campaign=erasmusbrug-spido';
function safeBookingUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

const harbourTourCopy: Record<string, { title: string; details: string; disclosure: string; button: string }> = {
  en: { title: 'Optional: Rotterdam harbour cruise', details: 'A 75-minute Spido harbour tour departs from Willemsplein 85. The cruise requires a separate ticket; walking or cycling across Erasmusbrug remains free.', disclosure: 'Affiliate link: we may earn a commission if you book, at no extra cost to you.', button: 'View harbour cruise on Viator' },
  nl: { title: 'Optioneel: rondvaart door de Rotterdamse haven', details: 'Deze havenrondvaart van Spido duurt 75 minuten en vertrekt vanaf Willemsplein 85. Voor de rondvaart is een apart ticket nodig; wandelen of fietsen over de Erasmusbrug blijft gratis.', disclosure: 'Affiliate link: als je boekt, kunnen wij een commissie ontvangen zonder extra kosten voor jou.', button: 'Bekijk de havenrondvaart op Viator' },
  de: { title: 'Optional: Hafenrundfahrt in Rotterdam', details: 'Die 75-minütige Hafenrundfahrt von Spido startet am Willemsplein 85. Für die Rundfahrt ist ein separates Ticket nötig; die Erasmusbrücke zu Fuß oder mit dem Fahrrad zu überqueren bleibt kostenlos.', disclosure: 'Affiliate-Link: Bei einer Buchung erhalten wir möglicherweise eine Provision, ohne Mehrkosten für dich.', button: 'Hafenrundfahrt auf Viator ansehen' },
  fr: { title: 'En option : croisière dans le port de Rotterdam', details: 'Cette croisière Spido de 75 minutes part de Willemsplein 85. Un billet séparé est nécessaire pour la croisière ; traverser le pont Érasme à pied ou à vélo reste gratuit.', disclosure: 'Lien affilié : nous pouvons percevoir une commission si vous réservez, sans frais supplémentaires pour vous.', button: 'Voir la croisière sur Viator' },
  es: { title: 'Opcional: crucero por el puerto de Róterdam', details: 'Este recorrido de 75 minutos de Spido sale de Willemsplein 85. El crucero requiere una entrada aparte; cruzar el Erasmusbrug a pie o en bicicleta sigue siendo gratis.', disclosure: 'Enlace de afiliado: podemos recibir una comisión si reservas, sin coste adicional para ti.', button: 'Ver el crucero en Viator' },
  it: { title: 'Facoltativo: crociera nel porto di Rotterdam', details: 'Il tour del porto Spido di 75 minuti parte da Willemsplein 85. La crociera richiede un biglietto separato; attraversare l’Erasmusbrug a piedi o in bicicletta resta gratuito.', disclosure: 'Link affiliato: potremmo ricevere una commissione se prenoti, senza costi aggiuntivi per te.', button: 'Vedi la crociera su Viator' },
  zh: { title: '可选：鹿特丹港口游船', details: 'Spido 港口游船约 75 分钟，从 Willemsplein 85 出发。游船须另购票；步行或骑行穿过伊拉斯谟大桥仍然免费。', disclosure: '联盟链接：如果您预订，我们可能获得佣金，您无需支付额外费用。', button: '在 Viator 查看港口游船' },
};

export default function TicketsSection() {
  const t = useTranslations('tickets');
  const locale = useLocale();
  const offer = harbourTourCopy[locale] ?? harbourTourCopy.en;
  const href = safeBookingUrl(bookingUrl);

  return (
    <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Park Free */}
          <div
            className="rounded-2xl p-6 sm:p-8"
            style={{ background: 'var(--bg-tertiary)', border: '2px solid var(--accent)' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: 'var(--accent)' }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M12 2L4 12h3v4h10v-4h3L12 2z"/>
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {t('park')}
                </h3>
                <p className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>{t('parkPrice')}</p>
              </div>
            </div>
          </div>

          {/* Parking */}
          <div
            className="rounded-2xl p-6 sm:p-8"
            style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: 'var(--accent)' }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {t('parking')}
                </h3>
                <p className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>{t('parkingPrice')}</p>
              </div>
            </div>
          </div>
        </div>

        {href && (
          <div className="mt-6 rounded-xl p-5 sm:p-6" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
            <h3 className="font-display text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>{offer.title}</h3>
            <p className="mt-2" style={{ color: 'var(--text-secondary)' }}>{offer.details}</p>
            <p className="mt-3 text-sm" style={{ color: 'var(--text-secondary)' }}>{offer.disclosure}</p>
            <a href={href} rel="sponsored" className="mt-4 flex min-h-12 w-full items-center justify-center rounded-lg px-5 py-3 text-center font-semibold sm:w-fit" style={{ background: 'var(--accent)', color: 'white' }}>
              {offer.button}
            </a>
          </div>
        )}

        {/* Guided Tour */}
        <div
          className="mt-6 rounded-xl p-5 flex items-start gap-4"
          style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--accent)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" className="flex-shrink-0 mt-0.5">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
          <div>
            <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{t('guided')}</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('guidedPrice')}</p>
            <a href="#walking-route" className="inline-flex min-h-12 items-center text-sm font-semibold text-[var(--accent)] underline">
              {t('walkingRoute')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
