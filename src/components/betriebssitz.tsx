import { company } from '@/config/company';
import { orte } from '@/config/strecken';

/** Sagt auf jeder Ortsseite offen, woher das Taxi kommt (§ 47 Absatz 2 PBefG). */
export function Betriebssitz({ ort }: { ort: keyof typeof orte }) {
  const { name } = orte[ort];
  return (
    <section className="wissen wissen--sitz">
      <div className="container wissen__teil">
        <h2>Wir sind ein Ratzeburger Unternehmen</h2>
        <div>
          <p>
            Insel Taxi hat seinen Betriebssitz in Ratzeburg, {company.street}. In {name} haben wir
            keine Filiale und keinen Taxistand, und unsere Wagen warten dort nicht auf Fahrgäste.
          </p>
          <p>
            <strong>Nach {name} kommen wir nur, wenn Sie uns vorher bestellt haben.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
