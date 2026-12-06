import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import { gsap, scrollToSection } from '../lib/motion';

type Mode = 'idle' | 'link' | 'photo' | 'off';

/**
 * Site-wide cursor ring (as in the header reference): a small ring follows the
 * pointer everywhere, swells around links and buttons, and becomes the large
 * labelled circle over photographs. Decorative, fine pointers only; the
 * native cursor stays visible and every action exists as a real link.
 */
export default function Cursor() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('off');

  useEffect(() => {
    const ok = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
    if (!ok || !ref.current) return;
    const el = ref.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest?.('a,button,input,select,textarea,label,summary,[role="button"]');
      const photo = target?.closest?.('[data-cursor]');
      setMode(interactive ? 'link' : photo ? 'photo' : 'idle');
    };
    const leave = () => setMode('off');
    const click = (e: MouseEvent) => {
      const el2 = e.target as HTMLElement | null;
      if (el2?.closest?.('[data-cursor]') && !el2.closest('a,button,input,select,textarea,label')) scrollToSection('aanvraag');
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('click', click);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      window.removeEventListener('click', click);
    };
  }, []);

  return (
    <div ref={ref} className={`cursor cursor--${mode}`} aria-hidden="true">
      <span className="cursor__ring" />
      <span className="cursor__label">{t.hero.cta}</span>
    </div>
  );
}
