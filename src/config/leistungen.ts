import { servicePages } from '@/config/service-pages';

/** Reihenfolge in Menü, Startseite, Übersicht und Fuß. */
export const leistungen = [
  {
    id: 'krankenfahrten',
    name: 'Krankenfahrten',
    kurz: 'Arzt, Klinik, Dialyse, Reha',
    text: 'Zum Arzt, zur Klinik, zur Reha oder zur Dialyse und wieder nach Hause. Hilfsmittel wie einen Rollator nennen Sie uns einfach vorher.',
  },
  {
    id: 'flughafentransfer',
    name: 'Flughafentransfer',
    kurz: 'Hamburg, Lübeck und weitere',
    text: 'Von der Haustür nach Hamburg oder Lübeck und zurück. Hannover, Berlin und weitere Flughäfen fahren wir nach Absprache.',
  },
  {
    id: 'taxifahrten',
    name: 'Taxifahrten',
    kurz: 'Alltag, Bahnhof, Fernfahrt',
    text: 'Zum Einkauf, zum Bahnhof, zu Freunden oder quer durch Deutschland. Die Rückfahrt können Sie gleich mit anfragen.',
  },
  {
    id: 'kinderfahrten',
    name: 'Kinderfahrten',
    kurz: 'Schule, Sport, Termine',
    text: 'Zur Schule, zum Sport oder zu Terminen. Kindersitz, Treffpunkt und Übergabe besprechen wir vorher mit Ihnen.',
  },
  {
    id: 'geschaeftsfahrten',
    name: 'Geschäftsfahrten',
    kurz: 'Kunden, Gäste, Mitarbeitende',
    text: 'Zum Kundentermin, vom Bahnhof ins Hotel oder auf längere Geschäftsreise. Eine Rechnung bekommen Sie nach Vereinbarung.',
  },
  {
    id: 'kurierfahrten',
    name: 'Kurierfahrten',
    kurz: 'Dokumente, Pakete, Waren',
    text: 'Dokumente, Pakete und Waren in der Region oder über lange Strecken. Größe, Gewicht und Übergabe klären wir vorab.',
  },
] satisfies {
  id: keyof typeof servicePages;

  name: string;
  kurz: string;
  text: string;
}[];
