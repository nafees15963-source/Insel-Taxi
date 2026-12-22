import { moelln } from '@/config/strecken';

/** Mölln als Modell aus echten Höhen- und Gebäudedaten. Die gelbe Strecke kommt aus Ratzeburg. */
export function Moelln() {
  return (
    <div className="stadt">
      <div className="stadt__bild">
        <picture>
          <source
            media="(max-width: 720px)"
            srcSet="/moelln/hoch-1032.webp"
            width={1032}
            height={2112}
          />
          {}
          <img
            src="/moelln/breit-1600.webp"
            srcSet="/moelln/breit-1600.webp 1600w, /moelln/breit-2400.webp 2400w"
            sizes="max(112vw, 176vh)"
            width={2400}
            height={1360}
            alt="Modell von Mölln: die Altstadt zwischen Stadtsee und Schulsee, dazu die Strecke aus Ratzeburg"
            fetchPriority="high"
          />
        </picture>
        <div className="stadt__fahrt" aria-hidden="true">
          {(['breit', 'hoch'] as const).map((format) => (
            <svg
              key={format}
              className={`stadt__${format}`}
              viewBox={format === 'breit' ? '0 0 1200 680' : '0 0 430 880'}
            >
              <path className="route route--rand" d={moelln[format]} pathLength={1} />
              <path className="route" d={moelln[format]} pathLength={1} />
            </svg>
          ))}
          <p className="schild schild--her">
            <strong>Ratzeburg</strong>
            {moelln.km} km
          </p>
          <p className="schild schild--ziel schild--moelln">
            <strong>Mölln</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
