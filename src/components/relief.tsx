import { start, strecken, type StreckenId } from '@/config/strecken';

const prozent = ([x, y]: number[]) => ({ left: `${x / 8.7}%`, top: `${y / 10}%` });

/** Deutschland als Höhenrelief mit einer echten Strecke ab Ratzeburg. */
export function Relief({ ziel }: { ziel: StreckenId }) {
  const strecke = strecken[ziel];
  return (
    <div className="relief">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/relief/deutschland-1000.webp"
        srcSet="/relief/deutschland-1000.webp 1000w, /relief/deutschland-1740.webp 1740w"
        sizes="(max-width: 1100px) 92vw, 46vw"
        width={870}
        height={1000}
        alt="Höhenrelief von Deutschland, von der Küste bis zu den Alpen"
        loading="lazy"
      />
      <div className="relief__fahrt" key={ziel} aria-hidden="true">
        <svg viewBox="0 0 870 1000">
          <path className="route route--schatten" d={strecke.d} pathLength={1} />
          <path className="route" d={strecke.d} pathLength={1} />
          <circle className="route__punkt" cx={start[0]} cy={start[1]} r="8" />
          <circle
            className="route__punkt route__ziel"
            cx={strecke.ziel[0]}
            cy={strecke.ziel[1]}
            r="8"
          />
        </svg>
        <p className="schild schild--ziel" style={prozent(strecke.ziel)}>
          <strong>{strecke.name}</strong>
          {strecke.km} km
        </p>
      </div>
      <p className="schild schild--start" style={prozent(start)} aria-hidden="true">
        <strong>Ratzeburg</strong>
      </p>
    </div>
  );
}
