const autos = [
  {
    bild: 'grossraumtaxi',
    name: 'Großraumtaxi',
    plaetze: 'Platz für 8 Gäste',
    text: 'Für Gruppen, Familienfeiern und viel Gepäck.',
    hinweis: 'Coming soon',
  },
  {
    bild: 'suv',
    name: 'SUV',
    plaetze: 'Platz für 6 Gäste',
    text: 'Für Familien und bequeme lange Strecken.',
  },
];

/** Zwei gläserne Autos: jeder gelbe Sitz ist ein Platz für Fahrgäste, der graue gehört dem Fahrer. */
export function Fahrzeuge() {
  return (
    <section className="fahrzeuge" aria-labelledby="fahrzeuge-titel">
      <div className="container">
        <h2 id="fahrzeuge-titel">Bis zu acht Personen in einem Taxi</h2>
        <p className="fahrzeuge__satz">Jeder gelbe Sitz ist ein Platz für Sie.</p>
        <ul className="autos">
          {autos.map((auto) => (
            <li key={auto.bild}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/fahrzeuge/${auto.bild}.webp`}
                width={1500}
                height={788}
                alt={`${auto.name} aus Glas mit gelben Sitzen, schematische Darstellung`}
                loading="lazy"
              />
              <h3>{auto.name}</h3>
              <p>
                <strong>{auto.plaetze}</strong>
                {auto.text}
              </p>
              {auto.hinweis && <small className="autos__hinweis">{auto.hinweis}</small>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
