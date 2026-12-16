"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  Coins,
  Compass,
  Landmark,
  Layers,
  MessageCircle,
  PhoneCall,
  Quote,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { SERVICES_DATA, SITE_CONFIG, TESTIMONIALS } from "@/data/siteConfig";
import { IpoShowcase } from "@/components/labh/IpoShowcase";
import { WealthLabTabs } from "@/components/labh/WealthLabTabs";
import { Transformations } from "@/components/labh/Transformations";
import { AdvisorForm } from "@/components/labh/AdvisorForm";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "equity-demat": TrendingUp,
  "derivatives-fo": BarChart3,
  "mutual-funds-sips": Coins,
  "ipo-investments": Sparkles,
  pms: Briefcase,
  aifs: Layers,
  "fixed-income-bonds": Landmark,
  "unlisted-pre-ipo": Building2,
  "wealth-management": Compass,
};

export default function HomePage() {
  return (
    <div className="w-full">
      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative border-b border-forest/10 overflow-hidden bg-gradient-to-b from-white via-canvas to-canvas">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-14 lg:py-22 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald/10 border border-emerald/20 text-emerald text-[11px] font-heading font-bold uppercase tracking-wider">
              <ShieldCheck className="size-3.5" />
              <span>Authorized Franchise Partner: Motilal Oswal &amp; JM Financial</span>
            </div>

            <h1 className="text-display text-forest tracking-tight">
              Institutional Research. <br />
              <span className="italic text-emerald">Personal Execution.</span>
            </h1>

            <p className="text-base sm:text-lg text-sage max-w-2xl leading-relaxed">
              Open your Demat &amp; Trading account with India&apos;s premier full-service research houses through{" "}
              <strong className="text-forest">Labh Capital, Ahmedabad</strong>. One unified desk for Equities, F&amp;O, IPOs, Mutual Funds, PMS, AIFs, Bonds, and Pre-IPO Wealth.
            </p>

            {/* Dual Primary CTAs + Quick Call/WhatsApp Strip */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link href="/open-account" className="btn-primary py-3.5 px-7 text-xs sm:text-sm">
                <span>Open Demat Account</span>
                <ArrowUpRight className="size-4" />
              </Link>
              <a href="#talk-to-advisor" className="btn-secondary py-3.5 px-7 text-xs sm:text-sm">
                <MessageCircle className="size-4 text-emerald" />
                <span>Talk to an Advisor</span>
              </a>
            </div>

            {/* Direct Advisor Quick Channels */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-sage">
              <a
                href={SITE_CONFIG.brand.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-forest hover:text-emerald transition"
              >
                <MessageCircle className="size-3.5 text-emerald" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href={SITE_CONFIG.brand.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-forest hover:text-emerald transition"
              >
                <PhoneCall className="size-3.5 text-emerald" />
                <span>Call {SITE_CONFIG.brand.phoneDisplay}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 font-semibold text-forest hover:text-emerald transition"
              >
                <span>Visit CG Road, Ahmedabad Office →</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Hero Institutional Partner & Account Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#0b1c15] text-white rounded-3xl p-7 sm:p-8 border border-white/10 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="text-[10px] font-heading font-bold uppercase tracking-widest text-[#e5c178]">
                    Dual Institutional Rails
                  </div>
                  <div className="font-heading text-lg font-bold text-white mt-0.5">
                    Start Investing in 10 Minutes
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald/30 border border-emerald-400/30 text-emerald-300 text-[10px] font-mono-num font-bold uppercase">
                  ₹0 Account Fee
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                    Partner Rail 01
                  </div>
                  <div className="font-heading font-bold text-sm text-white mt-1">
                    Motilal Oswal
                  </div>
                  <div className="text-[11px] text-[#e5c178] mt-1">MO Investor · Research 360</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                    Partner Rail 02
                  </div>
                  <div className="font-heading font-bold text-sm text-white mt-1">
                    JM Financial
                  </div>
                  <div className="text-[11px] text-[#e5c178] mt-1">BlinkTrade · PMS &amp; AIF</div>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs text-white/85">
                {[
                  "Paperless Aadhaar DigiLocker e-KYC & instant UCC activation",
                  "₹0 Brokerage on IPO applications & Mutual Fund SIPs",
                  "Flat ₹20/lot Options & competitive Equity Delivery slabs",
                  "Dedicated local Relationship Manager at Astra House, CG Road",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <a
                  href={SITE_CONFIG.partners.motilal.dematLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold py-3 px-4 text-[11px] justify-center"
                >
                  Motilal Demat <ArrowUpRight className="size-3.5" />
                </a>
                <Link
                  href="/open-account"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white py-3 px-4 text-[11px] font-heading font-bold uppercase tracking-wider transition"
                >
                  Guided e-KYC <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Metrics Strip */}
        <div className="border-t border-forest/10 bg-white/80">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            {[
              { k: "Partner Ecosystem", v: "Motilal Oswal & JM Financial", sub: "SEBI-Registered Clearing & DP" },
              { k: "Account Opening", v: "₹0 Instant e-KYC", sub: "100% Digital Aadhaar Verification" },
              { k: "Research Coverage", v: "250+ Indian Equities", sub: "Fundamental + Technical + F&O" },
              { k: "Local Advisory Desk", v: "CG Road, Ahmedabad", sub: "Direct In-Person & WhatsApp Support" },
            ].map((stat) => (
              <div key={stat.k} className="space-y-0.5">
                <div className="text-[10px] font-heading font-bold uppercase tracking-widest text-gold">
                  {stat.k}
                </div>
                <div className="font-heading text-base sm:text-lg font-extrabold text-forest">
                  {stat.v}
                </div>
                <div className="text-[11px] text-sage">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 2. QUICK SERVICE CARDS (ALL 9 CORE SERVICES) ─── */}
      <section className="py-18 lg:py-22 border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl text-left">
              <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
                Complete Financial Suite
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-forest leading-tight">
                Nine asset desks under <span className="italic text-emerald">one accountable roof.</span>
              </h2>
            </div>
            <Link href="/services" className="btn-secondary text-xs">
              Explore All Services <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_DATA.map((service) => {
              const Icon = SERVICE_ICONS[service.slug] || TrendingUp;
              return (
                <Link
                  key={service.slug}
                  href={`/services#${service.slug}`}
                  className="card-editorial group flex flex-col justify-between gap-4 text-left"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="size-11 rounded-2xl bg-emerald/10 text-emerald flex items-center justify-center group-hover:bg-emerald group-hover:text-white transition">
                        <Icon className="size-5" />
                      </div>
                      <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-gold bg-gold/10 px-2.5 py-1 rounded-full">
                        {service.category}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-forest group-hover:text-emerald transition">
                      {service.title}
                    </h3>
                    <p className="text-xs text-sage leading-relaxed line-clamp-3">
                      {service.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-forest/8 flex items-center justify-between text-[11px] font-heading font-bold uppercase tracking-wider text-emerald">
                    <span>{service.partnerRail}</span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
                      Details <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 3. NEW & UPCOMING IPOS SPOTLIGHT ─── */}
      <section className="py-18 lg:py-22 bg-white border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl text-left">
              <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
                Primary Market Tracker
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-forest leading-tight">
                New, Upcoming &amp; <span className="italic text-emerald">Closed IPOs.</span>
              </h2>
              <p className="text-sm text-sage">
                Apply seamlessly via UPI/ASBA with ₹0 brokerage and inspect fundamental desk notes before bidding.
              </p>
            </div>
            <Link href="/ipo-centre" className="btn-primary text-xs">
              Open Full IPO Centre <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <IpoShowcase compact />
        </div>
      </section>

      {/* ─── 4. WHY CHOOSE US (DUAL FRANCHISE + LOCAL DESK) ─── */}
      <section className="py-18 lg:py-22 border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              Why Choose Labh Capital
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-forest leading-tight">
              Big-broker technology, <br />
              <span className="italic text-emerald">local human accountability.</span>
            </h2>
            <p className="text-sm sm:text-base text-sage leading-relaxed">
              Discount apps leave you alone with chatbots when your Demat KYC stalls, an HNI IPO bid fails, or markets swing 5%. As an Authorized Partner for both <strong className="text-forest">Motilal Oswal</strong> and <strong className="text-forest">JM Financial</strong>, we combine institutional execution rails with a dedicated Ahmedabad advisory team you can actually sit across from.
            </p>
            <div className="rounded-3xl overflow-hidden border border-forest/10 shadow-md aspect-[16/10] bg-white">
              <img
                src="/office.png"
                alt="Labh Capital Ahmedabad Advisory Office"
                className="size-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5 text-left">
            {[
              {
                icon: Award,
                title: "Dual Institutional Partnerships",
                desc: "Access Motilal Oswal's Research 360 & MO platforms alongside JM Financial's BlinkTrade, PMS, AIF & Fixed Income desks.",
              },
              {
                icon: Users,
                title: "Dedicated Relationship Manager",
                desc: "Direct mobile & WhatsApp access to a real strategist in Ahmedabad for orders, KYC, nomination, and portfolio reviews.",
              },
              {
                icon: ShieldCheck,
                title: "100% SEBI & Exchange Custody",
                desc: "Your funds and shares stay strictly with SEBI-registered exchanges, CDSL/NSDL, and clearing members—never in third-party accounts.",
              },
              {
                icon: BarChart3,
                title: "Zero-Tip Research Discipline",
                desc: "We reject noisy intraday rumours in favour of cashflow-backed equities, hedged options income, and asset-allocated Mutual Funds.",
              },
              {
                icon: Sparkles,
                title: "Fast e-KYC & Offline HUF/NRI Support",
                desc: "10-minute digital onboarding for individuals plus complete paperwork assistance for HUF, Corporate, and NRI PIS/Non-PIS accounts.",
              },
              {
                icon: Landmark,
                title: "Transparent Brokerage & AMC",
                desc: "₹0 account opening, competitive brokerage slabs, ₹0 IPO/MF fee, and clear upfront statutory breakdowns.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white rounded-2xl p-6 border border-forest/10 shadow-xs space-y-3">
                  <div className="size-10 rounded-xl bg-emerald/10 text-emerald flex items-center justify-center">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-forest">{item.title}</h3>
                  <p className="text-xs text-sage leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 5. PRESERVED INTERACTIVE WEALTH LAB (SIP, PORTFOLIO DOCTOR, INVESTOR DNA, MARKET PULSE) ─── */}
      <section id="wealth-tools" className="py-18 lg:py-22 bg-white border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-8 text-left">
          <div className="max-w-2xl space-y-2">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              Interactive Wealth Intelligence Desk
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-forest leading-tight">
              Plan, diagnose &amp; simulate <span className="italic text-emerald">before you allocate.</span>
            </h2>
            <p className="text-sm text-sage">
              Use our interactive calculators and risk diagnostics to model SIP compounding, test asset diversification, and identify your investor profile.
            </p>
          </div>

          <WealthLabTabs />
        </div>
      </section>

      {/* ─── 6. CLIENT TESTIMONIALS & TRANSFORMATION CASE NOTES ─── */}
      <section className="py-18 lg:py-22 border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-12 text-left">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
                Client Trust &amp; Outcomes
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-forest leading-tight">
                Trusted by families, founders &amp; <span className="italic text-emerald">disciplined investors.</span>
              </h2>
            </div>
            <Link href="/about" className="btn-secondary text-xs">
              Meet Our Ahmedabad Team <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-3xl border border-forest/10 p-6 shadow-xs flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <Quote className="size-6 text-gold/70" />
                  <p className="text-xs sm:text-sm text-forest leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-forest/10 space-y-1">
                  <div className="font-heading text-sm font-bold text-forest">{t.name}</div>
                  <div className="text-[11px] text-sage">{t.role}</div>
                  <div className="text-[10px] font-mono-num font-semibold text-emerald pt-1">
                    {t.metric}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Preserved Case Notes Transformation Viewer */}
          <Transformations />
        </div>
      </section>

      {/* ─── 7. FINAL CALL-TO-ACTION & TALK TO ADVISOR FORM ─── */}
      <section id="talk-to-advisor" className="py-18 lg:py-24 bg-[#0b1c15] text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-[#e5c178]">
              Begin Your Journey
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-white leading-tight">
              Ready to open your Demat or review your <span className="italic text-[#e5c178]">wealth mandate?</span>
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Start online in 10 minutes with our direct Demat links, or speak directly with an advisor at our Navrangpura, Ahmedabad desk via WhatsApp, phone, or callback request.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/open-account" className="btn-gold">
                Open Demat Account <ArrowUpRight className="size-4" />
              </Link>
              <a
                href={SITE_CONFIG.brand.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-heading font-bold uppercase tracking-wider transition"
              >
                <MessageCircle className="size-4 text-emerald-400" />
                WhatsApp Advisor
              </a>
              <a
                href={SITE_CONFIG.brand.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-heading font-bold uppercase tracking-wider transition"
              >
                <PhoneCall className="size-4 text-[#e5c178]" />
                Call {SITE_CONFIG.brand.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AdvisorForm />
          </div>
        </div>
      </section>
    </div>
  );
}
