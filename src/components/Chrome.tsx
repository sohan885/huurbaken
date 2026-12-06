import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import { Symbol } from './Brand';
import { scrollToSection } from '../lib/motion';

/** Desktop scroll rail: progress number + thin line, like the reference's left edge. */
export function ScrollRail() {
  const { t } = useI18n();
  const numRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (numRef.current) numRef.current.textContent = String(Math.round(p * 100)).padStart(2, '0');
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="rail" aria-hidden="true" title={t.common.progress}>
      <span className="rail__track"><span className="rail__fill" ref={fillRef} /></span>
      <span className="rail__num" ref={numRef}>00</span>
      <span className="rail__label">{t.common.scroll}</span>
    </div>
  );
}

/** Mobile CTA that stays reachable after the hero, hidden near the form. */
export function MobileCta() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const hero = document.getElementById('top');
      const form = document.getElementById('aanvraag');
      const footer = document.querySelector('.footer');
      const vh = window.innerHeight;
      const pastHero = hero ? hero.getBoundingClientRect().bottom < vh * 0.4 : true;
      const nearForm = form ? form.getBoundingClientRect().top < vh && form.getBoundingClientRect().bottom > 0 : false;
      const inFooter = footer ? footer.getBoundingClientRect().top < vh : false;
      setVisible(pastHero && !nearForm && !inFooter);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`mobile-cta ${visible ? 'is-visible' : ''}`} {...(visible ? {} : { inert: '' })}>
      <a
        className="btn btn--forest btn--block"
        href="#aanvraag"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('aanvraag');
        }}
      >
        {t.mobileCta}
      </a>
    </div>
  );
}

/** Brief H mark while the hero image decodes; capped, never blocks interaction. */
export function Preloader({ done }: { done: boolean }) {
  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} aria-hidden="true">
      <Symbol className="preloader__mark" />
      <span className="preloader__beam" />
    </div>
  );
}
