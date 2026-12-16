import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use, advisory disclaimers, and jurisdiction for Labh Capital.",
};

export default function TermsPage() {
  return (
    <div className="w-full py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-6 bg-white rounded-3xl border border-forest/12 p-8 sm:p-12 shadow-xs space-y-6 text-left">
        <div className="border-b border-forest/10 pb-6">
          <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
            Legal Disclosures
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-forest mt-2">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-sage mt-2">
            Effective Date: December 2026 · Jurisdiction: Ahmedabad, Gujarat, India
          </p>
        </div>

        <div className="space-y-5 text-sm text-sage leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-forest">1. Scope of Platform &amp; Role</h2>
            <p>
              Labh Capital operates as an Authorized Franchise Partner / Distribution Desk associated with{" "}
              <strong className="text-forest">Motilal Oswal Financial Services Ltd.</strong> and{" "}
              <strong className="text-forest">JM Financial Services Ltd.</strong> Information, calculators, IPO summaries, and market tickers displayed on this website are for educational and client-service purposes only and do not constitute an offer or solicitation to buy or sell any security without independent suitability assessment.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-forest">2. Market Risk &amp; No Assured Returns</h2>
            <p>
              Investments in equities, F&amp;O derivatives, mutual funds, PMS, AIFs, bonds, and unlisted/pre-IPO securities are subject to market, liquidity, and credit risks. Past performance is not indicative of future returns. Neither Labh Capital nor its principal partners promise or guarantee fixed or assured profits on market-linked instruments.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-forest">3. Indicative Data &amp; Calculators</h2>
            <p>
              Market ticker figures, brokerage estimators, SIP compounding charts, and indicative Grey Market Premium (GMP) references are illustrative or delayed indicators. Always confirm final order prices, margins, brokerage tariffs, and statutory levies inside your official exchange-connected Motilal Oswal or JM Financial terminal and contract notes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-forest">4. Payments &amp; Account Custody</h2>
            <p>
              Clients must transfer funds strictly via official payment gateways, UPI handles, or NEFT/RTGS directly into the designated client pool bank accounts of Motilal Oswal Financial Services Ltd. or JM Financial Services Ltd. Labh Capital never accepts cash or personal-account transfers for trading or investments.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-forest">5. Governing Law</h2>
            <p>
              These terms are governed by the laws of India and applicable SEBI, NSE, BSE, CDSL, NSDL, and AMFI regulations, subject to exclusive jurisdiction of the courts in Ahmedabad, Gujarat. Questions may be directed to{" "}
              <a href={`mailto:${SITE_CONFIG.brand.email}`} className="text-emerald font-semibold underline">
                {SITE_CONFIG.brand.email}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
