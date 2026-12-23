import Link from 'next/link';
import { Buchen } from '@/components/buchen';
import { Ortsbild } from '@/components/ortsbild';
import { AnrufKnopf, WhatsAppAnfrage } from '@/components/ui';
import { company } from '@/config/company';
import { fahrpreis, nightTariff, tariff } from '@/config/tariff';

export const metadata = {
  title: 'Taxi Mölln: Abholung auf Bestellung, Tag und Nacht',
  description:
    'Insel Taxi aus Ratzeburg holt Sie auf Bestellung in Mölln ab, Tag und Nacht. Preise nach Kreistarif, Krankenfahrten und Flughafentransfer. Telefon 04541 802080.',
  alternates: { canonical: '/taxi-moelln' },
};

/** Straßenkilometer, berechnet mit OSRM auf Daten von OpenStreetMap, Stand Dezember 2026. */
const fahrten = [
  { von: 'Markt Mölln', nach: 'Marktplatz Ratzeburg', km: 10.9 },
  { von: 'Markt Mölln', nach: 'DRK-Krankenhaus Ratzeburg', km: 10.0 },
  { von: 'Bahnhof Mölln', nach: 'Marktplatz Ratzeburg', km: 11.8 },
  { von: 'Klinik Hellbachtal', nach: 'DRK-Krankenhaus Ratzeburg', km: 12.7 },
];
const fragen = [
  {
    frage: 'Haben Sie einen Taxistand in Mölln?',
    antwort: `Nein. Unser Betrieb sitzt in Ratzeburg, ${company.street}. Nach Mölln kommen wir, wenn Sie uns vorher bestellen.`,
  },
  {
    frage: 'Wie schnell sind Sie in Mölln?',
    antwort:
      'Die Fahrt von Ratzeburg dauert bei freier Straße rund 15 bis 20 Minuten. Dazu kommt die Zeit, bis ein Wagen frei ist. Für feste Termine bestellen Sie am besten am Tag vorher.',
  },
  {
    frage: 'Fahren Sie auch innerhalb von Mölln?',
    antwort:
      'Ja, auf Bestellung. Der Kreistarif berechnet dann auch die Anfahrt ab Ratzeburg, deshalb ist eine kurze Fahrt in der Stadt verhältnismäßig teuer. Wir sagen Ihnen das vorher am Telefon.',
  },
  {
    frage: 'Kann ich die Rückfahrt gleich mitbestellen?',
    antwort:
      'Ja. Schreiben Sie Uhrzeit und Abholort der Rückfahrt im Formular einfach zu den Wünschen.',
  },
];
const rund = (wert: number) => `${Math.round(wert)} €`;
const kilometer = (km: number) =>
  km.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export default function Page() {
  return (
    <>
      <header className="hero hero--ort">
        <Ortsbild ort="moelln" />
        <div className="container hero__text">
          <h1>Ihr Taxi für Mölln kommt aus Ratzeburg</h1>
          <p>Auf Bestellung holen wir Sie in Mölln ab, Tag und Nacht.</p>
          <div className="knoepfe">
            <WhatsAppAnfrage href="#buchen" />
            <AnrufKnopf />
          </div>
        </div>
      </header>
      <Buchen
        titel="Fahrt ab Mölln anfragen"
        hinweis="Zum Beispiel Treffpunkt am Bahnhof, Rollator oder Rückfahrt"
      />
      <section className="tarif preise">
        <div className="container tarif__raster">
          <div className="tarif__text">
            <h2>Nach Ratzeburg ist die Anfahrt kostenlos</h2>
            <p>So regelt es der amtliche Kreistarif, an den alle Taxis im Kreis gebunden sind.</p>
            <ul>
              <li>
                Endet Ihre Fahrt an einem anderen Ort im Kreis, zählt auch die Anfahrt ab Ratzeburg.
              </li>
              <li>
                Für Ziele außerhalb des Kreises, zum Beispiel Hamburg oder Lübeck, vereinbaren wir
                den Preis vor der Fahrt.
              </li>
            </ul>
            <Link href="/fahrpreis">Alle Tarife ansehen</Link>
          </div>
          <table>
            <caption className="visually-hidden">
              Ungefähre Fahrpreise von Mölln nach Ratzeburg
            </caption>
            <thead>
              <tr>
                <td />
                <th scope="col">Werktags 6 bis 22 Uhr</th>
                <th scope="col">Nachts, sonntags, feiertags</th>
              </tr>
            </thead>
            <tbody>
              {fahrten.map(({ von, nach, km }) => (
                <tr key={von + nach}>
                  <th scope="row">
                    {von}
                    <small>
                      bis {nach}, {`${kilometer(km)}\u00a0km`}
                    </small>
                  </th>
                  <td>{rund(fahrpreis(km))}</td>
                  <td>{rund(fahrpreis(km, nightTariff))}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3}>
                  Ungefähre Preise für bis zu vier Fahrgäste, ohne Wartezeit. Es gilt der Taxameter.
                  Wartezeit kostet {tariff.waitingPerHour} € je Stunde.
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
      <section className="wissen">
        <div className="container wissen__raster">
          <div className="wissen__teil">
            <h2>Zur Reha, zur Praxis, ins Krankenhaus</h2>
            <div>
              <p>
                Wir fahren Sie zu den Reha-Kliniken Föhrenkamp und Hellbachtal, zur Praxisklinik am
                Wasserkrüger Weg oder ins Krankenhaus nach Ratzeburg. Ob Ihre Krankenkasse zahlt,
                klären Sie bitte vor der Fahrt mit Praxis und Kasse.
              </p>
              <p>
                <Link href="/krankenfahrten">Mehr zu Krankenfahrten</Link>
              </p>
            </div>
          </div>
          <div className="wissen__teil">
            <h2>Vom Bahnhof, aus der Altstadt, zum Flughafen</h2>
            <div>
              <p>
                Nennen Sie uns einen genauen Treffpunkt, zum Beispiel den Bahnhof am Grambeker Weg
                oder den Markt. Bei Bahn und Flug hilft uns auch die Zug- oder Flugnummer.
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
