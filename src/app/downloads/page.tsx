"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/siteConfig";
import { Check, CheckCircle2, Download, FileText, MessageCircle, Printer } from "lucide-react";
import {
  BlurText,
  RevealSection,
  SpotlightCloudCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

interface DownloadItem {
  title: string;
  category: string;
  description: string;
  filename: string;
  content: string;
}

const DOWNLOADABLES: DownloadItem[] = [
  {
    title: "Individual & HUF KYC Document Checklist",
    category: "KYC Checklist",
    description: "Complete checklist of PAN, Aadhaar, Bank Proof, Income Proof (for F&O / MCX), and HUF declaration requirements.",
    filename: "Labh-Capital-KYC-Checklist.txt",
    content: `LABH CAPITAL — INDIVIDUAL & HUF KYC CHECKLIST
Authorized Franchise Partner: Motilal Oswal Financial Services Ltd.
Office: ${SITE_CONFIG.office.line1}, ${SITE_CONFIG.office.line2}
Support: ${SITE_CONFIG.brand.phoneDisplay} | ${SITE_CONFIG.brand.email}

[1] RESIDENT INDIVIDUAL DEMAT & TRADING
- PAN Card (self-attested / DigiLocker)
- Aadhaar Card (linked to active mobile for OTP & e-Sign)
- Cancelled Cheque (with pre-printed name) OR latest 6-month Bank Statement
- Passport-size colour photograph & signature on plain white paper
- Income Proof (ONLY required for F&O / MCX / Currency activation):
  * Last 6 months Bank Statement (>Rs 10,000 balance) OR
  * Latest ITR Acknowledgement OR Form 16 / Salary Slip (last 3 months)

[2] HUF ACCOUNT ADDITIONS
- HUF PAN Card & Karta's Individual PAN + Aadhaar
- Signed HUF Declaration / Deed listing all coparceners
- HUF Bank Cancelled Cheque + HUF Rubber Stamp
`,
  },
  {
    title: "NRI (PIS & Non-PIS) Onboarding Checklist",
    category: "NRI Forms",
    description: "Required FEMA, PIS bank permission, NRE/NRO, FATCA, and notarized/attested overseas KYC documents.",
    filename: "Labh-Capital-NRI-KYC-Checklist.txt",
    content: `LABH CAPITAL — NRI DEMAT & TRADING CHECKLIST (MOTILAL OSWAL)
1. PAN Card Copy
2. Valid Passport (Front, Back & valid Visa / OCI / PIO pages)
3. Overseas Address Proof (Utility Bill / Bank Statement / Driving License <= 3 months old)
4. Indian Address Proof (Aadhaar / Passport / Bank Statement)
5. NRE / NRO Bank Account Proof + PIS Permission Letter from designated bank (for Repatriable Equity)
6. FATCA & CRS Self-Certification Form
7. Attestation: Documents attested by Indian Embassy / Consulate / Notary Public / Scheduled Bank Manager (if offline).
`,
  },
  {
    title: "Nomination Addition / Opt-Out Guide (Form SH-13)",
    category: "Compliance Form",
    description: "SEBI-mandated Demat & Trading nomination rules, Aadhaar e-Sign steps, and physical Form SH-13 summary.",
    filename: "Labh-Capital-Nomination-Guide.txt",
    content: `LABH CAPITAL — NOMINATION GUIDE (SEBI MANDATE)
Why Nominate? Avoids transmission delays and legal succession hurdles for your family.
Up to 3 nominees can be added with percentage allocation totaling 100%.

Digital Update:
- Log into MO Riise / MO Investor or CDSL Easiest
- Enter Nominee Name, Relationship, DOB (Guardian details if minor), PAN/Aadhaar
- Complete Aadhaar OTP e-Sign

Offline Form SH-13:
- Submit signed Form SH-13 + Nominee ID proof to our ${SITE_CONFIG.office.line1} desk.
`,
  },
  {
    title: "Account Modification & Segment Activation Checklist",
    category: "Account Servicing",
    description: "Steps to update mobile/email, add secondary bank account, activate F&O/MCX/MTF, or transfer an existing Demat.",
    filename: "Labh-Capital-Modification-Checklist.txt",
    content: `LABH CAPITAL — ACCOUNT MODIFICATION & SEGMENT ACTIVATION
- Mobile / Email Update: Aadhaar OTP verification + Modification Form
- Bank Account Addition: New Cancelled Cheque / Passbook copy + Primary/Secondary marking
- F&O / MCX / Currency Activation: 6-Month Bank Statement / ITR / Demat Holding Statement (>Rs 10,000)
- CDSL Share Transfer (Closure-cum-Transfer): Signed CMR copy of target Demat + DIS / Easiest setup.
`,
  },
];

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

  const handleDownload = (item: DownloadItem) => {
    triggerDownload(item.filename, item.content);
    setDownloadedFile(item.filename);
    setTimeout(() => {
      setDownloadedFile((cur) => (cur === item.filename ? null : cur));
    }, 2400);
  };

  return (
    <div className="w-full bg-paper-white text-ink">
      <section className="px-3 sm:px-6 pt-4 sm:pt-6">
        <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-5 sm:px-12 py-14 lg:py-20 flex flex-wrap items-end justify-between gap-6 text-left">
          <div className="space-y-4 max-w-2xl">
            <div className="text-[13px] font-semibold text-metric-blue">
              Forms &amp; KYC Checklists
            </div>
            <h1 className="text-display-bevel">
              <BlurText text="Downloads & Documentation." className="!justify-start" />
            </h1>
            <p className="text-body-bevel leading-relaxed">
              Download ready checklists for Resident, HUF, NRI, and Corporate Motilal Oswal onboarding, nomination rules, and account modification requests.
            </p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => window.print()}
            className="btn-cloud bg-paper-white/85 text-[14px]"
          >
            <Printer className="size-4" />
            <span>Print Checklists</span>
          </motion.button>
        </div>
      </section>

      <section className="py-14 lg:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-8 text-left">
          <StaggerGrid className="grid md:grid-cols-2 gap-6">
            {DOWNLOADABLES.map((item) => {
              const isDownloaded = downloadedFile === item.filename;
              return (
                <StaggerItem key={item.title}>
                  <SpotlightCloudCard className="h-full">
                    <div className="h-full flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full bg-paper-white text-metric-blue text-[11px] font-semibold">
                            {item.category}
                          </span>
                          <FileText className="size-5 text-ink" />
                        </div>
                        <h2 className="text-[22px] font-semibold text-ink">{item.title}</h2>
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
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <RevealSection className="card-cloud space-y-4">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              Quick Physical Share Dematerialisation &amp; KYC Tip
            </div>
            <div className="grid sm:grid-cols-3 gap-4 text-xs">
              {[
                "Keep your PAN & Aadhaar names and DOB matching before starting e-KYC.",
                "For Demat transfer from another broker, keep your Client Master Report (CMR) ready.",
                "Our Ahmedabad desk pre-verifies physical HUF, NRI & DRF forms before submission to prevent rejection.",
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
