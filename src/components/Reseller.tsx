import { useState } from "react";
import {
  Check, MessageCircle, Zap, Wallet, Headphones, Globe2, ShieldCheck,
  Sparkles, TrendingUp, Users, Server, Clock, Infinity as InfinityIcon,
} from "lucide-react";
import { useLanguage } from "../LanguageContext";
import { getResellerText } from "../resellerI18n";

/**
 * /reseller — reseller pitch, credit packs and a margin calculator.
 *
 * All copy comes from `resellerI18n.ts`; only prices, icons and colours live
 * here. List prices are a flat €3.50/credit and every per-credit / discount
 * figure is derived, never hardcoded.
 */
const LIST_PRICE_PER_CREDIT = 3.5;

const CREDIT_TIERS = [
  { credits: 120, price: 279.99, popular: false },
  { credits: 240, price: 499.99, popular: true  },
  { credits: 360, price: 699.99, popular: false },
];

const GOLD = "#D4A820";
const GOLD_L = "#FFE370";
const GOLD_D = "#8B6510";
const NAVY = "#003580";
const DARK_BG = "linear-gradient(160deg, #080c14 0%, #0d1628 45%, #080c14 100%)";

// Icons and figures pair positionally with the translated arrays in resellerI18n.
const STAT_ICONS = [Globe2, Users, Server, Clock];
const STAT_VALUES = ["69K+", "220K+", "99.9%", "24/7"];
const BENEFIT_ICONS = [Wallet, Zap, Globe2, ShieldCheck, Headphones, InfinityIcon];
const STEP_NUMBERS = ["01", "02", "03", "04"];

const WA_RESELLER = (credits?: number) =>
  `https://wa.me/447882757784?text=${encodeURIComponent(
    credits
      ? `Hello, I'd like to become a MY.4KTV reseller and order the ${credits}-credit pack.`
      : "Hello, I'd like to become a MY.4KTV reseller. Could you send me the details?"
  )}`;

const eur = (n: number) =>
  n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const eur0 = (n: number) =>
  n.toLocaleString("de-DE", { minimumFractionDigits: 0, maximumFractionDigits: 0 });

export default function Reseller() {
  const { lang } = useLanguage();
  const p = getResellerText(lang);
  const [retail, setRetail] = useState(10);

  return (
    <div className="w-full">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto w-full py-4">
        <div className="relative w-full rounded-2xl overflow-hidden min-h-[540px] flex flex-col" style={{ background: DARK_BG }}>

          {/* 4K logo artwork, right side */}
          <div className="absolute inset-0">
            <img
              src="/hero-bg.jpg"
              alt="MY.4KTV 4K"
              className="absolute right-0 top-0 h-full w-full sm:w-[58%] md:w-[52%] object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(8,12,20,0.98) 0%, rgba(8,12,20,0.95) 30%, rgba(8,12,20,0.72) 46%, rgba(8,12,20,0.28) 64%, rgba(8,12,20,0.06) 80%, transparent 100%)",
              }}
            />
            <div
              className="absolute inset-0 sm:hidden"
              style={{ background: "linear-gradient(to top, rgba(8,12,20,0.96) 38%, rgba(8,12,20,0.35) 68%, transparent 100%)" }}
            />
          </div>

          {/* Decorative glow */}
          <div className="absolute -top-24 -left-16 w-72 h-72 rounded-full bg-white/[0.03] pointer-events-none" />
          <div
            className="absolute -bottom-20 left-24 w-80 h-56 rounded-full opacity-25 blur-3xl pointer-events-none"
            style={{ background: `radial-gradient(ellipse, ${NAVY} 0%, transparent 70%)` }}
          />

          <div className="relative z-10 p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between flex-1 gap-7 max-w-[620px]">

            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest"
                style={{ background: `linear-gradient(135deg, ${GOLD_D}, ${GOLD}, ${GOLD_L})`, color: "#1a1200" }}
              >
                {p.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-full px-3 py-1.5">
                <Sparkles className="w-3 h-3 text-white/70" />
                <span className="text-[10px] font-bold text-white/70">{p.badgeReady}</span>
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <p className="serif-display italic font-light text-xl sm:text-2xl text-white/80">
                {p.heroKicker}
              </p>
              <h1 className="text-[2.4rem] sm:text-4xl md:text-5xl lg:text-[56px] leading-[1.0] tracking-[-0.04em] font-black text-white">
                {p.heroTitle}
                <br />
                <span
                  className="serif-display italic font-light pr-1.5"
                  style={{
                    background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_L} 45%, ${GOLD} 100%)`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    color: "transparent",
                    display: "inline-block",
                    fontSize: "1.04em",
                  }}
                >
                  {p.heroTitleItalic}
                </span>
              </h1>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed max-w-[30rem] mt-1">
                {p.heroDesc}
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={WA_RESELLER()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-black text-white transition-all hover:opacity-90 active:scale-95"
                  style={{ background: "#25D366", boxShadow: "0 4px 20px rgba(37,211,102,0.38)" }}
                >
                  <MessageCircle className="w-4 h-4" />
                  {p.ctaApply}
                </a>
                <a
                  href="#reseller-pricing"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-white/10 border border-white/20 hover:bg-white/15 transition-all"
                >
                  {p.ctaPrices}
                </a>
              </div>

              {/* Inline stats */}
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                {p.stats.map((label, i) => {
                  const Icon = STAT_ICONS[i];
                  return (
                    <div key={label} className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-white/40 shrink-0" />
                      <div>
                        <p className="text-lg font-black leading-none text-white">{STAT_VALUES[i]}</p>
                        <p className="text-[11px] text-white/55 mt-0.5">{label}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────────────────────────── */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto w-full py-12 md:py-20">
        <div className="max-w-2xl mb-10">
          <span className="serif-display italic font-light text-2xl text-neutral-500 block mb-2">{p.benefitsTag}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
            {p.benefitsHeading}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {p.benefits.map((b, i) => {
            const Icon = BENEFIT_ICONS[i];
            return (
              <div
                key={b.title}
                className="rounded-2xl p-6 bg-white border border-black/8 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 shadow-sm"
                  style={{ background: `linear-gradient(135deg, ${NAVY}, #0048b0)` }}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-black text-neutral-900 mb-1.5">{b.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Credit pricing ───────────────────────────────────────────────── */}
      <section id="reseller-pricing" className="px-4 md:px-8 w-full py-14 md:py-20 scroll-mt-24 relative overflow-hidden" style={{ background: DARK_BG }}>
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[420px] rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: `radial-gradient(ellipse, ${NAVY} 0%, transparent 70%)` }}
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full text-center">
          <span className="serif-display italic font-light text-2xl text-white/70 block mb-2">{p.pricingTag}</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.05]">
            {p.pricingHeading}
            <br className="hidden sm:block" />{" "}
            <span
              className="serif-display italic font-light"
              style={{
                background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_L} 45%, ${GOLD} 100%)`,
                WebkitBackgroundClip: "text", backgroundClip: "text",
                WebkitTextFillColor: "transparent", color: "transparent",
                display: "inline-block", paddingRight: "0.15em",
              }}
            >
              {p.pricingHeadingItalic}
            </span>
          </h2>
          <p className="serif-display italic font-light text-base md:text-xl text-white/70 mt-4 max-w-2xl mx-auto leading-relaxed">
            {p.pricingSub}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12 max-w-5xl mx-auto items-stretch text-left">
            {CREDIT_TIERS.map((tier, i) => {
              const listPrice = tier.credits * LIST_PRICE_PER_CREDIT;
              const perCredit = tier.price / tier.credits;
              const offPct = Math.round((1 - tier.price / listPrice) * 100);
              const dark = tier.popular;
              return (
                <div
                  key={tier.credits}
                  className="relative flex flex-col rounded-2xl overflow-hidden p-7 transition-all duration-200 hover:-translate-y-1"
                  style={dark ? {
                    background: "linear-gradient(160deg, #020806 0%, #011a16 55%, #020806 100%)",
                    border: `1.5px solid ${GOLD}88`,
                    boxShadow: `0 0 70px rgba(0,53,128,0.5), 0 0 34px rgba(200,164,0,0.18), 0 16px 44px rgba(0,0,0,0.45)`,
                  } : {
                    background: "#ffffff",
                    border: "1.5px solid rgba(0,53,128,0.18)",
                    boxShadow: "0 10px 34px rgba(0,0,0,0.20)",
                  }}
                >
                  {tier.popular && (
                    <div
                      className="absolute z-10 pointer-events-none"
                      style={{
                        top: "16px", right: "-32px", width: "130px", textAlign: "center", transform: "rotate(45deg)",
                        background: `linear-gradient(90deg, ${GOLD_D}, ${GOLD}, ${GOLD_L})`,
                        color: "#1a1200", fontSize: "8px", fontWeight: 900, padding: "6px 0",
                        letterSpacing: "0.14em", textTransform: "uppercase",
                        boxShadow: `0 2px 8px ${GOLD}88`,
                      }}
                    >
                      {p.bestValue}
                    </div>
                  )}

                  <p className={`text-[11px] font-black uppercase tracking-[0.18em] mb-3 ${dark ? "text-white/45" : "text-neutral-400"}`}>
                    {p.tierLabels[i]}
                  </p>

                  <div className="flex items-baseline gap-2">
                    <p className={`text-5xl font-black tracking-tight leading-none ${dark ? "text-white" : "text-neutral-900"}`}>
                      {tier.credits}
                    </p>
                    <p className={`serif-display italic font-light text-xl ${dark ? "text-white/70" : "text-neutral-500"}`}>
                      {p.creditsWord}
                    </p>
                  </div>

                  <div className={`mt-5 pt-5 border-t ${dark ? "border-white/10" : "border-black/8"}`}>
                    <div className="flex items-center gap-2.5">
                      <span className={`text-sm font-bold line-through ${dark ? "text-white/35" : "text-neutral-400"}`}>
                        €{eur(listPrice)}
                      </span>
                      <span
                        className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{ background: `linear-gradient(135deg, ${GOLD_D}, ${GOLD}, ${GOLD_L})`, color: "#1a1200" }}
                      >
                        −{offPct}%
                      </span>
                    </div>
                    <p className={`text-4xl font-black tracking-tight mt-1.5 ${dark ? "text-white" : "text-neutral-900"}`}>
                      €{eur(tier.price)}
                    </p>
                    <p className={`text-xs font-bold mt-1.5 ${dark ? "text-white/60" : "text-neutral-500"}`}>
                      €{eur(perCredit)} {p.perCredit}
                    </p>
                  </div>

                  <ul className={`mt-6 pt-6 border-t space-y-2 flex-1 ${dark ? "border-white/10" : "border-black/8"}`}>
                    {p.features.map(f => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: dark ? GOLD_L : NAVY }} />
                        <span className={`text-[13px] leading-snug ${dark ? "text-white/80" : "text-neutral-700"}`}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={WA_RESELLER(tier.credits)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 w-full py-3.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 no-underline transition-all hover:opacity-90 hover:scale-[1.02] active:scale-100"
                    style={dark
                      ? { background: `linear-gradient(135deg, ${GOLD_D} 0%, ${GOLD} 45%, ${GOLD_L} 100%)`, color: "#1a1200", boxShadow: `0 4px 18px ${GOLD}55` }
                      : { background: NAVY, color: "#ffffff", boxShadow: "0 4px 14px rgba(0,53,128,0.35)" }}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    {p.orderNow}
                  </a>
                </div>
              );
            })}
          </div>

          <p className="text-white/45 text-xs mt-9 font-mono">{p.customPricing}</p>
        </div>
      </section>

      {/* ── Margin calculator ────────────────────────────────────────────── */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto w-full py-14 md:py-20">
        <div className="max-w-2xl mb-10">
          <span className="serif-display italic font-light text-2xl text-neutral-500 block mb-2">{p.calcTag}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
            {p.calcHeading}
          </h2>
          <p className="text-neutral-600 mt-3 leading-relaxed">{p.calcDesc}</p>
        </div>

        <div className="rounded-2xl border border-black/8 bg-white shadow-sm overflow-hidden">
          {/* Slider */}
          <div className="p-6 md:p-8 border-b border-black/8 bg-neutral-50/60">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
              <div>
                <label htmlFor="retail-price" className="text-[11px] font-black uppercase tracking-[0.15em] text-neutral-400 block mb-1.5">
                  {p.calcLabel}
                </label>
                <p className="text-4xl font-black tracking-tight text-neutral-900">€{eur0(retail)}</p>
              </div>
              <div className="flex items-center gap-2 text-neutral-500">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-semibold">{p.calcPerCustomer}</span>
              </div>
            </div>
            <input
              id="retail-price"
              type="range"
              min={5}
              max={25}
              step={1}
              value={retail}
              onChange={e => setRetail(Number(e.target.value))}
              className="w-full accent-[#003580] cursor-pointer"
              aria-label={p.calcLabel}
            />
            <div className="flex justify-between text-[11px] font-mono text-neutral-400 mt-1.5">
              <span>€5</span>
              <span>€25</span>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/8">
            {CREDIT_TIERS.map(tier => {
              const perCredit = tier.price / tier.credits;
              const profitPerCredit = retail - perCredit;
              const totalProfit = profitPerCredit * tier.credits;
              const annualCustomers = Math.floor(tier.credits / 12);
              return (
                <div key={tier.credits} className="p-6 md:p-7">
                  <div className="flex items-baseline gap-2 mb-4">
                    <p className="text-2xl font-black text-neutral-900">{tier.credits}</p>
                    <p className="serif-display italic font-light text-lg text-neutral-500">{p.creditsWord}</p>
                  </div>
                  <dl className="space-y-2.5 text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">{p.calcCost}</dt>
                      <dd className="font-bold text-neutral-900">€{eur(perCredit)}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">{p.calcMargin}</dt>
                      <dd className="font-bold" style={{ color: profitPerCredit >= 0 ? "#047857" : "#b91c1c" }}>
                        €{eur(profitPerCredit)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-neutral-500">{p.calcCustomers}</dt>
                      <dd className="font-bold text-neutral-900">{annualCustomers}</dd>
                    </div>
                  </dl>
                  <div className="mt-5 pt-4 border-t border-black/8">
                    <p className="text-[11px] font-black uppercase tracking-[0.15em] text-neutral-400 mb-1">
                      {p.calcTotal}
                    </p>
                    <p className="text-3xl font-black tracking-tight" style={{ color: totalProfit >= 0 ? "#047857" : "#b91c1c" }}>
                      €{eur0(totalProfit)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <p className="text-neutral-400 text-xs mt-4 font-mono">{p.calcNote}</p>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section className="px-4 md:px-8 w-full py-14 md:py-20" style={{ background: "#f6f6f0" }}>
        <div className="max-w-7xl mx-auto w-full">
          <div className="max-w-2xl mb-10">
            <span className="serif-display italic font-light text-2xl text-neutral-500 block mb-2">{p.stepsTag}</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
              {p.stepsHeading}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {p.steps.map((step, i) => (
              <div key={step.title} className="relative rounded-2xl p-6 bg-white border border-black/8 shadow-sm">
                <span
                  className="absolute top-5 right-6 text-4xl font-black tracking-tight select-none"
                  style={{ color: "rgba(0,53,128,0.08)" }}
                >
                  {STEP_NUMBERS[i]}
                </span>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mb-4 text-xs font-black text-white shadow-sm"
                  style={{ background: `linear-gradient(135deg, ${NAVY}, #0048b0)` }}
                >
                  {STEP_NUMBERS[i]}
                </div>
                <h3 className="text-base font-black text-neutral-900 mb-1.5">{step.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Payment methods */}
          <div className="mt-12 text-center">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-neutral-400 mb-4">
              {p.paymentsLabel}
            </p>
            <img src="/PAY1-1-1.svg" alt={p.paymentsLabel} className="w-full max-w-3xl mx-auto h-auto" />
          </div>
        </div>
      </section>

      {/* ── Reseller FAQ ─────────────────────────────────────────────────── */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto w-full py-14 md:py-20">
        <div className="max-w-2xl mb-10">
          <span className="serif-display italic font-light text-2xl text-neutral-500 block mb-2">{p.faqTag}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
            {p.faqHeading}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {p.faqs.map(f => (
            <div key={f.q} className="rounded-2xl p-6 bg-white border border-black/8 shadow-sm">
              <h3 className="text-base font-black text-neutral-900 mb-2">{f.q}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────────────────────────── */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto w-full pb-16">
        <div className="relative rounded-2xl overflow-hidden px-6 py-16 text-center" style={{ background: DARK_BG }}>
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[320px] rounded-full opacity-20 blur-3xl pointer-events-none"
            style={{ background: `radial-gradient(ellipse, ${NAVY} 0%, transparent 70%)` }}
          />
          <div className="relative z-10">
            <img
              src="/favicon.png"
              alt="MY.4KTV"
              width={64}
              height={64}
              className="w-16 h-16 mx-auto mb-6 rounded-2xl shadow-lg"
            />
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight">
              {p.finalHeading}
            </h2>
            <p className="serif-display italic font-light text-lg text-white/75 mb-8 max-w-xl mx-auto">
              {p.finalDesc}
            </p>
            <a
              href={WA_RESELLER()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-black text-white transition-all hover:opacity-90 active:scale-95"
              style={{ background: "#25D366", boxShadow: "0 4px 22px rgba(37,211,102,0.4)" }}
            >
              <MessageCircle className="w-4 h-4" />
              {p.finalCta}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
