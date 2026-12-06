import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import nl, { type Dict } from './nl';
import en from './en';

export type Lang = 'nl' | 'en';
const dictionaries: Record<Lang, Dict> = { nl, en };
const STORAGE_KEY = 'huurbaken-lang'; // the only value this site persists

function readInitialLang(): Lang {
  const seg = window.location.pathname.split('/').filter(Boolean)[0];
  if (seg === 'en' || seg === 'nl') return seg;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'nl') return stored;
  } catch {
    /* storage unavailable: fall back to default */
  }
  return 'nl';
}

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void };
const LanguageContext = createContext<Ctx | null>(null);

function setMeta(selector: string, value: string) {
  const el = document.head.querySelector<HTMLMetaElement>(selector);
  if (el) el.content = value;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);
  const t = dictionaries[lang];

  // Keep <html lang>, title and description in sync with the active language.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.title);
    setMeta('meta[property="og:description"]', t.meta.description);
    setMeta('meta[property="og:locale"]', lang === 'nl' ? 'nl_NL' : 'en_GB');
  }, [lang, t]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    // Update the URL without navigation, so scroll, menus and form state stay put.
    if (import.meta.env.BASE_URL === '/') {
      const { hash, search } = window.location;
      window.history.replaceState(window.history.state, '', `/${next}${search}${hash}`);
    }
  }, []);

  const value = useMemo(() => ({ lang, t, setLang }), [lang, t, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useI18n must be used inside LanguageProvider');
  return ctx;
}
