import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/siteConfig";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and personal data governance practices of Labh Capital.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full py-16 lg:py-22 px-6 bg-paper-white text-ink">
      <div className="max-w-4xl mx-auto card-cloud p-8 sm:p-12 space-y-6 text-left">
        <div className="border-b border-black/[0.08] pb-6">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
            Legal &amp; Data Protection
          </div>
          <h1 className="text-display-bevel mt-2">
            <SplitHeadline as="span" text="Privacy Policy" trigger="load" delay={0.1} />
          </h1>
          <p className="text-xs text-body-gray mt-2">
            Effective Date: December 2026 · Applicable to Labh Capital ({SITE_CONFIG.office.line2})
          </p>
        </div>

        <div className="space-y-5 text-[16px] text-body-gray leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold text-ink">1. Information We Collect</h2>
            <p>
              When you submit a contact request, schedule a portfolio audit, or initiate Demat/Mutual Fund onboarding through Labh Capital, we may collect your name, phone number, email address, investment preferences, and KYC documents strictly required to facilitate onboarding with our SEBI-registered principal partner, Motilal Oswal Financial Services Ltd.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold text-ink">2. Purpose &amp; Lawful Processing</h2>
            <p>
              In accordance with the Digital Personal Data Protection (DPDP) Act and SEBI/AMFI regulatory mandates, your information is processed solely to: (a) respond to advisory inquiries, (b) assist with Demat/Trading/MF/PMS/AIF onboarding and servicing, (c) deliver requested IPO or market updates, and (d) fulfill statutory compliance and grievance redressal duties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold text-ink">3. Data Sharing &amp; Confidentiality</h2>
            <p>
              We do not sell, rent, or trade your personal or financial data to third-party telemarketers. Information is shared only with authorized exchanges (NSE, BSE, MCX, NCDEX), depositories (CDSL, NSDL), KRAs, AMCs, and Motilal Oswal Financial Services Ltd. strictly as necessary to execute your financial transactions or comply with Indian law.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold text-ink">4. Security &amp; Retention</h2>
            <p>
              We maintain strict organizational safeguards for client inquiries and physical documentation submitted at our Ahmedabad branch. Never transmit OTPs, Demat TPINs, or account passwords via email, WhatsApp, or forms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[20px] font-semibold text-ink">5. Contact &amp; Data Requests</h2>
            <p>
              To update, correct, or request deletion of your contact records (subject to statutory retention rules), email{" "}
              <a href={`mailto:${SITE_CONFIG.brand.complianceEmail}`} className="text-metric-blue font-semibold underline">
                {SITE_CONFIG.brand.complianceEmail}
              </a>{" "}
              or call {SITE_CONFIG.brand.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
