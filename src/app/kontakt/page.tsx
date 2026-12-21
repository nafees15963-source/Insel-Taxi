import { SeitenKopf } from '@/components/hero';
import { WhatsAppKnopf } from '@/components/ui';
import { company } from '@/config/company';

export const metadata = {
  title: 'Kontakt: Telefon, WhatsApp & E-Mail',
  description:
    'Insel Taxi Ratzeburg: Telefon 04541 802080, WhatsApp 0173 9189239. Täglich rund um die Uhr erreichbar. Taxi direkt anfragen.',
  alternates: { canonical: '/kontakt' },
};
export default function Page() {
  return (
    <>
      <SeitenKopf title="Anrufen geht am schnellsten">
        <p>Täglich, rund um die Uhr. Für Fahrten, die gleich losgehen sollen.</p>
        <a className="kontakt__nummer" href={`tel:${company.phone}`}>
          {company.phoneDisplay}
        </a>
      </SeitenKopf>
      <section className="kontakt">
        <div className="container kontakt__raster">
          <div className="kontakt__weg">
            <h2>WhatsApp</h2>
            <p>Schreiben Sie, wann und wohin Sie möchten. Nummer: {company.whatsappDisplay}</p>
            <WhatsAppKnopf />
          </div>
          <div className="kontakt__weg">
            <h2>E-Mail</h2>
            <p>Für geplante Reisen, Rechnungen und alles, was Zeit hat.</p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
          <div className="kontakt__weg">
            <h2>Adresse</h2>
            <address>
              {company.owner}, {company.name}
              <br />
              {company.street}, {company.postalCode} {company.city}
            </address>
            {company.reviewUrl && (
              <a href={company.reviewUrl} target="_blank" rel="noopener noreferrer">
                Unser Google-Unternehmensprofil
              </a>
            )}
          </div>
          <p className="kontakt__hinweis">
            Eine Anfrage per WhatsApp oder E-Mail ist noch keine Buchung. Bitte warten Sie auf
            unsere Bestätigung.
          </p>
        </div>
      </section>
    </>
  );
}
