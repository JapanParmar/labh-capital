import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, Building2, CheckCircle2, HeartHandshake, MapPin, ShieldCheck, Users } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "About Us — Motilal Oswal & JM Financial Franchise Partner",
  description:
    "Learn about Labh Capital's story, Ahmedabad advisory team, and dual franchise partnership with Motilal Oswal & JM Financial.",
};

const TEAM = [
  {
    name: "Jay Patel",
    role: "Founder & Principal Partner",
    focus: "Equity Research, HNI Mandates & Franchise Strategy",
    bio: "Leads Labh Capital's institutional partnerships with Motilal Oswal and JM Financial. Advises Gujarat business families on structured equity compounding and risk governance.",
  },
  {
    name: "Karan Mehta",
    role: "Head of Derivatives & Execution",
    focus: "F&O Hedging, Options Spreads & Collateral Margin",
    bio: "Specializes in non-directional options income frameworks, index hedging, and disciplined position-sizing for active traders and corporate treasuries.",
  },
  {
    name: "Nidhi Desai",
    role: "Wealth & Mutual Fund Strategist",
    focus: "SIP Architecture, PMS, AIFs & Fixed Income",
    bio: "Designs goal-mapped Mutual Fund, Corporate FD, and Bond ladders while conducting quarterly portfolio overlap and tax-harvesting reviews.",
  },
  {
    name: "Harshil Shah",
    role: "Client Onboarding & Compliance Lead",
    focus: "Demat e-KYC, NRI/HUF Documentation & IPO Desk",
    bio: "Ensures smooth 10-minute e-KYC onboarding, HUF/NRI account paperwork, and error-free ASBA/UPI IPO mandate processing.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Header Banner */}
      <section className="bg-white border-b border-forest/10 py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              About Labh Capital · Ahmedabad
            </div>
            <h1 className="text-display text-forest">
              Rooted in Gujarat&apos;s <span className="italic text-emerald">Dhandha</span> of discipline.
            </h1>
            <p className="text-base sm:text-lg text-sage leading-relaxed max-w-2xl">
              Labh Capital was founded with a simple conviction: retail and HNI investors deserve institutional-grade research without losing the warmth, accountability, and face-to-face trust of a local wealth partner.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/open-account" className="btn-primary">
                Open Demat Account <ArrowUpRight className="size-4" />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Visit CG Road Desk
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-3xl overflow-hidden border border-forest/10 shadow-sm aspect-[3/4] bg-canvas">
              <img src="/journal.png" alt="Labh Capital Research Journal" className="size-full object-cover" />
            </div>
            <div className="rounded-3xl overflow-hidden border border-forest/10 shadow-sm aspect-[3/4] bg-canvas mt-8">
              <img src="/compounding.png" alt="Compounding Discipline" className="size-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-20 border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-start text-left">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              Our Story
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-forest">
              Why we partnered with Motilal Oswal &amp; JM Financial.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-sage leading-relaxed">
            <p className="border-l-4 border-gold pl-6 text-forest font-medium text-base sm:text-lg">
              In Gujarat, &ldquo;Labh&rdquo; signifies auspicious, ethical profit — compounding built on capital preservation, patience, and transparent dealings. We built Labh Capital because modern investors were trapped between two extremes: impersonal discount apps with zero guidance, or pushy sales desks chasing commissions.
            </p>
            <p>
              By establishing Authorized Franchise Partnerships with both <strong className="text-forest">Motilal Oswal Financial Services Ltd.</strong> and <strong className="text-forest">JM Financial Services Ltd.</strong>, we brought two of India&apos;s most respected institutional research and wealth ecosystems directly to Navrangpura, Ahmedabad.
            </p>
            <p>
              Whether you are opening your very first Demat account, applying for Mainboard IPOs, hedging index derivatives, or structuring ₹50 Lakh+ PMS and ₹1 Crore+ AIF allocations, every rupee stays custodied inside SEBI-regulated exchange rails while our local team stands beside you at every milestone.
            </p>
          </div>
        </div>
      </section>

      {/* Association with Motilal Oswal & JM Financial */}
      <section className="py-16 lg:py-20 bg-white border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              Institutional Backing
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-forest">
              Our Association with <span className="italic text-emerald">India&apos;s Premier Houses.</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {[
              {
                title: SITE_CONFIG.partners.motilal.name,
                badge: "Authorized Franchise Partner",
                sebi: SITE_CONFIG.partners.motilal.sebiReg,
                dp: SITE_CONFIG.partners.motilal.dpReg,
                desc: "Renowned for three decades of QGLP (Quality, Growth, Longevity, Price) equity research, MO Investor & MO Trader apps, Research 360 insights, and fast retail/HNI broking & IPO execution.",
                strengths: [
                  "250+ stock institutional research coverage & thematic baskets",
                  "MO Investor & MO Trader web/mobile execution suites",
                  "Seamless Margin Trading Facility (MTF) & Pledge rails",
                  "Motilal Oswal AMC PMS & Mutual Fund ecosystem",
                ],
                link: SITE_CONFIG.partners.motilal.dematLink,
                cta: "Open Motilal Oswal Demat",
              },
              {
                title: SITE_CONFIG.partners.jm.name,
                badge: "Authorized Franchise Partner",
                sebi: SITE_CONFIG.partners.jm.sebiReg,
                dp: SITE_CONFIG.partners.jm.dpReg,
                desc: "Over five decades of investment banking, institutional broking, HNI wealth management, structured fixed-income, PMS, and Category I/II/III AIF distribution leadership.",
                strengths: [
                  "BlinkTrade high-speed equity & derivatives terminal",
                  "Deep institutional access to Bonds, NCDs & Corporate FDs",
                  "Curated PMS, AIF & Pre-IPO / Unlisted equity desks",
                  "Dedicated family office & corporate treasury structuring",
                ],
                link: SITE_CONFIG.partners.jm.dematLink,
                cta: "Explore JM Financial Rail",
              },
            ].map((p) => (
              <div key={p.title} className="rounded-3xl border border-forest/12 bg-canvas/35 p-7 sm:p-8 space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald/10 text-emerald text-[10px] font-heading font-bold uppercase tracking-wider">
                      {p.badge}
                    </span>
                    <span className="text-[11px] font-mono-num text-sage">{p.sebi}</span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-forest">{p.title}</h3>
                  <p className="text-sm text-sage leading-relaxed">{p.desc}</p>
                  <ul className="space-y-2 pt-2">
                    {p.strengths.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 text-xs sm:text-sm text-forest">
                        <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-forest/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-mono-num text-sage">DP: {p.dp}</span>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary py-2.5 px-5 text-xs"
                  >
                    {p.cta} <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Introduction */}
      <section className="py-16 lg:py-20 border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-10 text-left">
          <div className="max-w-2xl space-y-2">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              Leadership &amp; Desk Specialists
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-forest">
              Meet the <span className="italic text-emerald">Ahmedabad Team.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-white rounded-3xl border border-forest/10 p-6 shadow-xs space-y-4">
                <div className="size-12 rounded-2xl bg-emerald text-white flex items-center justify-center font-heading font-bold text-lg">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-forest">{member.name}</h3>
                  <div className="text-xs font-semibold text-emerald">{member.role}</div>
                  <div className="text-[11px] text-gold font-medium mt-1">{member.focus}</div>
                </div>
                <p className="text-xs text-sage leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Presence & Client Commitment */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center text-left">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-forest/10 shadow-md aspect-[16/10]">
            <img src="/office.png" alt="Labh Capital CG Road Office" className="size-full object-cover" />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
              Local Presence &amp; Client Commitment
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-forest">
              A physical desk on CG Road, <span className="italic text-emerald">not a faceless call centre.</span>
            </h2>
            <p className="text-sm text-sage leading-relaxed">
              Walk into our office at <strong className="text-forest">{SITE_CONFIG.office.line1}, {SITE_CONFIG.office.line2}</strong> for quarterly portfolio reviews, family HUF account setup, physical share dematerialisation guidance, or one-on-one wealth planning.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              {[
                { icon: MapPin, t: "Navrangpura Hub", d: "Accessible central Ahmedabad branch for in-person meetings." },
                { icon: HeartHandshake, t: "Fiduciary First", d: "Clear fee disclosures and research-backed suitability checks." },
                { icon: Users, t: "Pan-Gujarat & NRI Reach", d: "Digital onboarding across Surat, Vadodara, Rajkot & global NRIs." },
                { icon: ShieldCheck, t: "Zero Unauthorized Trades", d: "100% consent-based order execution with exchange alerts." },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.t} className="p-4 rounded-2xl bg-canvas/60 border border-forest/10 space-y-1.5">
                    <Icon className="size-4 text-emerald" />
                    <div className="font-heading font-bold text-forest">{c.t}</div>
                    <div className="text-sage">{c.d}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
