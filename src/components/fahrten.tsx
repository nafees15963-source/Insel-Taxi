import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { leistungen } from '@/config/leistungen';
import { servicePages } from '@/config/service-pages';

export function WeitereFahrten() {
  return (
    <ul className="weitere">
      {leistungen.map((leistung) => (
        <li key={leistung.id}>
          <Link href={`/${leistung.id}`}>
            <strong>{leistung.name}</strong>
            <span>{leistung.text}</span>
            <ChevronRight size={32} strokeWidth={1.75} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Übersicht: jede Leistung mit Text, Beispielen und dem Weg zur eigenen Seite. */
export function AlleLeistungen() {
  return (
    <div className="wissen__raster">
      {leistungen.map(({ id, name }) => {
        const { intro, sections, formTitle } = servicePages[id];
        return (
          <article className="wissen__teil" key={id} id={id}>
            <h2>{name}</h2>
            <div>
              <p>{intro}</p>
              <ul>
                {sections[0].items?.map((punkt) => (
                  <li key={punkt}>{punkt}</li>
                ))}
              </ul>
              <div className="knoepfe">
                <Link className="btn btn--gelb" href={`/${id}#buchen`}>
                  {formTitle}
                </Link>
                <Link className="btn btn--rand" href={`/${id}`}>
                  Mehr dazu
                  <span className="visually-hidden">: {name}</span>
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
