import { AnfrageKnopf, AnrufKnopf } from '@/components/ui';
import { SeitenKopf } from '@/components/hero';
import { Tarif } from '@/components/tarif';

export const metadata = {
  title: 'Tarife & Fahrpreise',
  description:
    'Taxitarif im Kreis Herzogtum Lauenburg ab 1. Oktober 2026: Grundpreis, Kilometerpreise und Zuschläge. Preise für Fernfahrten persönlich abstimmen.',
  alternates: { canonical: '/fahrpreis' },
};
export default function Page() {
  return (
    <>
      <SeitenKopf title="Was Ihre Fahrt kostet">
        <p>Im Kreis gilt der amtliche Tarif, für weite Fahrten vereinbaren wir den Preis vorher.</p>
      </SeitenKopf>
      <Tarif />
      <section className="wissen">
        <div className="container wissen__raster">
          <div className="wissen__teil">
            <h2>Was der Tarif noch regelt</h2>
            <div>
              <p>
                Für Fahrten im Geltungsbereich gilt die Kreisverordnung Herzogtum Lauenburg vom 25.
                September 2026, gültig ab 1. Oktober 2026. Der Taxameter schaltet in Schritten von
                0,10 € weiter.
              </p>
              <ul>
                <li>
                  Eine Anfahrt kann unter den Voraussetzungen des § 2 Absatz 4 berechnet werden
                </li>
                <li>Besondere Ausstattung kann nach Aufwand hinzukommen</li>
                <li>Übliches Gepäck wird nach Maßgabe von § 5 unentgeltlich befördert</li>
              </ul>
            </div>
          </div>
          <div className="wissen__teil">
            <h2>Wenn die Fahrt weiter geht</h2>
            <div>
              <p>
                Für Ziele außerhalb des Geltungsbereichs wird das Entgelt für die gesamte Strecke
                vor Fahrtbeginn vereinbart. Kommt keine Vereinbarung zustande, sieht § 1 Absatz 3
                den Kreistarif als vereinbart vor.
              </p>
              <p>
                Abholort, Anfahrt, Wartezeiten und besondere Wünsche spielen eine Rolle. Bei
                Krankenfahrten ist eine Preisauskunft keine Zusage zur Kostenübernahme durch eine
                Krankenkasse.
              </p>
              <div className="knoepfe">
                <AnfrageKnopf href="/fahrt-anfragen">Fahrt und Preis anfragen</AnfrageKnopf>
                <AnrufKnopf />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
