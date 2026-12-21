import { Leistung } from '@/components/leistung';
import { servicePages } from '@/config/service-pages';

const inhalt = servicePages.kinderfahrten;
export const metadata = {
  title: inhalt.title,
  description: inhalt.description,
  alternates: { canonical: '/kinderfahrten' },
};
export default function Page() {
  return <Leistung inhalt={inhalt} />;
}
