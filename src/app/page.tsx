"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Star,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import { MarketTicker } from "@/components/layout/MarketTicker";
import { IpoShowcase } from "@/components/labh/IpoShowcase";
import { WealthLabTabs } from "@/components/labh/WealthLabTabs";
import { Transformations } from "@/components/labh/Transformations";
import { AdvisorForm } from "@/components/labh/AdvisorForm";
import {
  CountUpNumber,
  RevealSection,
} from "@/components/motion/MotionPrimitives";
import {
  BorderBeam,
  FlipWords,
  GsapOnboardingTimeline,
  PerspectiveTiltStage,
  ScrollVelocityRibbon,
} from "@/components/motion/AdvancedMotion";
import { HeroWebGLShader } from "@/components/motion/HeroWebGLShader";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { MagneticPill } from "@/components/motion/MagneticPill";
import { PinnedThesisShowcase } from "@/components/motion/PinnedThesisShowcase";
import { HorizontalDesksGallery } from "@/components/motion/HorizontalDesksGallery";
import { EditorialClipReveal } from "@/components/motion/EditorialClipReveal";
import { FocusTestimonialsDeck } from "@/components/motion/FocusTestimonialsDeck";

const HERO_METRICS = [
  {
    id: "portfolio",
    label: "Portfolio",
    num: 92,
    suffix: "%",
    offset: 22,
    color: "#31ce01",
    sub: "Low Overlap",
    headline: "QGLP Portfolio Health Score",
    detail: "Zero redundant mid-cap overlap across 14 high-conviction holdings.",
    path: "M 0 38 C 28 34, 48 26, 78 28 C 108 30, 132 16, 162 18 C 192 20, 218 8, 240 6",
  },
  {
    id: "sip",
    label: "SIP CAGR",
    num: 13,
    suffix: "%",
    offset: 32,
    color: "#415eee",
    sub: "Target",
    headline: "Compounding Trajectory",
    detail: "Step-up SIP discipline targeting 13%+ long-term wealth multiplier.",
    path: "M 0 42 C 40 40, 82 35, 118 28 C 156 21, 198 12, 240 4",
  },
  {
    id: "mix",
    label: "Mix",
    textVal: "60/40",
    offset: 28,
    color: "#b9a6ff",
    sub: "Eq / Yield",
    headline: "Balanced Core & Yield",
    detail: "60% Growth Equities + 40% AAA Bonds, 54EC & Hedged Options.",
    path: "M 0 26 C 36 22, 68 30, 108 24 C 148 18, 192 22, 240 12",
  },
] as const;

const EASE_BEVEL: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
  const heroRef = useRef<HTMLDivElement>(null);
  const [activeMetricIdx, setActiveMetricIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const phoneY = useTransform(heroScroll, [0, 1], [0, -22]);
  const watchY = useTransform(heroScroll, [0, 1], [0, -42]);
  const activeMetric = HERO_METRICS[activeMetricIdx];

  return (
    <div className="w-full bg-paper-white text-ink">
      {/* ─── 1. CLOUDLIGHT HERO WITH OGL WEBGL SHADER + 3D TILT DASHBOARD ─── */}
      <section ref={heroRef} className="px-3 sm:px-6 pt-4 sm:pt-6">
        <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-4 sm:px-10 pt-10 sm:pt-16 lg:pt-24 pb-10 sm:pb-12 lg:pb-16 overflow-hidden relative">
          {/* Interactive OGL WebGL FBM Cloudlight Shader */}
          <HeroWebGLShader />

          <div className="max-w-4xl mx-auto text-center space-y-5 sm:space-y-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_BEVEL }}
              className="text-[13px] sm:text-[14px] font-medium text-body-gray"
            >
              Authorized Franchise Partner of{" "}
              <span className="text-ink font-semibold">Motilal Oswal Financial Services Ltd.</span>
            </motion.div>

            <h1 className="text-hero-bevel flex flex-col items-center">
              <SplitHeadline as="span" text="Institutional Research." trigger="load" delay={0.1} stagger={0.06} />
              <SplitHeadline as="span" text="Personal Wealth." trigger="load" delay={0.32} stagger={0.06} />
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE_BEVEL }}
              className="text-body-bevel max-w-2xl mx-auto"
            >
              Everything Motilal Oswal offers —{" "}
              <FlipWords
                words={[
                  "Equities & Demat",
                  "F&O & Commodities",
                  "4× Margin Trading",
                  "₹0 UPI IPOs",
                  "QGLP PMS & AIFs",
                  "Bonds & Global ETFs",
                ]}
                className="font-semibold"
              />{" "}
              — guided locally in Ahmedabad.
            </motion.div>

            {/* Multi-Layer Magnetic Pills + Signal Gold Rating Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE_BEVEL }}
              className="pt-2 space-y-3 flex flex-col items-center"
            >
              <div className="flex flex-col sm:flex-row w-full sm:w-auto items-center justify-center gap-3">
                <MagneticPill
                  href="/open-account"
                  variant="charcoal"
                  cursorLabel="Open Demat"
                  showSwapArrow
                  className="w-full sm:w-auto"
                >
                  Open Demat Account
                </MagneticPill>
                <MagneticPill
                  href="#talk-to-advisor"
                  variant="cloud"
                  cursorLabel="Consult"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="size-4 text-ink" />
                  <span>Talk to Advisor</span>
                </MagneticPill>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 text-[12px] text-body-gray pt-1">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.06, delayChildren: 0.55 } },
                  }}
                  className="flex items-center gap-0.5 text-signal-gold"
                  aria-label="Rated 4.9 out of 5"
                >
                  {[...Array(5)].map((_, idx) => (
                    <motion.span
                      key={idx}
                      variants={{
                        hidden: { opacity: 0, scale: 0.5 },
                        visible: { opacity: 1, scale: 1 },
                      }}
                    >
                      <Star className="size-3.5 fill-current" />
                    </motion.span>
                  ))}
                </motion.div>
                <span>4.9/5 Client Trust · ₹0 Online e-KYC · {SITE_CONFIG.office.line2}</span>
              </div>
            </motion.div>
          </div>

          {/* 3D Perspective Tilt Phone + BorderBeam Watch Composition */}
          <div className="mt-10 lg:mt-14 max-w-[940px] mx-auto relative z-10 flex flex-col md:flex-row items-center justify-center gap-5 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE_BEVEL }}
              style={prefersReduced ? undefined : { y: phoneY }}
              className="w-full max-w-[540px]"
            >
              <PerspectiveTiltStage maxTilt={6}>
                <div
                  data-cursor="Interactive"
                  className="w-full bg-paper-white/95 backdrop-blur-md rounded-[24px] sm:rounded-[32px] p-4 sm:p-7 border border-black/[0.06] text-left space-y-5"
                  style={{ boxShadow: "rgba(0, 0, 0, 0.14) 0px 18px 48px -14px" }}
                >
                  <div className="flex items-start sm:items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] sm:text-[12px] font-medium text-body-gray">
                        Motilal Oswal · Tap rings to inspect live metrics
                      </div>
                      <div className="text-[19px] sm:text-[22px] font-semibold tracking-[-0.02em] text-ink mt-0.5">
                        Wealth Pulse Journal
                      </div>
                    </div>
                    <span className="px-2.5 sm:px-3 py-1 rounded-full bg-cloud-card text-[10px] sm:text-[11px] font-semibold text-ink shrink-0 inline-flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-recovery-green" />
                      QGLP Active
                    </span>
                  </div>

                  {/* Clickable Animated Metric Rings */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {HERO_METRICS.map((ring, idx) => {
                      const isSelected = idx === activeMetricIdx;
                      return (
                        <motion.button
                          key={ring.id}
                          type="button"
                          onClick={() => setActiveMetricIdx(idx)}
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          className={`rounded-[16px] sm:rounded-[20px] p-2.5 sm:p-3.5 text-center space-y-1.5 sm:space-y-2 cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-cloud-card ring-2 ring-metric-blue/35"
                              : "bg-cloud-card/55 hover:bg-cloud-card/85"
                          }`}
                        >
                          <div className="relative size-11 sm:size-14 mx-auto flex items-center justify-center">
                            <svg viewBox="0 0 48 48" className="size-full -rotate-90">
                              <circle cx="24" cy="24" r="19" fill="none" stroke="#dde5f3" strokeWidth="4.5" />
                              <motion.circle
                                cx="24"
                                cy="24"
                                r="19"
                                fill="none"
                                stroke={ring.color}
                                strokeWidth="4.5"
                                strokeDasharray="119"
                                initial={{ strokeDashoffset: 119 }}
                                animate={{ strokeDashoffset: ring.offset }}
                                transition={{ duration: 1.1, delay: 0.35 + idx * 0.14, ease: EASE_BEVEL }}
                                strokeLinecap="round"
                              />
                            </svg>
                            <span className="absolute font-mono-num text-[10px] sm:text-[11px] font-semibold text-ink">
                              {"textVal" in ring ? (
                                ring.textVal
                              ) : (
                                <CountUpNumber to={ring.num} suffix={ring.suffix} duration={1.1} />
                              )}
                            </span>
                          </div>
                          <div className="text-[10px] sm:text-[11px] font-semibold text-ink leading-tight">
                            {ring.label}
                          </div>
                          <div className="text-[9px] sm:text-[10px] text-body-gray">{ring.sub}</div>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Interactive Morphing SVG Curve Panel */}
                  <div className="rounded-[18px] bg-cloud-card/65 p-3.5 sm:p-4 flex items-center justify-between gap-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeMetric.id}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 6 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-1 flex-1 min-w-0"
                      >
                        <div className="text-[11px] font-semibold text-metric-blue">
                          {activeMetric.headline}
                        </div>
                        <div className="text-[12px] text-body-gray leading-snug">
                          {activeMetric.detail}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <svg viewBox="0 0 240 48" className="w-28 sm:w-36 h-11 shrink-0 overflow-visible">
                      <motion.path
                        key={activeMetric.id}
                        d={activeMetric.path}
                        fill="none"
                        stroke={activeMetric.color}
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.7, ease: EASE_BEVEL }}
                      />
                    </svg>
                  </div>

                  {/* Mini Desk Highlights */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3 text-left">
                    <div className="rounded-[14px] sm:rounded-[16px] bg-paper-white border border-black/[0.06] p-3 sm:p-3.5">
                      <div className="text-[10px] sm:text-[11px] text-body-gray">Research Coverage</div>
                      <div className="text-[16px] sm:text-[18px] font-semibold text-ink font-mono-num mt-0.5">
                        <CountUpNumber to={250} suffix="+ Stocks" />
                      </div>
                    </div>
                    <div className="rounded-[14px] sm:rounded-[16px] bg-paper-white border border-black/[0.06] p-3 sm:p-3.5">
                      <div className="text-[10px] sm:text-[11px] text-body-gray">MTF Buying Power</div>
                      <div className="text-[16px] sm:text-[18px] font-semibold text-ink font-mono-num mt-0.5">
                        Up to <CountUpNumber to={4} suffix="×" />
                      </div>
                    </div>
                  </div>
                </div>
              </PerspectiveTiltStage>
            </motion.div>

            {/* Overlapping Watch-Style Desk Card with 21st.dev BorderBeam */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: EASE_BEVEL }}
              style={prefersReduced ? undefined : { y: watchY }}
              className="w-full max-w-[540px] md:max-w-[270px] md:-ml-10 md:mt-10"
            >
              <PerspectiveTiltStage maxTilt={8}>
                <div
                  data-cursor="Live Desk"
                  className="relative w-full bg-charcoal text-cloud-card rounded-[24px] sm:rounded-[32px] p-5 sm:p-6 text-left space-y-4 overflow-hidden"
                  style={{ boxShadow: "rgba(0, 0, 0, 0.24) 0px 18px 40px -10px" }}
                >
                  <BorderBeam roundedClass="rounded-[24px] sm:rounded-[32px]" />
                  <div className="flex items-center justify-between text-[11px] text-cloud-card/70 relative z-10">
                    <span>LIVE DESK</span>
                    <span className="inline-flex items-center gap-1.5 text-recovery-green font-semibold">
                      <span className="relative flex size-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-recovery-green opacity-75" />
                        <span className="relative inline-flex rounded-full size-1.5 bg-recovery-green" />
                      </span>
                      Active
                    </span>
                  </div>
                  <div className="relative z-10">
                    <div className="text-[28px] font-semibold tracking-[-0.03em] text-paper-white leading-none font-mono-num">
                      ₹0 Fee
                    </div>
                    <div className="text-[13px] text-cloud-card/75 mt-1">
                      Demat Opening · IPOs · Mutual Fund SIPs
                    </div>
                  </div>
                  <div className="h-px bg-white/10 relative z-10" />
                  <div className="space-y-1.5 text-[12px] text-cloud-card/85 relative z-10">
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
              </PerspectiveTiltStage>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── 2. SCROLL-VELOCITY PARTNER RIBBON & LIVE TICKER ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-paper-white">
        <RevealSection className="max-w-[1120px] mx-auto text-center space-y-7">
          <h2 className="text-section-label-bevel">
            Built on India&apos;s premier market infrastructure
          </h2>

          <ScrollVelocityRibbon
            items={[
              "Motilal Oswal",
              "NSE",
              "BSE",
              "MCX",
              "NCDEX",
              "CDSL",
              "NSDL",
              "AMFI",
              "Research 360",
              "MO Riise",
            ]}
          />

          <div className="pt-1">
            <MarketTicker />
          </div>
        </RevealSection>
      </section>

      {/* ─── 3. RECOGNITION LAURELS & DISPLAY STATEMENT ─── */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-paper-white">
        <RevealSection className="max-w-[960px] mx-auto text-center space-y-8">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12">
            <motion.div whileHover={{ scale: 1.04 }} className="inline-flex items-center gap-2 text-body-gray">
              <LaurelMark side="left" />
              <div className="text-center leading-tight">
                <div className="text-[12px] font-semibold text-ink">Motilal Oswal Partner</div>
                <div className="text-[11px] text-body-gray">30+ Years QGLP Research</div>
              </div>
              <LaurelMark side="right" />
            </motion.div>

            <motion.div whileHover={{ scale: 1.04 }} className="inline-flex items-center gap-2 text-body-gray">
              <LaurelMark side="left" />
              <div className="text-center leading-tight">
                <div className="text-[12px] font-semibold text-ink">Ahmedabad Advisory Desk</div>
                <div className="text-[11px] text-body-gray">CG Road, Navrangpura</div>
              </div>
              <LaurelMark side="right" />
            </motion.div>
          </div>

          <h2 className="text-display-bevel max-w-4xl mx-auto">
            Everything Motilal Oswal offers. Delivered personally.
          </h2>
          <p className="text-body-bevel max-w-2xl mx-auto">
            From your first ₹500 SIP and 10-minute Demat account to active F&amp;O, 4× MTF, Commodities, ₹50L+ PMS, and ₹1Cr+ AIFs — every service sits with one accountable team.
          </p>
        </RevealSection>
      </section>

      {/* ─── 4. INTERACTIVE CLIENT PROOF (STREAM / FOCUS CARDS GRID) ─── */}
      <section className="py-10 px-4 sm:px-6 bg-paper-white overflow-hidden">
        <FocusTestimonialsDeck />
      </section>

      {/* ─── 5. GSAP PINNED 3-PILLAR WEALTH THESIS SHOWCASE ─── */}
      <PinnedThesisShowcase />

      {/* ─── 6. GSAP SCROLL-SCRUBBED 4-STEP ONBOARDING JOURNEY ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <RevealSection className="max-w-2xl space-y-3">
            <div className="text-[13px] font-semibold text-metric-blue">
              How Labh Capital Works
            </div>
            <SplitHeadline
              as="h2"
              text="Four steps from e-KYC to managed wealth."
              className="text-display-bevel"
            />
          </RevealSection>

          <GsapOnboardingTimeline />
        </div>
      </section>

      {/* ─── 7. GSAP PINNED HORIZONTAL 9-DESK DIRECTORY GALLERY ─── */}
      <HorizontalDesksGallery />

      {/* ─── 8. PRIMARY MARKET IPO TRACKER ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <RevealSection className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-[13px] font-semibold text-metric-blue">
                Primary Market Tracker
              </div>
              <SplitHeadline
                as="h2"
                text="New, Upcoming & Closed IPOs."
                className="text-display-bevel"
              />
              <p className="text-body-bevel">
                Apply via UPI/ASBA with ₹0 brokerage and inspect Motilal Oswal research notes before bidding.
              </p>
            </div>
            <MagneticPill href="/ipo-centre" variant="charcoal" cursorLabel="IPO Board" showSwapArrow>
              Open Full IPO Centre
            </MagneticPill>
          </RevealSection>

          <IpoShowcase compact />
        </div>
      </section>

      {/* ─── 9. INTERACTIVE WEALTH INTELLIGENCE LAB ─── */}
      <section id="wealth-tools" className="py-16 sm:py-20 px-4 sm:px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <RevealSection className="max-w-2xl space-y-3">
            <div className="text-[13px] font-semibold text-metric-blue">
              Interactive Wealth Journal
            </div>
            <SplitHeadline
              as="h2"
              text="Plan, diagnose & simulate."
              className="text-display-bevel"
            />
            <p className="text-body-bevel">
              Model SIP compounding, test asset diversification, and identify your investor risk profile before allocating.
            </p>
          </RevealSection>

          <WealthLabTabs />
        </div>
      </section>

      {/* ─── 10. CASE NOTES & PHYSICAL DESK PROOF WITH SCRUBBED CLIP-PATH REVEAL ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto space-y-12 text-left">
          <RevealSection>
            <Transformations />
          </RevealSection>

          <RevealSection>
            <div className="card-cloud grid lg:grid-cols-12 gap-8 items-center">
              <EditorialClipReveal
                src="/office.png"
                alt="Labh Capital Ahmedabad Advisory Office"
                className="lg:col-span-5 aspect-[16/10]"
              />
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-ink">
                  <ShieldCheck className="size-4 text-metric-blue" />
                  <span>{SITE_CONFIG.office.line1} · {SITE_CONFIG.office.line2}</span>
                </div>
                <h3 className="text-card-bevel">
                  Big-broker technology. Local human accountability.
                </h3>
                <p className="text-[17px] text-body-gray leading-relaxed">
                  Visit our Ahmedabad franchise desk for HUF &amp; NRI onboarding, physical share dematerialisation, quarterly portfolio reviews, and direct Motilal Oswal Research 360 support.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <MagneticPill href="/about" variant="charcoal" cursorLabel="Our Team" showSwapArrow>
                    Meet Our Team
                  </MagneticPill>
                  <Link href="/contact" className="btn-cloud bg-paper-white">
                    Office Directions
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ─── 11. FINAL ADVISORY SECTION + BORDER-BEAM CHARCOAL PROMPT CARD ─── */}
      <section id="talk-to-advisor" className="py-16 sm:py-20 px-4 sm:px-6 bg-paper-white">
        <div className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-8 items-start text-left">
          <RevealSection className="lg:col-span-5 space-y-6">
            <h2 className="text-display-bevel">
              Start your Motilal Oswal account today.
            </h2>
            <p className="text-body-bevel">
              Open online in 10 minutes or request a callback from our Ahmedabad desk.
            </p>

            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="relative card-charcoal-elevated space-y-4 overflow-hidden"
            >
              <BorderBeam roundedClass="rounded-[16px]" />
              <div className="flex items-center justify-between relative z-10">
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
              <p className="text-[14px] text-cloud-card/80 leading-relaxed relative z-10">
                Speak directly with a Labh Capital relationship manager at {SITE_CONFIG.office.line1}, {SITE_CONFIG.office.line2}.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1 relative z-10">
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
            </motion.div>
          </RevealSection>

          <RevealSection delay={0.1} className="lg:col-span-7">
            <AdvisorForm />
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
