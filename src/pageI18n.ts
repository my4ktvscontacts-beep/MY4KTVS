import { LangCode } from "./i18n";

/**
 * Helper for translating a whole page.
 *
 * ── ADDING A NEW TRANSLATED PAGE ───────────────────────────────────────────
 * 1. Create `src/<page>I18n.ts`:
 *
 *      import { createPageText } from "./pageI18n";
 *
 *      export interface AboutText { heading: string; body: string }
 *
 *      export const getAboutText = createPageText<AboutText>({
 *        en: { heading: "About us", body: "…" },   // en is required
 *        fr: { heading: "À propos", body: "…" },   // add languages as you go
 *      });
 *
 * 2. In the component:
 *
 *      const { lang } = useLanguage();
 *      const p = getAboutText(lang);
 *      return <h1>{p.heading}</h1>;
 *
 * Any language you haven't written yet falls back to English rather than
 * crashing or rendering blanks, so a page can ship with two languages and
 * grow to sixteen without touching the component.
 */
export type PageDict<T> = { en: T } & Partial<Record<LangCode, T>>;

export function createPageText<T>(dict: PageDict<T>): (lang: LangCode) => T {
  return (lang: LangCode) => dict[lang] ?? dict.en;
}

/** Languages a page dictionary actually covers — handy for checks and tests. */
export function coveredLanguages<T>(dict: PageDict<T>): LangCode[] {
  return Object.keys(dict) as LangCode[];
}
