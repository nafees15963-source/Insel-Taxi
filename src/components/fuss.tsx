import Link from 'next/link';
import { company } from '@/config/company';
import { leistungen } from '@/config/leistungen';
import { whatsappLink } from '@/lib/booking';

export function Fuss() {
  return (
    <footer className="fuss">
      <div className="container">
        <p className="fuss__satz">Tag und Nacht am Telefon</p>
        <a className="fuss__nummer" href={`tel:${company.phone}`}>
          {company.phoneDisplay}
        </a>
        <div className="fuss__raster">
          <address>
            {company.name}
            <br />
            {company.street}
            <br />
            {company.postalCode} {company.city}
          </address>
          <p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {company.whatsappDisplay}
            </a>
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <nav aria-label="Leistungen">
            {leistungen.map(({ id, name }) => (
              <Link key={id} href={`/${id}`}>
                {name}
              </Link>
            ))}
            <Link href="/taxi-moelln">Taxi für Mölln</Link>
            <Link href="/taxi-gadebusch">Taxi für Gadebusch</Link>
          </nav>
          <nav aria-label="Rechtliches">
            <Link href="/fahrpreis">Tarif</Link>
            <Link href="/kontakt">Kontakt</Link>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
          </nav>
        </div>
        <p className="fuss__quelle">
          Bilder berechnet aus Höhendaten von{' '}
          <a
            href="https://registry.opendata.aws/terrain-tiles/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Terrain Tiles
          </a>{' '}
          (unter anderem EU-DEM, © Europäische Union, und SRTM), Gebäude und Strecken: ©{' '}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
          >
            OpenStreetMap-Mitwirkende
          </a>
          , berechnet mit OSRM.
        </p>
      </div>
    </footer>
  );
}
