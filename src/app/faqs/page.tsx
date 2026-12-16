"use client";

import { useState } from "react";
import Link from "next/link";
import { FAQS_DATA, SITE_CONFIG } from "@/data/siteConfig";
import { ChevronDown, MessageCircle, Search } from "lucide-react";

const CATS = ["All", "Account Opening & KYC", "Brokerage & Charges", "IPOs & Mutual Funds", "PMS, AIF & Wealth", "Security & Regulation"];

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
    <div className="w-full">
      <section className="bg-white border-b border-forest/10 py-14 lg:py-18">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-5 text-left">
          <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
            Help &amp; Clarity
          </div>
          <h1 className="text-display text-forest">
            Frequently Asked <span className="italic text-emerald">Questions.</span>
          </h1>
          <p className="text-base text-sage max-w-2xl leading-relaxed">
            Clear answers on opening a Motilal Oswal or JM Financial account through Labh Capital, brokerage slabs, IPO mandates, PMS/AIF minimums, and SEBI custody safety.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="relative w-full sm:w-80">
              <Search className="size-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-forest/15 bg-canvas/40 text-sm text-forest outline-none focus:border-emerald"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CATS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`px-3.5 py-2 rounded-full text-xs font-heading font-bold cursor-pointer transition border ${
                    cat === c
                      ? "bg-emerald text-white border-emerald"
                      : "bg-canvas text-forest border-forest/12 hover:border-gold"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-18">
        <div className="max-w-4xl mx-auto px-6 space-y-3 text-left">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-forest/12 overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-[10px] font-heading font-bold uppercase tracking-widest text-gold mb-1">
                      {item.category}
                    </div>
                    <h2 className="font-heading text-base sm:text-lg font-bold text-forest">
                      {item.q}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`size-5 text-emerald shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-sage leading-relaxed border-t border-forest/8">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}

          <div className="mt-10 bg-[#0b1c15] text-white rounded-3xl p-8 flex flex-wrap items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-xl font-bold text-white">Still have a specific question?</h3>
              <p className="text-xs text-white/75 mt-1">
                Our Ahmedabad onboarding &amp; research desk responds promptly on WhatsApp and phone.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.brand.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold py-2.5 px-5 text-xs"
              >
                <MessageCircle className="size-4" />
                Ask on WhatsApp
              </a>
              <Link href="/contact" className="btn-secondary py-2.5 px-5 text-xs">
                Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
