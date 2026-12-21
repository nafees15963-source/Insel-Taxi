'use client';
import { Pause } from '@/components/pause';
import { useWechsel } from '@/components/wechsel';
import { ausfahrten, strecken } from '@/config/strecken';

const fahrten = [
  { ziel: strecken.muenchen, seite: 'ost' },
  { ziel: strecken.koeln, seite: 'west' },
  { ziel: strecken.berlin, seite: 'ost' },
  { ziel: strecken.hamburg, seite: 'west' },
] as const;

/** Ratzeburg als Modell: gerendert aus echten Höhen- und Gebäudedaten. */
function RatzeburgBild() {
  return (
    <picture>
      <source
        media="(max-width: 720px)"
        srcSet="/ratzeburg/hoch-1032.webp"
        width={1032}
        height={2112}
      />
      {}
      <img
        src="/ratzeburg/breit-1600.webp"
        srcSet="/ratzeburg/breit-1600.webp 1600w, /ratzeburg/breit-2400.webp 2400w"
        sizes="max(100vw, 176vh)"
        width={2400}
        height={1360}
        alt=""
        fetchPriority="high"
      />
    </picture>
  );
}

/** Die Stadt ohne Fahrt, fest hinter den Unterseiten. */
export function StadtHinten() {
  return (
    <div className="stadt">
      <div className="stadt__bild">
        <RatzeburgBild />
      </div>
    </div>
  );
}

/** Hintergrund des Startbilds: vom Markt fährt eine echte Strecke aus der Stadt hinaus. */
export function Ratzeburg() {
  const { ref, nummer, angehalten, setAngehalten } = useWechsel<HTMLDivElement>(6000);
  const { ziel, seite } = fahrten[nummer % fahrten.length];
  const weg = ausfahrten[seite];
  return (
    <div className="stadt" ref={ref}>
      <div className="stadt__bild">
        <RatzeburgBild />
        <div className="stadt__fahrt" key={nummer} aria-hidden="true">
          {(['breit', 'hoch'] as const).map((format) => (
            <svg
              key={format}
              className={`stadt__${format}`}
              viewBox={format === 'breit' ? '0 0 1200 680' : '0 0 430 880'}
            >
              <path className="route route--rand" d={weg[format]} pathLength={1} />
              <path className="route" d={weg[format]} pathLength={1} />
            </svg>
          ))}
          <p className={`schild schild--ziel schild--${seite}`}>
            <strong>{ziel.name}</strong>
            {ziel.km} km
          </p>
        </div>
        <p className="schild schild--markt" aria-hidden="true">
          <strong>Ratzeburg</strong>
        </p>
      </div>
      <Pause angehalten={angehalten} setAngehalten={setAngehalten} />
    </div>
  );
}
