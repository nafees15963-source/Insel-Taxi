'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { WhatsAppKnopf } from '@/components/ui';
import { company, nav } from '@/config/company';
import { leistungen } from '@/config/leistungen';

export function Marke({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="marke" href="/" onClick={onClick}>
      <Image src="/logo-marke.png" alt="" width={372} height={480} priority sizes="60px" />
      <span className="marke__name">
        <strong>Insel Taxi</strong> Ratzeburg
      </span>
    </Link>
  );
}

export function Kopfzeile() {
  const [offen, setOffen] = useState(false);
  const pfad = usePathname();
  const [liste, setListe] = useState(false);
  const zu = () => {
    setOffen(false);
    setListe(false);
  };
  const aufLeistung = leistungen.some(({ id }) => pfad === `/${id}`) || pfad === '/leistungen';
  return (
    <header className="leiste" onKeyDown={(e) => e.key === 'Escape' && zu()}>
      <div className="container leiste__innen">
        <Marke onClick={zu} />
        <nav id="hauptmenue" className="menue" data-offen={offen} aria-label="Hauptmenü">
          <Link href="/" aria-current={pfad === '/' ? 'page' : undefined} onClick={zu}>
            Start
          </Link>
          <div
            className="auswahl"
            data-offen={liste}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setListe(false)}
          >
            <Link
              href="/leistungen"
              data-aktiv={aufLeistung}
              aria-current={pfad === '/leistungen' ? 'page' : undefined}
              onClick={zu}
            >
              Leistungen
            </Link>
            <button
              type="button"
              aria-label="Alle sechs Leistungen zeigen"
              aria-expanded={liste}
              aria-controls="leistungsliste"
              onClick={() => setListe(!liste)}
            >
              <ChevronDown size={20} strokeWidth={1.75} aria-hidden />
            </button>
            <ul id="leistungsliste">
              {leistungen.map(({ id, name, kurz }) => (
                <li key={id}>
                  <Link
                    href={`/${id}`}
                    aria-current={pfad === `/${id}` ? 'page' : undefined}
                    onClick={zu}
                  >
                    <strong>{name}</strong>
                    <span>{kurz}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {nav.map((punkt) => (
            <Link
              key={punkt.href}
              href={punkt.href}
              aria-current={pfad === punkt.href ? 'page' : undefined}
              onClick={zu}
            >
              {punkt.label}
            </Link>
          ))}
        </nav>
        <a className="leiste__nummer" href={`tel:${company.phone}`}>
          <Phone size={24} strokeWidth={1.75} aria-hidden />
          <span className="visually-hidden">Anrufen: </span>
          {company.phoneDisplay}
        </a>
        <div className="leiste__whatsapp">
          <WhatsAppKnopf>WhatsApp</WhatsAppKnopf>
        </div>
        <button
          className="leiste__schalter"
          type="button"
          aria-label="Menü"
          aria-expanded={offen}
          aria-controls="hauptmenue"
          onClick={() => setOffen(!offen)}
        >
          <span>Menü</span>
          {offen ? (
            <X size={22} strokeWidth={2} aria-hidden />
          ) : (
            <Menu size={22} strokeWidth={2} aria-hidden />
          )}
        </button>
      </div>
    </header>
  );
}

/** Feste Leiste am unteren Rand, nur auf dem Handy. */
export function Schnellkontakt() {
  return (
    <div className="schnell" role="group" aria-label="Schnellkontakt">
      <a className="btn btn--dunkel" href={`tel:${company.phone}`}>
        <Phone size={22} strokeWidth={1.75} aria-hidden />
        Anrufen
      </a>
      <WhatsAppKnopf>WhatsApp</WhatsAppKnopf>
    </div>
  );
}
