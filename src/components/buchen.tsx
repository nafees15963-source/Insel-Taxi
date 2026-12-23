import { Formular } from '@/components/formular';
import { AnrufKnopf, EmailKnopf } from '@/components/ui';
import { company } from '@/config/company';
import { emailLink, whatsappLink } from '@/lib/booking';

export function Buchen({
  titel = 'Sechs kurze Fragen, dann ist Ihre WhatsApp fertig',
  art,
  ziel,
  hinweis,
  ebene = 2,
}: {
  titel?: string;
  art?: string;
  ziel?: string;
  hinweis?: string;
  ebene?: 1 | 2;
}) {
  const Titel = ebene === 1 ? 'h1' : 'h2';
  return (
    <>
      <section className={ebene === 1 ? 'buchen buchen--seite' : 'buchen'} id="buchen">
        <div className="container buchen__raster">
          <div className="buchen__text">
            <Titel>{titel}</Titel>
            <p>Soll es sofort losgehen? Dann rufen Sie uns bitte an.</p>
            <AnrufKnopf />
            <div className="buchen__mail">
              <h3>Kein WhatsApp? Schreiben Sie eine E-Mail</h3>
              <p>Wir brauchen Abholort, Ziel, Tag, Uhrzeit und Ihre Telefonnummer.</p>
              <EmailKnopf />
            </div>
          </div>
          <noscript>
            <style>{'.chat{display:none!important}'}</style>
            <p className="ohne-js">
              Rufen Sie uns an: <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>. Oder
              schreiben Sie <a href={whatsappLink()}>per WhatsApp</a> oder{' '}
              <a href={emailLink()}>per E-Mail</a>.
            </p>
          </noscript>
          <Formular art={art} ziel={ziel} hinweis={hinweis} />
        </div>
      </section>
    </>
  );
}
