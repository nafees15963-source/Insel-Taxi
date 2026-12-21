import { Leistung } from '@/components/leistung';
import { servicePages } from '@/config/service-pages';

const inhalt = servicePages.taxifahrten;
export const metadata = {
  title: inhalt.title,
  description: inhalt.description,
  alternates: { canonical: '/taxifahrten' },
};
export default function Page() {
  return <Leistung inhalt={inhalt} />;
}
