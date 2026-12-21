import { Buchen } from '@/components/buchen';
import { WeitereFahrten } from '@/components/fahrten';
import { Fahrzeuge } from '@/components/fahrzeuge';
import { Hero } from '@/components/hero';
import { Tarif } from '@/components/tarif';
import { Wegweiser } from '@/components/wegweiser';

export const metadata = { alternates: { canonical: '/' } };
export default function Home() {
  return (
    <>
      <Hero />
      <Buchen />
      <section className="fahrten">
        <div className="container">
          <h2>Zum Arzt, zur Schule, zum Flughafen</h2>
          <p className="fahrten__satz">
            Sechs Leistungen, ein Anruf. Tippen Sie auf eine, dort steht alles Wichtige dazu.
          </p>
          <WeitereFahrten />
        </div>
      </section>
      <Tarif />
      <Fahrzeuge />
      <Wegweiser />
    </>
  );
}
