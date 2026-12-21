import { Buchen } from '@/components/buchen';
import { rideTypes } from '@/lib/booking';

export const metadata = {
  title: 'Fahrt per WhatsApp oder E-Mail anfragen',
  description:
    'Taxi in Ratzeburg ohne Registrierung anfragen: Strecke, Datum und Uhrzeit eingeben und die vorbereitete Nachricht per WhatsApp oder E-Mail senden.',
  alternates: { canonical: '/fahrt-anfragen' },
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { ziel, art } = await searchParams;
  return (
    <>
      <Buchen
        ebene={1}
        titel="Wohin dürfen wir Sie bringen?"
        ziel={typeof ziel === 'string' ? ziel.slice(0, 120) : undefined}
        art={rideTypes.find((typ) => typ === art)}
      />
      <section className="wissen">
        <div className="container wissen__raster">
          <div className="wissen__teil">
            <h2>So geht es danach weiter</h2>
            <div>
              <ul>
                <li>Sie senden die fertige Nachricht selbst ab</li>
                <li>Wir prüfen die Verfügbarkeit und bestätigen die Fahrt persönlich</li>
                <li>Erst mit unserer Bestätigung ist die Fahrt verbindlich</li>
                <li>Diese Website speichert Ihre Angaben nicht</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
