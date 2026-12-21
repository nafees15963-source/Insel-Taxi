'use client';
import Link from 'next/link';
import { Pause } from '@/components/pause';
import { Relief } from '@/components/relief';
import { useWechsel } from '@/components/wechsel';
import { strecken, type StreckenId } from '@/config/strecken';

const ziele = Object.keys(strecken) as StreckenId[];

/** Gelber Wegweiser: die gewählte Zeile fährt auf dem Relief, ein Klick öffnet das Formular. */
export function Wegweiser() {
  const { ref, nummer, setNummer, angehalten, setAngehalten } = useWechsel<HTMLElement>(5000);
  const wahl = (nummer + ziele.length - 1) % ziele.length;
  return (
    <section className="weit" aria-labelledby="weit-titel" ref={ref}>
      <div className="container weit__raster">
        <div className="weit__text">
          <h2 id="weit-titel">Einsteigen in Ratzeburg, aussteigen in Frankfurt</h2>
          <p>
            Tippen Sie auf ein Ziel, wir tragen es für Sie ein. Den Preis für Fernfahrten
            vereinbaren wir vor der Abfahrt.
          </p>
          <ul className="wegweiser">
            {ziele.map((id, i) => (
              <li key={id}>
                <Link
                  href={`/fahrt-anfragen?ziel=${encodeURIComponent(strecken[id].name)}`}
                  data-aktiv={i === wahl}
                  onPointerEnter={() => setNummer(i + 1)}
                  onFocus={() => setNummer(i + 1)}
                >
                  <span>{strecken[id].name}</span>
                  <span>
                    {strecken[id].km}
                    <small> km</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="weit__relief">
          <Relief ziel={ziele[wahl]} />
          <Pause angehalten={angehalten} setAngehalten={setAngehalten} />
        </div>
      </div>
    </section>
  );
}
