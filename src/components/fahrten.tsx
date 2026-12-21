import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { leistungen } from '@/config/leistungen';

/** Liste der sechs Leistungen: kurz auf der Startseite, mit Text auf der Übersicht. */
export function LeistungsListe({ lang = false }: { lang?: boolean }) {
  return (
    <ul className="weitere">
      {leistungen.map((leistung) => (
        <li key={leistung.id}>
          <Link href={`/${leistung.id}`}>
            <strong>{leistung.name}</strong>
            <span>{lang ? leistung.text : leistung.kurz}</span>
            <ChevronRight size={24} strokeWidth={1.75} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
