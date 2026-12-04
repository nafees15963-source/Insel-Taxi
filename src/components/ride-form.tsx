'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { MessageCircle, Mail, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import Link from 'next/link';
import { company } from '@/config/company';
import {
  type Booking,
  type Errors,
  type RequestChannel,
  type RideMode,
  type RideType,
  bookingMessage,
  emptyBooking,
  initialRideType,
  localDate,
  rideTypes,
  validateBooking,
  whatsappLink,
  emailLink,
} from '@/lib/booking';
import { AddressField, MapsOption } from './maps';
import { WhatsAppIcon } from './whatsapp-icon';

// One small question per screen: customers only see the next field after pressing "Weiter".
const steps: { title: string; fields: (keyof Booking)[] }[] = [
  { title: 'Wer fährt?', fields: ['name', 'rideType'] },
  { title: 'Wohin geht es?', fields: ['pickup', 'destination'] },
  { title: 'Wann geht es los?', fields: ['date', 'time', 'passengers'] },
  { title: 'Anfrage absenden', fields: ['wishes', 'phone'] },
];
const lastStep = steps.length - 1;

export function RideForm({
  mode = 'ride',
  compact = false,
  initialType,
}: {
  mode?: RideMode;
  compact?: boolean;
  initialType?: RideType;
}) {
  const prefix = useId();
  const form = useRef<HTMLFormElement>(null);
  const [booking, setBooking] = useState<Booking>({
    ...emptyBooking,
    rideType: initialType ?? initialRideType(mode),
  });
  const [errors, setErrors] = useState<Errors>({});
  const [channel, setChannel] = useState<RequestChannel>('whatsapp');
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const moved = useRef(false);
  const id = (key: string) => `${prefix}-${key}`;

  useEffect(() => {
    // Skip the first render so the page never jumps into the form on load.
    if (!moved.current) return;
    form.current
      ?.querySelector<HTMLElement>(
        '.form-step input:not([type="radio"]), .form-step select, .form-step textarea',
      )
      ?.focus({ preventScroll: true });
    form.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [step]);

  function goTo(next: number) {
    moved.current = true;
    setDirection(next > step ? 'forward' : 'back');
    setStep(next);
  }
  function focusInvalid() {
    requestAnimationFrame(() =>
      form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
    );
  }

  function update(key: keyof Booking, value: string) {
    setBooking((old) => ({ ...old, [key]: value }));
    // Date and time are validated together, so editing either clears that shared error.
    setErrors((old) => ({
      ...old,
      [key]: undefined,
      ...(key === 'date' || key === 'time' ? { date: undefined, time: undefined } : {}),
    }));
    setReady(false);
  }
  const message = bookingMessage(booking, mode, channel);
  const href = channel === 'email' ? emailLink(message) : whatsappLink(message);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const allErrors = validateBooking(booking, channel);
    if (step < lastStep) {
      // Only check the fields on this screen, then move on.
      const stepErrors = Object.fromEntries(
        Object.entries(allErrors).filter(([key]) =>
          steps[step].fields.includes(key as keyof Booking),
        ),
      ) as Errors;
      setErrors(stepErrors);
      if (Object.keys(stepErrors).length) return focusInvalid();
      goTo(step + 1);
      return;
    }
    setErrors(allErrors);
    if (Object.keys(allErrors).length) {
      // A value from an earlier screen can become invalid (e.g. the time has passed).
      const firstBad = steps.findIndex((s) =>
        s.fields.some((key) => allErrors[key as keyof Booking]),
      );
      if (firstBad >= 0 && firstBad !== step) goTo(firstBad);
      focusInvalid();
      setReady(false);
      return;
    }
    setReady(true);
    // Keep the form and copy fallback available when no external app is configured.
    window.open(href, '_blank', 'noopener,noreferrer');
  }
  function error(key: keyof Booking) {
    return errors[key] ? (
      <p id={id(`${key}-error`)} className="field-error">
        {errors[key]}
      </p>
    ) : null;
  }
  function field(key: 'name' | 'date' | 'time' | 'phone', label: string, type = 'text') {
    return (
      <div className="field">
        <label htmlFor={id(key)}>
          {label} <span aria-hidden="true">*</span>
        </label>
        <input
          id={id(key)}
          name={key}
          type={type}
          value={booking[key]}
          onChange={(event) => update(key, event.target.value)}
          autoComplete={key === 'name' ? 'name' : key === 'phone' ? 'tel' : undefined}
          min={key === 'date' ? localDate() : undefined}
          max={key === 'date' ? '9999-12-31' : undefined}
          maxLength={key === 'name' ? 100 : key === 'phone' ? 40 : undefined}
          required
          aria-invalid={!!errors[key]}
          aria-describedby={
            errors[key] ? id(`${key}-error`) : key === 'phone' ? id('phone-note') : undefined
          }
        />
        {error(key)}
      </div>
    );
  }
  return (
    <form
      ref={form}
      className={`ride-form ${compact ? 'compact-form' : ''}`}
      data-channel={channel}
      onSubmit={submit}
      noValidate
    >
      <div className="message-form-header">
        <span className="message-avatar" aria-hidden="true">
          {channel === 'whatsapp' ? <WhatsAppIcon size={27} /> : <Mail size={27} />}
        </span>
        <div>
          <strong>
            {channel === 'whatsapp' ? 'Ihre WhatsApp-Fahrtanfrage' : 'Ihre E-Mail-Fahrtanfrage'}
          </strong>
          <span>
            {channel === 'whatsapp'
              ? 'An Insel Taxi · Sie senden erst in WhatsApp'
              : 'An Insel Taxi · Sie senden erst im E-Mail-Programm'}
          </span>
        </div>
      </div>
      <div className="step-progress" aria-hidden="true">
        {steps.map((item, index) => (
          <span
            key={item.title}
            className={index < step ? 'done' : index === step ? 'current' : undefined}
          >
            {index < step ? <Check size={13} /> : index + 1}
          </span>
        ))}
      </div>
      <p className="step-label" aria-live="polite">
        Schritt {step + 1} von {steps.length} · <strong>{steps[step].title}</strong>
      </p>
      <div key={step} className={`form-step form-step-${direction}`}>
        {step === 0 && (
          <div className="form-grid">
            {field('name', 'Name')}
            <div className="field">
              <label htmlFor={id('rideType')}>
                Fahrttyp <span aria-hidden="true">*</span>
              </label>
              <select
                id={id('rideType')}
                name="rideType"
                value={booking.rideType}
                onChange={(event) => update('rideType', event.target.value)}
                required
                aria-invalid={!!errors.rideType}
                aria-describedby={errors.rideType ? id('rideType-error') : undefined}
              >
                {rideTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
              {error('rideType')}
            </div>
          </div>
        )}
        {step === 1 && (
          <>
            <div className="form-grid">
              <AddressField
                id={id('pickup')}
                label="Start"
                value={booking.pickup}
                onChange={(value) => update('pickup', value)}
                error={errors.pickup}
              />
              <AddressField
                id={id('destination')}
                label="Ziel"
                value={booking.destination}
                onChange={(value) => update('destination', value)}
                error={errors.destination}
              />
            </div>
            <MapsOption />
          </>
        )}
        {step === 2 && (
          <>
            <div className="form-grid">
              {field('date', 'Datum', 'date')}
              {field('time', 'Uhrzeit', 'time')}
            </div>
            <p className="field-note">Datum und Uhrzeit gelten für Deutschland.</p>
            {booking.rideType !== 'Kurierfahrt' && (
              <div className="field">
                <label htmlFor={id('passengers')}>
                  Personen <span aria-hidden="true">*</span>
                </label>
                <select
                  id={id('passengers')}
                  name="passengers"
                  value={booking.passengers}
                  onChange={(event) => update('passengers', event.target.value)}
                  required
                  aria-invalid={!!errors.passengers}
                  aria-describedby={errors.passengers ? id('passengers-error') : undefined}
                >
                  {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'Person' : 'Personen'}
                    </option>
                  ))}
                </select>
                {error('passengers')}
              </div>
            )}
          </>
        )}
        {step === lastStep && (
          <>
            <div className="field">
              <label htmlFor={id('wishes')}>
                Anmerkung <span className="optional">optional</span>
              </label>
              <textarea
                id={id('wishes')}
                name="wishes"
                value={booking.wishes}
                onChange={(event) => update('wishes', event.target.value)}
                rows={compact ? 2 : 3}
                maxLength={800}
                placeholder={
                  booking.rideType === 'Kurierfahrt'
                    ? 'Art, Anzahl, ungefähre Maße und Gewicht der Sendung'
                    : 'Zum Beispiel Gepäck, Kindersitz oder eine Rückfahrt'
                }
                aria-invalid={!!errors.wishes}
                aria-describedby={errors.wishes ? id('wishes-error') : undefined}
              />
              {error('wishes')}
              {booking.rideType === 'Krankenfahrt' && (
                <p className="field-note">
                  Bitte keine Diagnosen angeben. Eine Kostenübernahme klären Sie vorab mit Ihrer
                  Krankenkasse.
                </p>
              )}
            </div>
            <fieldset className="request-channel">
              <legend>Anfrage senden über</legend>
              {(['whatsapp', 'email'] as const).map((value) => (
                <label key={value}>
                  <input
                    type="radio"
                    name={id('channel')}
                    value={value}
                    checked={channel === value}
                    onChange={() => {
                      setChannel(value);
                      setReady(false);
                      setErrors((old) => ({ ...old, phone: undefined }));
                    }}
                  />
                  {value === 'whatsapp' ? (
                    <WhatsAppIcon size={18} />
                  ) : (
                    <Mail size={18} aria-hidden="true" />
                  )}
                  <span>{value === 'whatsapp' ? 'WhatsApp' : 'E-Mail'}</span>
                </label>
              ))}
            </fieldset>
            {channel === 'email' && (
              <div>
                {field('phone', 'Telefonnummer', 'tel')}
                <p id={id('phone-note')} className="field-note">
                  Für Rückfragen zu Ihrer E-Mail-Anfrage.
                </p>
              </div>
            )}
            <details className="message-preview">
              <summary>
                <MessageCircle size={18} aria-hidden="true" />
                Ihre Nachricht ansehen<span aria-hidden="true">+</span>
              </summary>
              <div className="message-preview-canvas">
                <p className="message-preview-label">VORSCHAU · NOCH NICHT GESENDET</p>
                <div className="message-bubble">
                  <strong>Hallo Insel Taxi 👋</strong>
                  <p>Ich möchte gerne eine Fahrt anfragen.</p>
                  <dl>
                    <div>
                      <dt>Name</dt>
                      <dd>{booking.name.trim() || 'Noch eintragen'}</dd>
                    </div>
                    <div>
                      <dt>Fahrttyp</dt>
                      <dd>{booking.rideType}</dd>
                    </div>
                    <div>
                      <dt>Von</dt>
                      <dd>{booking.pickup.trim() || 'Startadresse eintragen'}</dd>
                    </div>
                    <div>
                      <dt>Nach</dt>
                      <dd>{booking.destination.trim() || 'Zieladresse eintragen'}</dd>
                    </div>
                    <div>
                      <dt>Wann</dt>
                      <dd>
                        {booking.date
                          ? booking.date.split('-').reverse().join('.')
                          : 'Datum wählen'}{' '}
                        · {booking.time || 'Uhrzeit wählen'}
                      </dd>
                    </div>
                    {booking.rideType !== 'Kurierfahrt' && (
                      <div>
                        <dt>Personen</dt>
                        <dd>{booking.passengers}</dd>
                      </div>
                    )}
                    {channel === 'email' && booking.phone && (
                      <div>
                        <dt>Telefon</dt>
                        <dd>{booking.phone}</dd>
                      </div>
                    )}
                    {booking.wishes && (
                      <div>
                        <dt>Anmerkung</dt>
                        <dd>{booking.wishes}</dd>
                      </div>
                    )}
                  </dl>
                  <p>Bitte bestätigen Sie mir die Verfügbarkeit und die Fahrt.</p>
                </div>
                <p className="message-preview-note">
                  Der Button öffnet {channel === 'whatsapp' ? 'WhatsApp' : 'Ihr E-Mail-Programm'}.
                  Dort prüfen und senden Sie Ihre Nachricht selbst.
                </p>
              </div>
            </details>
          </>
        )}
      </div>
      {Object.values(errors).some(Boolean) && (
        <p role="alert" className="form-error">
          Bitte prüfen Sie die markierten Angaben.
        </p>
      )}
      <div className="step-actions">
        {step > 0 && (
          <button
            type="button"
            className="button button-outline step-back"
            onClick={() => {
              setErrors({});
              goTo(step - 1);
            }}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Zurück
          </button>
        )}
        {step < lastStep ? (
          <button key="next" className="button button-primary submit-button" type="submit">
            Weiter
            <ArrowRight size={18} className="button-end" aria-hidden="true" />
          </button>
        ) : (
          <button key="send" className="button button-primary submit-button" type="submit">
            {channel === 'whatsapp' ? (
              <WhatsAppIcon size={20} />
            ) : (
              <Mail size={20} aria-hidden="true" />
            )}
            {channel === 'whatsapp' ? 'Per WhatsApp anfragen' : 'Per E-Mail anfragen'}
            <ArrowRight size={18} className="button-end" aria-hidden="true" />
          </button>
        )}
      </div>
      {ready && step === lastStep && (
        <div className="notice" role="status">
          <p>
            Ihre Nachricht ist vorbereitet. Bitte senden Sie sie in{' '}
            {channel === 'email' ? 'Ihrem E-Mail-Programm' : 'WhatsApp'} selbst ab. Die Fahrt ist
            erst nach unserer Bestätigung gebucht.
          </p>
          <a href={href} target="_blank" rel="noopener noreferrer">
            {channel === 'email' ? 'E-Mail-Entwurf erneut öffnen' : 'WhatsApp erneut öffnen'}
          </a>
          {channel === 'email' && (
            <div className="email-draft">
              <p>Empfänger: {company.email}</p>
              <label htmlFor={id('email-draft')}>Nachricht zum Kopieren</label>
              <textarea id={id('email-draft')} readOnly rows={8} value={message} />
            </div>
          )}
        </div>
      )}
      <p className="form-disclaimer">
        <span>
          Unverbindliche Anfrage. Buchung erst nach Bestätigung.{' '}
          <Link href="/datenschutz">Datenschutzhinweise</Link>
        </span>
      </p>
    </form>
  );
}
