import { useLayoutEffect, useRef } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import Img from '../components/Img';
import { Symbol, Wordmark } from '../components/Brand';
import { Chars, Reveal } from '../components/Split';
import { gsap, MOTION_OK, scrollToSection } from '../lib/motion';

/**
 * 12 — The reference's closing: a dusk photograph narrows into a strip as the
 * deep canvas rises, a centred emblem, one monumental line, quiet small print.
 */
export default function Footer() {
  const { t, lang } = useI18n();
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.footer__media',
          { clipPath: 'inset(0% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 12% 62% 12%)',
            ease: 'none',
            scrollTrigger: { trigger: '.footer__pin', start: 'top top', end: 'bottom bottom', scrub: 0.7 },
          },
        );
        gsap.fromTo('.footer__media img', { scale: 1.15 }, {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.footer__pin', start: 'top bottom', end: 'top top', scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer ref={root} className="footer" data-header="light">
      <div className="footer__pin">
      <div className="footer__stage">
        <div className="footer__media" data-cursor>
          <Img name="courtyardDusk" sizes="100vw" />
          <div className="footer__shade" aria-hidden="true" />
        </div>
        <div className="footer__invite">
          <Symbol className="footer__symbol" />
          <Reveal as="h2" className="display footer__title" k={lang} start="top 70%">
            {t.footer.title.map((l, i) => (
              <span key={i} className="block">
                <Chars text={l} />
              </span>
            ))}
          </Reveal>
          <p className="footer__tagline">{t.footer.tagline}</p>
          <a className="ring-cta ring-cta--light" href="#aanvraag" onClick={jump('aanvraag')}>
            <span>{t.footer.cta}</span>
          </a>
        </div>
      </div>
      </div>

      <div className="footer__mark">
        <Wordmark className="footer__wordmark" label={t.footer.wordmarkLabel} />
      </div>
      <div className="footer__base">
        <div className="footer__sign">
          <p className="footer__brand">Huurbaken.</p>
          <p className="footer__copy">{t.footer.copyright}</p>
          <nav aria-label={t.footer.legalNavLabel} className="footer__legal">
            <a href="#privacy">{t.footer.privacy}</a>
            <span aria-hidden="true">,</span>
            <a href="#juridisch">{t.footer.legal}</a>
          </nav>
        </div>
        <a className="footer__top" href="#top" onClick={jump('top')}>
          <span className="footer__top-arrow" aria-hidden="true" />
          {t.footer.top}
        </a>
      </div>
    </footer>
  );
}
