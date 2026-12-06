import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import { asset } from '../lib/images';
import { gsap, MOTION_OK } from '../lib/motion';

const SLIDES = [1, 2, 3, 4].map((n) => ({
  src: asset(`images/stock-slide-${n}.webp`),
  srcSet: `${asset(`images/stock-slide-${n}-small.webp`)} 900w, ${asset(`images/stock-slide-${n}.webp`)} 2000w`,
}));
const HOLD = 6; // seconds each photo stays before the next sweeps in
const pad = (n: number) => String(n);

/**
 * The reference's interior slider: a large photograph set off the left rail,
 * the next one sweeping in from the right behind a slanted edge while the
 * current one drifts away; below it "‹ 2 ——— 3 ›" with a line that fills
 * while the photo is shown. Pauses on hover, focus, off-screen and on request.
 */
export default function Gallery() {
  const { t } = useI18n();
  const g = t.gallery;
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false); // user's explicit choice
  const [announce, setAnnounce] = useState(false);
  const cur = useRef(0);
  const busy = useRef(false);
  const timer = useRef<gsap.core.Tween | null>(null);
  const holds = useRef({ hover: false, focus: false, offscreen: true, user: false });
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const slideEls = () => Array.from(stage.current?.querySelectorAll<HTMLElement>('.gallery__slide') ?? []);

  const sync = useCallback(() => {
    const h = holds.current;
    const hold = h.hover || h.focus || h.offscreen || h.user || reduced;
    if (!timer.current) return;
    if (hold) timer.current.pause();
    else timer.current.resume();
  }, [reduced]);

  const startTimer = useCallback(() => {
    timer.current?.kill();
    if (!fill.current) return;
    // eslint-disable-next-line @typescript-eslint/no-use-before-define
    timer.current = gsap.fromTo(fill.current, { scaleX: 0 }, { scaleX: 1, duration: HOLD, ease: 'none', onComplete: () => goRef.current(1, false) });
    sync();
  }, [sync]);

  const go = useCallback(
    (dir: 1 | -1, manual: boolean) => {
      if (busy.current) return;
      const els = slideEls();
      const n = els.length;
      const from = cur.current;
      const to = (from + dir + n) % n;
      const a = els[from];
      const b = els[to];
      if (!a || !b) return;
      setAnnounce(manual);
      busy.current = true;
      timer.current?.kill();
      if (fill.current) gsap.to(fill.current, { scaleX: 0, duration: 0.5, ease: 'power2.out' });
      els.forEach((el) => (el.style.zIndex = '0'));
      a.style.zIndex = '1';
      b.style.zIndex = '2';
      b.style.visibility = 'visible';
      const done = () => {
        a.style.visibility = 'hidden';
        gsap.set(a.querySelector('img'), { clearProps: 'transform' });
        b.style.clipPath = '';
        cur.current = to;
        setIndex(to);
        busy.current = false;
        startTimer();
      };
      if (reduced) {
        done();
        return;
      }
      // the incoming photo is revealed behind a slanted edge travelling right → left
      const edge = { x: 100 };
      const slant = 22;
      const clip = () => {
        b.style.clipPath = `polygon(${edge.x}% 0%, 100% 0%, 100% 100%, ${edge.x + slant}% 100%)`;
      };
      clip();
      const tl = gsap.timeline({ onComplete: done });
      tl.to(edge, { x: -slant, duration: 1.5, ease: 'power3.inOut', onUpdate: clip }, 0)
        .fromTo(b.querySelector('img'), { scale: 1.18, xPercent: 6 }, { scale: 1, xPercent: 0, duration: 1.7, ease: 'power3.out' }, 0)
        .to(a.querySelector('img'), { xPercent: -8, scale: 1.04, duration: 1.5, ease: 'power3.inOut' }, 0);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [reduced, startTimer],
  );
  const goRef = useRef(go);
  goRef.current = go;

  // first photo visible; the timer starts once the slider is on screen
  useLayoutEffect(() => {
    const els = slideEls();
    els.forEach((el, i) => (el.style.visibility = i === 0 ? 'visible' : 'hidden'));
    startTimer();
    const io = new IntersectionObserver(([e]) => {
      holds.current.offscreen = !e.isIntersecting;
      sync();
    }, { threshold: 0.25 });
    if (stage.current) io.observe(stage.current);
    const vis = () => {
      holds.current.offscreen = document.hidden || holds.current.offscreen;
      sync();
    };
    document.addEventListener('visibilitychange', vis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', vis);
      timer.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // entrance: the frame opens from the lower right as the section arrives
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.gallery__stage',
          { clipPath: 'inset(14% 0% 0% 26%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.gallery__stage', start: 'top 90%', end: 'top 25%', scrub: 1 } },
        );
        gsap.fromTo('.gallery__controls', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: '.gallery__controls', start: 'top 95%', toggleActions: 'play none none none' } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const total = SLIDES.length;
  const next = (index + 1) % total;

  return (
    <section
      ref={root}
      className="gallery"
      data-header="dark"
      aria-roledescription="carousel"
      aria-label={g.label}
      onFocus={() => ((holds.current.focus = true), sync())}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          holds.current.focus = false;
          sync();
        }
      }}
    >
      <div
        ref={stage}
        className="gallery__stage"
        data-cursor
        onMouseEnter={() => ((holds.current.hover = true), sync())}
        onMouseLeave={() => ((holds.current.hover = false), sync())}
      >
        {SLIDES.map((s, i) => (
          <figure
            key={i}
            className="gallery__slide"
            role="group"
            aria-roledescription="slide"
            aria-label={g.slide(i + 1, total)}
            aria-hidden={i !== index}
          >
            <img src={s.src} srcSet={s.srcSet} sizes="(min-width: 900px) 78vw, 100vw" width={2000} height={1336} alt={g.alts[i]} loading="lazy" decoding="async" draggable={false} />
          </figure>
        ))}
      </div>
      <div className="gallery__controls">
        <button type="button" className="gallery__arrow gallery__arrow--prev" aria-label={g.prev} onClick={() => go(-1, true)} />
        <span className="gallery__num" aria-live={announce ? 'polite' : 'off'} aria-atomic="true">
          <span className="sr-only">{g.slide(index + 1, total)}</span>
          <span aria-hidden="true">{pad(index + 1)}</span>
        </span>
        <span className="gallery__bar" aria-hidden="true">
          <span ref={fill} className="gallery__fill" />
        </span>
        <span className="gallery__num gallery__num--next" aria-hidden="true">{pad(next + 1)}</span>
        <button type="button" className="gallery__arrow gallery__arrow--next" aria-label={g.next} onClick={() => go(1, true)} />
        {!reduced && (
          <button
            type="button"
            className={`gallery__toggle${paused ? ' is-paused' : ''}`}
            aria-label={paused ? g.play : g.pause}
            aria-pressed={paused}
            onClick={() => {
              const p = !paused;
              setPaused(p);
              holds.current.user = p;
              sync();
            }}
          />
        )}
        <span className="gallery__caption">{g.caption}</span>
      </div>
    </section>
  );
}
