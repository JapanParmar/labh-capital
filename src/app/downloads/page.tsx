"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/siteConfig";
import { Check, CheckCircle2, Download, FileText, MessageCircle, Printer } from "lucide-react";
import {
  RevealSection,
  SpotlightCloudCard,
} from "@/components/motion/MotionPrimitives";
import { SecondaryHero } from "@/components/motion/SecondaryHero";

interface DownloadItem {
  title: string;
  category: "KYC Checklists" | "NRI & HUF" | "Trading & MTF" | "Compliance";
  description: string;
  filename: string;
  content: string;
}

const DOWNLOADABLES: DownloadItem[] = [
  {
    title: "Individual & Resident e-KYC Checklist",
    category: "KYC Checklists",
    description: "Complete checklist of PAN, Aadhaar DigiLocker requirements, bank proof, and optional F&O/MCX income documentation.",
    filename: "Labh-Capital-Individual-KYC-Checklist.txt",
    content: `LABH CAPITAL — RESIDENT INDIVIDUAL KYC CHECKLIST (MOTILAL OSWAL)
Office: ${SITE_CONFIG.office.line1}, ${SITE_CONFIG.office.line2}
Support: ${SITE_CONFIG.brand.phoneDisplay} | ${SITE_CONFIG.brand.email}

- PAN Card (Original / DigiLocker)
- Aadhaar Card (Linked to active mobile for OTP & NSDL e-Sign)
- Cancelled Cheque (pre-printed name) OR 6-month Bank Statement
- Live 15-sec Video IPV + White paper signature upload
- Income Proof (Required ONLY for F&O / MCX / Currency): Latest ITR, Form 16, 3-month Salary Slip, or 6-month Bank Statement.`,
  },
  {
    title: "NRI (PIS & Non-PIS) Onboarding Guide",
    category: "NRI & HUF",
    description: "Required FEMA, PIS bank permission, NRE/NRO account proof, FATCA, and embassy/notary attestation guidelines.",
    filename: "Labh-Capital-NRI-KYC-Checklist.txt",
    content: `LABH CAPITAL — NRI DEMAT & TRADING CHECKLIST
1. PAN Card + Valid Passport & Visa/OCI pages
2. Overseas Address Proof & Indian Correspondence Proof
3. NRE/NRO Cancelled Cheque + Bank PIS Permission Letter (for PIS Equity)
4. FATCA / CRS Self-Certification + Attestation by Indian Embassy / Notary Public / Overseas Scheduled Bank.`,
  },
  {
    title: "HUF & Private Limited Onboarding Pack",
    category: "NRI & HUF",
    description: "Checklist covering HUF PAN, Karta & Coparcener declaration, Company Board Resolution, MOA/AOA, and UBO forms.",
    filename: "Labh-Capital-HUF-Corporate-Pack.txt",
    content: `LABH CAPITAL — HUF & CORPORATE DEMAT PACK
HUF: HUF PAN, Karta PAN/Aadhaar, Signed HUF Deed/Coparcener Declaration, HUF Cheque & Stamp.
CORPORATE: COI, MOA/AOA, Company PAN, Board Resolution, Shareholding Pattern & UBO Declaration, Authorized Signatory KYC & 2-Year Audited Balance Sheets.`,
  },
  {
    title: "MTF & Collateral Margin Pledge Guide",
    category: "Trading & MTF",
    description: "Step-by-step CDSL TPIN / OTP instructions to pledge delivery shares for up to 4× MTF buying power or F&O collateral.",
    filename: "Labh-Capital-MTF-Pledge-Guide.txt",
    content: `LABH CAPITAL — MTF & COLLATERAL PLEDGE GUIDE
1. Log into MO Riise -> Portfolio -> Margin Pledge
2. Select approved stocks/ETFs/LiquidBees to pledge
3. Approve the CDSL OTP confirmation sent to your registered mobile/email
4. Haircut-adjusted margin unlocks within minutes for NSE F&O or MTF orders.`,
  },
  {
    title: "CDSL Easiest Share Transfer Guide",
    category: "Trading & MTF",
    description: "How to transfer shares off-market from another broker into your Motilal Oswal Demat via CDSL Easiest or Closure-cum-Transfer.",
    filename: "Labh-Capital-Share-Transfer-Guide.txt",
    content: `LABH CAPITAL — BROKER-TO-MOTILAL SHARE TRANSFER
Option A: CDSL Easiest (Online off-market transfer using Trusted Account mapping)
Option B: Closure-cum-Transfer using signed Motilal Oswal CMR + Old Broker Closure Request (Exempt from capital gains tax).`,
  },
  {
    title: "Nomination Form SH-13 & Opt-Out Guide",
    category: "Compliance",
    description: "SEBI-mandated Demat & Trading nomination rules, up to 3 nominees percentage split, and Aadhaar e-Sign steps.",
    filename: "Labh-Capital-Nomination-SH13-Guide.txt",
    content: `LABH CAPITAL — NOMINATION GUIDE (FORM SH-13)
Add up to 3 nominees totaling 100% online via MO Riise / CDSL e-Sign OR submit signed physical SH-13 at ${SITE_CONFIG.office.line1}.`,
  },
  {
    title: "Physical Share Dematerialisation (DRF) Guide",
    category: "Compliance",
    description: "Checklist for converting old paper share certificates into electronic CDSL Demat holdings, including KYC/ISR-1 updates.",
    filename: "Labh-Capital-Physical-DRF-Checklist.txt",
    content: `LABH CAPITAL — PHYSICAL SHARE DEMAT (DRF)
1. Ensure PAN & RTA KYC (Form ISR-1/ISR-2) match exactly
2. Submit Original Share Certificates + Signed DRF (ISIN-wise) to our CG Road desk
3. Demat credit completes within ~15–21 days post RTA verification.`,
  },
  {
    title: "Account Modification & Segment Activation",
    category: "KYC Checklists",
    description: "Modify linked bank account, update mobile/email, or activate F&O, MCX Commodities, and Currency segments cleanly.",
    filename: "Labh-Capital-Modification-Checklist.txt",
    content: `LABH CAPITAL — ACCOUNT MODIFICATION
- Mobile/Email/Nominee: Online Aadhaar e-Sign in MO Riise
- Additional Bank: Cancelled Cheque + Modification Request
- F&O/MCX Activation: Upload 6-month Bank Statement or ITR inside MO Riise Profile.`,
  },
];

const FILTERS = ["All", "KYC Checklists", "NRI & HUF", "Trading & MTF", "Compliance"] as const;

function triggerDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function DownloadsPage() {
  const [downloadedFile, setDownloadedFile] = useState<string | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible =
    filter === "All" ? DOWNLOADABLES : DOWNLOADABLES.filter((d) => d.category === filter);

  const handleDownload = (item: DownloadItem) => {
    triggerDownload(item.filename, item.content);
    setDownloadedFile(item.filename);
    setTimeout(() => {
      setDownloadedFile((cur) => (cur === item.filename ? null : cur));
    }, 2400);
  };

  return (
    <div className="w-full bg-paper-white text-ink">
      <SecondaryHero
        eyebrow="Forms, Guides & KYC Checklists"
        title="Downloads & Documentation."
        description="Download ready checklists for Resident, HUF, NRI, and Corporate Motilal Oswal onboarding, MTF pledging, CDSL share transfers, DRF physical demat, and SH-13 nomination rules."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Downloads" },
        ]}
        aside={
          <div className="flex justify-start lg:justify-end">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => window.print()}
              className="btn-charcoal text-[14px]"
            >
              <Printer className="size-4" />
              <span>Print Active Checklists</span>
            </motion.button>
          </div>
        }
      >
        <div className="flex flex-wrap gap-1.5 bg-paper-white/80 p-1.5 rounded-[20px] sm:rounded-full w-fit">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`relative px-3.5 py-2 rounded-[14px] sm:rounded-full text-[12px] font-medium cursor-pointer transition-colors z-10 ${
                  active ? "text-cloud-card" : "text-body-gray hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="downloads-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-charcoal rounded-[14px] sm:rounded-full -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </SecondaryHero>

      <section className="py-12 lg:py-16 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {visible.map((item) => {
                const isDownloaded = downloadedFile === item.filename;
                return (
                  <SpotlightCloudCard key={item.title} className="h-full">
                    <div className="h-full flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full bg-paper-white text-metric-blue text-[11px] font-semibold">
                            {item.category}
                          </span>
                          <FileText className="size-5 text-ink" />
                        </div>
                        <h2 className="text-[20px] sm:text-[22px] font-semibold text-ink">{item.title}</h2>
                        <p className="text-[14px] text-body-gray leading-relaxed">{item.description}</p>
                      </div>

                      <div className="pt-4 border-t border-black/[0.06] flex flex-wrap gap-3">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => handleDownload(item)}
                          className="btn-charcoal-sm py-2.5 px-5 text-[13px]"
                        >
                          {isDownloaded ? (
                            <>
                              <Check className="size-3.5 text-recovery-green" />
                              <span>Downloaded</span>
                            </>
                          ) : (
                            <>
                              <Download className="size-3.5" />
                              <span>Download Checklist</span>
                            </>
                          )}
                        </motion.button>
                        <a
                          href={SITE_CONFIG.brand.whatsappUrl(
                            `Hello Labh Capital, please send me the official Motilal Oswal PDF form for: ${item.title}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-cloud bg-paper-white py-2.5 px-4 text-[13px]"
                        >
                          <MessageCircle className="size-3.5 text-[#229b00]" />
                          <span>Request Official PDF</span>
                        </a>
                      </div>
                    </div>
                  </SpotlightCloudCard>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <RevealSection className="card-cloud space-y-4">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              CG Road Pre-Verification Tip
            </div>
            <div className="grid sm:grid-cols-3 gap-4 text-xs">
              {[
                "Ensure PAN & Aadhaar spelling and Date of Birth match before starting e-KYC.",
                "For CDSL Demat transfer from another broker, download your existing Client Master Report (CMR).",
                "Our Ahmedabad desk pre-verifies physical HUF, NRI & DRF forms before courier to prevent rejections.",
              ].map((tip) => (
                <div
                  key={tip}
                  className="flex items-start gap-2.5 p-4 rounded-[16px] bg-paper-white text-ink"
                >
                  <CheckCircle2 className="size-4 text-[#229b00] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
