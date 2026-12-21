import { Buchen } from '@/components/buchen';
import { LeistungsListe } from '@/components/fahrten';
import { Fahrzeuge } from '@/components/fahrzeuge';
import { Hero } from '@/components/hero';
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
          <LeistungsListe />
        </div>
      </section>
      <Fahrzeuge />
      <Wegweiser />
    </>
  );
}
