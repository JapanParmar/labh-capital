"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQS_DATA, SITE_CONFIG } from "@/data/siteConfig";
import { ChevronDown, MessageCircle, Search } from "lucide-react";
import { RevealSection } from "@/components/motion/MotionPrimitives";
import { SecondaryHero } from "@/components/motion/SecondaryHero";
import { MagneticPill } from "@/components/motion/MagneticPill";

const CATS = [
  "All",
  "Account Opening & KYC",
  "Brokerage & Charges",
  "IPOs & Mutual Funds",
  "PMS, AIF & Wealth",
  "Security & Regulation",
];

export default function FaqsPage() {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const items = FAQS_DATA.filter((f) => {
    if (cat !== "All" && f.category !== cat) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="w-full bg-paper-white text-ink">
      <SecondaryHero
        eyebrow="Help & Clarity"
        title="Frequently Asked Questions."
        description="Clear answers on opening a Motilal Oswal Demat account through Labh Capital, MTF, F&O & Commodities, IPO mandates, PMS/AIF minimums, and SEBI custody safety."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQs" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div className="relative w-full sm:w-80">
            <Search className="size-4 text-body-gray absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g. MTF, NRI, PMS)..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-paper-white text-[14px] text-ink outline-none focus:ring-2 focus:ring-metric-blue/25 transition"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CATS.map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setCat(c);
                    setOpenIdx(0);
                  }}
                  className={`relative px-3.5 py-2 rounded-full text-[12px] font-medium cursor-pointer transition-colors z-10 ${
                    active ? "text-cloud-card" : "bg-paper-white/80 text-body-gray hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="faq-category-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-charcoal rounded-full -z-10"
                    />
                  )}
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </SecondaryHero>

      <section className="py-12 lg:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-3 text-left">
          {items.length === 0 ? (
            <div className="card-cloud text-center py-10 space-y-3">
              <div className="text-[18px] font-semibold text-ink">No matching FAQ found.</div>
              <p className="text-[14px] text-body-gray">
                Try clearing your search filter or message our CG Road desk directly on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCat("All");
                  setQuery("");
                }}
                className="btn-charcoal-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.03 }}
                  className="bg-cloud-card rounded-[24px] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <div className="text-[11px] font-semibold text-metric-blue mb-1">
                        {item.category}
                      </div>
                      <h2 className="text-[17px] sm:text-[18px] font-semibold text-ink">
                        {item.q}
                      </h2>
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className="shrink-0 text-ink"
                    >
                      <ChevronDown className="size-5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-6 pt-2 text-[15px] text-body-gray leading-relaxed border-t border-black/[0.06]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}

          <RevealSection className="mt-10 card-charcoal-elevated p-7 sm:p-8 flex flex-wrap items-center justify-between gap-6">
            <div>
              <h3 className="text-[22px] font-semibold text-paper-white">Still have a specific question?</h3>
              <p className="text-[13px] text-cloud-card/75 mt-1">
                Our Ahmedabad Motilal Oswal onboarding &amp; research desk responds promptly on WhatsApp and phone.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticPill
                href={SITE_CONFIG.brand.whatsappUrl()}
                external
                variant="cloud"
                cursorLabel="WhatsApp"
                className="py-2.5 px-5 text-[13px]"
              >
                <MessageCircle className="size-4 text-[#229b00]" />
                <span>Ask on WhatsApp</span>
              </MagneticPill>
              <MagneticPill
                href="/contact"
                variant="charcoal"
                cursorLabel="Contact"
                showSwapArrow
                className="border border-white/15 py-2.5 px-5 text-[13px]"
              >
                Contact Page
              </MagneticPill>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
