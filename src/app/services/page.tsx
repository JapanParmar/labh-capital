"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICES_DATA, SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";

const CATEGORIES = ["All", "Trading & Broking", "Wealth & Managed", "Primary & Fixed"] as const;

export default function ServicesPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const visible =
    filter === "All"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === filter);

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-white border-b border-forest/10 py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-6 text-left">
          <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
            Services &amp; Asset Desks
          </div>
          <h1 className="text-display text-forest max-w-4xl">
            Every market instrument, <span className="italic text-emerald">structured around your goals.</span>
          </h1>
          <p className="text-base text-sage max-w-2xl leading-relaxed">
            From ₹0-brokerage IPO bids and direct Equities to SEBI-regulated PMS, Category I–III AIFs, Fixed Income Bonds, and Pre-IPO Unlisted Shares — backed by Motilal Oswal &amp; JM Financial.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 pt-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-heading font-bold uppercase tracking-wider cursor-pointer transition border ${
                  filter === cat
                    ? "bg-emerald text-white border-emerald"
                    : "bg-canvas text-forest border-forest/15 hover:border-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Detailed List */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-6">
          {visible.map((service, idx) => (
            <article
              key={service.slug}
              id={service.slug}
              className="scroll-mt-28 bg-white rounded-3xl border border-forest/12 p-7 sm:p-10 shadow-xs grid lg:grid-cols-12 gap-8 items-start text-left"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-mono-num font-bold text-gold">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald/10 text-emerald text-[10px] font-heading font-bold uppercase tracking-wider">
                    {service.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-canvas text-forest text-[10px] font-heading font-bold uppercase tracking-wider border border-forest/10">
                    Rail: {service.partnerRail}
                  </span>
                </div>

                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest">
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base text-sage leading-relaxed">
                  {service.summary}
                </p>

                <div className="pt-2 text-xs text-forest bg-canvas/60 border border-forest/10 rounded-xl px-4 py-3">
                  <strong className="uppercase tracking-wider text-gold mr-2">Ideal For:</strong>
                  <span>{service.idealFor}</span>
                </div>
              </div>

              <div className="lg:col-span-5 bg-canvas/45 rounded-2xl border border-forest/10 p-6 space-y-5">
                <div className="text-[11px] font-heading font-bold uppercase tracking-wider text-emerald">
                  Key Desk Capabilities
                </div>
                <ul className="space-y-2.5">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-xs sm:text-sm text-forest">
                      <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-forest/10 flex flex-wrap gap-2.5">
                  <Link href={service.ctaHref} className="btn-primary py-2.5 px-5 text-xs flex-1 justify-center">
                    {service.ctaLabel} <ArrowUpRight className="size-3.5" />
                  </Link>
                  <a
                    href={SITE_CONFIG.brand.whatsappUrl(
                      `Hello Labh Capital, I would like details on ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary py-2.5 px-4 text-xs justify-center"
                  >
                    <MessageCircle className="size-3.5 text-emerald" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
