import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, HeartHandshake, MapPin, ShieldCheck, Users } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import { SecondaryHero } from "@/components/motion/SecondaryHero";
import { MagneticPill } from "@/components/motion/MagneticPill";
import {
  RevealSection,
  SpotlightCloudCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import {
  AnimatedCounterStrip,
  InteractiveTimelineList,
} from "@/components/motion/AdvancedMotion";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { EditorialClipReveal } from "@/components/motion/EditorialClipReveal";

export const metadata: Metadata = {
  title: "About Us — Authorized Franchise Partner of Motilal Oswal",
  description:
    "Learn about Labh Capital's story, Ahmedabad advisory team, QGLP investment philosophy, and Authorized Franchise Partnership with Motilal Oswal Financial Services Ltd.",
};

const TEAM = [
  {
    name: "Jay Patel",
    role: "Founder & Principal Partner",
    focus: "Motilal Oswal Franchise Strategy, QGLP Equities & HNI Mandates",
    bio: "Leads Labh Capital's franchise operations with Motilal Oswal Financial Services Ltd. Advises Gujarat business families on structured equity compounding and risk governance.",
  },
  {
    name: "Karan Mehta",
    role: "Head of Derivatives & Commodities",
    focus: "Option Store, NSE F&O, MCX Commodities & Collateral Margin",
    bio: "Specializes in non-directional options income frameworks, index hedging, MTF sizing, and MCX commodity strategies for active traders and treasuries.",
  },
  {
    name: "Nidhi Desai",
    role: "Wealth & Mutual Fund Strategist",
    focus: "SIP Architecture, Motilal Oswal PMS, AIFs & Fixed Income",
    bio: "Designs goal-mapped Mutual Fund, Corporate FD, and 54EC Bond ladders while conducting quarterly portfolio overlap and tax-harvesting reviews.",
  },
  {
    name: "Harshil Shah",
    role: "Client Onboarding & Compliance Lead",
    focus: "Demat e-KYC, NRI/HUF Documentation & ASBA/UPI IPO Desk",
    bio: "Ensures smooth 10-minute DigiLocker e-KYC onboarding, HUF/NRI account paperwork, and error-free ASBA/UPI IPO mandate processing.",
  },
];

const PRINCIPLES = [
  {
    step: "PILLAR 01",
    title: "QGLP Research Over Noise",
    detail: "Every equity idea traces back to Quality, Growth, Longevity, and reasonable Price—backed by Motilal Oswal's 30-year institutional Wealth Creation Studies.",
    tag: "Research 360",
  },
  {
    step: "PILLAR 02",
    title: "Direct Exchange Custody Only",
    detail: "Zero pooled or personal transfers. Funds move strictly into exchange clearing accounts and shares sit directly in your CDSL/NSDL Demat.",
    tag: "100% Safe Custody",
  },
  {
    step: "PILLAR 03",
    title: "No Unsolicited Tips or Churning",
    detail: "We never push high-churn trades or speculative calls for brokerage. Every strategy targets long-term post-tax compounding or defined-risk hedging.",
    tag: "Fiduciary Ethic",
  },
  {
    step: "PILLAR 04",
    title: "CG Road Desk Accountability",
    detail: "Whether transferring an existing Demat, setting up an HUF/NRI mandate, or reviewing PMS taxation, a named strategist sits across the table in Navrangpura.",
    tag: "Ahmedabad RM",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-paper-white text-ink">
      {/* Header Banner */}
      <SecondaryHero
        eyebrow={`About Labh Capital · ${SITE_CONFIG.office.line2}`}
        title="Rooted in Gujarat's Dhandha of discipline."
        description="Labh Capital was founded with a simple conviction: retail and HNI investors deserve Motilal Oswal's 30-year QGLP research without losing the warmth and accountability of a local wealth partner."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Labh Capital" },
        ]}
        aside={
          <div className="grid grid-cols-2 gap-4">
            <EditorialClipReveal
              src="/journal.png"
              alt="Labh Capital Research Journal"
              className="aspect-[3/4]"
            />
            <EditorialClipReveal
              src="/compounding.png"
              alt="Compounding Discipline"
              className="aspect-[3/4] mt-8"
            />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <MagneticPill href="/open-account" variant="charcoal" cursorLabel="Open Demat" showSwapArrow>
            Open Demat Account
          </MagneticPill>
          <MagneticPill href="/contact" variant="cloud" cursorLabel="Visit Desk" className="bg-paper-white/85">
            Visit CG Road Desk
          </MagneticPill>
        </div>
      </SecondaryHero>

      {/* Proof Counters */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <AnimatedCounterStrip
            stats={[
              { label: "Research Heritage", value: "30+ Years", hint: "Motilal Oswal QGLP DNA", accent: "text-metric-blue" },
              { label: "Equity Coverage", value: "250+ Cos", hint: "21+ sectors tracked deeply" },
              { label: "Advisory Desks", value: "9 Desks", hint: "Equities to PMS, AIF & Bonds", accent: "text-[#229b00]" },
              { label: "Client Rating", value: "4.9 / 5", hint: "Ahmedabad & NRI trust" },
            ]}
          />
        </div>
      </section>

      {/* Story + Animated Principles Timeline */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 items-start text-left">
          <RevealSection className="lg:col-span-5 space-y-5">
            <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
              Our Story &amp; Philosophy
            </div>
            <SplitHeadline
              as="h2"
              text="Why we partnered with Motilal Oswal."
              className="text-card-bevel"
            />
            <p className="border-l-2 border-metric-blue pl-5 text-ink font-medium text-[18px] leading-relaxed">
              In Gujarat, &ldquo;Labh&rdquo; signifies auspicious, ethical profit — compounding built on capital preservation, patience, and transparent dealings.
            </p>
            <p className="text-[16px] text-body-gray leading-relaxed">
              Modern investors were trapped between impersonal discount apps with zero human guidance and pushy commission-driven banks. As an Authorized Franchise Partner of{" "}
              <strong className="text-ink">Motilal Oswal Financial Services Ltd.</strong>, Labh Capital bridges institutional research with local CG Road accountability.
            </p>
            <div className="pt-2">
              <MagneticPill href="/services" variant="charcoal" cursorLabel="All 9 Desks" showSwapArrow>
                Explore All 9 Service Desks
              </MagneticPill>
            </div>
          </RevealSection>

          <div className="lg:col-span-7">
            <InteractiveTimelineList steps={PRINCIPLES} />
          </div>
        </div>
      </section>

      {/* Motilal Oswal Franchise Showcase */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto">
          <SpotlightCloudCard className="p-6 sm:p-12">
            <div className="space-y-8 text-left">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
                    Institutional Backing
                  </div>
                  <h2 className="text-card-bevel">
                    {SITE_CONFIG.partners.motilal.name}
                  </h2>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-paper-white text-[12px] font-semibold text-ink">
                  Authorized Franchise Partner · {SITE_CONFIG.partners.motilal.apCode}
                </span>
              </div>

              <p className="text-[17px] sm:text-[18px] text-body-gray leading-relaxed max-w-3xl">
                Renowned for three decades of QGLP (Quality, Growth, Longevity, Price) equity research, MO Riise &amp; MO Trader platforms, Research 360 insights, Option Store derivatives, 4× MTF, and ₹50L+ PMS &amp; ₹1Cr+ AIF leadership.
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  "250+ Stock Institutional Research & Curated Baskets",
                  "MO Riise, MO Investor, MO Trader & Option Store",
                  "NSE, BSE, MCX, NCDEX, Currency & Up to 4× MTF",
                  "Motilal Oswal AMC Mutual Funds, ETFs, PMS & AIFs",
                ].map((s) => (
                  <div key={s} className="bg-paper-white rounded-[16px] p-4 flex items-start gap-2.5 text-[14px] text-ink">
                    <CheckCircle2 className="size-4 text-[#229b00] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
                <div className="text-[12px] font-mono-num text-body-gray">
                  SEBI Reg: {SITE_CONFIG.partners.motilal.sebiReg} · DP: {SITE_CONFIG.partners.motilal.dpReg}
                </div>
                <MagneticPill
                  href={SITE_CONFIG.partners.motilal.dematLink}
                  external
                  variant="charcoal"
                  cursorLabel="e-KYC Link"
                  showSwapArrow
                >
                  Open Motilal Oswal Demat
                </MagneticPill>
              </div>
            </div>
          </SpotlightCloudCard>
        </RevealSection>
      </section>

      {/* Team Introduction */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <RevealSection className="max-w-2xl space-y-2">
            <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
              Leadership &amp; Desk Specialists
            </div>
            <SplitHeadline as="h2" text="Meet the Ahmedabad Team." className="text-display-bevel" />
          </RevealSection>

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <StaggerItem key={member.name}>
                <SpotlightCloudCard className="h-full p-6">
                  <div className="space-y-4">
                    <div className="size-12 rounded-full bg-charcoal text-cloud-card flex items-center justify-center font-semibold text-base">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <h3 className="text-[20px] font-semibold text-ink">{member.name}</h3>
                      <div className="text-[13px] font-semibold text-metric-blue mt-0.5">{member.role}</div>
                      <div className="text-[12px] text-ink/75 font-medium mt-1">{member.focus}</div>
                    </div>
                    <p className="text-[13px] text-body-gray leading-relaxed">{member.bio}</p>
                  </div>
                </SpotlightCloudCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Local Presence */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto card-cloud grid lg:grid-cols-12 gap-10 items-center text-left">
          <EditorialClipReveal
            src="/office.png"
            alt="Labh Capital CG Road Office"
            className="lg:col-span-6 aspect-[16/10]"
          />
          <div className="lg:col-span-6 space-y-5">
            <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
              Local Presence &amp; Commitment
            </div>
            <h2 className="text-card-bevel">
              A physical desk on CG Road, not a call centre.
            </h2>
            <p className="text-[16px] text-body-gray leading-relaxed">
              Walk into <strong className="text-ink">{SITE_CONFIG.office.line1}, {SITE_CONFIG.office.line2}</strong> for quarterly portfolio reviews, family HUF setup, physical share dematerialisation, or wealth planning.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              {[
                { icon: MapPin, t: "Navrangpura Hub", d: "Central Ahmedabad branch for in-person meetings." },
                { icon: HeartHandshake, t: "Fiduciary First", d: "Clear fee disclosures & suitability checks." },
                { icon: Users, t: "Pan-Gujarat & NRI", d: "Onboarding across Surat, Vadodara, Rajkot & NRIs." },
                { icon: ShieldCheck, t: "Zero Unauthorized Trades", d: "100% consent-based order execution with exchange alerts." },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.t} className="p-4 rounded-[16px] bg-paper-white space-y-1.5">
                    <Icon className="size-4 text-metric-blue" />
                    <div className="font-semibold text-ink text-[13px]">{c.t}</div>
                    <div className="text-body-gray">{c.d}</div>
                  </div>
                );
              })}
            </div>
            <div className="pt-1">
              <Link href="/contact" className="btn-cloud bg-paper-white text-[13px]">
                Book Office Appointment →
              </Link>
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
