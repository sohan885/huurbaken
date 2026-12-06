import { useState } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import { scheduleRefresh } from '../lib/motion';
import { Chars, Reveal } from '../components/Split';

/**
 * 10 — FAQ accordion. Buttons carry aria-expanded/aria-controls; panels
 * animate with grid-template-rows (0fr → 1fr) so the height transition is
 * stable and never measures content mid-scroll.
 */
export default function Faq() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpen((cur) => (cur === i ? null : i));
    scheduleRefresh(520); // after the CSS transition settles
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('.faq__q'));
    const n = buttons.length;
    let next = -1;
    if (e.key === 'ArrowDown') next = (i + 1) % n;
    if (e.key === 'ArrowUp') next = (i - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      buttons[next].focus();
    }
  };

  return (
    <section id="vragen" className="faq" data-header="dark" aria-labelledby="faq-title">
      <div className="faq__head">
        <span className="hairline" aria-hidden="true" />
        <Reveal as="h2" id="faq-title" className="display faq__title" data-focus-target k={lang}>
          {t.faq.titleLines.map((l, i) => (
            <span key={i} className="block">
              <Chars text={l} />
            </span>
          ))}
        </Reveal>
        <p className="faq__note">{t.faq.note}</p>
      </div>
      <div className="faq__list">
        {t.faq.items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
              <h3 className="faq__h">
                <button
                  type="button"
                  className="faq__q"
                  id={`faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => toggle(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  <span className="faq__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="faq__qtext">{item.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="faq__panel" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} {...(isOpen ? {} : { inert: '' })}>
                <div className="faq__panel-inner">
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
