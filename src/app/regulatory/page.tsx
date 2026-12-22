import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/siteConfig";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { RevealSection, SpotlightCloudCard } from "@/components/motion/MotionPrimitives";
import { SecondaryHero } from "@/components/motion/SecondaryHero";
import { MagneticPill } from "@/components/motion/MagneticPill";
import { InteractiveTimelineList } from "@/components/motion/AdvancedMotion";

export const metadata: Metadata = {
  title: "Regulatory Information, SEBI Investor Charter & Grievance Redressal",
  description:
    "SEBI registration disclosures, Authorized Partner details for Motilal Oswal Financial Services Ltd., Investor Charter, Dos & Don'ts, and SCORES/SMART ODR grievance escalation.",
};

const ESCALATION_STEPS = [
  {
    step: "LEVEL 01 · LOCAL DESK",
    title: "Labh Capital Compliance Desk",
    detail: `Reach ${SITE_CONFIG.brand.complianceEmail} or ${SITE_CONFIG.brand.phoneDisplay} at ${SITE_CONFIG.office.line1}, ${SITE_CONFIG.office.line2} for prompt execution or billing resolution.`,
    tag: "24 Hr Target",
  },
  {
    step: "LEVEL 02 · PRINCIPAL BROKER",
    title: "Motilal Oswal Investor Grievance Cell",
    detail: "If unresolved within 3 business days, escalate directly to Motilal Oswal Financial Services Ltd.'s designated Compliance Officer & Grievance Cell.",
    tag: "SEBI Audited",
  },
  {
    step: "LEVEL 03 · REGULATOR & ODR",
    title: "SEBI SCORES & SMART ODR Portal",
    detail: "For formal regulatory mediation, lodge grievances online on SEBI SCORES (scores.sebi.gov.in) or initiate online arbitration on SMART ODR (smartodr.in).",
    tag: "Final Escalation",
  },
];

export default function RegulatoryPage() {
  const partner = SITE_CONFIG.partners.motilal;

  return (
    <div className="w-full bg-paper-white text-ink">
      <SecondaryHero
        eyebrow="Regulatory Compliance & Investor Protection"
        title="SEBI Details, Investor Charter & Grievance Redressal."
        description="Transparency and investor protection are central to our practice. Review our principal partner Motilal Oswal's SEBI registration credentials, mandated Investor Charter, and 3-tier escalation matrix."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Regulatory & Investor Charter" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <MagneticPill href="https://scores.sebi.gov.in/" external variant="charcoal" cursorLabel="SEBI SCORES" showSwapArrow>
            SEBI SCORES Portal
          </MagneticPill>
          <MagneticPill href="https://smartodr.in/" external variant="cloud" cursorLabel="SMART ODR" showSwapArrow className="bg-paper-white/85">
            SMART ODR Portal
          </MagneticPill>
        </div>
      </SecondaryHero>

      <section className="py-12 lg:py-16 px-4 sm:px-6">
        <div className="space-y-8 max-w-[1120px] mx-auto text-left">
          {/* Principal Partner Registration Card */}
          <RevealSection>
            <SpotlightCloudCard className="p-6 sm:p-9">
              <div className="space-y-4">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
                  Principal Stock Broker, Depository Participant &amp; Research House
                </div>
                <h2 className="text-card-bevel text-[26px] sm:text-[28px]">{partner.name}</h2>
                <div className="grid sm:grid-cols-2 gap-4 text-xs font-mono-num pt-2">
                  <div className="p-4 rounded-[16px] bg-paper-white flex flex-col gap-1">
                    <span className="text-body-gray">SEBI Stock Broker Reg:</span>
                    <span className="font-semibold text-ink">{partner.sebiReg}</span>
                  </div>
                  <div className="p-4 rounded-[16px] bg-paper-white flex flex-col gap-1">
                    <span className="text-body-gray">SEBI DP Registration:</span>
                    <span className="font-semibold text-ink">{partner.dpReg}</span>
                  </div>
                  <div className="p-4 rounded-[16px] bg-paper-white flex flex-col gap-1">
                    <span className="text-body-gray">SEBI Research Analyst:</span>
                    <span className="font-semibold text-ink">{partner.researchReg}</span>
                  </div>
                  <div className="p-4 rounded-[16px] bg-paper-white flex flex-col gap-1">
                    <span className="text-body-gray">Authorized Partner Code:</span>
                    <span className="font-semibold text-[#229b00]">{partner.apCode}</span>
                  </div>
                </div>
              </div>
            </SpotlightCloudCard>
          </RevealSection>

          {/* SEBI Investor Charter */}
          <RevealSection className="card-cloud p-6 sm:p-10 space-y-8">
            <div className="space-y-2">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
                SEBI Mandated Disclosure
              </div>
              <h2 className="text-card-bevel text-[26px] sm:text-[34px]">
                Investor Charter — Stock Brokers &amp; Depository Participants
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 text-[15px] text-body-gray leading-relaxed">
              <div className="space-y-4">
                <h3 className="text-[18px] font-semibold text-ink">Vision &amp; Mission</h3>
                <p>
                  <strong className="text-ink">Vision:</strong> To follow highest standards of ethics and compliances while facilitating the trading by clients in securities in a fair and transparent manner, so as to contribute to the creation of wealth for investors.
                </p>
                <p>
                  <strong className="text-ink">Mission:</strong> To provide high-quality and dependable services through innovation, capacity enhancement, and use of technology, while ensuring investor protection through timely disclosures and grievance resolution.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-[18px] font-semibold text-ink">Key Rights of Investors</h3>
                <ul className="space-y-2.5 text-[14px]">
                  {[
                    "Receive fair, equitable treatment and prompt execution as per client instructions.",
                    "Receive Contract Notes within 24 hours and Margin/Holding Statements at stipulated intervals.",
                    "Receive direct SMS/Email alerts from NSE, BSE, CDSL & NSDL for trades and Demat debits/credits.",
                    "Access transparent brokerage schedules and escalate unresolved disputes via SEBI SCORES & SMART ODR.",
                  ].map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-ink">
                      <CheckCircle2 className="size-4 text-[#229b00] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Dos and Don'ts */}
            <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-black/[0.06]">
              <div className="p-6 rounded-[20px] bg-paper-white space-y-3">
                <h3 className="text-[15px] font-semibold text-[#229b00] uppercase tracking-wider">
                  Investor Dos
                </h3>
                <ul className="space-y-2 text-[13px] text-ink leading-relaxed">
                  <li>• Always keep your mobile number and email ID updated with your broker &amp; DP.</li>
                  <li>• Transfer funds strictly to official Motilal Oswal / Exchange Clearing Member accounts — never to personal accounts.</li>
                  <li>• Verify Contract Notes, Margin Statements, and CDSL/NSDL CAS regularly.</li>
                  <li>• Complete Nominee details (SH-13) and enable 2FA on MO Riise &amp; MO Trader.</li>
                </ul>
              </div>

              <div className="p-6 rounded-[20px] bg-paper-white space-y-3">
                <h3 className="text-[15px] font-semibold text-[#d4573b] uppercase tracking-wider flex items-center gap-2">
                  <AlertTriangle className="size-4" />
                  <span>Investor Don&apos;ts</span>
                </h3>
                <ul className="space-y-2 text-[13px] text-ink leading-relaxed">
                  <li>• Never share your Trading password, Demat PIN, TPIN, or OTP with anyone including staff.</li>
                  <li>• Do not fall for &ldquo;assured/guaranteed return&rdquo; schemes or unsolicited WhatsApp/Telegram stock tips.</li>
                  <li>• Do not deal with unregistered intermediaries or transfer cash/securities outside official rails.</li>
                </ul>
              </div>
            </div>
          </RevealSection>

          {/* Animated 3-Tier Grievance Escalation Matrix */}
          <div id="grievance" className="scroll-mt-28 grid lg:grid-cols-12 gap-8 items-start pt-4">
            <RevealSection className="lg:col-span-5 space-y-3">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
                Investor Grievance Redressal
              </div>
              <h2 className="text-card-bevel">Three-tier dispute escalation matrix.</h2>
              <p className="text-[15px] text-body-gray leading-relaxed">
                Every billing, trade, or KYC concern follows an auditable escalation path from our CG Road desk directly to SEBI SCORES.
              </p>
            </RevealSection>
            <div className="lg:col-span-7">
              <InteractiveTimelineList steps={ESCALATION_STEPS} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
