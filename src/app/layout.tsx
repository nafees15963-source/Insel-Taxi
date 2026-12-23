import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/golos-text';
import './globals.css';
import { Fuss } from '@/components/fuss';
import { Kopfzeile, Schnellkontakt } from '@/components/rahmen';
import { company, launchReady, siteUrl } from '@/config/company';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Insel Taxi Ratzeburg | Taxi Tag und Nacht, regional und bundesweit',
    template: '%s | Insel Taxi Ratzeburg',
  },
  description:
    'Regional und bundesweit unterwegs. Taxi per WhatsApp, E-Mail oder Telefon anfragen. Geschäftsreisen, Krankenfahrten, Fernfahrten und Flughafentransfers. Ausland auf Anfrage. Telefon 04541 802080.',
  // Nachweis für die Google Search Console, muss dauerhaft stehen bleiben
  verification: { google: '_zqfsjCzlGyvlHA0_B5BUAJsZDFQlUaMw7ImUK2lRbQ' },
  robots: launchReady ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    siteName: company.name,
    title: company.name,
    description:
      'Ihre Fahrt, regional und bundesweit. Einfach per WhatsApp, E-Mail oder Telefon anfragen.',
  },
  icons: { icon: '/logo-original.png', apple: '/logo-original.png' },
};
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: company.name,
    url: siteUrl,
    telephone: company.phone,
    email: company.email,
    areaServed: [
      { '@type': 'City', name: 'Ratzeburg' },
      { '@type': 'City', name: 'Mölln' },
      { '@type': 'City', name: 'Gadebusch' },
      { '@type': 'Country', name: 'Deutschland' },
      { '@type': 'AdministrativeArea', name: 'Kreis Herzogtum Lauenburg' },
    ],
    provider: {
      '@type': 'LocalBusiness',
      name: company.name,
      telephone: company.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: company.street,
        postalCode: company.postalCode,
        addressLocality: company.city,
        addressCountry: 'DE',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
      ],
    },
  };
  return (
    <html lang="de">
      <body>
        <noscript>
          <style>{'.menue{display:flex!important}'}</style>
        </noscript>
        <a href="#main" className="sprung">
          Zum Inhalt springen
        </a>
        <Kopfzeile />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Fuss />
        <Schnellkontakt />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
