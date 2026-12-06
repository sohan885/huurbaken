import { useContext, useLayoutEffect, useRef } from 'react';
import { HContext } from '../components/HScroll';
import WindImage from '../components/WindImage';
import { asset } from '../lib/images';
import { useI18n } from '../i18n/LanguageContext';
import { Symbol } from '../components/Brand';
import { Chars, Reveal } from '../components/Split';
import { gsap, MOTION_OK, scrollToSection } from '../lib/motion';

// Original route, drawn like the reference's coast line: one continuous hand
// stroke with small loops, ending in the beacon H. Stops sit on these anchors.
const STOPS = [
  { x: 200, y: 300 },
  { x: 600, y: 240 },
  { x: 1000, y: 270 },
  { x: 1400, y: 200 },
];
const ROUTE =
  'M0 330 C 90 330, 140 300, 200 300 ' +
  'S 330 290, 380 270 C 430 250, 470 215, 455 203 C 440 192, 418 228, 470 244 ' +
  'S 560 240, 600 240 ' +
  'S 760 250, 830 262 S 930 285, 1000 270 ' +
  'S 1120 228, 1180 248 C 1240 268, 1250 322, 1290 302 S 1350 200, 1400 200 ' +
  'S 1500 204, 1548 176';
const ROUTE_V = 'M24 0 C 24 60, 40 90, 40 140 S 18 230, 18 290 S 38 400, 38 470 S 22 560, 24 640';

/** 05 — "The coast you wanted" composition, rebuilt as Huurbaken's four steps. */
export default function Path() {
  const { t, lang } = useI18n();
  const root = useRef<HTMLElement>(null);
  const h = useContext(HContext);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const lines = gsap.utils.toArray<SVGPathElement>('.route__line');
      lines.forEach((p) => {
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = '0';
      });
      if (h) {
        // horizontal passage: the line draws as the panel slides in
        const line = root.current!.querySelector<SVGPathElement>('.route--h .route__line')!;
        const len = line.getTotalLength();
        gsap.fromTo(line, { strokeDashoffset: len }, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: root.current, containerAnimation: h, start: 'left 75%', end: 'right right', scrub: true },
        });
        gsap.utils.toArray<HTMLElement>('.step').forEach((el) => {
          gsap.timeline({ scrollTrigger: { trigger: el, containerAnimation: h, start: 'left 70%', toggleClass: { targets: el, className: 'is-active' } } });
        });
        gsap.fromTo('.route__end', { opacity: 0, scale: 0.6 }, {
          opacity: 1,
          scale: 1,
          scrollTrigger: { trigger: root.current, containerAnimation: h, start: 'right 105%', end: 'right right', scrub: true },
        });
        return;
      }
      mm.add(MOTION_OK, () => {
        lines.forEach((p) => {
          const len = p.getTotalLength();
          gsap.fromTo(p, { strokeDashoffset: len }, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: { trigger: p.closest('.route'), start: 'top 85%', end: 'bottom 45%', scrub: 0.6 },
          });
        });
        gsap.fromTo('.route__end', { opacity: 0, scale: 0.6 }, {
          opacity: 1,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.route--h', start: 'bottom 60%', end: 'bottom 45%', scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('.step').forEach((el) => {
        gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', toggleClass: { targets: el, className: 'is-active' } } });
      });
    }, root);
    return () => ctx.revert();
  }, [h]);

  return (
    <section id="werkwijze" ref={root} className="hpanel path" data-header="dark" aria-labelledby="path-title">
      <WindImage className="path__plant" src={asset('images/stock-foliage-ivy.webp')} width={1800} height={1210} anchor={[0.5, 0]} amp={0.016} />
      <div className="path__head">
        <Reveal as="h2" id="path-title" className="display path__title" data-focus-target k={lang}>
          <span className="block">
            <Chars text={t.path.title} />
          </span>
          <span className="accent path__accent">{t.path.accent}</span>
        </Reveal>
        <p className="path__intro">{t.path.intro}</p>
      </div>

      <div className="path__map">
        <div className="route route--h" aria-hidden="true">
          <svg viewBox="0 0 1600 360" className="route__svg">
            <path className="route__line" d={ROUTE} />
            {STOPS.map((s, i) => (
              <circle key={i} className="route__dot" cx={s.x} cy={s.y} r="5" />
            ))}
          </svg>
          <div className="route__end">
            <Symbol className="route__symbol" />
          </div>
        </div>

        <div className="steps-wrap">
          <svg className="route route--v" viewBox="0 0 60 640" preserveAspectRatio="none" aria-hidden="true">
            <path className="route__line" d={ROUTE_V} />
          </svg>
          <ol className="steps">
            {t.path.steps.map((s, i) => (
              <li
                key={i}
                className="step"
                style={{ ['--x' as string]: `${(STOPS[i].x / 1600) * 100}%`, ['--y' as string]: `${(STOPS[i].y / 360) * 100}%` }}
              >
                <span className="step__num">
                  <span className="sr-only">{t.path.stepLabel} </span>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="path__foot">
        <a
          className="pill"
          href="#aanvraag"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('aanvraag');
          }}
        >
          {t.path.cta}
        </a>
      </div>
    </section>
  );
}
