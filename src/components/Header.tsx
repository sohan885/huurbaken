import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useInquiry } from '../state/InquiryContext';
import type { PropertyType } from '../i18n/nl';
import { gsap } from '../lib/motion';
import { useI18n, type Lang } from '../i18n/LanguageContext';
import { Wordmark } from './Brand';
import { getLenis, scrollToSection } from '../lib/motion';

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  const opts: { code: Lang; label: string }[] = [
    { code: 'nl', label: t.header.langNl },
    { code: 'en', label: t.header.langEn },
  ];
  return (
    <div className={`lang-toggle ${className}`} role="group" aria-label={t.header.langGroup}>
      {opts.map((o, i) => (
        <span key={o.code} className="lang-toggle__item">
          {i > 0 && <span className="lang-toggle__sep" aria-hidden="true">/</span>}
          <button
            type="button"
            lang={o.code}
            aria-pressed={lang === o.code}
            aria-label={o.label}
            className="lang-toggle__btn"
            onClick={() => setLang(o.code)}
          >
            {o.code.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}

const NAV_ORDER = ['chapter', 'situation', 'how', 'types', 'conversation', 'principles', 'faq', 'inquiry'] as const;
export type NavKey = (typeof NAV_ORDER)[number];
export const NAV_IDS: Record<NavKey, string> = {
  chapter: 'hoofdstuk',
  situation: 'situatie',
  how: 'werkwijze',
  types: 'vastgoed',
  conversation: 'gesprek',
  principles: 'uitgangspunten',
  faq: 'vragen',
  inquiry: 'aanvraag',
};
export const NAV_NUM: Record<NavKey, string> = {
  chapter: '02',
  situation: '04',
  how: '05',
  types: '06',
  conversation: '08',
  principles: '09',
  faq: '10',
  inquiry: '11',
};
export { NAV_ORDER };

type GroupKey = 'about' | 'property' | 'contact';
type DdItem = { label: string; go: () => void };

export default function Header() {
  const { t } = useI18n();
  const { chooseType } = useInquiry();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pendingTarget = useRef<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  // ── Dropdown (desktop) ──
  const [dd, setDd] = useState<GroupKey | null>(null);
  const [ddLeft, setDdLeft] = useState(0);
  const ddTriggers = useRef<Partial<Record<GroupKey, HTMLButtonElement | null>>>({});
  const closeTimer = useRef(0);

  const openDd = useCallback((k: GroupKey) => {
    window.clearTimeout(closeTimer.current);
    const btn = ddTriggers.current[k];
    if (btn) {
      const r = btn.getBoundingClientRect();
      setDdLeft(Math.min(r.left, window.innerWidth - 420));
    }
    setDd(k);
  }, []);
  const closeDdSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setDd(null), 180);
  };

  useEffect(() => {
    document.documentElement.classList.toggle('nav-open', dd !== null);
    if (dd === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const k = dd;
        setDd(null);
        ddTriggers.current[k]?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dd]);

  const goTo = (id: string) => () => {
    setDd(null);
    scrollToSection(id);
  };
  const goType = (type: PropertyType) => () => {
    setDd(null);
    chooseType(type);
    window.requestAnimationFrame(() => {
      const radio = document.querySelector<HTMLInputElement>(`input[name="type"][value="${type}"]`);
      scrollToSection('aanvraag', { focus: radio });
    });
  };
  const groups: Record<GroupKey, DdItem[]> = {
    about: [
      { label: t.nav.chapter, go: goTo(NAV_IDS.chapter) },
      { label: t.nav.situation, go: goTo(NAV_IDS.situation) },
      { label: t.nav.how, go: goTo(NAV_IDS.how) },
      { label: t.nav.principles, go: goTo(NAV_IDS.principles) },
    ],
    property: [
      { label: t.types.items.home.title, go: goType('home') },
      { label: t.types.items.apartment.title, go: goType('apartment') },
      { label: t.types.items.building.title, go: goType('building') },
    ],
    contact: [
      { label: t.nav.conversation, go: goTo(NAV_IDS.conversation) },
      { label: t.nav.faq, go: goTo(NAV_IDS.faq) },
      { label: t.nav.inquiry, go: goTo(NAV_IDS.inquiry) },
    ],
  };

  type MenuItem = { label: string; id: string; type?: PropertyType };
  const menuItems: Record<GroupKey, MenuItem[]> = {
    about: [
      { label: t.nav.chapter, id: NAV_IDS.chapter },
      { label: t.nav.situation, id: NAV_IDS.situation },
      { label: t.nav.how, id: NAV_IDS.how },
      { label: t.nav.principles, id: NAV_IDS.principles },
    ],
    property: (['home', 'apartment', 'building'] as PropertyType[]).map((ty) => ({ label: t.types.items[ty].title, id: 'aanvraag', type: ty })),
    contact: [
      { label: t.nav.conversation, id: NAV_IDS.conversation },
      { label: t.nav.faq, id: NAV_IDS.faq },
      { label: t.nav.inquiry, id: NAV_IDS.inquiry },
    ],
  };

  // ── Scroll states (as in the header reference): transparent at the very top;
  // scrolling down sends the header up off screen; scrolling up brings it back
  // on the forest background.
  useEffect(() => {
    const root = document.documentElement;
    let last = '';
    let lastY = window.scrollY;
    let state = 'top';
    const update = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      const focusInside = headerRef.current?.contains(document.activeElement) ?? false;
      if (y < 40) state = 'top';
      else if (root.classList.contains('nav-open') || root.classList.contains('menu-open') || focusInside) state = 'solid';
      else if (dy > 2) state = 'hidden';
      else if (dy < -2) state = 'solid';
      if (state !== last) {
        root.dataset.hstate = state;
        last = state;
      }
    };
    update();
    gsap.ticker.add(update);
    return () => gsap.ticker.remove(update);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      getLenis()?.stop();
      document.documentElement.classList.add('menu-open');
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      setOpen(false);
      getLenis()?.start();
      document.documentElement.classList.remove('menu-open');
      const target = pendingTarget.current;
      pendingTarget.current = null;
      if (target) scrollToSection(target);
      else triggerRef.current?.focus();
    };
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    pendingTarget.current = id;
    setOpen(false);
  };

  const ddButton = (k: GroupKey) => (
    <button
      key={k}
      type="button"
      ref={(el) => {
        ddTriggers.current[k] = el;
      }}
      className={`nav-trigger ${dd === k ? 'is-active' : ''}`}
      aria-expanded={dd === k}
      aria-controls="nav-dropdown"
      // open on real pointer movement only, so a layout shift under a resting pointer doesn't open it
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' && dd !== k) openDd(k);
      }}
      onClick={() => (dd === k ? setDd(null) : openDd(k))}
    >
      <span className="roll" data-text={t.header.groups[k]}>
        <span>{t.header.groups[k]}</span>
      </span>
    </button>
  );

  return (
    <>
      <div className="nav-scrim" aria-hidden="true" onPointerMove={(e) => e.pointerType === "mouse" && closeDdSoon()} onClick={() => setDd(null)} />
      <header
        ref={headerRef}
        className="site-header"
        onMouseLeave={closeDdSoon}
        onMouseMove={(e) => {
          // keep the panel only while the pointer is on a trigger or inside the panel
          const el = e.target as HTMLElement;
          if (el.closest('.nav-trigger, .dd')) window.clearTimeout(closeTimer.current);
          else if (dd) closeDdSoon();
        }}
      >
        <nav className="nav-side nav-side--left" aria-label={t.header.groupsLabel}>
          {ddButton('about')}
          {ddButton('property')}
        </nav>

        <a className="site-header__logo" href="#top" aria-label={t.header.homeLabel} onClick={(e) => { e.preventDefault(); setDd(null); scrollToSection('top'); }}>
          <Wordmark className="site-header__wordmark" />
        </a>

        <div className="nav-side nav-side--right">
          {ddButton('contact')}
          <LangToggle />
          <a
            className="talk"
            href="#aanvraag"
            onClick={(e) => {
              e.preventDefault();
              setDd(null);
              scrollToSection('aanvraag');
            }}
          >
            <span className="talk__label">
              <span className="talk__a">{t.header.cta}</span>
              <span className="talk__b" aria-hidden="true">{t.header.ctaAlt}</span>
            </span>
            <span className="talk__plus" aria-hidden="true" />
          </a>
        </div>

        <div className="site-header__compact">
          <LangToggle />
          <button
            ref={triggerRef}
            type="button"
            className="menu-btn"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={t.header.menuOpen}
            onClick={() => setOpen(true)}
          >
            <span className="menu-btn__label" aria-hidden="true">{t.header.menu}</span>
            <span className="menu-btn__lines" aria-hidden="true"><i /><i /></span>
          </button>
        </div>

        <div id="nav-dropdown" className={`dd ${dd ? 'is-open' : ''}`} {...(dd ? {} : { inert: '' })}>
          {(['about', 'property', 'contact'] as GroupKey[]).map((k) => (
            <ul key={k} className={`dd__list ${dd === k ? 'is-current' : ''}`} style={{ left: dd === k ? ddLeft : undefined }} aria-label={t.header.groups[k]}>
              {groups[k].map((it, i) => (
                <li key={i} style={{ transitionDelay: dd === k ? `${0.12 + i * 0.05}s` : '0s' }}>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      it.go();
                    }}
                  >
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </header>

      <dialog id="site-menu" ref={dialogRef} className="menu" aria-labelledby="menu-title">
        <div className="menu__inner">
          <div className="menu__top">
            <Wordmark className="menu__wordmark" />
            <h2 id="menu-title" className="sr-only">{t.header.menuTitle}</h2>
            <div className="menu__controls">
              <LangToggle />
              <button type="button" className="menu-btn menu-btn--close" aria-label={t.header.menuClose} onClick={() => setOpen(false)}>
                <span className="menu-btn__label" aria-hidden="true">{t.common.close}</span>
                <span className="menu-btn__x" aria-hidden="true" />
              </button>
            </div>
          </div>
          <nav aria-label={t.header.menuTitle} className="menu__nav">
            {(['about', 'property', 'contact'] as GroupKey[]).map((k, gi) => (
              <div key={k} className="menu__group">
                <p className="menu__group-label" style={{ '--i': gi * 4 } as CSSProperties}>{t.header.groups[k]}</p>
                <ul aria-label={t.header.groups[k]}>
                  {menuItems[k].map((it, i) => (
                    <li key={i} style={{ '--i': gi * 4 + i + 1 } as CSSProperties}>
                      <a
                        href={`#${it.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          if (it.type) chooseType(it.type);
                          pendingTarget.current = it.id;
                          setOpen(false);
                        }}
                      >
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="menu__foot">
            <a className="cta cta--menu" href="#aanvraag" onClick={go('aanvraag')}>
              <span className="cta__roll"><span>{t.header.cta}</span><span aria-hidden="true">{t.header.cta}</span></span>
              <span className="cta__icon" aria-hidden="true" />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
