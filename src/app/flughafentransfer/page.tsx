import { Leistung } from '@/components/leistung';
import { servicePages } from '@/config/service-pages';

const inhalt = servicePages.flughafentransfer;
export const metadata = {
  title: inhalt.title,
  description: inhalt.description,
  alternates: { canonical: '/flughafentransfer' },
};
export default function Page() {
  return <Leistung inhalt={inhalt} />;
}
