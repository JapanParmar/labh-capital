"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES_DATA, SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { SpotlightCloudCard } from "@/components/motion/MotionPrimitives";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

const CATEGORIES = ["All", "Trading & Broking", "Wealth & Managed", "Primary & Fixed"] as const;

export default function ServicesPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const visible =
    filter === "All"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === filter);

  return (
    <div className="w-full bg-paper-white text-ink">
      {/* Header */}
      <section className="px-3 sm:px-6 pt-4 sm:pt-6">
        <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-5 sm:px-12 py-14 lg:py-20 space-y-6 text-left">
          <div className="text-[13px] font-semibold text-metric-blue">
            Motilal Oswal Authorized Franchise Suite
          </div>
          <h1 className="text-display-bevel max-w-4xl">
            <SplitHeadline
              as="span"
              text="Every Motilal Oswal service, structured around your goals."
              trigger="load"
              delay={0.12}
            />
          </h1>
          <p className="text-body-bevel max-w-2xl leading-relaxed">
            Equities, F&amp;O, Commodities, Currency, 4× MTF, ₹0-brokerage IPOs, Mutual Funds, PMS, Category II/III AIFs, Fixed Income Bonds, Global ETFs &amp; Pre-IPO Wealth.
          </p>

          {/* Shared layoutId Filter Tabs */}
          <div className="grid grid-cols-2 sm:inline-flex flex-wrap gap-1.5 bg-paper-white/80 p-1.5 rounded-[20px] sm:rounded-full w-full sm:w-auto">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative px-3 sm:px-4 py-2 rounded-[14px] sm:rounded-full text-[12px] sm:text-[13px] font-medium cursor-pointer transition-colors z-10 ${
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
        </div>
      </section>

      {/* Services Detailed List */}
      <section className="py-14 lg:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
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

                      <h2 className="text-card-bevel text-[26px] sm:text-[34px]">
                        {service.title}
                      </h2>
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
                        <Link
                          href={service.ctaHref}
                          className="btn-charcoal-sm py-2.5 px-5 text-[13px] flex-1 justify-center group"
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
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
    </div>
  );
}
