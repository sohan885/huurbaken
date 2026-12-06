import { createContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { gsap, ScrollTrigger, setHResolver } from '../lib/motion';

/** The horizontal tween, for ScrollTriggers inside the track (containerAnimation). */
export const HContext = createContext<gsap.core.Tween | null>(null);

export const H_QUERY = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';

/**
 * The reference's sideways passage (concept → "New Golden Mile" → coast line):
 * vertical scrolling moves a row of panels to the left while the section is
 * pinned. Below 900px, or with reduced motion, panels simply stack.
 */
export default function HScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [tween, setTween] = useState<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(H_QUERY, () => {
        const tr = track.current!;
        const dist = () => Math.max(0, tr.scrollWidth - window.innerWidth);
        const tw = gsap.to(tr, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        setTween(tw);
        setHResolver((el) => {
          const panel = el.closest<HTMLElement>('.hpanel');
          const st = tw.scrollTrigger as ScrollTrigger | undefined;
          if (!panel || !st || !tr.contains(panel)) return null;
          return st.start + panel.offsetLeft;
        });
        return () => {
          setTween(null);
          setHResolver(null);
        };
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <HContext.Provider value={tween}>
      <div ref={root} className="hscroll">
        <div ref={track} className="hscroll__track">
          {children}
        </div>
      </div>
    </HContext.Provider>
  );
}
