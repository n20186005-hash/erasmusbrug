import type { AppLocale } from '@/config/site';
import placeData from './nearby-places.json';

export const nearbyLabels = {
  en: ['Nearby attractions', 'Explore Rotterdam on both banks of the Erasmus Bridge', 'What to see', 'Visitor information', 'Address', 'Operator / manager', 'Access and admission', 'Check opening hours, tickets and event times with the venue.', 'View from public space and follow local access signs.', 'Public station concourse. Train tickets apply beyond the gates.', 'Getting there', 'Public transport stop', 'Plan with RET', 'Visitor reviews', 'See ratings and reviews on Google Maps', 'Open in Google Maps', 'Photo source', 'Explore nearby', 'Walk from this stop to the address below.'],
  zh: ['周边景点', '探索伊拉斯谟大桥两岸的鹿特丹', '游览看点', '基本信息', '地址', '运营或管理单位', '开放与门票', '开放时间、门票和活动场次以场馆公布为准。', '可从公共空间观看，通行请遵从现场标识。', '车站大厅可通行，进闸乘车需购票。', '交通方式', '公共交通站点', '查询 RET 公交路线', '游客评价', '在 Google 地图查看评分与评价', '打开 Google 地图', '照片来源', '继续探索周边', '从该站步行至下方地址。'],
  nl: ['Bezienswaardigheden in de buurt', 'Ontdek Rotterdam aan beide kanten van de Erasmusbrug', 'Wat je kunt zien', 'Bezoekersinformatie', 'Adres', 'Beheerder', 'Toegang en tickets', 'Bekijk de openingstijden, tickets en agenda bij de locatie.', 'Te zien vanaf de openbare ruimte. Volg de borden ter plaatse.', 'De stationshal is openbaar. Voorbij de poortjes is een vervoerbewijs nodig.', 'Bereikbaarheid', 'Halte', 'Plan je reis met RET', 'Bezoekerservaringen', 'Bekijk beoordelingen op Google Maps', 'Open in Google Maps', 'Fotobron', 'Verder ontdekken', 'Loop vanaf deze halte naar het onderstaande adres.'],
  de: ['Sehenswürdigkeiten in der Nähe', 'Rotterdam auf beiden Seiten der Erasmusbrücke entdecken', 'Sehenswertes', 'Besucherinformationen', 'Adresse', 'Betreiber', 'Zugang und Eintritt', 'Öffnungszeiten, Tickets und Termine beim Veranstaltungsort prüfen.', 'Vom öffentlichen Raum aus sichtbar. Hinweise vor Ort beachten.', 'Die Bahnhofshalle ist öffentlich. Hinter den Sperren ist eine Fahrkarte erforderlich.', 'Anreise', 'Haltestelle', 'Fahrt mit RET planen', 'Besucherbewertungen', 'Bewertungen auf Google Maps ansehen', 'In Google Maps öffnen', 'Bildquelle', 'Mehr in der Umgebung entdecken', 'Von dieser Haltestelle zur unten angegebenen Adresse gehen.'],
  fr: ['Sites à proximité', 'Découvrir Rotterdam des deux côtés du pont Érasme', 'À voir', 'Infos pratiques', 'Adresse', 'Gestionnaire', 'Accès et billets', 'Consultez les horaires, les billets et le programme auprès du lieu.', 'Visible depuis l’espace public. Suivez la signalisation sur place.', 'Hall de gare public. Un titre de transport est requis au-delà des portiques.', 'Comment venir', 'Arrêt de transport', 'Préparer le trajet avec RET', 'Avis des visiteurs', 'Voir les avis sur Google Maps', 'Ouvrir dans Google Maps', 'Source de la photo', 'Poursuivre la visite', 'Rejoignez à pied l’adresse indiquée ci-dessous depuis cet arrêt.'],
  es: ['Lugares cercanos', 'Descubre Róterdam a ambos lados del puente de Erasmo', 'Qué ver', 'Información para la visita', 'Dirección', 'Entidad gestora', 'Acceso y entradas', 'Consulta los horarios, las entradas y la programación del recinto.', 'Se puede ver desde el espacio público. Sigue las indicaciones locales.', 'El vestíbulo es público. Se necesita billete para pasar los tornos.', 'Cómo llegar', 'Parada de transporte público', 'Planificar el viaje con RET', 'Opiniones de visitantes', 'Ver reseñas en Google Maps', 'Abrir en Google Maps', 'Fuente de la foto', 'Seguir explorando', 'Camina desde esta parada hasta la dirección indicada abajo.'],
  it: ['Attrazioni nei dintorni', 'Scopri Rotterdam su entrambe le sponde del ponte Erasmo', 'Cosa vedere', 'Informazioni per la visita', 'Indirizzo', 'Gestore', 'Accesso e biglietti', 'Verifica orari, biglietti e programma presso la struttura.', 'Visibile dallo spazio pubblico. Segui le indicazioni sul posto.', 'L’atrio è pubblico. Per passare i tornelli serve un biglietto.', 'Come arrivare', 'Fermata dei mezzi pubblici', 'Organizza il viaggio con RET', 'Recensioni dei visitatori', 'Leggi le recensioni su Google Maps', 'Apri in Google Maps', 'Fonte della foto', 'Continua a esplorare', 'Da questa fermata prosegui a piedi fino all’indirizzo qui sotto.'],
} satisfies Record<AppLocale, string[]>;

export type Place = {
  slug: string;
  name: string;
  zhName: string;
  address: string;
  stop: string;
  manager: string;
  managerSource?: string;
  access: 'venue' | 'outdoors' | 'station';
  copy: Record<AppLocale, string>;
  history: Record<AppLocale, string>;
  viewpoint: string;
  shot: Record<AppLocale, string>;
  source: string;
  geo?: string;
  photo: { src: string; source: string };
};

export const nearbyPlaces: Place[] = placeData.map((place) => ({
  ...place,
  access: place.access as Place['access'],
}));

export function placeName(place: Place, locale: AppLocale) {
  return locale === 'zh' ? place.zhName : place.name;
}

export function placeMap(place: Place) {
  const query = encodeURIComponent(placeLocation(place));
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

type DayGroup = 'daily' | 'tueSun' | 'tueFri' | 'weekend' | 'tueSat' | 'sunday' | 'monThu' | 'friday' | 'saturday' | 'tueWed' | 'thursday' | 'friSun';
type Hours = { days: DayGroup; time: string };

const visitingHours: Record<string, Hours | Hours[]> = {
  'nieuwe-instituut': [
    { days: 'tueWed', time: '10:00–17:00' }, { days: 'thursday', time: '10:00–21:00' },
    { days: 'friSun', time: '10:00–17:00' },
  ],
  'chabot-museum': [{ days: 'tueSat', time: '11:00–17:00' }, { days: 'sunday', time: '12:00–17:00' }],
  markthal: [
    { days: 'monThu', time: '10:00–20:00' }, { days: 'friday', time: '10:00–21:00' },
    { days: 'saturday', time: '10:00–20:00' }, { days: 'sunday', time: '12:00–18:00' },
  ],
  fenix: { days: 'tueSun', time: '10:00–17:00' },
  kunsthal: { days: 'tueSun', time: '10:00–17:00' },
  'depot-boijmans': { days: 'tueSun', time: '11:00–17:00' },
  'cube-houses': { days: 'daily', time: '11:00–17:00' },
  'natural-history-museum': { days: 'tueSun', time: '11:00–17:00' },
  'sonneveld-house': { days: 'tueSun', time: '10:00–17:00' },
  wereldmuseum: [{ days: 'tueFri', time: '10:00–17:00' }, { days: 'weekend', time: '11:00–17:00' }],
  'maritime-museum': [{ days: 'tueSat', time: '10:00–17:00' }, { days: 'sunday', time: '11:00–17:00' }],
};

const weekdays = {
  en: { tueWed: 'Tuesday and Wednesday', thursday: 'Thursday', friSun: 'Friday to Sunday', monThu: 'Monday to Thursday', friday: 'Friday', saturday: 'Saturday', daily: 'Daily', tueSun: 'Tuesday to Sunday', tueFri: 'Tuesday to Friday', weekend: 'Saturday and Sunday', tueSat: 'Tuesday to Saturday', sunday: 'Sunday' },
  zh: { tueWed: '周二、周三', thursday: '周四', friSun: '周五至周日', monThu: '周一至周四', friday: '周五', saturday: '周六', daily: '每日', tueSun: '周二至周日', tueFri: '周二至周五', weekend: '周六、周日', tueSat: '周二至周六', sunday: '周日' },
  nl: { tueWed: 'Dinsdag en woensdag', thursday: 'Donderdag', friSun: 'Vrijdag t/m zondag', monThu: 'Maandag t/m donderdag', friday: 'Vrijdag', saturday: 'Zaterdag', daily: 'Dagelijks', tueSun: 'Dinsdag t/m zondag', tueFri: 'Dinsdag t/m vrijdag', weekend: 'Zaterdag en zondag', tueSat: 'Dinsdag t/m zaterdag', sunday: 'Zondag' },
  de: { tueWed: 'Dienstag und Mittwoch', thursday: 'Donnerstag', friSun: 'Freitag bis Sonntag', monThu: 'Montag bis Donnerstag', friday: 'Freitag', saturday: 'Samstag', daily: 'Täglich', tueSun: 'Dienstag bis Sonntag', tueFri: 'Dienstag bis Freitag', weekend: 'Samstag und Sonntag', tueSat: 'Dienstag bis Samstag', sunday: 'Sonntag' },
  fr: { tueWed: 'Mardi et mercredi', thursday: 'Jeudi', friSun: 'Du vendredi au dimanche', monThu: 'Du lundi au jeudi', friday: 'Vendredi', saturday: 'Samedi', daily: 'Tous les jours', tueSun: 'Du mardi au dimanche', tueFri: 'Du mardi au vendredi', weekend: 'Samedi et dimanche', tueSat: 'Du mardi au samedi', sunday: 'Dimanche' },
  es: { tueWed: 'Martes y miércoles', thursday: 'Jueves', friSun: 'De viernes a domingo', monThu: 'De lunes a jueves', friday: 'Viernes', saturday: 'Sábado', daily: 'Todos los días', tueSun: 'De martes a domingo', tueFri: 'De martes a viernes', weekend: 'Sábado y domingo', tueSat: 'De martes a sábado', sunday: 'Domingo' },
  it: { tueWed: 'Martedì e mercoledì', thursday: 'Giovedì', friSun: 'Da venerdì a domenica', monThu: 'Da lunedì a giovedì', friday: 'Venerdì', saturday: 'Sabato', daily: 'Tutti i giorni', tueSun: 'Da martedì a domenica', tueFri: 'Da martedì a venerdì', weekend: 'Sabato e domenica', tueSat: 'Da martedì a sabato', sunday: 'Domenica' },
};

export function placeHours(place: Place, locale: AppLocale) {
  const hours = visitingHours[place.slug];
  if (!hours) return undefined;
  const entries = Array.isArray(hours) ? hours : [hours];
  return entries.map(({ days, time }) => `${weekdays[locale][days]} · ${time}`).join(' / ');
}

function placeLocation(place: Place) {
  return `${place.name}, ${place.address}, Rotterdam, Netherlands`;
}

export const nearbyAreas = [
  ['kop-van-zuid', 'nieuwe-luxor', 'wilhelminapier', 'de-rotterdam', 'world-port-center',
    'hotel-new-york', 'montevideo', 'lantarenvenster', 'rijnhaven', 'fenix', 'deliplein', 'katendrecht', 'ss-rotterdam'],
  ['wereldmuseum', 'veerhaven', 'het-park', 'euromast', 'maastunnel'],
  ['witte-de-withstraat', 'sonneveld-house', 'nieuwe-instituut', 'depot-boijmans', 'chabot-museum',
    'museumpark', 'kunsthal', 'natural-history-museum'],
  ['rotterdam-centraal', 'city-hall', 'schielandshuis', 'maritime-museum', 'destroyed-city',
    'laurenskerk', 'markthal', 'cube-houses', 'oude-haven', 'witte-huis', 'willemsbrug',
    'noordereiland', 'koninginnebrug', 'de-hef'],
  ['delfshaven'],
];

export function nearbyWalk(place: Place) {
  const walk = nearbyAreas.find((slugs) => slugs.includes(place.slug)) ?? [];
  const index = walk.indexOf(place.slug);
  const forward = walk.slice(index, index + 3);
  const route = forward.length >= 3 ? forward : walk.slice(Math.max(0, index - 2), index + 1).reverse();
  return route.flatMap((slug) => {
    const stop = nearbyPlaces.find((entry) => entry.slug === slug);
    return stop ? [stop] : [];
  });
}

export function walkingDirections(destination: Place, origin: Place | string) {
  const params = new URLSearchParams({
    api: '1',
    origin: typeof origin === 'string' ? `${origin}, Rotterdam, Netherlands` : placeLocation(origin),
    destination: placeLocation(destination),
    travelmode: 'walking',
  });
  return `https://www.google.com/maps/dir/?${params}`;
}

export function lodgingBase(place: Place) {
  if (['Wilhelminaplein', 'Rijnhaven'].includes(place.stop)) return 'Wilhelminapier';
  if (['Dijkzigt', 'Eendrachtsplein', 'Leuvehaven'].includes(place.stop)) return 'Scheepvaartkwartier';
  if (place.stop === 'Delfshaven') return 'Delfshaven';
  if (place.stop === 'Blaak') return 'Blaak';
  return 'Rotterdam Centraal';
}
