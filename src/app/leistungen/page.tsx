import { Buchen } from '@/components/buchen';
import { AlleLeistungen } from '@/components/fahrten';
import { Fahrzeuge } from '@/components/fahrzeuge';
import { SeitenKopf } from '@/components/hero';

export const metadata = {
  title: 'Leistungen: Taxi, Krankenfahrten & Transfers',
  description:
    'Taxi, Krankenfahrten, Flughafentransfers, Geschäfts-, Kinder- und Kurierfahrten in Ratzeburg. Fahrt direkt per WhatsApp, E-Mail oder Telefon anfragen.',
  alternates: { canonical: '/leistungen' },
};
export default function Page() {
  return (
    <>
      <SeitenKopf title="Sechs Arten, mit uns zu fahren">
        <p>
          In Ratzeburg, im Kreis Herzogtum Lauenburg und bundesweit. Fahrten ins Ausland auf
          Anfrage.
        </p>
      </SeitenKopf>
      <section className="wissen">
        <div className="container">
          <AlleLeistungen />
        </div>
      </section>
      <Fahrzeuge />
      <Buchen />
    </>
  );
}
