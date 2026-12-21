import { Buchen } from '@/components/buchen';
import { SeitenKopf } from '@/components/hero';
import { AnrufKnopf, WhatsAppAnfrage } from '@/components/ui';
import type { ServicePageContent } from '@/config/service-pages';

export function Leistung({ inhalt }: { inhalt: ServicePageContent }) {
  return (
    <>
      <SeitenKopf title={inhalt.heading}>
        <p>{inhalt.intro}</p>
        <div className="knoepfe">
          <WhatsAppAnfrage href="#buchen" />
          <AnrufKnopf />
        </div>
      </SeitenKopf>
      <Buchen titel={inhalt.formTitle} art={inhalt.rideType} hinweis={inhalt.formHint} />
      <section className="wissen">
        <div className="container wissen__raster">
          {inhalt.sections.map((abschnitt) => (
            <div key={abschnitt.title} className="wissen__teil">
              <h2>{abschnitt.title}</h2>
              <div>
                <p>{abschnitt.text}</p>
                {'items' in abschnitt && abschnitt.items && (
                  <ul>
                    {abschnitt.items.map((punkt) => (
                      <li key={punkt}>{punkt}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
          <div className="fragen">
            {inhalt.questions.map((frage) => (
              <details key={frage.question}>
                <summary>{frage.question}</summary>
                <p>{frage.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
