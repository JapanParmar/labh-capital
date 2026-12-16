import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/siteConfig";
import { AlertTriangle, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Regulatory Information, SEBI Investor Charter & Grievance Redressal",
  description:
    "SEBI registration disclosures, Authorized Partner details for Motilal Oswal & JM Financial, Investor Charter, Dos & Don'ts, and SCORES/SMART ODR grievance escalation.",
};

export default function RegulatoryPage() {
  return (
    <div className="w-full">
      <section className="bg-white border-b border-forest/10 py-14 lg:py-18">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-4 text-left">
          <div className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
            <ShieldCheck className="size-4" />
            <span>Regulatory Compliance &amp; Investor Protection</span>
          </div>
          <h1 className="text-display text-forest">
            SEBI Details, Investor Charter &amp; <span className="italic text-emerald">Grievance Redressal.</span>
          </h1>
          <p className="text-base text-sage max-w-3xl leading-relaxed">
            Transparency and investor protection are central to our practice. Review our principal partner SEBI registration credentials, mandated Investor Charter, and escalation matrix.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-18 space-y-10 max-w-[1440px] mx-auto px-6 lg:px-10 text-left">
        {/* Partner Registration Details */}
        <div className="grid md:grid-cols-2 gap-6">
          {[
            SITE_CONFIG.partners.motilal,
            SITE_CONFIG.partners.jm,
          ].map((partner) => (
            <div key={partner.name} className="bg-white rounded-3xl border border-forest/12 p-7 space-y-4 shadow-xs">
              <div className="text-[10px] font-heading font-bold uppercase tracking-widest text-gold">
                Principal Stock Broker &amp; Depository Participant
              </div>
              <h2 className="font-heading text-xl font-bold text-forest">{partner.name}</h2>
              <div className="space-y-2 text-xs font-mono-num">
                <div className="flex justify-between gap-4 py-2 border-b border-forest/8">
                  <span className="text-sage">SEBI Stock Broker Reg:</span>
                  <span className="font-bold text-forest text-right">{partner.sebiReg}</span>
                </div>
                <div className="flex justify-between gap-4 py-2 border-b border-forest/8">
                  <span className="text-sage">SEBI DP Registration:</span>
                  <span className="font-bold text-forest text-right">{partner.dpReg}</span>
                </div>
                <div className="flex justify-between gap-4 py-2">
                  <span className="text-sage">Authorized Partner Code:</span>
                  <span className="font-bold text-emerald text-right">{partner.apCode}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SEBI Investor Charter */}
        <div className="bg-white rounded-3xl border border-forest/12 p-7 sm:p-10 space-y-8 shadow-xs">
          <div className="space-y-2">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              SEBI Mandated Disclosure
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest">
              Investor Charter — Stock Brokers &amp; Depository Participants
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 text-sm text-sage leading-relaxed">
            <div className="space-y-4">
              <h3 className="font-heading text-base font-bold text-forest">Vision &amp; Mission</h3>
              <p>
                <strong className="text-forest">Vision:</strong> To follow highest standards of ethics and compliances while facilitating the trading by clients in securities in a fair and transparent manner, so as to contribute to the creation of wealth for investors.
              </p>
              <p>
                <strong className="text-forest">Mission:</strong> To provide high-quality and dependable services through innovation, capacity enhancement, and use of technology, while ensuring investor protection through timely disclosures and grievance resolution.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-heading text-base font-bold text-forest">Key Rights of Investors</h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {[
                  "Receive fair, equitable treatment and prompt execution as per client instructions.",
                  "Receive Contract Notes within 24 hours and Margin/Holding Statements at stipulated intervals.",
                  "Receive direct SMS/Email alerts from NSE, BSE, CDSL & NSDL for trades and Demat debits/credits.",
                  "Access transparent brokerage schedules and escalate unresolved disputes via SEBI SCORES & SMART ODR.",
                ].map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-forest">
                    <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Dos and Don'ts */}
          <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-forest/10">
            <div className="p-6 rounded-2xl bg-emerald/5 border border-emerald/20 space-y-3">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-emerald">
                Investor Dos
              </h3>
              <ul className="space-y-2 text-xs text-forest">
                <li>• Always keep your mobile number and email ID updated with your broker &amp; DP.</li>
                <li>• Transfer funds strictly to official Exchange/Clearing Member bank accounts — never to personal accounts.</li>
                <li>• Verify Contract Notes, Margin Statements, and CDSL/NSDL CAS regularly.</li>
                <li>• Complete Nominee details (SH-13) and enable 2FA on all trading apps.</li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 space-y-3">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-rose-800 flex items-center gap-2">
                <AlertTriangle className="size-4" />
                Investor Don&apos;ts
              </h3>
              <ul className="space-y-2 text-xs text-rose-950">
                <li>• Never share your Trading password, Demat PIN, TPIN, or OTP with anyone including staff.</li>
                <li>• Do not fall for &ldquo;assured/guaranteed return&rdquo; schemes or unsolicited WhatsApp/Telegram stock tips.</li>
                <li>• Do not deal with unregistered intermediaries or transfer cash/securities outside official rails.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Grievance Redressal Matrix */}
        <div id="grievance" className="scroll-mt-28 bg-[#0b1c15] text-white rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="space-y-2">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-[#e5c178]">
              Investor Grievance Redressal
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              Escalation Matrix &amp; Official Dispute Portals
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5 text-xs">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="text-[#e5c178] font-bold uppercase tracking-wider">Level 1 · Local Desk</div>
              <div className="font-heading text-base font-bold text-white">Labh Capital Compliance Desk</div>
              <p className="text-white/75 leading-relaxed">
                Email: {SITE_CONFIG.brand.complianceEmail}
                <br />
                Phone: {SITE_CONFIG.brand.phoneDisplay}
                <br />
                Office: {SITE_CONFIG.office.line1}, Ahmedabad
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="text-[#e5c178] font-bold uppercase tracking-wider">Level 2 · Principal Broker</div>
              <div className="font-heading text-base font-bold text-white">Motilal Oswal / JM Financial</div>
              <p className="text-white/75 leading-relaxed">
                Escalate directly to the Principal Member&apos;s Investor Grievance Cell if unresolved within 3 business days.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="text-[#e5c178] font-bold uppercase tracking-wider">Level 3 · SEBI &amp; ODR</div>
              <div className="font-heading text-base font-bold text-white">SCORES &amp; SMART ODR</div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://scores.sebi.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-forest font-bold"
                >
                  SEBI SCORES <ArrowUpRight className="size-3" />
                </a>
                <a
                  href="https://smartodr.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#b89047] text-forest font-bold"
                >
                  SMART ODR <ArrowUpRight className="size-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
