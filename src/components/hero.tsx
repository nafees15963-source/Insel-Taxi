import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { Ratzeburg, StadtHinten } from '@/components/ratzeburg';
import { AnrufKnopf, WhatsAppAnfrage } from '@/components/ui';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

export function Hero() {
  return (
    <section className="hero">
      <Ratzeburg />
      <div className="container hero__text">
        <h1>Kein Weg ist uns zu weit</h1>
        <p>Ihr Taxi aus Ratzeburg, Tag und Nacht, bis ans andere Ende von Deutschland.</p>
        <div className="knoepfe">
          <WhatsAppAnfrage href="#buchen" />
          <AnrufKnopf />
        </div>
        <Link className="hinweis" href="#buchen">
          <span className="hinweis__zeichen">
            <WhatsAppIcon size={30} />
          </span>
          <span>
            <strong>Mit WhatsApp-Formular</strong>
            Sechs kurze Fragen, und Ihre Nachricht ist fertig.
          </span>
          <ArrowDown size={24} strokeWidth={1.75} aria-hidden />
        </Link>
      </div>
    </section>
  );
}

/** Kopf der Unterseiten: dieselbe Stadt, ohne Fahrt. */
export function SeitenKopf({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="hero hero--seite">
      <StadtHinten />
      <div className="container hero__text">
        <h1>{title}</h1>
        {children}
      </div>
    </header>
  );
}
