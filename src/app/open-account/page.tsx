"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, CheckCircle2, FileText, MessageCircle, PhoneCall, ShieldCheck, Sparkles, UserCheck } from "lucide-react";

const DOC_TABS = {
  Individual: [
    "PAN Card (Mandatory for all SEBI market segments)",
    "Aadhaar Card (Linked to active mobile number for DigiLocker e-KYC)",
    "Cancelled Cheque or 6-Month Bank Statement (IFSC & Account No. visible)",
    "Recent Passport Photograph & Signature on white paper",
    "Last 6 Months Bank Statement / ITR / Form 16 (Required only if activating F&O)",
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
    <div className="w-full">
      {/* Hero & Direct Account Opening Links */}
      <section className="bg-white border-b border-forest/10 py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center text-left">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              Paperless e-KYC Onboarding · ₹0 Opening Fee
            </div>
            <h1 className="text-display text-forest">
              Open your Demat Account <span className="italic text-emerald">in 4 simple steps.</span>
            </h1>
            <p className="text-base text-sage max-w-2xl leading-relaxed">
              Choose your preferred SEBI-registered institutional partner — <strong className="text-forest">Motilal Oswal</strong> or <strong className="text-forest">JM Financial</strong> — and enjoy direct local assistance from Labh Capital&apos;s Ahmedabad team.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_CONFIG.partners.motilal.dematLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-3.5 px-7 text-xs"
              >
                Open Motilal Oswal Demat <ArrowUpRight className="size-4" />
              </a>
              <a
                href={SITE_CONFIG.partners.jm.dematLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary py-3.5 px-7 text-xs"
              >
                Open JM Financial Account <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0b1c15] text-white rounded-3xl p-7 space-y-5 border border-white/10 shadow-xl">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-[#e5c178]">
              Prefer Assisted Onboarding?
            </div>
            <h2 className="font-heading text-xl font-bold text-white">
              We complete your KYC live on call or at our CG Road office.
            </h2>
            <p className="text-xs text-white/75 leading-relaxed">
              Opening an HUF, Corporate, NRI account or transferring shares from an old broker? Message our onboarding desk and we handle every form end-to-end.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.brand.whatsappUrl(
                  "Hello Labh Capital, please help me open a Demat account with guided e-KYC."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold py-2.5 px-5 text-xs flex-1 justify-center"
              >
                <MessageCircle className="size-4" />
                WhatsApp for Assisted KYC
              </a>
              <a
                href={SITE_CONFIG.brand.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-5 py-2.5 text-xs font-heading font-bold uppercase tracking-wider text-white"
              >
                <PhoneCall className="size-3.5" />
                Call Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-16 lg:py-20 border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              Step-by-Step Process
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-forest">
              From PAN entry to <span className="italic text-emerald">live market access.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Verify Mobile & PAN",
                desc: "Click your chosen partner link, verify your mobile number via OTP, and enter your PAN & Date of Birth.",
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
                title: "UCC Activation & Mapping",
                desc: "Receive your Trading + Demat ID within 24–48 hrs and get mapped directly to your Labh Capital Relationship Manager.",
              },
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-3xl border border-forest/10 p-6 shadow-xs space-y-3">
                <div className="size-10 rounded-full bg-emerald text-white font-mono-num font-bold text-xs flex items-center justify-center">
                  {s.step}
                </div>
                <h3 className="font-heading text-lg font-bold text-forest">{s.title}</h3>
                <p className="text-xs text-sage leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 lg:py-20 bg-white border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-start text-left">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              Checklist Before You Start
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-forest">
              Required Documents <span className="italic text-emerald">by Account Type.</span>
            </h2>
            <p className="text-sm text-sage leading-relaxed">
              Keep clear photos or PDFs handy for smooth single-sitting onboarding. Need offline KYC forms? Visit our{" "}
              <Link href="/downloads" className="text-emerald font-semibold underline">
                Downloads &amp; KYC Checklist
              </Link>{" "}
              page.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {(Object.keys(DOC_TABS) as (keyof typeof DOC_TABS)[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setDocType(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-heading font-bold uppercase tracking-wider cursor-pointer transition border ${
                    docType === tab
                      ? "bg-emerald text-white border-emerald"
                      : "bg-canvas text-forest border-forest/15 hover:border-gold"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-canvas/50 rounded-3xl border border-forest/12 p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-emerald">
              <FileText className="size-4" />
              <span>{docType} Account Document Checklist</span>
            </div>
            <ul className="space-y-3">
              {DOC_TABS[docType].map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-forest/8 text-sm text-forest"
                >
                  <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits of Opening Through Us */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              The Partner Advantage
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-forest">
              Benefits of opening your account <span className="italic text-emerald">through Labh Capital.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: UserCheck,
                title: "Dedicated Human RM Support",
                desc: "No ticket queues. Call or WhatsApp your Ahmedabad desk contact for margin pledges, IPO bids, or segment activation.",
              },
              {
                icon: Sparkles,
                title: "Complimentary Portfolio Audit",
                desc: "New clients receive a thorough audit of existing Demat stocks and Mutual Funds to identify laggards and overlap.",
              },
              {
                icon: ShieldCheck,
                title: "Same Direct SEBI Protection",
                desc: "Zero markup on statutory fees and identical CDSL/NSDL custody as opening directly with Motilal Oswal or JM Financial.",
              },
              {
                icon: FileText,
                title: "DIS, Demat & Nomination Help",
                desc: "Hands-on assistance with physical share dematerialisation, nominee updates (SH-13), and account transfer (CDSL Easiest).",
              },
              {
                icon: ArrowUpRight,
                title: "Multi-Asset Continuity",
                desc: "Seamlessly expand from stocks and IPOs into PMS, AIFs, Corporate FDs, and Pre-IPO shares without juggling vendors.",
              },
              {
                icon: MessageCircle,
                title: "Curated Research Briefings",
                desc: "Actionable quarterly sector outlooks, IPO verdicts, and F&O volatility notes delivered concisely without tip spam.",
              },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="bg-white rounded-3xl border border-forest/10 p-6 shadow-xs space-y-3">
                  <div className="size-10 rounded-xl bg-emerald/10 text-emerald flex items-center justify-center">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-forest">{b.title}</h3>
                  <p className="text-xs text-sage leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
