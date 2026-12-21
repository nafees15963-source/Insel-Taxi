import { Leistung } from '@/components/leistung';
import { servicePages } from '@/config/service-pages';

const inhalt = servicePages.geschaeftsfahrten;
export const metadata = {
  title: inhalt.title,
  description: inhalt.description,
  alternates: { canonical: '/geschaeftsfahrten' },
};
export default function Page() {
  return <Leistung inhalt={inhalt} />;
}
