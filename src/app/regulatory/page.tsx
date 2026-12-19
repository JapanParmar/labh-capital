import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/siteConfig";
import { AlertTriangle, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { BlurText, RevealSection, SpotlightCloudCard } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Regulatory Information, SEBI Investor Charter & Grievance Redressal",
  description:
    "SEBI registration disclosures, Authorized Partner details for Motilal Oswal Financial Services Ltd., Investor Charter, Dos & Don'ts, and SCORES/SMART ODR grievance escalation.",
};

export default function RegulatoryPage() {
  const partner = SITE_CONFIG.partners.motilal;

  return (
    <div className="w-full bg-paper-white text-ink">
      <section className="px-3 sm:px-6 pt-4 sm:pt-6">
        <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-5 sm:px-12 py-14 lg:py-20 space-y-4 text-left">
          <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-metric-blue">
            <ShieldCheck className="size-4" />
            <span>Regulatory Compliance &amp; Investor Protection</span>
          </div>
          <h1 className="text-display-bevel">
            <BlurText text="SEBI Details, Investor Charter & Grievance Redressal." className="!justify-start" />
          </h1>
          <p className="text-body-bevel max-w-3xl leading-relaxed">
            Transparency and investor protection are central to our practice. Review our principal partner Motilal Oswal&apos;s SEBI registration credentials, mandated Investor Charter, and escalation matrix.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 px-4 sm:px-6">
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

          {/* Grievance Redressal Matrix */}
          <RevealSection>
            <div id="grievance" className="scroll-mt-28 card-charcoal-elevated p-6 sm:p-10 space-y-6">
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-signal-gold">
                  Investor Grievance Redressal
                </div>
                <h2 className="text-[26px] sm:text-[28px] font-semibold text-paper-white">
                  Escalation Matrix &amp; Official Dispute Portals
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-5 text-xs">
                <div className="p-5 rounded-[16px] bg-white/[0.06] space-y-2">
                  <div className="text-signal-gold font-semibold uppercase tracking-wider">Level 1 · Local Desk</div>
                  <div className="text-base font-semibold text-paper-white">Labh Capital Compliance Desk</div>
                  <p className="text-cloud-card/75 leading-relaxed">
                    Email: {SITE_CONFIG.brand.complianceEmail}
                    <br />
                    Phone: {SITE_CONFIG.brand.phoneDisplay}
                    <br />
                    Office: {SITE_CONFIG.office.line1}, {SITE_CONFIG.office.line2}
                  </p>
                </div>

                <div className="p-5 rounded-[16px] bg-white/[0.06] space-y-2">
                  <div className="text-signal-gold font-semibold uppercase tracking-wider">Level 2 · Principal Broker</div>
                  <div className="text-base font-semibold text-paper-white">Motilal Oswal Financial Services</div>
                  <p className="text-cloud-card/75 leading-relaxed">
                    Escalate directly to Motilal Oswal&apos;s Investor Grievance Cell if unresolved within 3 business days.
                  </p>
                </div>

                <div className="p-5 rounded-[16px] bg-white/[0.06] space-y-3">
                  <div className="text-signal-gold font-semibold uppercase tracking-wider">Level 3 · SEBI &amp; ODR</div>
                  <div className="text-base font-semibold text-paper-white">SCORES &amp; SMART ODR</div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="https://scores.sebi.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cloud py-1.5 px-3 text-[12px]"
                    >
                      SEBI SCORES <ArrowUpRight className="size-3" />
                    </a>
                    <a
                      href="https://smartodr.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-[128px] bg-white/10 text-paper-white font-medium inline-flex items-center gap-1 text-[12px]"
                    >
                      SMART ODR <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
