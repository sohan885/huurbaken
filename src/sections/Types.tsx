import { useLayoutEffect, useRef } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import Img from '../components/Img';
import { Chars, Reveal } from '../components/Split';
import type { ImageKey } from '../lib/images';
import type { PropertyType } from '../i18n/nl';
import { useInquiry } from '../state/InquiryContext';
import WindImage from '../components/WindImage';
import { asset } from '../lib/images';
import { gsap, MOTION_OK, ScrollTrigger, scrollToSection } from '../lib/motion';

const BANDS: { type: PropertyType; image: ImageKey; position: string }[] = [
  { type: 'home', image: 'streetCrop', position: '58% 50%' },
  { type: 'apartment', image: 'interiorCrop', position: '50% 55%' },
  { type: 'building', image: 'facadeCrop', position: '48% 45%' },
];

/**
 * 06 — The reference's typology bands on the pale canvas: meta at left in tiny
 * caps over a large serif value, a portrait photograph, copy and a hairline
 * pill at right, and the monumental caps title crossing the image's lower edge.
 */
export default function Types() {
  const { t, lang } = useI18n();
  const { chooseType } = useInquiry();
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // arrives over the aerial on a tilted plane, as in the reference.
        // The tilt is cleared while ScrollTrigger measures, so triggers inside
        // the plane (band titles) are placed from the flat layout.
        const plane = root.current?.querySelector<HTMLElement>('.types__plane');
        const flatten = () => plane && gsap.set(plane, { clearProps: 'transform' });
        ScrollTrigger.addEventListener('refreshInit', flatten);
        gsap.fromTo(
          '.types__plane',
          { rotateX: 18, scaleX: 0.82, transformOrigin: '50% 0%' },
          { rotateX: 0, scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 10%', scrub: 0.6 } },
        );
        // Bands sit inside the tilted plane, so trigger positions measured at
        // refresh are skewed by the tilt. Read live positions instead: every
        // band then reveals at the same point on screen.
        const bands = gsap.utils.toArray<HTMLElement>('.band').map((band) => ({
          band,
          fig: band.querySelector<HTMLElement>('.band__figure'),
          img: band.querySelector<HTMLElement>('.band__figure img'),
          side: band.querySelectorAll<HTMLElement>('.band__meta, .band__aside'),
        }));
        const clamp = gsap.utils.clamp(0, 1);
        const update = () => {
          const vh = window.innerHeight;
          bands.forEach(({ band, fig, img, side }) => {
            const r = band.getBoundingClientRect();
            // measured from the photograph itself (minus its own entrance offset)
            const ft = fig ? fig.getBoundingClientRect().top - (gsap.getProperty(fig, 'y') as number) : r.top;
            const reveal = clamp((vh * 1.0 - ft) / (vh * 0.6));
            const ease = reveal < 0.5 ? 2 * reveal * reveal : 1 - Math.pow(-2 * reveal + 2, 2) / 2;
            const drift = clamp((vh - r.top) / (vh + r.height));
            const fade = clamp((vh * 0.72 - r.top) / (vh * 0.32));
            // the photograph opens from its lower edge and settles from a deep zoom
            if (fig) {
              fig.style.clipPath = `inset(${((1 - ease) * 18).toFixed(2)}% ${((1 - ease) * 10).toFixed(2)}% ${((1 - ease) * 100).toFixed(2)}% ${((1 - ease) * 10).toFixed(2)}%)`;
              gsap.set(fig, { y: 80 * (1 - ease) });
            }
            if (img) gsap.set(img, { scale: 1.45 - 0.33 * ease - 0.07 * drift, yPercent: -5 + 10 * drift });
            side.forEach((el) => gsap.set(el, { opacity: fade, y: 30 * (1 - fade) }));
          });
        };
        update();
        ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onUpdate: update, onRefresh: update });
        return () => {
          ScrollTrigger.removeEventListener('refreshInit', flatten);
          bands.forEach(({ fig, img, side }) => {
            if (fig) {
              fig.style.clipPath = '';
              gsap.set(fig, { clearProps: 'transform' });
            }
            if (img) gsap.set(img, { clearProps: 'transform' });
            side.forEach((el) => gsap.set(el, { clearProps: 'opacity,transform' }));
          });
        };
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const enquire = (type: PropertyType) => {
    chooseType(type);
    window.requestAnimationFrame(() => {
      const radio = document.querySelector<HTMLInputElement>(`input[name="type"][value="${type}"]`);
      scrollToSection('aanvraag', { focus: radio });
    });
  };

  return (
    <section id="vastgoed" ref={root} className="types" data-header="dark" aria-labelledby="types-title">
      <div className="types__plane">
      <div className="types__head">
        <span className="hairline" aria-hidden="true" />
        <Reveal as="h2" id="types-title" className="display types__title" data-focus-target k={lang}>
          {t.types.titleLines.map((l, i) => (
            <span key={i} className="block">
              <Chars text={l} />
            </span>
          ))}
        </Reveal>
        <p className="types__intro">{t.types.intro}</p>
      </div>

      {BANDS.map((b, i) => {
        const item = t.types.items[b.type];
        return (
          <article key={b.type} className="band" aria-labelledby={`band-${b.type}`}>
            <div className="band__meta">
              <p className="label">{t.types.metaLabel}</p>
              <p className="band__metaval">{item.meta}</p>
              <p className="label band__count" aria-hidden="true">
                {String(i + 1).padStart(2, '0')} <span className="band__count-line" /> 03
              </p>
            </div>
            <div className="band__visual">
              <figure className="band__figure" data-cursor>
                <Img name={b.image} sizes="(min-width: 900px) 22vw, 70vw" position={b.position} eager />
              </figure>
              <Reveal as="h3" id={`band-${b.type}`} className="display band__title" k={lang + b.type} start="top 75%">
                <Chars text={item.title} />
              </Reveal>
            </div>
            <div className="band__aside">
              <p>{item.body}</p>
              <button type="button" className="pill" onClick={() => enquire(b.type)}>
                {t.types.action}
                <span className="sr-only">: {item.title}</span>
              </button>
            </div>
          </article>
        );
      })}

      <div className="types__closing">
        <span className="hairline" aria-hidden="true" />
        <p className="caps-statement caps-statement--dark">{t.types.closing}</p>
        <WindImage className="types__plant" src={asset('images/stock-foliage-lilac.webp')} width={1400} height={684} anchor={[0, 0.6]} amp={0.012} />
      </div>
      </div>
    </section>
  );
}
