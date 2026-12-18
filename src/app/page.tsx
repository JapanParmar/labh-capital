"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Building2,
  Coins,
  Compass,
  Landmark,
  Layers,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import { SERVICES_DATA, SITE_CONFIG, TESTIMONIALS } from "@/data/siteConfig";
import { MarketTicker } from "@/components/layout/MarketTicker";
import { IpoShowcase } from "@/components/labh/IpoShowcase";
import { WealthLabTabs } from "@/components/labh/WealthLabTabs";
import { Transformations } from "@/components/labh/Transformations";
import { AdvisorForm } from "@/components/labh/AdvisorForm";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "equity-demat": TrendingUp,
  "derivatives-fo": BarChart3,
  "margin-trading-mtf": Layers,
  "mutual-funds-sips": Coins,
  "ipo-investments": Sparkles,
  pms: Briefcase,
  aifs: Award,
  "fixed-income-bonds": Landmark,
  "global-insurance-wealth": Compass,
};

function LaurelMark({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 36 52"
      fill="none"
      aria-hidden="true"
      className={`w-6 h-9 text-body-gray/45 shrink-0 ${side === "right" ? "-scale-x-100" : ""}`}
    >
      <path
        d="M26 46C14 40 8 28 10 14C11 9 14 5 18 3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M11 33C6 31 4 27 6 24C10 25 12 29 11 33ZM10 23C5 21 4 17 7 14C10 16 11 20 10 23ZM14 14C10 11 10 7 14 5C16 8 16 12 14 14ZM16 41C11 40 8 37 9 34C13 34 16 37 16 41Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="w-full bg-paper-white text-ink">
      {/* ─── 1. CLOUDLIGHT HERO (Hero Sky linear-gradient(#d2e5ff, #fff9ee)) ─── */}
      <section className="px-3 sm:px-6 pt-4 sm:pt-6">
        <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-4 sm:px-10 pt-10 sm:pt-16 lg:pt-24 pb-10 sm:pb-12 lg:pb-16 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-4xl mx-auto text-center space-y-5 sm:space-y-6"
          >
            <div className="text-[13px] sm:text-[14px] font-medium text-body-gray">
              Authorized Franchise Partner of{" "}
              <span className="text-ink font-semibold">Motilal Oswal Financial Services Ltd.</span>
            </div>

            <h1 className="text-hero-bevel">
              Institutional Research.
              <br />
              Personal Wealth.
            </h1>

            <p className="text-body-bevel max-w-2xl mx-auto">
              Everything Motilal Oswal offers — Equities, F&amp;O, Commodities, MTF, IPOs, Mutual Funds, PMS, AIFs, and Fixed Income — guided locally in Ahmedabad.
            </p>

            {/* Charcoal Download/Action Pill + Signal Gold Rating Strip */}
            <div className="pt-2 space-y-3 flex flex-col items-center">
              <div className="flex flex-col sm:flex-row w-full sm:w-auto items-center justify-center gap-3">
                <Link href="/open-account" className="btn-charcoal w-full sm:w-auto">
                  <span>Open Demat Account</span>
                  <ArrowUpRight className="size-4 text-cloud-card" />
                </Link>
                <a href="#talk-to-advisor" className="btn-cloud bg-paper-white/80 w-full sm:w-auto">
                  <MessageCircle className="size-4 text-ink" />
                  <span>Talk to Advisor</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 text-[12px] text-body-gray pt-1">
                <div className="flex items-center gap-0.5 text-signal-gold" aria-label="Rated 4.9 out of 5">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="size-3.5 fill-current" />
                  ))}
                </div>
                <span>4.9/5 Client Trust · ₹0 Online e-KYC · {SITE_CONFIG.office.line2}</span>
              </div>
            </div>
          </motion.div>

          {/* Layered Phone + Watch Style Wealth Telemetry Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-10 lg:mt-14 max-w-[920px] mx-auto relative flex flex-col md:flex-row items-center justify-center gap-5 sm:gap-6"
          >
            {/* Primary Phone-Like Dashboard Frame */}
            <div
              className="w-full max-w-[540px] bg-paper-white/95 backdrop-blur-md rounded-[24px] sm:rounded-[32px] p-4 sm:p-7 border border-black/[0.06] text-left space-y-5 sm:space-y-6"
              style={{ boxShadow: "rgba(0, 0, 0, 0.14) 0px 18px 48px -14px" }}
            >
              <div className="flex items-start sm:items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] sm:text-[12px] font-medium text-body-gray">
                    Motilal Oswal · MO Riise &amp; Research 360
                  </div>
                  <div className="text-[19px] sm:text-[22px] font-semibold tracking-[-0.02em] text-ink mt-0.5">
                    Wealth Pulse Journal
                  </div>
                </div>
                <span className="px-2.5 sm:px-3 py-1 rounded-full bg-cloud-card text-[10px] sm:text-[11px] font-semibold text-ink shrink-0">
                  QGLP Active
                </span>
              </div>

              {/* Three Metric Rings */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { label: "Portfolio", val: "92%", color: "#31ce01", sub: "Low Overlap" },
                  { label: "SIP CAGR", val: "13%", color: "#415eee", sub: "Target" },
                  { label: "Mix", val: "60/40", color: "#b9a6ff", sub: "Eq / Yield" },
                ].map((ring) => (
                  <div key={ring.label} className="bg-cloud-card/70 rounded-[16px] sm:rounded-[20px] p-2.5 sm:p-3.5 text-center space-y-1.5 sm:space-y-2">
                    <div className="relative size-11 sm:size-14 mx-auto flex items-center justify-center">
                      <svg viewBox="0 0 48 48" className="size-full -rotate-90">
                        <circle cx="24" cy="24" r="19" fill="none" stroke="#dde5f3" strokeWidth="4.5" />
                        <circle
                          cx="24"
                          cy="24"
                          r="19"
                          fill="none"
                          stroke={ring.color}
                          strokeWidth="4.5"
                          strokeDasharray="119"
                          strokeDashoffset="24"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute font-mono-num text-[10px] sm:text-[11px] font-semibold text-ink">
                        {ring.val}
                      </span>
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-semibold text-ink leading-tight">{ring.label}</div>
                    <div className="text-[9px] sm:text-[10px] text-body-gray">{ring.sub}</div>
                  </div>
                ))}
              </div>

              {/* Mini Desk Highlights */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 text-left">
                <div className="rounded-[14px] sm:rounded-[16px] bg-paper-white border border-black/[0.06] p-3 sm:p-3.5">
                  <div className="text-[10px] sm:text-[11px] text-body-gray">Research Coverage</div>
                  <div className="text-[16px] sm:text-[18px] font-semibold text-ink font-mono-num mt-0.5">250+ Stocks</div>
                </div>
                <div className="rounded-[14px] sm:rounded-[16px] bg-paper-white border border-black/[0.06] p-3 sm:p-3.5">
                  <div className="text-[10px] sm:text-[11px] text-body-gray">MTF Buying Power</div>
                  <div className="text-[16px] sm:text-[18px] font-semibold text-ink font-mono-num mt-0.5">Up to 4×</div>
                </div>
              </div>
            </div>

            {/* Overlapping Watch-Style Desk Card */}
            <div
              className="w-full max-w-[540px] md:max-w-[270px] bg-charcoal text-cloud-card rounded-[24px] sm:rounded-[32px] p-5 sm:p-6 text-left space-y-4 md:-ml-10 md:mt-10"
              style={{ boxShadow: "rgba(0, 0, 0, 0.22) 0px 16px 36px -10px" }}
            >
              <div className="flex items-center justify-between text-[11px] text-cloud-card/70">
                <span>LIVE DESK</span>
                <span className="inline-flex items-center gap-1 text-recovery-green font-semibold">
                  <span className="size-1.5 rounded-full bg-recovery-green" /> Active
                </span>
              </div>
              <div>
                <div className="text-[28px] font-semibold tracking-[-0.03em] text-paper-white leading-none font-mono-num">
                  ₹0 Fee
                </div>
                <div className="text-[13px] text-cloud-card/75 mt-1">
                  Demat Opening · IPOs · Mutual Fund SIPs
                </div>
              </div>
              <div className="h-px bg-white/10" />
              <div className="space-y-1.5 text-[12px] text-cloud-card/85">
                <div className="flex justify-between">
                  <span className="text-cloud-card/60">F&amp;O Options</span>
                  <span className="font-mono-num font-semibold">₹20 / lot</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cloud-card/60">PMS Minimum</span>
                  <span className="font-mono-num font-semibold">₹50 Lakhs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cloud-card/60">Local Support</span>
                  <span className="font-semibold text-coral-signal">CG Road Desk</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 2. PARTNER WORDMARK ROW & LIVE TICKER (Paper White, 80px section rhythm) ─── */}
      <section className="py-20 px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto text-center space-y-8">
          <h2 className="text-section-label-bevel">
            Built on India&apos;s premier market infrastructure
          </h2>

          {/* Monochrome Charcoal Wordmarks with 24px gaps, NO enclosing cards */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-charcoal font-semibold text-[18px] tracking-[-0.02em]">
            <span>Motilal Oswal</span>
            <span className="text-body-gray/35">·</span>
            <span>NSE</span>
            <span className="text-body-gray/35">·</span>
            <span>BSE</span>
            <span className="text-body-gray/35">·</span>
            <span>MCX</span>
            <span className="text-body-gray/35">·</span>
            <span>NCDEX</span>
            <span className="text-body-gray/35">·</span>
            <span>CDSL</span>
            <span className="text-body-gray/35">·</span>
            <span>NSDL</span>
            <span className="text-body-gray/35">·</span>
            <span>AMFI</span>
          </div>

          <div className="pt-2">
            <MarketTicker />
          </div>
        </div>
      </section>

      {/* ─── 3. RECOGNITION LAURELS & DISPLAY STATEMENT (64px, -1.92px tracking) ─── */}
      <section className="py-16 lg:py-20 px-6 bg-paper-white">
        <div className="max-w-[960px] mx-auto text-center space-y-8">
          {/* Recognition Laurel Pair */}
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            <div className="inline-flex items-center gap-2 text-body-gray">
              <LaurelMark side="left" />
              <div className="text-center leading-tight">
                <div className="text-[12px] font-semibold text-ink">Motilal Oswal Partner</div>
                <div className="text-[11px] text-body-gray">30+ Years QGLP Research</div>
              </div>
              <LaurelMark side="right" />
            </div>

            <div className="inline-flex items-center gap-2 text-body-gray">
              <LaurelMark side="left" />
              <div className="text-center leading-tight">
                <div className="text-[12px] font-semibold text-ink">Ahmedabad Advisory Desk</div>
                <div className="text-[11px] text-body-gray">CG Road, Navrangpura</div>
              </div>
              <LaurelMark side="right" />
            </div>
          </div>

          <h2 className="text-display-bevel max-w-4xl mx-auto">
            Everything Motilal Oswal offers. Delivered personally.
          </h2>
          <p className="text-body-bevel max-w-2xl mx-auto">
            From your first ₹500 SIP and 10-minute Demat account to active F&amp;O, 4× MTF, Commodities, ₹50L+ PMS, and ₹1Cr+ AIFs — every service sits with one accountable team.
          </p>
        </div>
      </section>

      {/* ─── 4. COMMUNITY / CLIENT PROOF CAROUSEL STRIP (16px rounded portrait tiles, edge-faded) ─── */}
      <section className="py-8 px-6 bg-paper-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={t.name}
                className={`rounded-[16px] bg-paper-white border border-black/[0.06] p-6 flex flex-col justify-between gap-6 text-left shadow-media-lift ${
                  idx === 0 || idx === 3 ? "lg:opacity-90" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-metric-blue">
                    <span className="size-1.5 rounded-full bg-metric-blue" />
                    <span>{t.service}</span>
                  </div>
                  <p className="text-[15px] text-ink leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-black/[0.06] space-y-1">
                  <div className="text-[15px] font-semibold text-ink">{t.name}</div>
                  <div className="text-[12px] text-body-gray">{t.role}</div>
                  <div className="text-[11px] font-mono-num font-semibold text-[#229b00] pt-0.5">
                    {t.metric}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. THREE-COLUMN CLOUD FEATURE CARDS (#ebf0f8, 24px radius, 32px padding, NO border/shadow) ─── */}
      <section className="py-20 lg:py-24 px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto space-y-14">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-display-bevel">
              One complete Motilal Oswal desk.
            </h2>
            <p className="text-body-bevel">
              Institutional trading speed, automated compounding, and private wealth management — structured around your goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            {/* Card 1: Broking & MTF */}
            <div className="card-cloud flex flex-col justify-between gap-8">
              <div className="space-y-3">
                <h3 className="text-card-bevel">Broking &amp; MTF</h3>
                <p className="text-[18px] leading-[1.35] text-body-gray">
                  NSE &amp; BSE Equities, F&amp;O, MCX Commodities, Currency, and up to 4× Margin Trading on MO Riise &amp; MO Trader.
                </p>
              </div>
              <div className="bg-paper-white rounded-[20px] p-5 space-y-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-ink">Execution Coverage</span>
                  <span className="font-mono-num font-semibold text-metric-blue">4× MTF</span>
                </div>
                <div className="grid grid-cols-4 gap-2 items-end h-16 pt-2">
                  {[65, 85, 55, 95].map((h, i) => (
                    <div
                      key={i}
                      className="rounded-t-[8px] bg-metric-blue/85"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-body-gray font-mono-num">
                  <span>EQ</span>
                  <span>F&amp;O</span>
                  <span>MCX</span>
                  <span>MTF</span>
                </div>
              </div>
            </div>

            {/* Card 2: IPOs & Mutual Funds */}
            <div className="card-cloud flex flex-col justify-between gap-8">
              <div className="space-y-3">
                <h3 className="text-card-bevel">IPOs &amp; SIPs</h3>
                <p className="text-[18px] leading-[1.35] text-body-gray">
                  ₹0 brokerage Mainboard &amp; SME IPO bids via UPI/ASBA plus automated Mutual Fund SIPs across 40+ AMCs.
                </p>
              </div>
              <div className="bg-paper-white rounded-[20px] p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[12px] text-body-gray">Platform Fee</div>
                  <div className="text-[28px] font-semibold text-ink font-mono-num leading-tight">
                    ₹0
                  </div>
                  <div className="text-[11px] font-semibold text-[#229b00] mt-0.5">
                    Zero Overlap Audits
                  </div>
                </div>
                <div className="relative size-16 shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 48 48" className="size-full -rotate-90">
                    <circle cx="24" cy="24" r="19" fill="none" stroke="#ebf0f8" strokeWidth="5" />
                    <circle
                      cx="24"
                      cy="24"
                      r="19"
                      fill="none"
                      stroke="#31ce01"
                      strokeWidth="5"
                      strokeDasharray="119"
                      strokeDashoffset="14"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute font-mono-num text-[11px] font-semibold text-ink">100%</span>
                </div>
              </div>
            </div>

            {/* Card 3: PMS, AIF & Bonds */}
            <div className="card-cloud flex flex-col justify-between gap-8">
              <div className="space-y-3">
                <h3 className="text-card-bevel">PMS, AIF &amp; Bonds</h3>
                <p className="text-[18px] leading-[1.35] text-body-gray">
                  Motilal Oswal QGLP PMS (₹50L+), Category II/III AIFs (₹1Cr+), 54EC Bonds, Corporate FDs &amp; Global ETFs.
                </p>
              </div>
              <div className="bg-paper-white rounded-[20px] p-5 space-y-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-ink">HNI Allocation Mix</span>
                  <span className="font-mono-num text-body-gray">Private Wealth</span>
                </div>
                <div className="h-3 rounded-full overflow-hidden flex gap-1">
                  <div className="h-full bg-sleep-lilac rounded-full" style={{ width: "45%" }} />
                  <div className="h-full bg-metric-blue rounded-full" style={{ width: "30%" }} />
                  <div className="h-full bg-coral-signal rounded-full" style={{ width: "25%" }} />
                </div>
                <div className="flex justify-between text-[11px] text-body-gray">
                  <span>PMS Equity</span>
                  <span>AIFs</span>
                  <span>Fixed Yield</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. FULL 9-DESK MOTILAL OSWAL SERVICE DIRECTORY ─── */}
      <section className="py-20 px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6 text-left">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-display-bevel">
                Nine Motilal Oswal desks.
              </h2>
              <p className="text-body-bevel">
                Every product offered by Motilal Oswal Financial Services Ltd., backed by our CG Road advisory team.
              </p>
            </div>
            <Link href="/services" className="btn-charcoal">
              <span>Explore All Services</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => {
              const Icon = SERVICE_ICONS[service.slug] || TrendingUp;
              return (
                <Link
                  key={service.slug}
                  href={`/services#${service.slug}`}
                  className="card-cloud group flex flex-col justify-between gap-6 text-left hover:bg-[#e2eaf6] transition"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="size-11 rounded-[16px] bg-paper-white text-ink flex items-center justify-center">
                        <Icon className="size-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-body-gray bg-paper-white px-3 py-1 rounded-full">
                        {service.category}
                      </span>
                    </div>
                    <h3 className="text-[22px] leading-[1.15] tracking-[-0.02em] font-semibold text-ink">
                      {service.title}
                    </h3>
                    <p className="text-[15px] text-body-gray leading-relaxed line-clamp-3">
                      {service.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-[12px] font-medium text-ink">
                    <span className="text-body-gray truncate pr-2">{service.partnerRail}</span>
                    <span className="inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition">
                      Details <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 7. PRIMARY MARKET IPO TRACKER ─── */}
      <section className="py-20 px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-[13px] font-semibold text-metric-blue">
                Primary Market Tracker
              </div>
              <h2 className="text-display-bevel">
                New, Upcoming &amp; Closed IPOs.
              </h2>
              <p className="text-body-bevel">
                Apply via UPI/ASBA with ₹0 brokerage and inspect Motilal Oswal research notes before bidding.
              </p>
            </div>
            <Link href="/ipo-centre" className="btn-charcoal">
              <span>Open Full IPO Centre</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <IpoShowcase compact />
        </div>
      </section>

      {/* ─── 8. INTERACTIVE WEALTH INTELLIGENCE LAB ─── */}
      <section id="wealth-tools" className="py-20 px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <div className="max-w-2xl space-y-3">
            <div className="text-[13px] font-semibold text-metric-blue">
              Interactive Wealth Journal
            </div>
            <h2 className="text-display-bevel">
              Plan, diagnose &amp; simulate.
            </h2>
            <p className="text-body-bevel">
              Model SIP compounding, test asset diversification, and identify your investor risk profile before allocating.
            </p>
          </div>

          <WealthLabTabs />
        </div>
      </section>

      {/* ─── 9. CASE NOTES & PHYSICAL DESK PROOF ─── */}
      <section className="py-20 px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto space-y-12 text-left">
          <Transformations />

          <div className="card-cloud grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 rounded-[16px] overflow-hidden aspect-[16/10] shadow-media-lift">
              <img
                src="/office.png"
                alt="Labh Capital Ahmedabad Advisory Office"
                className="size-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-ink">
                <ShieldCheck className="size-4 text-metric-blue" />
                <span>CG Road · Navrangpura, Ahmedabad</span>
              </div>
              <h3 className="text-card-bevel">
                Big-broker technology. Local human accountability.
              </h3>
              <p className="text-[17px] text-body-gray leading-relaxed">
                Visit our Ahmedabad franchise desk for HUF &amp; NRI onboarding, physical share dematerialisation, quarterly portfolio reviews, and direct Motilal Oswal Research 360 support.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/about" className="btn-charcoal">
                  Meet Our Team
                </Link>
                <Link href="/contact" className="btn-cloud bg-paper-white">
                  Office Directions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 10. FINAL ADVISORY SECTION + ELEVATED CHARCOAL PROMPT CARD ─── */}
      <section id="talk-to-advisor" className="py-20 px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-8 items-start text-left">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-display-bevel">
              Start your Motilal Oswal account today.
            </h2>
            <p className="text-body-bevel">
              Open online in 10 minutes or request a callback from our Ahmedabad desk.
            </p>

            {/* Elevated Charcoal Card (16px radius, rgba(0,0,0,0.15) 0 2px 16px) */}
            <div className="card-charcoal-elevated space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-cloud-card/65">
                    Direct Desk Channels
                  </div>
                  <div className="text-[20px] font-semibold text-paper-white mt-0.5">
                    Instant WhatsApp &amp; Call
                  </div>
                </div>
                <span className="size-10 rounded-full bg-paper-white/10 flex items-center justify-center">
                  <PhoneCall className="size-5 text-signal-gold" />
                </span>
              </div>
              <p className="text-[14px] text-cloud-card/80 leading-relaxed">
                Speak directly with a Labh Capital relationship manager at {SITE_CONFIG.office.line1}, Ahmedabad.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={SITE_CONFIG.brand.whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cloud py-2 px-4 text-[13px]"
                >
                  <MessageCircle className="size-4 text-[#229b00]" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={SITE_CONFIG.brand.phoneHref}
                  className="px-4 py-2 rounded-[128px] bg-white/10 text-cloud-card text-[13px] font-medium hover:bg-white/20 transition inline-flex items-center gap-1.5 font-mono-num"
                >
                  <PhoneCall className="size-3.5" />
                  <span>{SITE_CONFIG.brand.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AdvisorForm />
          </div>
        </div>
      </section>
    </div>
  );
}
