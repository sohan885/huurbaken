import { useLayoutEffect, useRef } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import Img from '../components/Img';
import { Chars, Reveal } from '../components/Split';
import { gsap, MOTION_OK } from '../lib/motion';
import WindImage from '../components/WindImage';
import { asset } from '../lib/images';

/**
 * 09 — Materials and reassurance, in two reference moments: a giant word over
 * a full-bleed photograph ("Architecture"), then the centred stacked caps list
 * with superscript marks ("Developer / Sales & marketing / …") beside a
 * detail that enters from the page edge.
 */
export default function Principles() {
  const { t, lang } = useI18n();
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo('.principles__hero img', { yPercent: -8, scale: 1.15 }, {
          yPercent: 8,
          scale: 1.15,
          ease: 'none',
          scrollTrigger: { trigger: '.principles__hero', start: 'top bottom', end: 'bottom top', scrub: true },
        });
        const st = { trigger: '.principles__list-wrap', start: 'top bottom', end: 'bottom top', scrub: true };
        gsap.fromTo('.principles__plant', { y: -60 }, { y: 80, ease: 'none', scrollTrigger: st });
        gsap.fromTo('.principles__plant2', { y: 120 }, { y: -60, ease: 'none', scrollTrigger: st });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="uitgangspunten" ref={root} className="principles" data-header="light" aria-labelledby="principles-title">
      <div className="principles__hero" data-cursor>
        <Img name="courtyardLife" sizes="100vw" position="60% 56%" />
        <div className="principles__shade" aria-hidden="true" />
        <Reveal className="principles__big" k={lang} aria-hidden="true" start="top 85%">
          <span className="display">
            <Chars text={t.principles.bigWord} />
          </span>
        </Reveal>
        <p className="caps-statement principles__caption">{t.principles.caption}</p>
      </div>

      <div className="principles__list-wrap" data-header="dark">
        <WindImage className="principles__plant" src={asset('images/stock-foliage-bush.webp')} width={1800} height={842} anchor={[0.5, 0]} amp={0.014} />
        <WindImage className="principles__plant2" src={asset('images/stock-foliage-hydrangea.webp')} width={900} height={753} anchor={[1, 1]} amp={0.01} />
        <span className="hairline" aria-hidden="true" />
        <h2 id="principles-title" className="sr-only" data-focus-target>{t.principles.srTitle}</h2>
        <Reveal as="ul" className="principles__list" k={lang}>
          {t.principles.items.map((p, i) => (
            <li key={i} className="principle">
              <p className="display principle__title">
                <Chars text={p.title} />
                <sup aria-hidden="true">{String(i + 1).padStart(2, '0')}</sup>
              </p>
              <p className="sr-only">{p.body}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
