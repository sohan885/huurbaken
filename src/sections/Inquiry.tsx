import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import { useInquiry, validateStep, type FieldName, type Errors } from '../state/InquiryContext';
import type { ContactMethod, PropertyType, RentalStatus } from '../i18n/nl';
import Img from '../components/Img';
import type { ImageKey } from '../lib/images';
import { Chars, Reveal } from '../components/Split';
import { scheduleRefresh } from '../lib/motion';

const TYPES: PropertyType[] = ['home', 'apartment', 'building'];
const TYPE_IMG: Record<PropertyType, ImageKey> = { home: 'streetCrop', apartment: 'interiorCrop', building: 'facadeCrop' };
const RENTALS: RentalStatus[] = ['', 'full', 'partial', 'vacant', 'unknown'];
const CONTACTS: ContactMethod[] = ['email', 'phone'];

// Field → id of the element that should receive focus from the error summary.
const FOCUS_ID: Partial<Record<FieldName, string>> = {
  type: 'f-type-home',
  location: 'f-location',
  units: 'f-units',
  name: 'f-name',
  email: 'f-email',
  consent: 'f-consent',
};

/**
 * 11 — Two-step inquiry. All state is held in React memory (InquiryContext);
 * nothing is persisted or transmitted. Errors are stored as keys and rendered
 * through the dictionary, so they re-translate instantly on a language switch.
 */
export default function Inquiry() {
  const { t, lang } = useI18n();
  const f = t.form;
  const { values, step, errors, submitted, setValue, setStep, setErrors, setSubmitted, fill, reset } = useInquiry();
  const summaryRef = useRef<HTMLDivElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const [focusNext, setFocusNext] = useState<'summary' | 'step' | 'success' | null>(null);

  useEffect(() => {
    if (!focusNext) return;
    const el = focusNext === 'summary' ? summaryRef.current : focusNext === 'step' ? stepHeadingRef.current : successRef.current;
    el?.focus({ preventScroll: false });
    setFocusNext(null);
  }, [focusNext]);

  // Height changes between steps must not leave ScrollTrigger measurements stale.
  useEffect(() => {
    scheduleRefresh(80);
  }, [step, submitted]);

  const errorEntries = (Object.keys(errors) as FieldName[]).filter((k) => errors[k]);
  const err = (k: FieldName) => (errors[k] ? f.errors[errors[k]!] : null);
  const describedBy = (k: FieldName, hint?: string) =>
    [hint, errors[k] ? `e-${k}` : null].filter(Boolean).join(' ') || undefined;

  const goNext = () => {
    const e: Errors = validateStep(1, values);
    setErrors(e);
    if (Object.keys(e).length) {
      setFocusNext('summary');
      return;
    }
    setStep(2);
    setFocusNext('step');
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (step === 1) {
      goNext();
      return;
    }
    const e1 = validateStep(1, values);
    if (Object.keys(e1).length) {
      setErrors(e1);
      setStep(1);
      setFocusNext('summary');
      return;
    }
    const e2 = validateStep(2, values);
    setErrors(e2);
    if (Object.keys(e2).length) {
      setFocusNext('summary');
      return;
    }
    // Simulated, local-only success. No request is made.
    setSubmitted(true);
    setFocusNext('success');
  };

  const fillTest = () => {
    fill({
      type: values.type || 'building',
      location: f.testData.location,
      rental: 'full',
      units: '8',
      name: f.testData.name,
      email: f.testData.email,
      phone: f.testData.phone,
      contact: 'email',
      message: f.testData.message,
      // consent is deliberately left for the visitor to tick
    });
  };

  const openPrivacy = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('huurbaken:panel', { detail: 'privacy' }));
  };

  return (
    <section id="aanvraag" className="inquiry" data-header="light" aria-labelledby="inquiry-title">
      <div className="inquiry__band" data-cursor>
        <Img name="interior" sizes="100vw" position="60% 55%" />
        <div className="inquiry__shade" aria-hidden="true" />
        <Reveal as="h2" id="inquiry-title" className="display inquiry__title" data-focus-target k={lang} start="top 80%">
          {f.titleLines.map((l, i) => (
            <span key={i} className="block">
              <Chars text={l} />
            </span>
          ))}
        </Reveal>
      </div>

      <div className="inquiry__body">
      <div className="inquiry__intro">
        <p className="inquiry__lead">{f.intro}</p>
      </div>

      <div className="inquiry__card">

        {submitted ? (
          <div className="success" aria-live="polite">
            <h3 ref={successRef} tabIndex={-1} className="display success__title">{f.successTitle}</h3>
            <p className="success__msg" data-testid="success-message">{f.success}</p>
            <p className="success__detail">{f.successDetail}</p>
            <button type="button" className="pill" onClick={reset}>{f.restart}</button>
          </div>
        ) : (
          <form className="form" noValidate aria-label={f.formLabel} onSubmit={onSubmit}>
            <div className="form__top">
              <div className="progress">
                <p className="progress__label" aria-live="polite">
                  <span className="sr-only">{f.stepOf(step)} · {f.stepTitles[step - 1]}</span>
                  <span className="progress__num" aria-hidden="true">0{step}</span>
                  <span className="progress__of" aria-hidden="true">/ 02</span>
                </p>
                <div className="progress__bar" aria-hidden="true">
                  <span className="is-done" />
                  <span className={step === 2 ? 'is-done' : ''} />
                </div>
              </div>
              <div className="form__fill">
                <button type="button" className="btn-text" onClick={fillTest} aria-describedby="fill-note">{f.fillTest}</button>
                <span id="fill-note" className="sr-only">{f.fillTestNote}</span>
              </div>
            </div>

            {errorEntries.length > 0 && (
              <div className="error-summary" ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="error-summary-title">
                <p id="error-summary-title" className="error-summary__title">{f.errorSummary}</p>
                <ul>
                  {errorEntries.map((k) => (
                    <li key={k}>
                      <a
                        href={`#${FOCUS_ID[k] ?? ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById(FOCUS_ID[k] ?? '');
                          el?.focus();
                          el?.scrollIntoView({ block: 'center' });
                        }}
                      >
                        {err(k)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <h3 className="form__step-title" ref={stepHeadingRef} tabIndex={-1}>{f.stepTitles[step - 1]}</h3>

            {step === 1 ? (
              <div className="form__step">
                <fieldset className={`field field--choice ${errors.type ? 'has-error' : ''}`} aria-describedby={describedBy('type')} aria-invalid={!!errors.type || undefined}>
                  <legend className="field__label">
                    {f.fields.type} <span className="field__req">({t.common.required})</span>
                  </legend>
                  <div className="choice-row choice-row--tiles">
                    {TYPES.map((ty) => (
                      <label key={ty} className="choice choice--tile" htmlFor={`f-type-${ty}`}>
                        <input
                          type="radio"
                          id={`f-type-${ty}`}
                          name="type"
                          value={ty}
                          checked={values.type === ty}
                          onChange={() => setValue('type', ty)}
                        />
                        <span className="choice__img" aria-hidden="true">
                          <Img name={TYPE_IMG[ty]} sizes="(min-width: 900px) 14vw, 30vw" decorative />
                        </span>
                        <span className="choice__text">{t.types.items[ty].title}</span>
                        <span className="choice__mark" aria-hidden="true" />
                      </label>
                    ))}
                  </div>
                  {errors.type && <p className="field__error" id="e-type">{err('type')}</p>}
                </fieldset>

                <div className={`field ${errors.location ? 'has-error' : ''}`}>
                  <label className="field__label" htmlFor="f-location">
                    {f.fields.location} <span className="field__req">({t.common.required})</span>
                  </label>
                  <input
                    id="f-location"
                    type="text"
                    autoComplete="address-level2"
                    value={values.location}
                    onChange={(e) => setValue('location', e.target.value)}
                    aria-invalid={!!errors.location || undefined}
                    aria-describedby={describedBy('location', 'h-location')}
                    required
                  />
                  <p className="field__hint" id="h-location">{f.fields.locationHint}</p>
                  {errors.location && <p className="field__error" id="e-location">{err('location')}</p>}
                </div>

                <div className="field-row">
                  <div className="field">
                    <label className="field__label" htmlFor="f-rental">
                      {f.fields.rental} <span className="field__opt">({t.common.optional})</span>
                    </label>
                    <div className="select">
                      <select id="f-rental" value={values.rental} onChange={(e) => setValue('rental', e.target.value as RentalStatus)}>
                        {RENTALS.map((r) => (
                          <option key={r || 'none'} value={r}>{f.fields.rentalOptions[r]}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className={`field ${errors.units ? 'has-error' : ''}`}>
                    <label className="field__label" htmlFor="f-units">
                      {f.fields.units} <span className="field__opt">({t.common.optional})</span>
                    </label>
                    <input
                      id="f-units"
                      type="text"
                      inputMode="numeric"
                      value={values.units}
                      onChange={(e) => setValue('units', e.target.value)}
                      aria-invalid={!!errors.units || undefined}
                      aria-describedby={describedBy('units')}
                    />
                    {errors.units && <p className="field__error" id="e-units">{err('units')}</p>}
                  </div>
                </div>

                <div className="form__actions">
                  <button type="submit" className="cta">
                    <span className="cta__roll"><span>{f.next}</span><span aria-hidden="true">{f.next}</span></span>
                    <span className="cta__icon" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="form__step">
                <p className="form__selected">{f.selected(values.type ? t.types.items[values.type].title : '—')} · {values.location}</p>
                <div className="field-row">
                  <div className={`field ${errors.name ? 'has-error' : ''}`}>
                    <label className="field__label" htmlFor="f-name">
                      {f.fields.name} <span className="field__req">({t.common.required})</span>
                    </label>
                    <input
                      id="f-name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => setValue('name', e.target.value)}
                      aria-invalid={!!errors.name || undefined}
                      aria-describedby={describedBy('name')}
                      required
                    />
                    {errors.name && <p className="field__error" id="e-name">{err('name')}</p>}
                  </div>
                  <div className={`field ${errors.email ? 'has-error' : ''}`}>
                    <label className="field__label" htmlFor="f-email">
                      {f.fields.email} <span className="field__req">({t.common.required})</span>
                    </label>
                    <input
                      id="f-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => setValue('email', e.target.value)}
                      aria-invalid={!!errors.email || undefined}
                      aria-describedby={describedBy('email')}
                      required
                    />
                    {errors.email && <p className="field__error" id="e-email">{err('email')}</p>}
                  </div>
                </div>

                <div className="field-row">
                  <div className="field">
                    <label className="field__label" htmlFor="f-phone">
                      {f.fields.phone} <span className="field__opt">({t.common.optional})</span>
                    </label>
                    <input id="f-phone" type="tel" autoComplete="tel" value={values.phone} onChange={(e) => setValue('phone', e.target.value)} />
                  </div>
                  <fieldset className="field field--choice">
                    <legend className="field__label">{f.fields.contact}</legend>
                    <div className="choice-row choice-row--compact">
                      {CONTACTS.map((c) => (
                        <label key={c} className="choice" htmlFor={`f-contact-${c}`}>
                          <input
                            type="radio"
                            id={`f-contact-${c}`}
                            name="contact"
                            value={c}
                            checked={values.contact === c}
                            onChange={() => setValue('contact', c)}
                          />
                          <span>{f.fields.contactOptions[c]}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="f-message">
                    {f.fields.message} <span className="field__opt">({t.common.optional})</span>
                  </label>
                  <textarea
                    id="f-message"
                    rows={3}
                    placeholder={f.fields.messagePlaceholder}
                    value={values.message}
                    onChange={(e) => setValue('message', e.target.value)}
                  />
                </div>

                <div className={`field field--consent ${errors.consent ? 'has-error' : ''}`}>
                  <div className="consent">
                    <input
                      id="f-consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={(e) => setValue('consent', e.target.checked)}
                      aria-invalid={!!errors.consent || undefined}
                      aria-describedby={describedBy('consent')}
                      required
                    />
                    <label htmlFor="f-consent">
                      {f.fields.consentBefore}
                      <a href="#privacy" onClick={openPrivacy}>{f.fields.consentLink}</a>
                      {f.fields.consentAfter} <span className="field__req">({t.common.required})</span>
                    </label>
                  </div>
                  {errors.consent && <p className="field__error" id="e-consent">{err('consent')}</p>}
                </div>

                <div className="form__actions">
                  <button
                    type="button"
                    className="pill pill--back"
                    onClick={() => {
                      setErrors({});
                      setStep(1);
                      setFocusNext('step');
                    }}
                  >
                    {f.back}
                  </button>
                  <button type="submit" className="cta">
                    <span className="cta__roll"><span>{f.submit}</span><span aria-hidden="true">{f.submit}</span></span>
                    <span className="cta__icon" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
        <p className="demo-notice" role="note">{f.demoNotice}</p>
      </div>
      </div>
    </section>
  );
}
