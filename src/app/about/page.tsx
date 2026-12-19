import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, HeartHandshake, MapPin, ShieldCheck, Users } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import {
  RevealSection,
  SpotlightCloudCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { MagneticPill } from "@/components/motion/MagneticPill";
import { EditorialClipReveal } from "@/components/motion/EditorialClipReveal";

export const metadata: Metadata = {
  title: "About Us — Authorized Franchise Partner of Motilal Oswal",
  description:
    "Learn about Labh Capital's story, Ahmedabad advisory team, and Authorized Franchise Partnership with Motilal Oswal Financial Services Ltd.",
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

export default function AboutPage() {
  return (
    <div className="w-full bg-paper-white text-ink">
      {/* Header Banner */}
      <section className="px-3 sm:px-6 pt-4 sm:pt-6">
        <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-5 sm:px-12 py-14 lg:py-22 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="text-[13px] font-semibold text-metric-blue">
              About Labh Capital · {SITE_CONFIG.office.line2}
            </div>
            <h1 className="text-display-bevel">
              <SplitHeadline
                as="span"
                text="Rooted in Gujarat's Dhandha of discipline."
                trigger="load"
                delay={0.12}
              />
            </h1>
            <p className="text-body-bevel leading-relaxed max-w-2xl">
              Labh Capital was founded with a simple conviction: retail and HNI investors deserve Motilal Oswal&apos;s 30-year QGLP research without losing the warmth and accountability of a local wealth partner.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticPill href="/open-account" variant="charcoal" cursorLabel="Open Demat" showSwapArrow>
                Open Demat Account
              </MagneticPill>
              <Link href="/contact" className="btn-cloud bg-paper-white/85">
                Visit CG Road Desk
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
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
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 items-start text-left">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
              Our Story
            </div>
            <h2 className="text-card-bevel">
              Why we partnered with Motilal Oswal.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-[17px] sm:text-[18px] text-body-gray leading-relaxed">
            <p className="border-l-2 border-metric-blue pl-6 text-ink font-medium text-[19px] sm:text-[20px]">
              In Gujarat, &ldquo;Labh&rdquo; signifies auspicious, ethical profit — compounding built on capital preservation, patience, and transparent dealings. We built Labh Capital because modern investors were trapped between impersonal discount apps and pushy sales desks.
            </p>
            <p>
              As an Authorized Franchise Partner of <strong className="text-ink">Motilal Oswal Financial Services Ltd.</strong>, we deliver Motilal Oswal&apos;s entire ecosystem—MO Riise, MO Trader, Research 360, Option Store, 4× MTF, Mutual Funds, IPOs, PMS, AIFs, Bonds, and Global ETFs—straight from our Navrangpura, Ahmedabad desk.
            </p>
            <p>
              Every rupee you invest stays custodied strictly inside SEBI-regulated NSE, BSE, MCX, and CDSL/NSDL exchange rails while our local team stands beside you at every milestone.
            </p>
          </div>
        </RevealSection>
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
                <a
                  href={SITE_CONFIG.partners.motilal.dematLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-charcoal"
                >
                  <span>Open Motilal Oswal Demat</span>
                  <ArrowUpRight className="size-4" />
                </a>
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
            <h2 className="text-display-bevel">
              Meet the Ahmedabad Team.
            </h2>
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
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
