import { SeitenKopf } from '@/components/hero';
import { AnfrageKnopf, AnrufKnopf } from '@/components/ui';
export default function NotFound() {
  return (
    <SeitenKopf title="Hier endet die Straße">
      <p>Diese Seite gibt es nicht. Von der Startseite kommen Sie überall hin.</p>
      <div className="knoepfe">
        <AnfrageKnopf href="/">Zur Startseite</AnfrageKnopf>
        <AnrufKnopf />
      </div>
    </SeitenKopf>
  );
}
