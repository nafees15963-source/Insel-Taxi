'use client';
import { SeitenKopf } from '@/components/hero';
import { AnrufKnopf } from '@/components/ui';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <SeitenKopf title="Diese Seite ist gerade liegen geblieben">
      <p>Versuchen Sie es noch einmal oder rufen Sie uns direkt an.</p>
      <div className="knoepfe">
        <button className="btn btn--gelb" type="button" onClick={reset}>
          Noch einmal laden
        </button>
        <AnrufKnopf />
      </div>
    </SeitenKopf>
  );
}
