import Link from "next/link";
import { SITE_CONFIG } from "@/data/siteConfig";
import { MapPin, Phone, Mail, ShieldCheck, ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[#0b1c15] text-white border-t border-white/10 mt-auto">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand & Office */}
        <div className="lg:col-span-4 space-y-5">
          <div>
            <div className="font-heading text-xl font-extrabold uppercase tracking-wider text-white">
              Labh Capital
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-[#e5c178] mt-1">
              Authorized Franchise Partner — Motilal Oswal &amp; JM Financial
            </div>
          </div>
          <p className="text-xs text-white/70 leading-relaxed max-w-sm">
            Ahmedabad&apos;s research-driven wealth &amp; broking partner delivering institutional equities, derivatives, IPOs, Mutual Funds, PMS, AIFs, and fixed-income solutions with personal local accountability.
          </p>
          <div className="space-y-2.5 text-xs text-white/80">
            <div className="flex items-start gap-2.5">
              <MapPin className="size-4 text-[#e5c178] shrink-0 mt-0.5" />
              <span>
                {SITE_CONFIG.office.line1}, {SITE_CONFIG.office.line2}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="size-4 text-[#e5c178] shrink-0" />
              <a href={SITE_CONFIG.brand.phoneHref} className="hover:text-[#e5c178] transition">
                {SITE_CONFIG.brand.phoneDisplay}
              </a>
              <span className="text-white/40">|</span>
              <span>{SITE_CONFIG.brand.landlineDisplay}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="size-4 text-[#e5c178] shrink-0" />
              <a href={`mailto:${SITE_CONFIG.brand.email}`} className="hover:text-[#e5c178] transition">
                {SITE_CONFIG.brand.email}
              </a>
            </div>
          </div>
        </div>

        {/* Services Column */}
        <div className="lg:col-span-3 space-y-4">
          <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-[#e5c178]">
            Investment Services
          </div>
          <ul className="space-y-2.5 text-xs text-white/75">
            <li><Link href="/services#equity-demat" className="hover:text-white transition">Equity &amp; Demat Account</Link></li>
            <li><Link href="/services#derivatives-fo" className="hover:text-white transition">Derivatives / F&amp;O / Options</Link></li>
            <li><Link href="/services#mutual-funds-sips" className="hover:text-white transition">Mutual Funds &amp; SIPs</Link></li>
            <li><Link href="/services#ipo-investments" className="hover:text-white transition">IPO Investments (ASBA / UPI)</Link></li>
            <li><Link href="/services#pms" className="hover:text-white transition">Portfolio Management (PMS)</Link></li>
            <li><Link href="/services#aifs" className="hover:text-white transition">Alternative Investment Funds (AIFs)</Link></li>
            <li><Link href="/services#fixed-income-bonds" className="hover:text-white transition">Fixed Income / Bonds / Corp FDs</Link></li>
            <li><Link href="/services#unlisted-pre-ipo" className="hover:text-white transition">Unlisted Shares / Pre-IPO</Link></li>
            <li><Link href="/services#wealth-management" className="hover:text-white transition">Wealth &amp; Financial Planning</Link></li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-[#e5c178]">
            Quick Access
          </div>
          <ul className="space-y-2.5 text-xs text-white/75">
            <li><Link href="/about" className="hover:text-white transition">About Us &amp; Team</Link></li>
            <li><Link href="/ipo-centre" className="hover:text-white transition">IPO Centre</Link></li>
            <li><Link href="/open-account" className="hover:text-white transition">Open Demat Account</Link></li>
            <li><Link href="/pricing" className="hover:text-white transition">Brokerage &amp; Pricing</Link></li>
            <li><Link href="/faqs" className="hover:text-white transition">FAQs</Link></li>
            <li><Link href="/downloads" className="hover:text-white transition">Downloads &amp; KYC Forms</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact &amp; Map</Link></li>
          </ul>
        </div>

        {/* Regulatory & Compliance Column */}
        <div className="lg:col-span-3 space-y-4">
          <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-[#e5c178]">
            Compliance &amp; Investor Charter
          </div>
          <ul className="space-y-2.5 text-xs text-white/75">
            <li><Link href="/regulatory" className="hover:text-white transition">SEBI Details &amp; Investor Charter</Link></li>
            <li><Link href="/regulatory#grievance" className="hover:text-white transition">Grievance Redressal Matrix</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition">Terms &amp; Conditions</Link></li>
          </ul>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#e5c178]">
              <ShieldCheck className="size-4" />
              <span>Official SEBI Portals</span>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px]">
              <a
                href="https://scores.sebi.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              >
                SEBI SCORES <ArrowUpRight className="size-3" />
              </a>
              <a
                href="https://smartodr.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              >
                SMART ODR <ArrowUpRight className="size-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Statutory SEBI Risk Disclosure Bar */}
      <div className="border-t border-white/10 bg-black/25">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-6 space-y-3 text-[11px] text-white/60 leading-relaxed">
          <p>
            <strong className="text-white/85">Statutory Risk Disclosure:</strong> Investments in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, membership of BSE/NSE/MCX, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
          </p>
          <p>
            Labh Capital operates as an Authorized Franchise Partner / Mutual Fund &amp; Wealth Distribution Desk associated with{" "}
            <span className="text-white/80">Motilal Oswal Financial Services Ltd. (SEBI Reg: {SITE_CONFIG.partners.motilal.sebiReg})</span> and{" "}
            <span className="text-white/80">JM Financial Services Ltd. (SEBI Reg: {SITE_CONFIG.partners.jm.sebiReg})</span>.
          </p>
          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[11px] text-white/55">
            <span>© {new Date().getFullYear()} Labh Capital · Ahmedabad, Gujarat</span>
            <span>NSE · BSE · CDSL · NSDL · AMFI Ecosystem</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
