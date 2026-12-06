import { useContext, useLayoutEffect, useRef } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import Img from '../components/Img';
import WindImage from '../components/WindImage';
import { Chars, Reveal } from '../components/Split';
import { HContext } from '../components/HScroll';
import { asset } from '../lib/images';
import { gsap, MOTION_OK } from '../lib/motion';

/**
 * 04 — The reference's "New Golden Mile" panel: monumental words stepping
 * across the canvas, a spaced label, a tall photograph cutting into the words,
 * quiet copy at the far edge, plants moving in the foreground.
 */
export default function Situation() {
  const { t, lang } = useI18n();
  const root = useRef<HTMLElement>(null);
  const h = useContext(HContext);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (h) {
        // inside the horizontal passage: animate against the track's movement
        const ca = { containerAnimation: h };
        gsap.fromTo('.situation__door', { clipPath: 'inset(0% 100% 0% 0%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { ...ca, trigger: '.situation__door', start: 'left 95%', end: 'left 45%', scrub: true },
        });
        gsap.fromTo('.situation__door img', { xPercent: -10, scale: 1.2 }, {
          xPercent: 10,
          scale: 1.2,
          ease: 'none',
          scrollTrigger: { ...ca, trigger: root.current, start: 'left right', end: 'right left', scrub: true },
        });
        gsap.fromTo('.situation__interior', { x: 160 }, {
          x: -160,
          ease: 'none',
          scrollTrigger: { ...ca, trigger: root.current, start: 'left right', end: 'right left', scrub: true },
        });
        return;
      }
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true };
        gsap.fromTo('.situation__door img', { yPercent: -8, scale: 1.16 }, { yPercent: 8, scale: 1.16, ease: 'none', scrollTrigger: st });
        gsap.fromTo('.situation__interior', { y: 80 }, { y: -80, ease: 'none', scrollTrigger: st });
      });
    }, root);
    return () => ctx.revert();
  }, [h]);

  return (
    <section id="situatie" ref={root} className="hpanel situation" data-header="dark" aria-labelledby="situation-title">
      <div className="situation__words">
        <Reveal as="h2" id="situation-title" className="display situation__title" data-focus-target k={lang}>
          {t.situation.titleLines.map((l, i) => (
            <span key={i} className={`block situation__line situation__line--${i}`}>
              <Chars text={l} />
            </span>
          ))}
        </Reveal>
      </div>
      <figure className="situation__door" data-cursor>
        <Img name="material" sizes="(min-width: 900px) 26vw, 70vw" />
      </figure>
      <figure className="situation__interior">
        <Img name="interiorCrop" sizes="(min-width: 900px) 12vw, 34vw" />
      </figure>
      <WindImage className="situation__plant" src={asset('images/stock-foliage-bush.webp')} width={1800} height={842} anchor={[0.3, 1]} amp={0.012} />
      <div className="situation__copy">
        <h3 className="caps-small">{t.situation.smallTitle}</h3>
        {t.situation.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <ul className="situation__reasons" aria-label={t.situation.reasonsLabel}>
          {t.situation.reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
