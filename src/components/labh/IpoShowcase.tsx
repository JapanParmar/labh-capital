"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { IPO_DATA, IpoRecord, IpoStatus, SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, Calendar, CheckCircle2, Info, MessageCircle, Search, X } from "lucide-react";
import { SpotlightCloudCard } from "@/components/motion/MotionPrimitives";

interface IpoShowcaseProps {
  compact?: boolean;
}

const EASE_BEVEL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function IpoShowcase({ compact = false }: IpoShowcaseProps) {
  const [statusTab, setStatusTab] = useState<IpoStatus>("open");
  const [boardFilter, setBoardFilter] = useState<"ALL" | "Mainboard" | "SME">("ALL");
  const [search, setSearch] = useState("");
  const [selectedIpo, setSelectedIpo] = useState<IpoRecord | null>(null);

  useEffect(() => {
    if (!selectedIpo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIpo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIpo]);

  const filtered = IPO_DATA.filter((ipo) => {
    if (ipo.status !== statusTab) return false;
    if (boardFilter !== "ALL" && ipo.board !== boardFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return ipo.company.toLowerCase().includes(q) || ipo.sector.toLowerCase().includes(q);
    }
    return true;
  });

  const visibleList = compact ? filtered.slice(0, 3) : filtered;

  const counts = {
    open: IPO_DATA.filter((i) => i.status === "open").length,
    upcoming: IPO_DATA.filter((i) => i.status === "upcoming").length,
    closed: IPO_DATA.filter((i) => i.status === "closed").length,
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar with Shared layoutId Animated Tabs */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-4 bg-cloud-card p-3 sm:p-2.5 rounded-[20px] sm:rounded-full">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { key: "open", label: "Current / Open", count: counts.open },
              { key: "upcoming", label: "Upcoming", count: counts.upcoming },
              { key: "closed", label: "Recently Closed", count: counts.closed },
            ] as const
          ).map((t) => {
            const isActive = statusTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setStatusTab(t.key)}
                className={`relative px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer inline-flex items-center gap-2 z-10 ${
                  isActive ? "text-cloud-card" : "text-body-gray hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`ipo-status-pill-${compact ? "compact" : "full"}`}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-charcoal rounded-full -z-10"
                  />
                )}
                <span>{t.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-mono-num transition-colors ${
                    isActive ? "bg-white/15 text-paper-white" : "bg-paper-white text-ink"
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        {!compact && (
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto pr-1">
            <div className="flex rounded-full bg-paper-white p-1">
              {(["ALL", "Mainboard", "SME"] as const).map((b) => {
                const active = boardFilter === b;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBoardFilter(b)}
                    className={`relative px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer transition-colors z-10 ${
                      active ? "text-cloud-card" : "text-body-gray hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="ipo-board-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-charcoal rounded-full -z-10"
                      />
                    )}
                    {b}
                  </button>
                );
              })}
            </div>
            <div className="relative flex-1 sm:w-56">
              <Search className="size-3.5 text-body-gray absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search company or sector..."
                className="w-full pl-9 pr-4 py-2 rounded-full bg-paper-white text-[13px] text-ink outline-none focus:ring-2 focus:ring-metric-blue/25 transition"
              />
            </div>
          </div>
        )}
      </div>

      {/* IPO Cards Grid with Smooth Transition */}
      <AnimatePresence mode="wait">
        {visibleList.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="card-cloud p-10 text-center text-[16px] text-body-gray"
          >
            No IPOs match your current filter. Try switching categories or clearing the search box.
          </motion.div>
        ) : (
          <motion.div
            key={`${statusTab}-${boardFilter}-${search}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.26, ease: EASE_BEVEL }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleList.map((ipo) => (
              <SpotlightCloudCard key={ipo.id} className="h-full">
                <article className="h-full flex flex-col justify-between gap-5 text-left">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-paper-white text-ink">
                        {ipo.board} IPO
                      </span>
                      <span className="text-[11px] font-mono-num font-semibold text-metric-blue bg-paper-white px-3 py-1 rounded-full">
                        {ipo.deskView}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-[20px] sm:text-[22px] leading-[1.15] tracking-[-0.02em] font-semibold text-ink">
                        {ipo.company}
                      </h3>
                      <div className="text-[13px] text-body-gray mt-1">{ipo.sector}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 p-4 rounded-[16px] bg-paper-white text-xs">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-body-gray">Price Band</div>
                        <div className="font-mono-num font-semibold text-ink mt-0.5">{ipo.priceBand}</div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-body-gray">Min Investment</div>
                        <div className="font-mono-num font-semibold text-ink mt-0.5">
                          {ipo.minInvestment}{" "}
                          <span className="text-[10px] font-normal text-body-gray">({ipo.lotSize} sh)</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-body-gray">Issue Size</div>
                        <div className="font-mono-num font-semibold text-ink mt-0.5">{ipo.issueSize}</div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-body-gray">
                          {ipo.status === "closed" ? "Listing / Sub." : "Subscription"}
                        </div>
                        <div className="font-mono-num font-semibold text-[#229b00] mt-0.5">
                          {ipo.listingGain || ipo.subscription}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[12px] text-body-gray">
                      <Calendar className="size-3.5 text-ink shrink-0" />
                      <span>
                        {ipo.openDate} – {ipo.closeDate}
                      </span>
                      <span className="ml-auto font-mono-num text-[11px] text-[#229b00] font-semibold">
                        {ipo.gmpIndicative}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] flex items-center gap-2.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedIpo(ipo)}
                      className="btn-cloud bg-paper-white py-2 px-4 text-[13px] flex-1 justify-center"
                    >
                      <Info className="size-3.5" />
                      <span>Key Details</span>
                    </motion.button>
                    {ipo.status !== "closed" ? (
                      <Link href="/open-account" className="btn-charcoal-sm py-2 px-4 text-[13px] flex-1 justify-center group">
                        <span>Apply</span>
                        <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    ) : (
                      <a
                        href={SITE_CONFIG.brand.whatsappUrl(
                          `Hello Labh Capital, I want post-listing Motilal Oswal research view on ${ipo.company}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-charcoal-sm py-2 px-4 text-[13px] flex-1 justify-center group"
                      >
                        <span>Desk View</span>
                        <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </article>
              </SpotlightCloudCard>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated IPO Detail Modal */}
      <AnimatePresence>
        {selectedIpo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedIpo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_BEVEL }}
              className="bg-paper-white rounded-[24px] max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto text-left"
              style={{ boxShadow: "rgba(0, 0, 0, 0.22) 0px 20px 52px 0px" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-black/[0.08] pb-4">
                <div>
                  <span className="text-[11px] font-semibold text-metric-blue">
                    {selectedIpo.board} IPO Dossier · {selectedIpo.sector}
                  </span>
                  <h3 className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.02em] text-ink mt-1">
                    {selectedIpo.company}
                  </h3>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedIpo(null)}
                  className="size-9 rounded-full bg-cloud-card flex items-center justify-center text-ink hover:bg-[#dde5f3] cursor-pointer shrink-0"
                  aria-label="Close IPO details"
                >
                  <X className="size-4" />
                </motion.button>
              </div>

              <p className="text-[15px] text-body-gray leading-relaxed">{selectedIpo.summary}</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {[
                  { k: "Price Band", v: selectedIpo.priceBand },
                  { k: "Lot Size", v: `${selectedIpo.lotSize} Shares` },
                  { k: "Min Retail Bid", v: selectedIpo.minInvestment },
                  { k: "Issue Size", v: selectedIpo.issueSize },
                  { k: "Open – Close", v: `${selectedIpo.openDate} – ${selectedIpo.closeDate}` },
                  { k: "Allotment / Listing", v: `${selectedIpo.allotmentDate} / ${selectedIpo.listingDate}` },
                  { k: "Subscription", v: selectedIpo.subscription },
                  { k: "Indicative GMP / Status", v: selectedIpo.gmpIndicative },
                  { k: "Motilal Desk Stance", v: selectedIpo.deskView },
                ].map((cell) => (
                  <div key={cell.k} className="p-3.5 rounded-[16px] bg-cloud-card">
                    <div className="text-[10px] uppercase tracking-wider text-body-gray">{cell.k}</div>
                    <div className="font-mono-num font-semibold text-ink mt-1">{cell.v}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
                  Key Fundamental Highlights
                </div>
                <ul className="space-y-2">
                  {selectedIpo.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-[14px] text-ink">
                      <CheckCircle2 className="size-4 text-[#229b00] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-[12px] text-body-gray bg-cloud-card p-4 rounded-[16px]">
                Note: Grey Market Premium (GMP) &amp; indicative estimates are unofficial market sentiment indicators and not guaranteed listing prices. Always read the RHP before applying.
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <Link href="/open-account" className="btn-charcoal flex-1 justify-center text-[14px]">
                  <span>Apply via Motilal Demat</span>
                  <ArrowUpRight className="size-4" />
                </Link>
                <a
                  href={SITE_CONFIG.brand.whatsappUrl(
                    `Hello Labh Capital, please assist me with applying for ${selectedIpo.company} IPO (UPI / HNI ASBA).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cloud flex-1 justify-center text-[14px]"
                >
                  <MessageCircle className="size-4 text-[#229b00]" />
                  <span>Apply on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
