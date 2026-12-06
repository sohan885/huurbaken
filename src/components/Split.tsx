import { useContext, useLayoutEffect, useRef, type ElementType, type ReactNode } from 'react';
import { HContext } from './HScroll';
import { gsap, MOTION_OK } from '../lib/motion';

/**
 * Splits text into per-letter spans for the reference's "stretch" reveal:
 * letters arrive tall, narrow and translucent, then settle at their true shape.
 * The distortion is transient (only while animating); at rest every glyph is
 * drawn at its native proportions. Screen readers get the plain text.
 */
export function Chars({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ');
  return (
    <span className={`chars ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="chars__vis">
        {words.map((w, wi) => (
          <span key={wi}>
            <span className="chars__word">
              {Array.from(w).map((c, ci) => (
                <span key={ci} className="chars__c">
                  {c}
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </span>
  );
}

type RevealProps = {
  as?: ElementType;
  className?: string;
  id?: string;
  children: ReactNode;
  /** text content key: re-run the reveal when the language changes */
  k: string;
  start?: string;
  delay?: number;
  scrub?: boolean;
  [rest: string]: unknown;
};

/** Wrapper that plays the letter-stretch reveal for every <Chars> inside it. */
export function Reveal({ as: Tag = 'div', className, children, k, start = 'top 82%', delay = 0, scrub = false, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const h = useContext(HContext);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const chars = el.querySelectorAll('.chars__c');
        const accent = el.querySelectorAll('.accent');
        const from = {
          opacity: 0,
          scaleY: 2.1,
          scaleX: 0.35,
          yPercent: -18,
          filter: 'blur(6px)',
        };
        const tl = gsap.timeline({
          delay,
          scrollTrigger:
            h && el.closest('.hscroll__track')
              ? { trigger: el, containerAnimation: h, start: 'left 88%', toggleActions: 'play none none none' }
              : scrub
                ? { trigger: el, start, end: 'top 30%', scrub: 0.6 }
                : { trigger: el, start, toggleActions: 'play none none none' },
        });
        tl.fromTo(
          chars,
          from,
          {
            opacity: 1,
            scaleY: 1,
            scaleX: 1,
            yPercent: 0,
            filter: 'blur(0px)',
            duration: 1.15,
            ease: 'expo.out',
            stagger: { each: 0.028, from: 'start' },
          },
        );
        if (accent.length) {
          tl.fromTo(
            accent,
            // the wipe box reaches past the line box so italic descenders and
            // overhangs are never cut; the clip is removed once the wipe ends
            { opacity: 0, clipPath: 'inset(-35% 100% -55% -12%)' },
            { opacity: 1, clipPath: 'inset(-35% -12% -55% -12%)', duration: 1.3, ease: 'power3.inOut', clearProps: 'clipPath' },
            0.35,
          );
        }
      });
    }, el);
    return () => ctx.revert();
  }, [k, start, delay, scrub, h]);
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
