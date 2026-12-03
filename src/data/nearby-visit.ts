import type { AppLocale } from '@/config/site';

export const nearbyVisit = {
  en: {
    areas: ['South bank and Katendrecht', 'North bank and the riverside parks', 'Museumpark and the arts district', 'City centre, Old Harbour and Noordereiland', 'Historic Delfshaven'],
    ticket: 'Do I need a ticket?', photo: 'Where should I stand for photos?', entry: 'Where should I start the walk?',
    information: 'Opening hours and visitor information', booking: 'Tickets and booking', walkOutside: 'Start at the public side of the address below.',
  },
  zh: {
    areas: ['南岸港区与卡滕德雷赫特', '北岸码头与河畔公园', '博物馆公园与艺术街区', '市中心、旧港与北岛', '历史代尔夫斯港'],
    ticket: '参观需要买票吗？', photo: '站在哪里拍照比较好？', entry: '从哪里开始逛？',
    information: '开放时间与参观安排', booking: '票价与预约', walkOutside: '从下方地址临公共道路的一侧开始游览。',
  },
  nl: {
    areas: ['Zuidoever en Katendrecht', 'Noordoever en parken aan de Maas', 'Museumpark en het kunstkwartier', 'Centrum, Oude Haven en Noordereiland', 'Historisch Delfshaven'],
    ticket: 'Heb ik een kaartje nodig?', photo: 'Waar kan ik het beste foto’s maken?', entry: 'Waar begin ik de wandeling?',
    information: 'Openingstijden en bezoekersinformatie', booking: 'Kaartjes en reserveren', walkOutside: 'Begin aan de openbare straatzijde van het onderstaande adres.',
  },
  de: {
    areas: ['Südufer und Katendrecht', 'Nordufer und Parks an der Maas', 'Museumpark und Kunstviertel', 'Innenstadt, Alter Hafen und Noordereiland', 'Historisches Delfshaven'],
    ticket: 'Brauche ich eine Eintrittskarte?', photo: 'Wo ist ein guter Fotopunkt?', entry: 'Wo beginnt der Spaziergang?',
    information: 'Öffnungszeiten und Besuchsinformationen', booking: 'Tickets und Reservierung', walkOutside: 'Beginne an der öffentlichen Straßenseite der unten angegebenen Adresse.',
  },
  fr: {
    areas: ['Rive sud et Katendrecht', 'Rive nord et parcs au bord de la Meuse', 'Museumpark et quartier des arts', 'Centre-ville, Vieux-Port et Noordereiland', 'Delfshaven historique'],
    ticket: 'Faut-il un billet ?', photo: 'Où se placer pour prendre des photos ?', entry: 'Où commencer la promenade ?',
    information: 'Horaires et informations de visite', booking: 'Billets et réservation', walkOutside: 'Commencez du côté de la voie publique, à l’adresse indiquée ci-dessous.',
  },
  es: {
    areas: ['Orilla sur y Katendrecht', 'Orilla norte y parques junto al río', 'Museumpark y barrio de las artes', 'Centro, Puerto Viejo y Noordereiland', 'Delfshaven histórico'],
    ticket: '¿Necesito entrada?', photo: '¿Desde dónde conviene hacer fotos?', entry: '¿Dónde empiezo el paseo?',
    information: 'Horarios e información para la visita', booking: 'Entradas y reservas', walkOutside: 'Empieza por el lado de la vía pública de la dirección indicada abajo.',
  },
  it: {
    areas: ['Riva sud e Katendrecht', 'Riva nord e parchi lungo il fiume', 'Museumpark e quartiere delle arti', 'Centro, Porto Vecchio e Noordereiland', 'Delfshaven storico'],
    ticket: 'Serve un biglietto?', photo: 'Da dove conviene scattare le foto?', entry: 'Da dove inizio la passeggiata?',
    information: 'Orari e informazioni per la visita', booking: 'Biglietti e prenotazioni', walkOutside: 'Parti dal lato della strada pubblica all’indirizzo indicato qui sotto.',
  },
} satisfies Record<AppLocale, {
  areas: [string, string, string, string, string];
  ticket: string;
  photo: string;
  entry: string;
  information: string;
  booking: string;
  walkOutside: string;
}>;

export const placeQuestions: Partial<Record<string, Record<AppLocale, [string, string]>>> = {
  fenix: {
    en: ['Do children need a ticket?', 'Admission is free through age 18. Select the free ticket when booking.'],
    zh: ['带孩子参观要买票吗？', '18 岁及以下免费，预约时选择免费票。'],
    nl: ['Hebben kinderen een kaartje nodig?', 'Tot en met 18 jaar is de toegang gratis. Kies bij het boeken een gratis ticket.'],
    de: ['Brauchen Kinder eine Eintrittskarte?', 'Bis einschließlich 18 Jahre ist der Eintritt frei. Wähle bei der Buchung ein Gratisticket.'],
    fr: ['Les enfants ont-ils besoin d’un billet ?', 'L’entrée est gratuite jusqu’à 18 ans inclus. Sélectionnez un billet gratuit lors de la réservation.'],
    es: ['¿Los niños necesitan entrada?', 'La entrada es gratuita hasta los 18 años inclusive. Selecciona la entrada gratuita al reservar.'],
    it: ['I bambini devono avere un biglietto?', 'L’ingresso è gratuito fino a 18 anni inclusi. Seleziona il biglietto gratuito al momento della prenotazione.'],
  },
  'maritime-museum': {
    en: ['When can I board the historic ships?', 'The ships welcome visitors from 1 April to 31 October. In winter, visit the museum jetty and pavilion workshops.'],
    zh: ['什么时候可以登上历史船只？', '4 月 1 日至 10 月 31 日可以登船。冬天可逛博物馆码头和展亭内的工坊。'],
    nl: ['Wanneer kan ik aan boord van de historische schepen?', 'De schepen zijn toegankelijk van 1 april tot en met 31 oktober. Bezoek in de winter de museumsteiger en de werkplaatsen in het paviljoen.'],
    de: ['Wann kann ich die historischen Schiffe betreten?', 'Die Schiffe sind vom 1. April bis 31. Oktober zugänglich. Im Winter kannst du den Museumssteg und die Werkstätten im Pavillon besuchen.'],
    fr: ['Quand peut-on monter à bord des navires historiques ?', 'Les navires se visitent du 1er avril au 31 octobre. En hiver, visitez l’embarcadère du musée et les ateliers du pavillon.'],
    es: ['¿Cuándo se puede subir a los barcos históricos?', 'Los barcos se visitan del 1 de abril al 31 de octubre. En invierno puedes recorrer el embarcadero del museo y los talleres del pabellón.'],
    it: ['Quando si può salire sulle navi storiche?', 'Le navi si visitano dal 1º aprile al 31 ottobre. In inverno puoi visitare il pontile del museo e i laboratori del padiglione.'],
  },
  markthal: {
    en: ['Can I park a bicycle near the market?', 'Use the free public bicycle parking by Rotterdam Blaak station, next to the market.'],
    zh: ['市场附近哪里能停自行车？', '市场旁的鹿特丹 Blaak 站设有免费公共自行车停车区。'],
    nl: ['Waar kan ik mijn fiets bij de Markthal stallen?', 'Gebruik de gratis openbare fietsenstalling bij station Rotterdam Blaak, naast de Markthal.'],
    de: ['Wo kann ich in der Nähe mein Fahrrad abstellen?', 'Am Bahnhof Rotterdam Blaak direkt neben der Markthal gibt es kostenlose öffentliche Fahrradstellplätze.'],
    fr: ['Où stationner un vélo près du marché ?', 'Utilisez le stationnement public gratuit pour vélos près de la gare de Rotterdam Blaak, à côté du marché.'],
    es: ['¿Dónde puedo aparcar la bicicleta cerca del mercado?', 'Usa el aparcamiento público gratuito para bicicletas junto a la estación de Rotterdam Blaak, al lado del mercado.'],
    it: ['Dove posso lasciare la bici vicino al mercato?', 'Usa il parcheggio pubblico gratuito per biciclette presso la stazione di Rotterdam Blaak, accanto al mercato.'],
  },
  'depot-boijmans': {
    en: ['Does the Marisol exhibition affect the ticket price?', 'From 9 October 2026 to 29 March 2027, a €2.50 surcharge applies to standard adult admission. See the booking page for exemptions.'],
    zh: ['参观玛丽索尔展期间票价有变化吗？', '2026 年 10 月 9 日至 2027 年 3 月 29 日，成人标准票加收 2.50 欧元。免收附加费的条件见预约页面。'],
    nl: ['Verandert de ticketprijs tijdens de tentoonstelling Marisol?', 'Van 9 oktober 2026 tot en met 29 maart 2027 geldt een toeslag van € 2,50 op het standaardtarief voor volwassenen. Bekijk de uitzonderingen op de boekingspagina.'],
    de: ['Ändert die Marisol-Ausstellung den Eintrittspreis?', 'Vom 9. Oktober 2026 bis 29. März 2027 kostet das reguläre Erwachsenenticket 2,50 € mehr. Die Ausnahmen stehen auf der Buchungsseite.'],
    fr: ['L’exposition Marisol change-t-elle le prix du billet ?', 'Du 9 octobre 2026 au 29 mars 2027, un supplément de 2,50 € s’applique au plein tarif adulte. Consultez la page de réservation pour les exemptions.'],
    es: ['¿Cambia el precio de la entrada durante la exposición de Marisol?', 'Del 9 de octubre de 2026 al 29 de marzo de 2027, la entrada general de adulto lleva un suplemento de 2,50 €. Consulta las exenciones en la página de reservas.'],
    it: ['La mostra su Marisol cambia il prezzo del biglietto?', 'Dal 9 ottobre 2026 al 29 marzo 2027, al biglietto intero per adulti si aggiunge un supplemento di 2,50 €. Consulta le esenzioni sulla pagina di prenotazione.'],
  },
};
