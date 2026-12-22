"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, MessageCircle, Smartphone, Monitor, Search, Compass } from "lucide-react";
import { SERVICES_DATA, SITE_CONFIG } from "@/data/siteConfig";
import { SpotlightCloudCard } from "@/components/motion/MotionPrimitives";
import { SecondaryHero } from "@/components/motion/SecondaryHero";
import { MagneticPill } from "@/components/motion/MagneticPill";
import { AnimatedCounterStrip } from "@/components/motion/AdvancedMotion";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

const CATEGORIES = ["All", "Trading & Broking", "Wealth & Managed", "Primary & Fixed"] as const;

const PLATFORMS = [
  {
    icon: Smartphone,
    name: "MO Riise App",
    badge: "Everyday Wealth & IPOs",
    desc: "Fast NSE/BSE order placement, 2-click UPI IPO applications, Mutual Fund SIP tracking, and QGLP research alerts in one unified mobile workspace.",
  },
  {
    icon: Monitor,
    name: "MO Trader Desktop & Web",
    badge: "Active F&O & Charts",
    desc: "Advanced multi-leg Option Store strategy builder, live depth-of-market screens, TGS technical scanners, and basket execution.",
  },
  {
    icon: Search,
    name: "Research 360",
    badge: "250+ Stock Reports",
    desc: "Fundamental valuation scorecards, peer ratios, quarterly earnings revisions, and sector baskets curated by Motilal Oswal analysts.",
  },
  {
    icon: Compass,
    name: "Labh CG Road Advisory",
    badge: "Human Accountability",
    desc: "Dedicated Navrangpura desk for HUF/NRI documentation, 54EC/PMS structuring, physical dematerialisation, and WhatsApp RM access.",
  },
];

export default function ServicesPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const visible =
    filter === "All"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === filter);

  return (
    <div className="w-full bg-paper-white text-ink">
      <SecondaryHero
        eyebrow="Motilal Oswal Authorized Franchise Suite"
        title="Nine dedicated desks, one cohesive wealth architecture."
        description="Explore every Motilal Oswal service in depth—click into any dedicated desk page for interactive calculators, tariff specs, strategy frameworks, and live advisory setup."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "All 9 Services" },
        ]}
      >
        {/* Shared layoutId Category Filter Tabs */}
        <div className="grid grid-cols-2 sm:inline-flex flex-wrap gap-1.5 bg-paper-white/85 p-1.5 rounded-[20px] sm:rounded-full w-full sm:w-auto">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`relative px-3.5 sm:px-4 py-2 rounded-[14px] sm:rounded-full text-[12px] sm:text-[13px] font-medium cursor-pointer transition-colors z-10 ${
                  active ? "text-cloud-card" : "text-body-gray hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="services-category-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-charcoal rounded-[14px] sm:rounded-full -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </SecondaryHero>

      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <AnimatedCounterStrip
            stats={[
              { label: "Dedicated Desks", value: "9 Suites", hint: "Full Motilal Oswal ecosystem", accent: "text-metric-blue" },
              { label: "Demat & IPO Fee", value: "₹0 Fee", hint: "Paperless DigiLocker & UPI", accent: "text-[#229b00]" },
              { label: "MTF Buying Power", value: "Up to 4×", hint: "Across 900+ approved stocks" },
              { label: "QGLP Coverage", value: "250+ Cos", hint: "Institutional equity research" },
            ]}
          />
        </div>
      </section>

      {/* Services Detailed Directory Linking to Dedicated Pages */}
      <section className="py-10 lg:py-16 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              {visible.map((service, idx) => (
                <SpotlightCloudCard key={service.slug} className="scroll-mt-28">
                  <article
                    id={service.slug}
                    className="grid lg:grid-cols-12 gap-8 items-start text-left"
                  >
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono-num text-[12px] font-semibold text-metric-blue">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-paper-white text-ink text-[11px] font-semibold">
                          {service.category}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-paper-white/70 text-body-gray text-[11px] font-medium">
                          {service.partnerRail}
                        </span>
                      </div>

                      <Link href={`/services/${service.slug}`} className="block group">
                        <h2 className="text-card-bevel text-[26px] sm:text-[34px] group-hover:text-metric-blue transition-colors">
                          {service.title}
                        </h2>
                      </Link>
                      <p className="text-[16px] sm:text-[17px] text-body-gray leading-relaxed">
                        {service.summary}
                      </p>

                      <div className="pt-1 text-[13px] text-ink bg-paper-white rounded-[16px] px-4 py-3">
                        <strong className="text-metric-blue mr-2">Ideal For:</strong>
                        <span>{service.idealFor}</span>
                      </div>
                    </div>

                    <div className="lg:col-span-5 bg-paper-white rounded-[20px] p-5 sm:p-6 space-y-5">
                      <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
                        Key Desk Capabilities
                      </div>
                      <ul className="space-y-2.5">
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-[14px] text-ink">
                            <CheckCircle2 className="size-4 text-[#229b00] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-black/[0.06] flex flex-wrap gap-2.5">
                        <MagneticPill
                          href={`/services/${service.slug}`}
                          variant="charcoal"
                          cursorLabel="Open Page"
                          showSwapArrow
                          className="flex-1 text-[13px] py-2.5 px-4"
                        >
                          Explore {service.shortTitle}
                        </MagneticPill>
                        <a
                          href={SITE_CONFIG.brand.whatsappUrl(
                            `Hello Labh Capital, I would like details on Motilal Oswal ${service.title}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-cloud py-2.5 px-4 text-[13px] justify-center"
                        >
                          <MessageCircle className="size-3.5 text-[#229b00]" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </SpotlightCloudCard>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Motilal Oswal Platform Ecosystem Breakdown */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-8 text-left">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              <Layers className="size-4" />
              <span>Included Software &amp; Research Ecosystem</span>
            </div>
            <SplitHeadline
              as="h2"
              text="Institutional platforms included with your account."
              className="text-card-bevel"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLATFORMS.map((p) => {
              const Icon = p.icon;
              return (
                <SpotlightCloudCard key={p.name} className="p-6 h-full">
                  <div className="space-y-3">
                    <div className="size-10 rounded-[14px] bg-paper-white text-ink flex items-center justify-center">
                      <Icon className="size-5 text-metric-blue" />
                    </div>
                    <div className="text-[11px] font-semibold text-metric-blue">{p.badge}</div>
                    <h3 className="text-[18px] font-semibold text-ink">{p.name}</h3>
                    <p className="text-[14px] text-body-gray leading-relaxed">{p.desc}</p>
                  </div>
                </SpotlightCloudCard>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
