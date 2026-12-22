"use client";

import { useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, CheckCircle2, FileText, Layers, MessageCircle, PhoneCall, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import {
  RevealSection,
  SpotlightCloudCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import {
  AnimatedCounterStrip,
  BorderBeam,
  InteractiveTimelineList,
} from "@/components/motion/AdvancedMotion";
import { SecondaryHero } from "@/components/motion/SecondaryHero";
import { MagneticPill } from "@/components/motion/MagneticPill";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

const DOC_TABS = {
  Individual: [
    "PAN Card (Mandatory for all SEBI market segments)",
    "Aadhaar Card (Linked to active mobile for DigiLocker e-KYC)",
    "Cancelled Cheque or 6-Month Bank Statement (IFSC & Account No. visible)",
    "Recent Passport Photograph & Signature on white paper",
    "Last 6 Months Bank Statement / ITR / Form 16 (Required only if activating F&O / MCX)",
  ],
  HUF: [
    "HUF PAN Card & Karta's individual PAN + Aadhaar",
    "HUF Deed / Declaration signed by Karta & all coparceners",
    "HUF Bank Account Cheque / Statement + HUF Rubber Stamp",
    "Latest Income Proof (ITR Acknowledgement) for Derivatives activation",
  ],
  NRI: [
    "PAN Card & Valid Passport (with Visa / OCI / PIO pages)",
    "Overseas Address Proof & Indian Correspondence Address Proof",
    "NRE / NRO Bank Account details + PIS Permission Letter (for PIS Equity)",
    "FATCA / CRS Self-Certification & In-Person Verification (Video IPV)",
  ],
  Corporate: [
    "Certificate of Incorporation, MOA & AOA + Company PAN",
    "Board Resolution authorizing Demat/Trading account & signatories",
    "Shareholding Pattern & UBO (Ultimate Beneficial Owner) Declaration",
    "Authorized Signatories' PAN, Aadhaar & last 2 years Audited Financials",
  ],
} as const;

const ONBOARDING_STEPS = [
  {
    step: "STEP 01",
    title: "Verify Mobile & PAN",
    detail: "Click our Motilal Oswal onboarding link, verify your mobile number via OTP, and enter your PAN & Date of Birth.",
    tag: "2 Mins",
  },
  {
    step: "STEP 02",
    title: "DigiLocker Aadhaar KYC",
    detail: "Fetch Aadhaar securely via DigiLocker and link your primary bank account with ₹1 penny-drop verification.",
    tag: "Paperless",
  },
  {
    step: "STEP 03",
    title: "Video IPV & Aadhaar e-Sign",
    detail: "Complete a 15-second live camera selfie check, upload signature/income proof, and Aadhaar e-Sign via NSDL.",
    tag: "5 Mins",
  },
  {
    step: "STEP 04",
    title: "UCC & MO Riise Activation",
    detail: "Receive your Trading + Demat ID within 24–48 hrs and get mapped directly to your Labh Capital Relationship Manager.",
    tag: "Ahmedabad RM",
  },
];

export default function OpenAccountPage() {
  const [docType, setDocType] = useState<keyof typeof DOC_TABS>("Individual");
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const docsForTab = DOC_TABS[docType];
  const checkedCount = docsForTab.filter((d) => checkedDocs[`${docType}-${d}`]).length;
  const pctReady = Math.round((checkedCount / docsForTab.length) * 100);

  const toggleDoc = (doc: string) => {
    const key = `${docType}-${doc}`;
    const nextVal = !checkedDocs[key];
    const nextMap = { ...checkedDocs, [key]: nextVal };
    setCheckedDocs(nextMap);

    const newCount = docsForTab.filter((d) => nextMap[`${docType}-${d}`]).length;
    if (nextVal && newCount === docsForTab.length) {
      confetti({
        particleCount: 45,
        spread: 55,
        origin: { y: 0.72 },
        colors: ["#31ce01", "#415eee", "#ffca00"],
      });
    }
  };

  return (
    <div className="w-full bg-paper-white text-ink">
      {/* Hero */}
      <SecondaryHero
        eyebrow="Paperless e-KYC Onboarding · ₹0 Opening Fee"
        title="Open your Motilal Oswal Demat in 4 simple steps."
        description="Get instant access to MO Riise, MO Trader, Research 360, Option Store, 4× MTF, IPOs & Mutual Funds—with dedicated local support from Labh Capital, Ahmedabad."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Open Demat Account" },
        ]}
        aside={
          <div className="relative card-charcoal-elevated p-6 sm:p-8 space-y-5 overflow-hidden text-left">
            <BorderBeam roundedClass="rounded-[16px]" />
            <div className="text-[11px] font-semibold uppercase tracking-wider text-signal-gold relative z-10">
              Guided Desk Support
            </div>
            <h2 className="text-[22px] sm:text-[24px] font-semibold text-paper-white relative z-10 leading-snug">
              Prefer a screen-share or in-person e-KYC walkthrough?
            </h2>
            <p className="text-[14px] text-cloud-card/75 leading-relaxed relative z-10">
              For HUF, NRI (PIS/Non-PIS), Corporate accounts, or existing CDSL share transfers, our {SITE_CONFIG.office.line2} team handles every step cleanly.
            </p>
            <div className="space-y-2.5 pt-2 border-t border-white/10 text-xs relative z-10">
              <div className="flex items-center justify-between text-cloud-card/85">
                <span>Online e-KYC Time</span>
                <span className="font-mono-num font-semibold text-recovery-green">10–15 Minutes</span>
              </div>
              <div className="flex items-center justify-between text-cloud-card/85">
                <span>Account Activation</span>
                <span className="font-mono-num font-semibold text-paper-white">24–48 Working Hrs</span>
              </div>
              <div className="flex items-center justify-between text-cloud-card/85">
                <span>Opening Charge</span>
                <span className="font-mono-num font-semibold text-signal-gold">₹0 (Free)</span>
              </div>
            </div>
          </div>
        }
      >
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <MagneticPill
            href={SITE_CONFIG.partners.motilal.dematLink}
            external
            variant="charcoal"
            cursorLabel="e-KYC Link"
            showSwapArrow
            className="w-full sm:w-auto"
          >
            Open Motilal Oswal Demat
          </MagneticPill>
          <MagneticPill
            href={SITE_CONFIG.brand.whatsappUrl("Hello Labh Capital, please help me open a Motilal Oswal Demat account.")}
            external
            variant="cloud"
            cursorLabel="WhatsApp Help"
            className="w-full sm:w-auto bg-paper-white/85"
          >
            <MessageCircle className="size-4 text-[#229b00]" />
            <span>Guided WhatsApp KYC Help</span>
          </MagneticPill>
        </div>
      </SecondaryHero>

      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <AnimatedCounterStrip
            stats={[
              { label: "e-KYC Speed", value: "10 Mins", hint: "DigiLocker Aadhaar verification", accent: "text-metric-blue" },
              { label: "Opening Fee", value: "₹0 Fee", hint: "Free 3-in-1 Demat & Trading", accent: "text-[#229b00]" },
              { label: "Exchanges", value: "4 Exch.", hint: "NSE · BSE · MCX · NCDEX" },
              { label: "Custody", value: "CDSL/NSDL", hint: "Direct SEBI-regulated Demat" },
            ]}
          />
        </div>
      </section>

      {/* 4-Step GSAP Timeline Journey */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 items-start text-left">
          <RevealSection className="lg:col-span-5 space-y-4">
            <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
              How Onboarding Works
            </div>
            <SplitHeadline
              as="h2"
              text="From PAN entry to live market access."
              className="text-card-bevel"
            />
            <p className="text-[16px] text-body-gray leading-relaxed">
              Every rupee and stock sits directly inside Motilal Oswal Financial Services Ltd.&apos;s SEBI-regulated exchange rails while Labh Capital provides your named RM in Ahmedabad.
            </p>
          </RevealSection>

          <div className="lg:col-span-7">
            <InteractiveTimelineList steps={ONBOARDING_STEPS} />
          </div>
        </div>
      </section>

      {/* Interactive Document Readiness Checklist */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto card-cloud grid lg:grid-cols-12 gap-10 items-start text-left">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
              Interactive Document Readiness
            </div>
            <h2 className="text-card-bevel">
              Tick off your documents before starting.
            </h2>
            <p className="text-[15px] text-body-gray leading-relaxed">
              Select your entity type and check each item handy for a smooth single-sitting KYC. Need offline forms? See our{" "}
              <Link href="/downloads" className="text-metric-blue font-semibold underline">
                Downloads &amp; KYC Checklists
              </Link>{" "}
              page.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {(Object.keys(DOC_TABS) as (keyof typeof DOC_TABS)[]).map((tab) => {
                const active = docType === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setDocType(tab)}
                    className={`relative px-4 py-2 rounded-full text-[13px] font-medium cursor-pointer transition-colors z-10 ${
                      active ? "text-cloud-card" : "bg-paper-white text-body-gray hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="doc-type-active-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-charcoal rounded-full -z-10"
                      />
                    )}
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-paper-white rounded-[20px] p-5 sm:p-7 space-y-4 overflow-hidden">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
                <FileText className="size-4" />
                <span>{docType} Readiness</span>
              </div>
              <span className="font-mono-num text-[12px] font-semibold text-[#229b00]">
                {checkedCount} / {docsForTab.length} Ready ({pctReady}%)
              </span>
            </div>

            <div className="h-2 bg-cloud-card rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${pctReady}%` }}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                className="h-full bg-recovery-green rounded-full"
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.ul
                key={docType}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-2.5"
              >
                {docsForTab.map((doc) => {
                  const isChecked = Boolean(checkedDocs[`${docType}-${doc}`]);
                  return (
                    <li key={doc}>
                      <button
                        type="button"
                        onClick={() => toggleDoc(doc)}
                        className={`w-full text-left flex items-start gap-3 p-3.5 rounded-[16px] text-[14px] cursor-pointer transition-colors ${
                          isChecked ? "bg-recovery-green/12 text-ink ring-1 ring-[#229b00]/30" : "bg-cloud-card text-ink hover:bg-cloud-card/75"
                        }`}
                      >
                        <CheckCircle2
                          className={`size-4 shrink-0 mt-0.5 transition-colors ${
                            isChecked ? "text-[#229b00]" : "text-body-gray/45"
                          }`}
                        />
                        <span className={isChecked ? "font-medium" : ""}>{doc}</span>
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            </AnimatePresence>
          </div>
        </RevealSection>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <RevealSection className="max-w-2xl space-y-2">
            <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
              The Franchise Partner Advantage
            </div>
            <SplitHeadline
              as="h2"
              text="Why open your Motilal Oswal account with Labh Capital."
              className="text-display-bevel"
            />
          </RevealSection>

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: UserCheck, title: "Dedicated Human RM Support", desc: "No ticket queues. Call or WhatsApp your Ahmedabad desk contact for margin pledges, MTF, IPO bids, or segment activation." },
              { icon: Sparkles, title: "Complimentary Portfolio Audit", desc: "New clients receive a thorough audit of existing Demat stocks and Mutual Funds to identify laggards and overlap." },
              { icon: ShieldCheck, title: "Same Direct SEBI Protection", desc: "Zero markup on statutory fees and identical CDSL/NSDL custody directly under Motilal Oswal Financial Services Ltd." },
              { icon: FileText, title: "DIS, Demat & Nomination Help", desc: "Hands-on assistance with physical share dematerialisation, nominee updates (SH-13), and account transfer (CDSL Easiest)." },
              { icon: Layers, title: "Complete Product Continuity", desc: "Expand from stocks, F&O, Commodities & MTF into Motilal Oswal PMS, AIFs, Bonds & Global ETFs under one roof." },
              { icon: ArrowUpRight, title: "Research 360 Briefings", desc: "Actionable QGLP sector outlooks, IPO verdicts, and Option Store volatility notes delivered concisely without tip spam." },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <StaggerItem key={b.title}>
                  <SpotlightCloudCard className="h-full p-6 space-y-3">
                    <div className="size-10 rounded-[14px] bg-paper-white text-ink flex items-center justify-center">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="text-[18px] font-semibold text-ink">{b.title}</h3>
                    <p className="text-[14px] text-body-gray leading-relaxed">{b.desc}</p>
                  </SpotlightCloudCard>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <RevealSection>
            <div className="card-charcoal-elevated p-6 sm:p-10 flex flex-wrap items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-signal-gold">
                  Need Immediate Onboarding Aid?
                </div>
                <h3 className="text-[22px] sm:text-[26px] font-semibold text-paper-white">
                  Speak with {SITE_CONFIG.brand.name} KYC Desk
                </h3>
                <p className="text-[13px] text-cloud-card/75">
                  Call {SITE_CONFIG.brand.phoneDisplay} or walk into {SITE_CONFIG.office.line1}, {SITE_CONFIG.office.line2}.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={SITE_CONFIG.brand.phoneHref} className="btn-cloud py-2.5 px-5 text-[13px]">
                  <PhoneCall className="size-4 text-ink" />
                  <span>Call Desk</span>
                </a>
                <a
                  href={SITE_CONFIG.brand.whatsappUrl("Hello Labh Capital, I need help completing my Motilal Oswal KYC.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-[128px] bg-white/10 hover:bg-white/20 text-paper-white text-[13px] font-medium transition inline-flex items-center gap-2"
                >
                  <MessageCircle className="size-4 text-recovery-green" />
                  <span>WhatsApp Support</span>
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
