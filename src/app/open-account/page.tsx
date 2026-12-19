"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, CheckCircle2, FileText, MessageCircle, PhoneCall, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import {
  RevealSection,
  SpotlightCloudCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { MagneticPill } from "@/components/motion/MagneticPill";

const DOC_TABS = {
  Individual: [
    "PAN Card (Mandatory for all SEBI market segments)",
    "Aadhaar Card (Linked to active mobile number for DigiLocker e-KYC)",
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

export default function OpenAccountPage() {
  const [docType, setDocType] = useState<keyof typeof DOC_TABS>("Individual");

  return (
    <div className="w-full bg-paper-white text-ink">
      {/* Hero */}
      <section className="px-3 sm:px-6 pt-4 sm:pt-6">
        <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-5 sm:px-12 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center text-left">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-[13px] font-semibold text-metric-blue">
              Paperless e-KYC Onboarding · ₹0 Opening Fee
            </div>
            <h1 className="text-display-bevel">
              <SplitHeadline
                as="span"
                text="Open your Motilal Oswal Demat in 4 simple steps."
                trigger="load"
                delay={0.12}
              />
            </h1>
            <p className="text-body-bevel max-w-2xl leading-relaxed">
              Get instant access to MO Riise, MO Trader, Research 360, Option Store, 4× MTF, IPOs &amp; Mutual Funds—with dedicated local support from Labh Capital, Ahmedabad.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <MagneticPill
                href={SITE_CONFIG.partners.motilal.dematLink}
                external
                variant="charcoal"
                cursorLabel="Open Demat"
                showSwapArrow
                className="w-full sm:w-auto"
              >
                Open Motilal Oswal Demat
              </MagneticPill>
              <a
                href={SITE_CONFIG.brand.whatsappUrl(
                  "Hello Labh Capital, please help me open a Motilal Oswal Demat account."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cloud bg-paper-white/85 w-full sm:w-auto"
              >
                <MessageCircle className="size-4 text-[#229b00]" />
                <span>Guided WhatsApp KYC</span>
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            whileHover={{ y: -3 }}
            className="lg:col-span-5 card-charcoal-elevated space-y-5"
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-signal-gold">
              Prefer Assisted Onboarding?
            </div>
            <h2 className="text-[22px] font-semibold text-paper-white leading-snug">
              We complete your KYC live on call or at our CG Road office.
            </h2>
            <p className="text-[13px] text-cloud-card/80 leading-relaxed">
              Opening an HUF, Corporate, NRI account or transferring shares from an old broker? Message our Ahmedabad onboarding desk and we handle every form end-to-end.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.brand.whatsappUrl(
                  "Hello Labh Capital, please help me open a Motilal Oswal Demat account with guided e-KYC."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cloud py-2 px-4 text-[12px] flex-1 justify-center"
              >
                <MessageCircle className="size-4 text-[#229b00]" />
                <span>WhatsApp KYC</span>
              </a>
              <a
                href={SITE_CONFIG.brand.phoneHref}
                className="px-4 py-2 rounded-[128px] bg-white/10 hover:bg-white/20 text-paper-white text-[12px] font-medium inline-flex items-center gap-1.5 transition"
              >
                <PhoneCall className="size-3.5" />
                <span>Call Desk</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <RevealSection className="max-w-2xl space-y-2">
            <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
              Step-by-Step Process
            </div>
            <h2 className="text-display-bevel">
              From PAN entry to live market access.
            </h2>
          </RevealSection>

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                title: "Verify Mobile & PAN",
                desc: "Click our Motilal Oswal onboarding link, verify your mobile number via OTP, and enter your PAN & Date of Birth.",
              },
              {
                step: "02",
                title: "DigiLocker Aadhaar KYC",
                desc: "Fetch Aadhaar securely via DigiLocker and link your primary bank account with ₹1 penny-drop verification.",
              },
              {
                step: "03",
                title: "Video IPV & e-Sign",
                desc: "Complete a 15-second live camera selfie check, upload signature/income proof, and Aadhaar e-Sign via NSDL.",
              },
              {
                step: "04",
                title: "UCC & MO Riise Access",
                desc: "Receive your Trading + Demat ID within 24–48 hrs and get mapped directly to your Labh Capital Relationship Manager.",
              },
            ].map((s) => (
              <StaggerItem key={s.step}>
                <SpotlightCloudCard className="h-full p-6 space-y-3">
                  <div className="size-9 rounded-full bg-charcoal text-cloud-card font-mono-num font-semibold text-xs flex items-center justify-center">
                    {s.step}
                  </div>
                  <h3 className="text-[19px] font-semibold text-ink">{s.title}</h3>
                  <p className="text-[14px] text-body-gray leading-relaxed">{s.desc}</p>
                </SpotlightCloudCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto card-cloud grid lg:grid-cols-12 gap-10 items-start text-left">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
              Checklist Before You Start
            </div>
            <h2 className="text-card-bevel">
              Required documents by account type.
            </h2>
            <p className="text-[16px] text-body-gray leading-relaxed">
              Keep clear photos or PDFs handy for smooth single-sitting onboarding. Need offline KYC forms? Visit our{" "}
              <Link href="/downloads" className="text-metric-blue font-semibold underline">
                Downloads &amp; KYC Checklist
              </Link>{" "}
              page.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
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
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              <FileText className="size-4" />
              <span>{docType} Account Document Checklist</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.ul
                key={docType}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-3"
              >
                {DOC_TABS[docType].map((doc, idx) => (
                  <motion.li
                    key={doc}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04 }}
                    className="flex items-start gap-3 p-3.5 rounded-[16px] bg-cloud-card text-[14px] text-ink"
                  >
                    <CheckCircle2 className="size-4 text-[#229b00] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </RevealSection>
      </section>

      {/* Benefits of Opening Through Us */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <RevealSection className="max-w-2xl space-y-2">
            <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
              The Franchise Partner Advantage
            </div>
            <h2 className="text-display-bevel">
              Why open your Motilal Oswal account with Labh Capital.
            </h2>
          </RevealSection>

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: UserCheck,
                title: "Dedicated Human RM Support",
                desc: "No ticket queues. Call or WhatsApp your Ahmedabad desk contact for margin pledges, MTF, IPO bids, or segment activation.",
              },
              {
                icon: Sparkles,
                title: "Complimentary Portfolio Audit",
                desc: "New clients receive a thorough audit of existing Demat stocks and Mutual Funds to identify laggards and overlap.",
              },
              {
                icon: ShieldCheck,
                title: "Same Direct SEBI Protection",
                desc: "Zero markup on statutory fees and identical CDSL/NSDL custody directly under Motilal Oswal Financial Services Ltd.",
              },
              {
                icon: FileText,
                title: "DIS, Demat & Nomination Help",
                desc: "Hands-on assistance with physical share dematerialisation, nominee updates (SH-13), and account transfer (CDSL Easiest).",
              },
              {
                icon: ArrowUpRight,
                title: "Complete Product Continuity",
                desc: "Expand from stocks, F&O, Commodities & MTF into Motilal Oswal PMS, AIFs, Bonds & Global ETFs under one roof.",
              },
              {
                icon: MessageCircle,
                title: "Research 360 Briefings",
                desc: "Actionable QGLP sector outlooks, IPO verdicts, and Option Store volatility notes delivered concisely without tip spam.",
              },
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
        </div>
      </section>
    </div>
  );
}
