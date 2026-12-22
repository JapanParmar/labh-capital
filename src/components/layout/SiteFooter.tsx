import Link from "next/link";
import { SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight } from "lucide-react";

/**
 * Paper White (#ffffff) Footer — spacious open whitespace, Ink link groups,
 * mobile-safe bottom padding for FloatingActions, and env-driven contact/address.
 */
export function SiteFooter() {
  return (
    <footer className="bg-paper-white text-ink border-t border-black/[0.08] mt-auto">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-6 pt-16 pb-24 sm:py-24 lg:py-32 space-y-12 sm:space-y-16 text-left">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Labh Capital Logo"
                className="size-10 rounded-full object-contain shrink-0"
              />
              <span className="text-[22px] font-semibold tracking-[-0.02em] text-ink">
                Labh Capital
              </span>
            </Link>
            <p className="text-[15px] text-body-gray leading-relaxed max-w-sm">
              Authorized Franchise Partner of Motilal Oswal Financial Services Ltd. Delivering institutional equities, F&amp;O, commodities, MTF, IPOs, Mutual Funds, PMS, AIFs &amp; Fixed Income.
            </p>
            <div className="space-y-1.5 text-[14px] text-body-gray pt-2">
              <div className="text-ink font-medium">
                {SITE_CONFIG.office.line1}, {SITE_CONFIG.office.line2}
              </div>
              <div>
                <a href={SITE_CONFIG.brand.phoneHref} className="text-ink hover:underline font-mono-num">
                  {SITE_CONFIG.brand.phoneDisplay}
                </a>{" "}
                <span>· {SITE_CONFIG.brand.landlineDisplay}</span>
              </div>
              <div>
                <a href={`mailto:${SITE_CONFIG.brand.email}`} className="text-ink hover:underline">
                  {SITE_CONFIG.brand.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="text-[13px] font-semibold text-body-gray uppercase tracking-wider">
              Motilal Oswal Suite
            </div>
            <ul className="space-y-3 sm:space-y-4 text-[16px] sm:text-[17px] leading-[1.4] font-medium text-ink">
              <li><Link href="/services/equity-demat" className="hover:text-body-gray transition">Equity &amp; Demat</Link></li>
              <li><Link href="/services/derivatives-fo" className="hover:text-body-gray transition">F&amp;O &amp; Commodities</Link></li>
              <li><Link href="/services/margin-trading-mtf" className="hover:text-body-gray transition">Margin Trading (MTF)</Link></li>
              <li><Link href="/services/mutual-funds-sips" className="hover:text-body-gray transition">Mutual Funds &amp; SIPs</Link></li>
              <li><Link href="/services/ipo-investments" className="hover:text-body-gray transition">IPO Investments</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="text-[13px] font-semibold text-body-gray uppercase tracking-wider">
              Wealth &amp; Portal
            </div>
            <ul className="space-y-3 sm:space-y-4 text-[16px] sm:text-[17px] leading-[1.4] font-medium text-ink">
              <li><Link href="/services/pms" className="hover:text-body-gray transition">PMS Mandates</Link></li>
              <li><Link href="/services/aifs" className="hover:text-body-gray transition">AIFs (Cat II &amp; III)</Link></li>
              <li><Link href="/services/fixed-income-bonds" className="hover:text-body-gray transition">Bonds &amp; FDs</Link></li>
              <li><Link href="/services/global-insurance-wealth" className="hover:text-body-gray transition">Global &amp; Wealth</Link></li>
              <li><Link href="/about" className="hover:text-body-gray transition">About Desk</Link></li>
              <li><Link href="/pricing" className="hover:text-body-gray transition">Pricing</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="text-[13px] font-semibold text-body-gray uppercase tracking-wider">
              Compliance &amp; Support
            </div>
            <ul className="space-y-3 sm:space-y-4 text-[16px] sm:text-[17px] leading-[1.4] font-medium text-ink">
              <li><Link href="/open-account" className="hover:text-body-gray transition">Open Demat Account</Link></li>
              <li><Link href="/regulatory" className="hover:text-body-gray transition">SEBI Investor Charter</Link></li>
              <li><Link href="/downloads" className="hover:text-body-gray transition">KYC Downloads</Link></li>
              <li><Link href="/faqs" className="hover:text-body-gray transition">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-body-gray transition">Contact &amp; Map</Link></li>
            </ul>
          </div>
        </div>

        {/* Statutory Disclosures */}
        <div className="pt-8 sm:pt-10 border-t border-black/[0.08] space-y-3 text-[12px] leading-[1.5] text-body-gray">
          <p>
            <strong className="text-ink font-semibold">Statutory Risk Disclosure:</strong> Investments in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, membership of BSE/NSE/MCX/NCDEX, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
          </p>
          <p>
            Labh Capital operates as an Authorized Franchise Partner / Mutual Fund &amp; Wealth Distribution Desk associated with{" "}
            <span className="text-ink font-medium">
              Motilal Oswal Financial Services Ltd. (SEBI Reg: {SITE_CONFIG.partners.motilal.sebiReg} · DP: {SITE_CONFIG.partners.motilal.dpReg})
            </span>.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} Labh Capital · {SITE_CONFIG.office.line2} · NSE · BSE · MCX · NCDEX · CDSL · NSDL · AMFI</span>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy-policy" className="hover:text-ink">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-ink">Terms</Link>
              <a
                href="https://scores.sebi.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink font-medium hover:underline"
              >
                SEBI SCORES <ArrowUpRight className="size-3" />
              </a>
              <a
                href="https://smartodr.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink font-medium hover:underline"
              >
                SMART ODR <ArrowUpRight className="size-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
