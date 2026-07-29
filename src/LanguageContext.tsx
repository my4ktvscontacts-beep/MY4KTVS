import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { LangCode, LANGUAGES, translations, T } from "./i18n";

interface LanguageContextValue {
  lang: LangCode;
  setLang: (l: LangCode) => void;
  t: T;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: translations.en,
  dir: 'ltr',
});

const STORAGE_KEY = "my4ktv.lang";

const isLangCode = (v: unknown): v is LangCode =>
  typeof v === "string" && LANGUAGES.some(l => l.code === v);

/**
 * Read the visitor's saved language.
 *
 * Every route on this site is a real page load (the blog, /reseller and any
 * future page are plain <a href> links, not client-side routes), so component
 * state alone would reset the language on every navigation. Persisting it here
 * is what makes a chosen language stick across the whole site — including
 * pages that don't exist yet.
 */
function readStoredLang(): LangCode | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isLangCode(saved) ? saved : null;
  } catch {
    return null; // private mode / storage disabled
  }
}

export function LanguageProvider({
  children,
  initialLang = 'en',
  /** Force a language and ignore anything stored (used by /netherlands). */
  forceLang = false,
}: {
  children: ReactNode;
  initialLang?: LangCode;
  forceLang?: boolean;
}) {
  const [lang, setLangState] = useState<LangCode>(
    () => (forceLang ? initialLang : readStoredLang() ?? initialLang)
  );

  const setLang = (l: LangCode) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage unavailable — language still applies for this page */
    }
  };

  const dir = LANGUAGES.find(l => l.code === lang)?.dir ?? 'ltr';

  // Keep the document in sync so screen readers, browser translation prompts
  // and CSS :lang()/[dir] rules see the right language on every page.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang], dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
