import { useLayoutEffect, useRef } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import Img from '../components/Img';
import Arc from '../components/Arc';
import { gsap, MOTION_OK } from '../lib/motion';
import { addArc } from '../lib/arc';

/**
 * 07 — The building in a different light: the matched day/dusk pair crossfade
 * (same size, fit and crop). The statement is set like the reference's caps
 * quotes. 08 begins as an ivory disc rises with curved type.
 */
export default function Dusk() {
  const { t } = useI18n();
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1.1, invalidateOnRefresh: true },
          })
          .fromTo('.dusk__img--dusk', { opacity: 0 }, { opacity: 1, duration: 1 }, 0)
          .fromTo('.dusk__media', { scale: 1.08 }, { scale: 1, duration: 1.7 }, 0)
          .fromTo('.dusk__text', { y: 40, opacity: 0.0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1);
        addArc(tl, '.dusk', 1.05, 0.95);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="dusk" data-header="light" aria-labelledby="dusk-title">
      <div className="dusk__stage">
        <div className="dusk__media" data-cursor>
          <Img name="courtyardDay" className="dusk__img dusk__img--day" sizes="100vw" decorative />
          <Img name="courtyardDusk" className="dusk__img dusk__img--dusk" sizes="100vw" />
          <div className="dusk__shade" aria-hidden="true" />
        </div>
        <div className="dusk__text">
          <span className="quote-mark" aria-hidden="true">“</span>
          <h2 id="dusk-title" className="caps-statement dusk__title">{t.dusk.title}</h2>
          <p className="dusk__body">{t.dusk.body}</p>
        </div>
        <Arc text={t.conversation.arc} tone="ivory" id="arc-dusk" left={t.conversation.arcLeft} right={t.conversation.arcRight} label={t.conversation.arcLabel} />
      </div>
    </section>
  );
}
