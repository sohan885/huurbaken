import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { useI18n } from './i18n/LanguageContext';
import { gsap, ScrollTrigger, prefersReducedMotion, setLenis, scheduleRefresh } from './lib/motion';
import Header from './components/Header';
import Panels from './components/Panels';
import { MobileCta, ScrollRail } from './components/Chrome';
import Cursor from './components/Cursor';
import Hero from './sections/Hero';
import Chapter from './sections/Chapter';
import Location from './sections/Location';
import Concept from './sections/Concept';
import HScroll from './components/HScroll';
import Situation from './sections/Situation';
import Path from './sections/Path';
import Types from './sections/Types';
import Dusk from './sections/Dusk';
import Conversation from './sections/Conversation';
import Principles from './sections/Principles';
import Gallery from './components/Gallery';
import Faq from './sections/Faq';
import Inquiry from './sections/Inquiry';
import Footer from './sections/Footer';

export default function App() {
  const { t, lang } = useI18n();
  const [heroReady, setHeroReady] = useState(false);
  const onHeroLoaded = useCallback(() => setHeroReady(true), []);

  // Preloader is capped: it never waits longer than 1.2 s.
  useEffect(() => {
    const id = window.setTimeout(() => setHeroReady(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('is-ready', heroReady);
  }, [heroReady]);

  // Lenis for restrained smoothing, driven by GSAP's ticker so scroll scenes stay in sync.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Heavier, slower smoothing like the reference: low lerp, gentle wheel.
    const lenis = new Lenis({ lerp: 0.07, smoothWheel: true, wheelMultiplier: 0.8, touchMultiplier: 1.4 });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Header colour follows the section under it (light text on photos, forest on canvas).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = 44;
      const sections = document.querySelectorAll<HTMLElement>('[data-header]');
      let theme = 'light';
      for (const s of Array.from(sections)) {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) {
          theme = s.dataset.header ?? 'dark';
          // The chapter scene turns photographic once its frame has expanded.
          if (s.id === 'hoofdstuk') {
            const progress = -r.top / Math.max(1, r.height - window.innerHeight);
            if (progress > 0.42 && !prefersReducedMotion()) theme = 'light';
          }
        }
      }
      // The ivory disc of the curved reveal: once it covers both header corners, go dark.
      if (theme === 'light') {
        document.querySelectorAll<HTMLElement>('.arc').forEach((arc) => {
          const a = arc.getBoundingClientRect();
          const r = a.width / 2;
          const cx = a.left + r;
          const cy = a.top + r;
          const covered = (x: number) => Math.hypot(x - cx, y - cy) < r * 0.98;
          if (a.width > 0 && covered(40) && covered(window.innerWidth - 40)) theme = 'dark';
        });
      }
      document.documentElement.dataset.header = theme;
    };
    // Run on GSAP's ticker (not only on scroll) so scrubbed scenes that settle
    // after scrolling stops — like the rising ivory disc — still update the header.
    let frame = 0;
    const tick = () => {
      frame = (frame + 1) % 3;
      if (frame === 0) update();
    };
    update();
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Recalculate scroll scenes once fonts arrive and whenever copy length changes with the language.
  useEffect(() => {
    document.fonts?.ready.then(() => scheduleRefresh(50));
  }, []);
  useEffect(() => {
    scheduleRefresh(60);
  }, [lang]);
  // Any later change in page height (form step, images, late fonts, an opened
  // panel) would leave scroll scenes measured against the old layout, so they
  // play early or late. Re-measure whenever the document height settles at a
  // new value; refreshes that leave the height unchanged do not retrigger it.
  useEffect(() => {
    let last = document.documentElement.scrollHeight;
    const ro = new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight;
      if (Math.abs(h - last) < 4) return;
      last = h;
      scheduleRefresh(250);
    });
    ro.observe(document.body);
    const onRefresh = () => {
      last = document.documentElement.scrollHeight;
    };
    ScrollTrigger.addEventListener('refresh', onRefresh);
    return () => {
      ro.disconnect();
      ScrollTrigger.removeEventListener('refresh', onRefresh);
    };
  }, []);

  // Land on a section deep link (e.g. /en#vragen) after layout is ready.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id || id === 'privacy' || id === 'juridisch') return;
    const el = document.getElementById(id);
    if (el) window.setTimeout(() => el.scrollIntoView(), 80);
  }, []);

  return (
    <>
      <a className="skip-link" href="#hoofdstuk">{t.common.skip}</a>
      <Header />
      <ScrollRail />
      <main id="main">
        <Hero onHeroLoaded={onHeroLoaded} />
        <Chapter />
        <HScroll>
          <Concept />
          <Situation />
          <Path />
        </HScroll>
        <Location />
        <Types />
        <Dusk />
        <Conversation />
        <Principles />
        <Gallery />
        <Faq />
        <Inquiry />
      </main>
      <Footer />
      <MobileCta />
      <Cursor />
      <Panels />
    </>
  );
}
