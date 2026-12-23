import { orte } from '@/config/strecken';

/** Ein Ort als Modell aus echten Höhen- und Gebäudedaten. Die gelbe Strecke kommt aus Ratzeburg. */
export function Ortsbild({ ort }: { ort: keyof typeof orte }) {
  const { name, km, bild, ...weg } = orte[ort];
  return (
    <div className={`stadt stadt--${ort}`}>
      <div className="stadt__bild">
        <picture>
          <source
            media="(max-width: 720px)"
            srcSet={`/${ort}/hoch-1032.webp`}
            width={1032}
            height={2112}
          />
          {}
          <img
            src={`/${ort}/breit-1600.webp`}
            srcSet={`/${ort}/breit-1600.webp 1600w, /${ort}/breit-2400.webp 2400w`}
            sizes="max(112vw, 176vh)"
            width={2400}
            height={1360}
            alt={bild}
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
              <path className="route route--rand" d={weg[format]} pathLength={1} />
              <path className="route" d={weg[format]} pathLength={1} />
            </svg>
          ))}
          <p className="schild schild--her">
            <strong>Ratzeburg</strong>
            {km} km
          </p>
          <p className="schild schild--ziel schild--ort">
            <strong>{name}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
