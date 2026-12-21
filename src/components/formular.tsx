'use client';
import Image from 'next/image';
import { useId, useRef, useState, type ComponentProps, type CSSProperties } from 'react';
import { Theme } from '@astryxdesign/core/theme';
import { InternationalizationProvider } from '@astryxdesign/core/i18n';
import deDE from '@astryxdesign/core/locales/de-DE.generated.js';
import { TextInput } from '@astryxdesign/core/TextInput';
import { TextArea } from '@astryxdesign/core/TextArea';
import { DateInput } from '@astryxdesign/core/DateInput';
import { TimeInput } from '@astryxdesign/core/TimeInput';
import { Selector } from '@astryxdesign/core/Selector';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { inselTheme } from '@/theme/insel.js';
import '@/theme/astryx.css';
import '@/theme/insel.css';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { company } from '@/config/company';
import {
  bookingMessage,
  emailLink,
  emptyBooking,
  formatDate,
  localDate,
  rideTypes,
  validateBooking,
  whatsappLink,
  type Booking,
  type Errors,
  type RequestChannel,
} from '@/lib/booking';

type Tag = ComponentProps<typeof DateInput>['value'];
type Zeit = ComponentProps<typeof TimeInput>['value'];

const felder: (keyof Booking)[][] = [
  ['name'],
  ['pickup'],
  ['destination'],
  ['date', 'time'],
  ['passengers', 'rideType'],
  ['wishes', 'phone'],
];
const letzter = felder.length - 1;

/** Ein Chat, der fragt: jede Antwort wird zur Sprechblase, am Ende steht die fertige Nachricht. */
export function Formular({
  art = 'Taxifahrt',
  ziel = '',
  hinweis,
}: {
  art?: string;
  ziel?: string;
  hinweis?: string;
}) {
  const [fahrt, setFahrt] = useState<Booking>({
    ...emptyBooking,
    rideType: art,
    destination: ziel,
  });
  const [schritt, setSchritt] = useState(0);
  const [richtung, setRichtung] = useState(1);
  const [weg, setWeg] = useState<RequestChannel>('whatsapp');
  const [fehler, setFehler] = useState<Errors>({});
  const [geoeffnet, setGeoeffnet] = useState(false);
  const formular = useRef<HTMLFormElement>(null);
  const frageId = useId();
  const kurier = fahrt.rideType === 'Kurierfahrt';

  const fragen = [
    'Hallo! Wie heißen Sie?',
    'Wo holen wir Sie ab?',
    'Wohin geht die Fahrt?',
    'Wann sollen wir da sein?',
    kurier ? 'Was für eine Fahrt ist es?' : 'Wie viele fahren mit?',
    'Passt alles so?',
  ];
  const antworten = [
    fahrt.name,
    `Ab ${fahrt.pickup}`,
    `Nach ${fahrt.destination}`,
    `Am ${formatDate(fahrt.date)} um ${fahrt.time} Uhr`,
  ];

  const setze = (feld: keyof Booking) => (wert: string | null | undefined) => {
    setFahrt((alt) => ({ ...alt, [feld]: wert ?? '' }));
    setFehler((alt) => ({ ...alt, [feld]: undefined }));
    setGeoeffnet(false);
  };
  const status = (feld: keyof Booking) =>
    fehler[feld] ? ({ type: 'error', message: fehler[feld] } as const) : undefined;

  function fokus(auswahl: string) {
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        formular.current?.querySelector<HTMLElement>(auswahl)?.focus({ preventScroll: false }),
      ),
    );
  }
  function geheZu(nummer: number) {
    setRichtung(nummer < schritt ? -1 : 1);
    setSchritt(nummer);
    fokus(nummer < 3 ? '.chat__eingabe input' : '.chat__frage');
  }
  function pruefe(bis: number) {
    const alle = validateBooking(fahrt, weg);
    for (let i = 0; i <= bis; i++) {
      const offen = felder[i].filter((feld) => alle[feld]);
      if (!offen.length) continue;
      setFehler(Object.fromEntries(offen.map((feld) => [feld, alle[feld]])));
      setSchritt(i);
      fokus('[aria-invalid="true"]');
      return false;
    }
    setFehler({});
    return true;
  }
  const nachricht = bookingMessage(fahrt, 'ride', weg);
  const link = weg === 'whatsapp' ? whatsappLink(nachricht) : emailLink(nachricht);

  return (
    <Theme theme={inselTheme} mode="light">
      <InternationalizationProvider locale="de-DE" messages={{ 'de-DE': deDE }}>
        <form
          ref={formular}
          className="chat"
          aria-labelledby={frageId}
          noValidate
          onSubmit={(ereignis) => {
            ereignis.preventDefault();
            if (schritt < letzter && pruefe(schritt)) geheZu(schritt + 1);
          }}
        >
          <div className="chat__kopf">
            <span className="chat__bild">
              <Image src="/logo-zeichen.png" alt="" width={371} height={480} sizes="30px" />
            </span>
            <p>
              <strong>{company.name}</strong>
              <span>WhatsApp {company.whatsappDisplay}</span>
            </p>
            <WhatsAppIcon size={34} />
          </div>
          <div className="chat__verlauf">
            {schritt < letzter ? (
              antworten.slice(0, schritt).map((antwort, i) => (
                <button
                  key={i}
                  type="button"
                  className="blase blase--ich"
                  onClick={() => geheZu(i)}
                >
                  {antwort}
                  <span className="blase__klein">Ändern</span>
                </button>
              ))
            ) : (
              <p className="blase blase--ich blase--fertig">{nachricht}</p>
            )}
            <h3 className="blase chat__frage" id={frageId} tabIndex={-1} key={`frage-${schritt}`}>
              {fragen[schritt]}
              <span className="blase__klein">
                Frage {schritt + 1} von {felder.length}
              </span>
            </h3>
          </div>

          <div className="chat__eingabe" style={{ '--richtung': richtung } as CSSProperties}>
            {schritt === 0 && (
              <TextInput
                key="name"
                size="lg"
                label="Ihr Name"
                value={fahrt.name}
                onChange={setze('name')}
                status={status('name')}
                autoComplete="name"
                enterKeyHint="next"
                htmlName="name"
              />
            )}
            {schritt === 1 && (
              <TextInput
                key="start"
                size="lg"
                label="Abholort"
                placeholder="Straße, Hausnummer, Ort"
                value={fahrt.pickup}
                onChange={setze('pickup')}
                status={status('pickup')}
                autoComplete="street-address"
                enterKeyHint="next"
                htmlName="start"
              />
            )}
            {schritt === 2 && (
              <TextInput
                key="ziel"
                size="lg"
                label="Ziel"
                placeholder="Adresse, Bahnhof oder Flughafen"
                value={fahrt.destination}
                onChange={setze('destination')}
                status={status('destination')}
                autoComplete="off"
                enterKeyHint="next"
                htmlName="ziel"
              />
            )}
            {schritt === 3 && (
              <div className="chat__paar">
                <DateInput
                  size="lg"
                  label="Tag"
                  format={(wert) => formatDate(wert)}
                  placeholder="TT.MM.JJJJ"
                  weekStartsOn="mon"
                  min={localDate() as Tag}
                  value={(fahrt.date || undefined) as Tag}
                  onChange={setze('date')}
                  status={status('date')}
                />
                <TimeInput
                  size="lg"
                  label="Abholzeit"
                  hourFormat="24h"
                  placeholder="HH:MM"
                  value={(fahrt.time || undefined) as Zeit}
                  onChange={(wert) => setze('time')(wert?.slice(0, 5))}
                  status={status('time')}
                />
              </div>
            )}
            {schritt === 4 && (
              <>
                {!kurier && (
                  <div className="chat__personen">
                    <span aria-hidden="true">Personen</span>
                    <SegmentedControl
                      size="lg"
                      layout="fill"
                      label="Personen"
                      value={fahrt.passengers}
                      onChange={setze('passengers')}
                    >
                      {['1', '2', '3', '4', '5', '6', '7', '8'].map((zahl) => (
                        <SegmentedControlItem key={zahl} value={zahl} label={zahl} />
                      ))}
                    </SegmentedControl>
                  </div>
                )}
                <Selector
                  size="lg"
                  label="Art der Fahrt"
                  options={[...rideTypes]}
                  value={fahrt.rideType}
                  onChange={setze('rideType')}
                  status={status('rideType')}
                />
              </>
            )}
            {schritt === letzter && (
              <>
                <TextArea
                  label="Noch ein Wunsch? (freiwillig)"
                  placeholder={hinweis ?? 'Zum Beispiel Kindersitz, viel Gepäck oder Rückfahrt'}
                  rows={2}
                  value={fahrt.wishes}
                  onChange={setze('wishes')}
                  status={status('wishes')}
                />
                {weg === 'email' && (
                  <TextInput
                    size="lg"
                    type="tel"
                    label="Telefon für Rückfragen"
                    value={fahrt.phone}
                    onChange={setze('phone')}
                    status={status('phone')}
                    autoComplete="tel"
                    htmlName="telefon"
                  />
                )}
              </>
            )}

            <div className="chat__knoepfe">
              {schritt < letzter ? (
                <button className="btn btn--whatsapp" type="submit">
                  Weiter
                </button>
              ) : (
                <a
                  className="btn btn--whatsapp"
                  href={link}
                  target={weg === 'whatsapp' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  onClick={(ereignis) => {
                    if (pruefe(letzter)) setGeoeffnet(true);
                    else ereignis.preventDefault();
                  }}
                >
                  {weg === 'whatsapp' && <WhatsAppIcon size={26} />}
                  {weg === 'whatsapp' ? 'In WhatsApp senden' : 'E-Mail öffnen'}
                </a>
              )}
              {schritt > 0 && (
                <button className="textknopf" type="button" onClick={() => geheZu(schritt - 1)}>
                  Zurück
                </button>
              )}
              {schritt === letzter && (
                <button
                  className="textknopf"
                  type="button"
                  onClick={() => {
                    setWeg(weg === 'whatsapp' ? 'email' : 'whatsapp');
                    setFehler({});
                  }}
                >
                  {weg === 'whatsapp' ? 'Lieber per E-Mail' : 'Lieber per WhatsApp'}
                </button>
              )}
            </div>
            <p className="chat__status" role="status">
              {geoeffnet
                ? 'Bitte senden Sie die Nachricht jetzt noch ab. Die Fahrt gilt erst, wenn wir sie bestätigen.'
                : ''}
            </p>
          </div>
        </form>
      </InternationalizationProvider>
    </Theme>
  );
}
