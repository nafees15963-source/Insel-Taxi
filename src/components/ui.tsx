import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { company } from '@/config/company';
import { emailLink, whatsappLink } from '@/lib/booking';

export function AnfrageKnopf({
  href = '/#buchen',
  children = 'Fahrt anfragen',
}: {
  href?: string;
  children?: React.ReactNode;
}) {
  return (
    <Link className="btn btn--gelb" href={href}>
      {children}
    </Link>
  );
}
/** Führt zum Formular, das die WhatsApp-Nachricht Schritt für Schritt schreibt. */
export function WhatsAppAnfrage({ href = '/#buchen' }: { href?: string }) {
  return (
    <Link className="btn btn--gelb" href={href}>
      <WhatsAppIcon size={24} />
      Per WhatsApp anfragen
    </Link>
  );
}
export function AnrufKnopf() {
  return (
    <a className="btn btn--dunkel" href={`tel:${company.phone}`}>
      <Phone size={22} strokeWidth={1.75} aria-hidden />
      <span className="visually-hidden">Anrufen: </span>
      {company.phoneDisplay}
    </a>
  );
}
/** Zeigt die Adresse selbst, damit man sie auch abschreiben kann. */
export function EmailKnopf() {
  return (
    <a className="btn btn--rand" href={emailLink()}>
      <Mail size={22} strokeWidth={1.75} aria-hidden />
      <span className="visually-hidden">E-Mail schreiben: </span>
      {company.email}
    </a>
  );
}
/** Öffnet den Chat direkt, ohne vorbereiteten Text. */
export function WhatsAppKnopf({ children = 'WhatsApp öffnen' }: { children?: React.ReactNode }) {
  return (
    <a className="btn btn--gelb" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon size={24} />
      {children}
    </a>
  );
}
