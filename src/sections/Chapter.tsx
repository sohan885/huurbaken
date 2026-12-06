import { useLayoutEffect, useRef } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import Img from '../components/Img';
import { Chars, Reveal } from '../components/Split';
import { gsap, MOTION_OK } from '../lib/motion';

/**
 * 02 + 03 — The reference's "Real-life location" composition on sage: tiny
 * label, hairline, monumental caps title, a small framed photograph, tiny
 * centred copy. On scroll the frame opens to the full-bleed neighbourhood.
 */
export default function Chapter() {
  const { t, lang } = useI18n();
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const inset = () => {
          const s = slot.current!.getBoundingClientRect();
          const st = stage.current!.getBoundingClientRect();
          return `inset(${s.top - st.top}px ${st.right - s.right}px ${st.bottom - s.bottom}px ${s.left - st.left}px)`;
        };
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.7, invalidateOnRefresh: true },
          })
          .fromTo('.frame__media', { clipPath: inset }, { clipPath: 'inset(0px 0px 0px 0px)', duration: 1, ease: 'power2.inOut' }, 0.3)
          .fromTo('.frame__media img', { scale: 1.25 }, { scale: 1.02, duration: 1, ease: 'power2.inOut' }, 0.3)
          .to('.frame__intro', { y: () => -window.innerHeight * 0.35, opacity: 0, duration: 0.6 }, 0.3)
          .to('.frame__below', { y: () => window.innerHeight * 0.25, opacity: 0, duration: 0.5 }, 0.3)
          .fromTo('.frame__shade', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.0)
          .fromTo('.frame__statement', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.35 }, 1.05)
          .to('.frame__media img', { scale: 1.1, yPercent: -3, duration: 0.8 }, 1.3);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hoofdstuk" ref={root} className="frame" data-header="dark" aria-labelledby="chapter-title">
      <div className="frame__stage" ref={stage}>
        <div className="frame__intro">
          <span className="hairline" aria-hidden="true" />
          <Reveal as="h2" id="chapter-title" className="display frame__title" data-focus-target k={lang}>
            {t.chapter.titleLines.map((l, i) => (
              <span key={i} className="block">
                <Chars text={l} />
              </span>
            ))}
            <span className="accent frame__accent">{t.chapter.accent}</span>
          </Reveal>
        </div>
        <div className="frame__slot" ref={slot} aria-hidden="true" />
        <div className="frame__below">
          <p className="frame__body">{t.chapter.body}</p>
          <p className="label label--bold">{t.chapter.footnote}</p>
        </div>

        <div className="frame__media" data-cursor>
          <Img name="neighbourhood" sizes="100vw" />
          <div className="frame__shade" aria-hidden="true" />
        </div>

        <div className="frame__statement">
          <span className="quote-mark" aria-hidden="true">“</span>
          <p className="caps-statement">
            {t.chapter.statement.join(' ')}
          </p>
          <p className="frame__statement-body">{t.chapter.statementBody}</p>
        </div>
      </div>
    </section>
  );
}
