import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import Img from '../components/Img';
import Arc from '../components/Arc';
import { Chars, Reveal } from '../components/Split';
import { Symbol } from '../components/Brand';
import { gsap, MOTION_OK, prefersReducedMotion, scrollToSection } from '../lib/motion';
import { addArc } from '../lib/arc';

type Props = { onHeroLoaded: () => void };

/**
 * 01 — Hero. Opens with the reference's arched window rising out of the forest
 * canvas, then a centred caps title with an italic accent. Scrolling lowers the
 * "camera" (whole-image translate) and a sage disc rises with curved type,
 * handing over to chapter 02.
 */
export default function Hero({ onHeroLoaded }: Props) {
  const { t, lang } = useI18n();
  const root = useRef<HTMLElement>(null);
  const [dusk, setDusk] = useState(false);
  const [duskMounted, setDuskMounted] = useState(false);

  useEffect(() => {
    const mount = () => setDuskMounted(true);
    if (document.readyState === 'complete') {
      const id = window.setTimeout(mount, 600);
      return () => window.clearTimeout(id);
    }
    window.addEventListener('load', mount, { once: true });
    return () => window.removeEventListener('load', mount);
  }, []);

  // Intro: wait for the hero image (max 900 ms), then open the arch.
  useLayoutEffect(() => {
    const stage = root.current?.querySelector<HTMLElement>('.hero__stage');
    const img = root.current?.querySelector<HTMLImageElement>('.hero__img--day');
    if (!stage || !img) return;
    let played = false;
    const ctx = gsap.context(() => {});
    const play = () => {
      if (played) return;
      played = true;
      onHeroLoaded();
      if (prefersReducedMotion()) {
        document.documentElement.classList.add('intro-done');
        return;
      }
      ctx.add(() => {
        gsap
          .timeline({ onComplete: () => document.documentElement.classList.add('intro-done') })
          .fromTo('.intro-mark', { opacity: 1 }, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0.25)
          .fromTo(
            stage,
            { clipPath: 'inset(58% 39% 0% 39% round 22vw 22vw 0vw 0vw)' },
            { clipPath: 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)', duration: 1.5, ease: 'expo.inOut' },
            0.3,
          )
          .fromTo('.hero__media', { scale: 1.35 }, { scale: 1.18, duration: 1.8, ease: 'expo.out' }, 0.3);
      });
    };
    if (img.complete) play();
    else {
      img.addEventListener('load', play, { once: true });
      img.addEventListener('error', play, { once: true });
    }
    const cap = window.setTimeout(play, 900);
    return () => {
      window.clearTimeout(cap);
      ctx.revert();
    };
  }, [onHeroLoaded]);

  // Scroll: camera descends, title lifts away, sage disc rises.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1.1, invalidateOnRefresh: true },
          });
        tl.to('.hero__media', { yPercent: -14, duration: 1 }, 0)
          .to('.hero__content', { yPercent: -35, opacity: 0, duration: 0.55 }, 0)
          .to('.hero__foot', { opacity: 0, duration: 0.25 }, 0);
        addArc(tl, '.hero', 0.32, 0.72);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const toggle = (next: boolean) => {
    setDuskMounted(true);
    setDusk(next);
  };

  return (
    <section id="top" ref={root} className="hero" data-header="light" aria-labelledby="hero-title">
      <div className="intro-mark" aria-hidden="true">
        <Symbol className="intro-mark__h" />
      </div>
      <div className="hero__stage">
        <div className="hero__media" data-cursor>
          <Img name="courtyardDay" className="hero__img hero__img--day" sizes="100vw" priority />
          {duskMounted && (
            <Img name="courtyardDusk" className={`hero__img hero__img--dusk ${dusk ? 'is-visible' : ''}`} sizes="100vw" decorative={!dusk} />
          )}
          <div className="hero__shade" aria-hidden="true" />
        </div>

        <div className="hero__content">
          <Reveal as="h1" id="hero-title" className="display hero__title" data-focus-target k={lang} start="top 150%" delay={0.95}>
            {t.hero.titleLines.map((line, i) => (
              <span key={i} className="block">
                <Chars text={line} />
              </span>
            ))}
            <span className="accent hero__accent">{t.hero.accent}</span>
          </Reveal>
          <div className="hero__row">
            <span className="flank">{t.hero.flankLeft}</span>
            <div className="daydusk" role="group" aria-label={t.hero.lightGroup}>
              <button type="button" className="daydusk__btn" aria-pressed={!dusk} aria-label={t.hero.dayLabel} onClick={() => toggle(false)}>
                <span aria-hidden="true">{t.hero.day}</span>
              </button>
              <span className="daydusk__line" aria-hidden="true" />
              <button type="button" className="daydusk__btn" aria-pressed={dusk} aria-label={t.hero.duskLabel} onClick={() => toggle(true)}>
                <span aria-hidden="true">{t.hero.dusk}</span>
              </button>
            </div>
            <span className="flank">{t.hero.flankRight}</span>
          </div>
          {/* the supporting sentence stays available to assistive tech, as in the brief */}
          <p className="sr-only">{t.hero.support}</p>
        </div>

        <div className="hero__foot">
          <a
            className="ring-cta"
            href="#aanvraag"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('aanvraag');
            }}
          >
            <span>{t.hero.cta}</span>
          </a>
        </div>

        <Arc text={t.chapter.arc} tone="sage" id="arc-hero" left={t.chapter.arcLeft} right={t.chapter.arcRight} label={t.chapter.label} />
      </div>
    </section>
  );
}
