import { useState, useRef, useEffect } from "react";
import { ArrowRight, Menu, X, ChevronDown } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import { LANGUAGES, LangCode } from "../i18n";

const SUPPORT_WHATSAPP_URL =
  "https://wa.me/447882757784?text=Hello%2C%20I%20need%20support%20with%20MY.4KTV.";

const WHATSAPP_ICON_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.465 3.488";

interface HeaderProps {
  onHomeClick: () => void;
  onPricingClick: () => void;
  onChannelsClick: () => void;
  onVodClick: () => void;
  onReviewsClick: () => void;
  onFaqClick: () => void;
  hideLangSwitcher?: boolean;
}

export default function Header({ onHomeClick, onPricingClick, onChannelsClick, onVodClick, onReviewsClick, onFaqClick, hideLangSwitcher }: HeaderProps) {
  const { t, lang, setLang } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropOpen, setLangDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setLangDropOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const currentLang = LANGUAGES.find(l => l.code === lang)!;
  const path = window.location.pathname;
  const isBlogPage = path.startsWith("/blog");
  const isResellerPage = path.startsWith("/reseller");

  const navLink = (active: boolean) =>
    `px-3 py-1.5 text-[12px] font-medium rounded-full transition-colors whitespace-nowrap ${
      active ? "text-white bg-white/15" : "text-white/75 hover:text-white"
    }`;

  return (
    <header className="sticky top-4 z-50 px-4 md:px-8 max-w-7xl mx-auto w-full transition-all">
      <div
        id="navigation-bar"
        className="backdrop-blur-md rounded-full border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)] px-4 py-2 flex items-center justify-between"
        style={{ background: "linear-gradient(135deg, #0a0f1c 0%, #0e1a30 45%, #0a0f1c 100%)" }}
      >
        {/* Logo — pure text wordmark */}
        <div className="pl-2 select-none flex items-baseline">
          <span style={{
            fontFamily: "'Arial Black', Arial, sans-serif",
            fontWeight: 900,
            fontSize: 20,
            color: "rgba(255,255,255,0.5)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}>MY.</span>
          <span style={{
            fontFamily: "'Arial Black', Arial, sans-serif",
            fontWeight: 900,
            fontSize: 20,
            color: "#ffffff",
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}>4KTV</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5 bg-white/8 py-1 px-1.5 rounded-full">
          <button onClick={onHomeClick} className={navLink(false)}>{t.nav.home}</button>
          <button onClick={onPricingClick} className={navLink(false)}>{t.nav.pricing}</button>
          <button onClick={onChannelsClick} className={navLink(false)}>{t.nav.channels}</button>
          <button onClick={onVodClick} className={navLink(false)}>{t.nav.vod}</button>
          <button onClick={onReviewsClick} className={navLink(false)}>{t.nav.reviews}</button>
          <button onClick={onFaqClick} className={navLink(false)}>{t.nav.faq}</button>
          <a href="/blog" className={navLink(isBlogPage)}>{t.nav.blog}</a>
          <a href="/reseller" className={navLink(isResellerPage)}>{t.nav.reseller}</a>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2 pr-1">
          {/* Contact support — opens WhatsApp */}
          <a
            href={SUPPORT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={t.nav.contactSupport}
            aria-label={t.nav.contactSupport}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold text-white transition-all hover:opacity-90 active:scale-95"
            style={{ background: "#25D366", boxShadow: "0 2px 10px rgba(37,211,102,0.35)" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-3.5 h-3.5">
              <path d={WHATSAPP_ICON_PATH} />
            </svg>
            <span className="hidden xl:inline">{t.nav.contactSupport}</span>
          </a>

          <button
            onClick={onPricingClick}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all hover:opacity-90 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #1e4fd8 0%, #2563eb 100%)",
              color: "#fff",
              boxShadow: "0 2px 10px rgba(30,79,216,0.4)",
            }}
          >
            <span>{t.nav.subscribe}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Language switcher */}
          {!hideLangSwitcher && <div ref={dropRef} className="relative">
            <button
              onClick={() => setLangDropOpen(!langDropOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full transition-all"
              style={{
                background: langDropOpen
                  ? "linear-gradient(135deg, rgba(30,79,216,0.3), rgba(37,99,235,0.2))"
                  : "rgba(255,255,255,0.07)",
                border: "1px solid rgba(99,155,255,0.25)",
                boxShadow: langDropOpen ? "0 0 0 3px rgba(59,130,246,0.15)" : "none",
              }}
              aria-label="Change language"
            >
              <img src={`https://flagcdn.com/w40/${currentLang.flag}.png`} alt={currentLang.label} className="w-5 h-3.5 object-cover rounded-sm flex-shrink-0" />
              <span className="hidden sm:inline text-[11px] font-bold text-white/85">{currentLang.label}</span>
              <ChevronDown
                className="w-3 h-3 text-blue-400 transition-transform duration-200"
                style={{ transform: langDropOpen ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </button>

            {langDropOpen && (
              <div
                className="absolute right-0 top-11 w-72 rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-50"
                style={{ background: "linear-gradient(160deg, #0a0f1e 0%, #111827 100%)" }}
              >
                <div className="px-4 pt-3 pb-2 border-b border-white/8">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">Select Language</p>
                </div>
                <div className="p-2 grid grid-cols-2 gap-1 max-h-72 overflow-y-auto">
                  {LANGUAGES.map(l => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code as LangCode); setLangDropOpen(false); }}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-left transition-all ${
                        lang === l.code ? 'text-white font-semibold' : 'text-white/55 hover:bg-white/8 hover:text-white/90'
                      }`}
                      style={lang === l.code ? {
                        background: "linear-gradient(135deg, rgba(30,79,216,0.35), rgba(37,99,235,0.25))",
                        border: "1px solid rgba(59,130,246,0.3)",
                      } : {}}
                    >
                      <img src={`https://flagcdn.com/w40/${l.flag}.png`} alt={l.label} className="w-5 h-3.5 object-cover rounded-sm flex-shrink-0" />
                      <span className="text-[12px] leading-tight truncate">{l.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden absolute top-16 left-4 right-4 border border-white/10 rounded-2xl p-5 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-3 duration-200"
          style={{ background: "linear-gradient(160deg, #0d1220 0%, #111827 100%)" }}
        >
          <button onClick={() => { onHomeClick(); setMobileMenuOpen(false); }} className="text-left py-2 border-b border-white/8 text-sm font-semibold text-white/75">{t.nav.home}</button>
          <button onClick={() => { onPricingClick(); setMobileMenuOpen(false); }} className="text-left py-2 border-b border-white/8 text-sm font-semibold text-white/75">{t.nav.pricing}</button>
          <button onClick={() => { onChannelsClick(); setMobileMenuOpen(false); }} className="text-left py-2 border-b border-white/8 text-sm font-semibold text-white/75">{t.nav.channels}</button>
          <button onClick={() => { onVodClick(); setMobileMenuOpen(false); }} className="text-left py-2 border-b border-white/8 text-sm font-semibold text-white/75">{t.nav.vod}</button>
          <button onClick={() => { onReviewsClick(); setMobileMenuOpen(false); }} className="text-left py-2 border-b border-white/8 text-sm font-semibold text-white/75">{t.nav.reviews}</button>
          <button onClick={() => { onFaqClick(); setMobileMenuOpen(false); }} className="text-left py-2 border-b border-white/8 text-sm font-semibold text-white/75">{t.nav.faq}</button>
          <a href="/blog" onClick={() => setMobileMenuOpen(false)} className="text-left py-2 border-b border-white/8 text-sm font-semibold text-white/75">{t.nav.blog}</a>
          <a href="/reseller" onClick={() => setMobileMenuOpen(false)} className="text-left py-2 border-b border-white/8 text-sm font-semibold text-white/75">{t.nav.reseller}</a>
          <a
            href={SUPPORT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 py-2 text-sm font-bold"
            style={{ color: "#25D366" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
              <path d={WHATSAPP_ICON_PATH} />
            </svg>
            {t.nav.contactSupport}
          </a>

          {!hideLangSwitcher && (
          <div className="pt-2 border-t border-white/8">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2">Select Language</p>
            <div className="grid grid-cols-3 gap-1.5">
              {LANGUAGES.map(l => (
                <button key={l.code} onClick={() => { setLang(l.code as LangCode); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold transition-all ${lang === l.code ? 'text-white' : 'bg-white/6 text-white/55 hover:bg-white/12 hover:text-white'}`}
                  style={lang === l.code ? { background: "linear-gradient(135deg, rgba(30,79,216,0.45), rgba(37,99,235,0.35))", border: "1px solid rgba(59,130,246,0.35)" } : {}}>
                  <img src={`https://flagcdn.com/w40/${l.flag}.png`} alt={l.label} className="w-5 h-3.5 object-cover rounded-sm flex-shrink-0" />
                  <span className="truncate">{l.label}</span>
                </button>
              ))}
            </div>
          </div>
          )}

          <button
            onClick={() => { onPricingClick(); setMobileMenuOpen(false); }}
            className="w-full text-center py-3 rounded-xl text-sm font-bold text-white"
            style={{ background: "linear-gradient(135deg, #1e4fd8 0%, #2563eb 100%)", boxShadow: "0 4px 16px rgba(30,79,216,0.4)" }}
          >
            {t.nav.mobileSubscribe}
          </button>
        </div>
      )}
    </header>
  );
}
