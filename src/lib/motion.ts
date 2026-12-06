import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const REDUCED = '(prefers-reduced-motion: reduce)';
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

export function prefersReducedMotion() {
  return window.matchMedia(REDUCED).matches;
}

let lenisInstance: Lenis | null = null;

/** Set by the horizontal-scroll chapter: maps an element inside it to a page scroll position. */
let hResolver: ((el: HTMLElement) => number | null) | null = null;
export function setHResolver(fn: typeof hResolver) {
  hResolver = fn;
}
export function setLenis(l: Lenis | null) {
  lenisInstance = l;
}
export function getLenis() {
  return lenisInstance;
}

/**
 * Scroll to a section by id and move keyboard focus to it, so screen reader
 * and keyboard users land in the same place as the visual scroll.
 */
export function scrollToSection(id: string, opts: { focus?: HTMLElement | null } = {}) {
  const target = document.getElementById(id);
  if (!target) return;
  const focusTarget = opts.focus ?? target.querySelector<HTMLElement>('[data-focus-target]') ?? target;
  const doFocus = () => {
    if (!focusTarget.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(focusTarget.tagName)) {
      focusTarget.setAttribute('tabindex', '-1');
    }
    focusTarget.focus({ preventScroll: true });
  };
  const lenis = getLenis();
  const hy = hResolver?.(target) ?? null;
  if (lenis && !prefersReducedMotion()) {
    lenis.scrollTo(hy ?? target, { offset: 0, duration: 1.6, onComplete: doFocus });
  } else {
    if (hy != null) window.scrollTo(0, hy);
    else target.scrollIntoView({ behavior: 'auto', block: 'start' });
    doFocus();
  }
  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(window.history.state, '', `${window.location.pathname}#${id}`);
  }
}

/** Debounced global refresh, used after language changes and accordion toggles. */
let refreshTimer = 0;
export function scheduleRefresh(delay = 120) {
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), delay);
}
