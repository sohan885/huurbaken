import { useLayoutEffect, useRef } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import Img from '../components/Img';
import Clouds, { type CloudsHandle } from '../components/Clouds';
import { Chars, Reveal } from '../components/Split';
import { gsap, MOTION_OK } from '../lib/motion';

/**
 * 03b — The reference's cloud passage: after the ivory route panel the page
 * dissolves into a procedural WebGL cloud bank, which parts to reveal the
 * aerial view (whole-image push only — no invented flythrough).
 */
export default function Location() {
  const { t, lang } = useI18n();
  const root = useRef<HTMLElement>(null);
  const clouds = useRef<CloudsHandle>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const state = { p: 0 };
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: root.current,
              start: 'top 70%',
              end: 'top -70%',
              scrub: 0.8,
              onUpdate: (self) => {
                if (root.current) root.current.dataset.header = self.progress > 0.72 ? 'light' : 'dark';
              },
            },
          })
          .to(state, { p: 1, duration: 1, onUpdate: () => clouds.current?.setProgress(state.p) }, 0)
          .fromTo('.location__media img', { scale: 1.28, yPercent: -6 }, { scale: 1.04, yPercent: 0, duration: 1.2 }, 0)
          .fromTo('.location__content', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0.45);
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        clouds.current?.setProgress(1);
        if (root.current) root.current.dataset.header = 'light';
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="location" data-header="dark" aria-labelledby="location-title">
      <div className="location__stage">
        <div className="location__media" data-cursor>
          <Img name="aerial" sizes="100vw" />
          <div className="location__shade" aria-hidden="true" />
        </div>
        <Clouds ref={clouds} />
        <div className="location__content">
          <Reveal as="h2" id="location-title" className="display location__title" k={lang} start="top 85%">
            {t.location.titleLines.map((l, i) => (
              <span key={i} className="block">
                <Chars text={l} />
              </span>
            ))}
          </Reveal>
          <p className="location__body">{t.location.body}</p>
        </div>
        <p className="location__caption">{t.location.caption}</p>
      </div>
    </section>
  );
}
