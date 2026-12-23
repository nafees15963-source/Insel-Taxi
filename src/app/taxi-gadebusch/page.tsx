import Link from 'next/link';
import { Buchen } from '@/components/buchen';
import { Ortsbild } from '@/components/ortsbild';
import { AnrufKnopf, WhatsAppAnfrage } from '@/components/ui';
import { company } from '@/config/company';

export const metadata = {
  title: 'Taxi Gadebusch: Abholung auf Bestellung, Tag und Nacht',
  description:
    'Insel Taxi aus Ratzeburg holt Sie auf Bestellung in Gadebusch ab, Tag und Nacht. Fahrten nach Ratzeburg, Schwerin, Lübeck und zum Flughafen. Telefon 04541 802080.',
  alternates: { canonical: '/taxi-gadebusch' },
};

/** Ab Markt Gadebusch, berechnet mit OSRM auf Daten von OpenStreetMap, gerundet, Stand Dezember 2026. */
const ziele = [
  { ziel: 'Ratzeburg', genau: 'Marktplatz oder DRK-Krankenhaus', km: 26, minuten: 30 },
  { ziel: 'Schwerin', genau: 'Hauptbahnhof', km: 24, minuten: 30 },
  { ziel: 'Lübeck', genau: 'Uniklinikum', km: 41, minuten: 40 },
  { ziel: 'Hamburg', genau: 'Flughafen', km: 113, minuten: 90 },
];
const fragen = [
  {
    frage: 'Haben Sie einen Taxistand in Gadebusch?',
    antwort: `Nein. Unser Betrieb sitzt in Ratzeburg, ${company.street}. Nach Gadebusch kommen wir, wenn Sie uns vorher bestellen.`,
  },
  {
    frage: 'Wie schnell sind Sie in Gadebusch?',
    antwort:
      'Die Fahrt von Ratzeburg dauert bei freier Straße rund 30 Minuten. Dazu kommt die Zeit, bis ein Wagen frei ist. Bestellen Sie deshalb möglichst am Tag vorher.',
  },
  {
    frage: 'Lohnt sich eine kurze Fahrt in Gadebusch?',
    antwort:
      'Meist nicht, weil wir erst rund 25 Kilometer anfahren. Rufen Sie uns an, dann sagen wir Ihnen ehrlich, ob es passt.',
  },
  {
    frage: 'Kann ich die Rückfahrt gleich mitbestellen?',
    antwort:
      'Ja. Schreiben Sie Uhrzeit und Abholort der Rückfahrt im Formular einfach zu den Wünschen.',
  },
];

export default function Page() {
  return (
    <>
      <header className="hero hero--ort">
        <Ortsbild ort="gadebusch" />
        <div className="container hero__text">
          <h1>Ihr Taxi für Gadebusch kommt aus Ratzeburg</h1>
          <p>Auf Bestellung holen wir Sie in Gadebusch ab, Tag und Nacht.</p>
          <div className="knoepfe">
            <WhatsAppAnfrage href="#buchen" />
            <AnrufKnopf />
          </div>
        </div>
      </header>
      <Buchen
        titel="Fahrt ab Gadebusch anfragen"
        hinweis="Zum Beispiel Treffpunkt am Bahnhof, Rollator oder Rückfahrt"
      />
      <section className="tarif preise">
        <div className="container tarif__raster">
          <div className="tarif__text">
            <h2>Den Preis kennen Sie vor der Fahrt</h2>
            <p>
              Gadebusch liegt in einem anderen Landkreis als unser Betrieb. Nennen Sie uns Start und
              Ziel, dann sagen wir Ihnen vorher, was die Fahrt mit Anfahrt kostet.
            </p>
            <AnrufKnopf />
          </div>
          <table>
            <caption className="visually-hidden">Entfernungen und Fahrzeiten ab Gadebusch</caption>
            <thead>
              <tr>
                <td />
                <th scope="col">Entfernung</th>
                <th scope="col">Fahrzeit</th>
              </tr>
            </thead>
            <tbody>
              {ziele.map(({ ziel, genau, km, minuten }) => (
                <tr key={ziel}>
                  <th scope="row">
                    {ziel}
                    <small>{genau}</small>
                  </th>
                  <td>{km} km</td>
                  <td>{minuten} min</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3}>
                  Ungefähre Werte ab Markt Gadebusch bei freier Straße. Andere Ziele auf Anfrage.
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
      <section className="wissen">
        <div className="container wissen__raster">
          <div className="wissen__teil">
            <h2>Zum Arzt oder ins Krankenhaus</h2>
            <div>
              <p>
                Wir fahren Sie zu Terminen nach Ratzeburg, Schwerin oder Lübeck und holen Sie dort
                wieder ab. Ob Ihre Krankenkasse zahlt, klären Sie bitte vor der Fahrt mit Praxis und
                Kasse.
              </p>
              <p>
                <Link href="/krankenfahrten">Mehr zu Krankenfahrten</Link>
              </p>
            </div>
          </div>
          <div className="wissen__teil">
            <h2>Vom Markt, vom Schloss, vom Bahnhof</h2>
            <div>
              <p>
                Nennen Sie uns einen genauen Treffpunkt in Gadebusch oder in einem der Dörfer
                ringsum. Bei Bahn und Flug hilft uns auch die Zug- oder Flugnummer.
              </p>
              <p>
                <Link href="/flughafentransfer">Mehr zum Flughafentransfer</Link>
              </p>
            </div>
          </div>
          <div className="fragen">
            {fragen.map(({ frage, antwort }, i) => (
              <details key={frage} open={i === 0}>
                <summary>{frage}</summary>
                <p>{antwort}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
