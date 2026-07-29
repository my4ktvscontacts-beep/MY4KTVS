import { ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import SocialTiles from "./SocialTiles";

interface HeroProps {
  onPricingClick: () => void;
  onTrialClick: () => void;
}

export default function Hero({ onPricingClick, onTrialClick }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section className="px-4 md:px-8 max-w-7xl mx-auto w-full py-4">
      <div className="relative w-full rounded-2xl overflow-hidden min-h-[520px] sm:min-h-[460px] md:min-h-[500px] lg:min-h-[540px] flex flex-col">

        {/* Background: suo.jpg */}
        <div className="absolute inset-0">
          <img
            src="/hero-bg.jpg"
            alt="MY 4KTV Premium"
            className="absolute right-0 top-0 h-full w-full sm:w-[62%] md:w-[58%] lg:w-[55%] object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(8,12,20,0.98) 0%, rgba(8,12,20,0.94) 28%, rgba(8,12,20,0.70) 44%, rgba(8,12,20,0.25) 62%, rgba(8,12,20,0.05) 78%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-0 sm:hidden"
            style={{ background: "linear-gradient(to top, rgba(8,12,20,0.96) 35%, rgba(8,12,20,0.30) 65%, transparent 100%)" }}
          />
        </div>

        {/* Decorative circles */}
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/[0.03] pointer-events-none" />
        <div className="absolute bottom-0 left-40 w-48 h-48 rounded-full bg-black/10 blur-3xl pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between h-full flex-1 gap-6 max-w-[600px]">

          {/* Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-full px-3 py-1.5">
              <Sparkles className="w-3 h-3 text-white/70" />
              <span className="text-[10px] font-bold text-white/70">TrustScore 4.9 ★★★★★</span>
            </div>
          </div>

          {/* Headline */}
          <div className="flex flex-col gap-3">
            <p className="serif-display italic font-light text-xl sm:text-2xl text-white/80">
              {t.hero.subtitle}
            </p>
            <h1 className="text-[2.4rem] sm:text-4xl md:text-5xl lg:text-[56px] leading-[1.0] tracking-[-0.04em] font-black text-white">
              <span className="serif-display italic font-light text-white/80" style={{ fontSize: "1.06em" }}>
                {t.hero.headline1}
              </span>
              <br />
              <span className="text-[1.6rem] sm:text-3xl md:text-4xl lg:text-5xl leading-[1.08] font-black text-white">
                {t.hero.headline2}
                <span
                  className="serif-display italic font-light block sm:inline text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl"
                  style={{ color: "#F5C842", textShadow: "0 0 40px rgba(245,200,66,0.35)" }}
                >
                  {t.hero.highlight}
                </span>{" "}
                <span className="serif-display italic text-white/90">{t.hero.end}</span>
              </span>
            </h1>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 sm:gap-8">
            {[
              { v: t.hero.stat1v, l: t.hero.stat1l },
              { v: t.hero.stat2v, l: t.hero.stat2l },
              { v: t.hero.stat3v, l: t.hero.stat3l },
            ].map(({ v, l }, i) => (
              <div key={l} className="flex items-center gap-6 sm:gap-8">
                {i > 0 && <div className="w-px h-6 bg-white/15" />}
                <div>
                  <p className="text-xl sm:text-2xl font-black leading-none text-white">{v}</p>
                  <p className="serif-display italic font-light text-xl text-white/75 mt-0.5">{l}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTAs + channel strip */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onPricingClick}
                className="flex items-center gap-2 bg-white text-[#003580] font-extrabold text-sm px-6 py-2.5 rounded-full shadow-[0_4px_0_rgba(0,0,0,0.25)] active:translate-y-0.5 active:shadow-none hover:bg-white/90 transition-all"
              >
                <span>{t.hero.cta1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onTrialClick}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm px-6 py-2.5 rounded-full transition-all"
              >
                {t.hero.cta2}
              </button>
            </div>

            {/* Limited offer scroll */}
            {(() => {
              const OFFERS = [
                { label: "12 MONTHS", bonus: "+ 3 MONTHS FREE", price: "79,99 €" },
                { label: "24 MONTHS", bonus: "+ 6 MONTHS FREE", price: "149,99 €" },
              ];
              const offersFilled = [...OFFERS, ...OFFERS, ...OFFERS, ...OFFERS, ...OFFERS, ...OFFERS];
              return (
                <div className="overflow-hidden -mx-6 sm:-mx-8 md:-mx-10 lg:-mx-12">
                  <div className="animate-scroll-reverse flex gap-2 px-2 py-0.5">
                    {offersFilled.map((o, i) => (
                      <div
                        key={i}
                        className="shrink-0 flex items-center gap-2 px-3.5 py-1 rounded-full"
                        style={{ background: "linear-gradient(135deg, #C8970A 0%, #F5C842 45%, #FFE370 100%)", boxShadow: "0 1px 6px rgba(200,151,10,0.4)" }}
                      >
                        <span className="text-[10px] font-black text-black/80 uppercase tracking-wider whitespace-nowrap">★ {o.label}</span>
                        <span className="w-px h-3 bg-black/20 shrink-0" />
                        <span className="text-[10px] font-black text-black whitespace-nowrap">{o.bonus}</span>
                        <span className="w-px h-3 bg-black/20 shrink-0" />
                        <span className="text-[10px] font-black text-black/70 whitespace-nowrap">{o.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

          </div>

          {/* Social tiles */}
          <SocialTiles className="px-6 sm:px-8 md:px-10 lg:px-12 pb-6" />

        </div>
      </div>
    </section>
  );
}
