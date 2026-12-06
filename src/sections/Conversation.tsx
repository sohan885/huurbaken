import { useLayoutEffect, useRef } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import Img from '../components/Img';
import { Chars, Reveal } from '../components/Split';
import { gsap, MOTION_OK, scrollToSection } from '../lib/motion';
import WindImage from '../components/WindImage';
import { asset } from '../lib/images';

/**
 * 08 — "The space to live in": stacked caps with an italic accent, then the
 * reference's collage of a deep colour block, an inset photograph and a second
 * photograph on another plane, with caps copy beside them.
 */
export default function Conversation() {
  const { t, lang } = useI18n();
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const st = { trigger: '.conversation__collage', start: 'top bottom', end: 'bottom top', scrub: true };
        gsap.fromTo('.conversation__block', { y: 120 }, { y: -60, ease: 'none', scrollTrigger: st });
        gsap.fromTo('.conversation__main img', { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: st });
        gsap.fromTo('.conversation__second', { y: 220 }, { y: -160, ease: 'none', scrollTrigger: st });
        gsap.fromTo('.conversation__main', { clipPath: 'inset(100% 0% 0% 0%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: '.conversation__main', start: 'top 95%', end: 'top 45%', scrub: 0.5 },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="gesprek" ref={root} className="conversation" data-header="dark" aria-labelledby="conversation-title">
      <div className="conversation__head">
        <Reveal as="h2" id="conversation-title" className="display conversation__title" data-focus-target k={lang}>
          {t.conversation.titleLines.map((l, i) => (
            <span key={i} className="block">
              <Chars text={l} />
            </span>
          ))}
          <span className="accent conversation__accent">{t.conversation.accent}</span>
        </Reveal>
      </div>

      <div className="conversation__collage">
        <div className="conversation__left">
          <div className="conversation__block" aria-hidden="true" />
          <figure className="conversation__main" data-cursor>
            <Img name="courtyardLife" sizes="(min-width: 900px) 26vw, 70vw" position="55% 60%" />
          </figure>
          <WindImage className="conversation__plant" src={asset('images/stock-foliage-bush.webp')} width={1800} height={842} anchor={[0.6, 0]} amp={0.014} />
        </div>
        <div className="conversation__right">
        <figure className="conversation__second">
          <img src={asset('images/stock-keys.webp')} width={1600} height={1067} alt={t.conversation.keysAlt} loading="lazy" decoding="async" />
          <figcaption>{t.conversation.caption}</figcaption>
        </figure>
        <div className="conversation__copy">
          <p className="caps-statement caps-statement--dark conversation__lead">{t.conversation.body}</p>
          <h3 className="label label--bold">{t.conversation.topicsTitle}</h3>
          <ol className="topics">
            {t.conversation.topics.map((tp, i) => (
              <li key={i}>
                <span className="topics__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="topics__title">{tp.title}</p>
                  <p className="topics__body">{tp.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <a
            className="pill"
            href="#aanvraag"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('aanvraag');
            }}
          >
            {t.conversation.cta}
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
