import { nightTariff, tariff, tariffExtras } from '@/config/tariff';

const euro = (wert: number | null) =>
  (wert ?? 0).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });

export function Tarif() {
  return (
    <section className="tarif">
      <div className="container tarif__raster">
        <div className="tarif__text">
          <h2>Im Kreis gilt der amtliche Taxitarif</h2>
          <p>
            Geht es über das Tarifgebiet hinaus, vereinbaren wir den Preis vor der Fahrt. Fragen Sie
            einfach mit an.
          </p>
          <a href={tariff.sourceUrl} target="_blank" rel="noopener noreferrer">
            Tarifverordnung vom 1. Oktober 2026 (PDF)
          </a>
        </div>
        <table>
          <caption className="visually-hidden">Taxitarif Kreis Herzogtum Lauenburg</caption>
          <thead>
            <tr>
              <td />
              <th scope="col">Werktags 6 bis 22 Uhr</th>
              <th scope="col">Nachts, sonntags, feiertags</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Grundpreis</th>
              <td>{euro(tariff.base)}</td>
              <td>{euro(nightTariff.base)}</td>
            </tr>
            <tr>
              <th scope="row">Je km, erste 3 km</th>
              <td>{euro(tariff.bands[0].perKm)}</td>
              <td>{euro(nightTariff.bands[0].perKm)}</td>
            </tr>
            <tr>
              <th scope="row">Je km danach</th>
              <td>{euro(tariff.bands[1].perKm)}</td>
              <td>{euro(nightTariff.bands[1].perKm)}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3}>
                Ab fünf Fahrgästen im Großraumtaxi{' '}
                {euro(tariffExtras.largeVehicleMoreThanFourPassengers)} Zuschlag. Wartezeit{' '}
                {euro(tariff.waitingPerHour)} je Stunde.
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
