"use client";

import { useState } from "react";
import Link from "next/link";
import { IPO_DATA, IpoRecord, IpoStatus, SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, Calendar, CheckCircle2, Info, MessageCircle, Search, X } from "lucide-react";

interface IpoShowcaseProps {
  compact?: boolean;
}

export function IpoShowcase({ compact = false }: IpoShowcaseProps) {
  const [statusTab, setStatusTab] = useState<IpoStatus>("open");
  const [boardFilter, setBoardFilter] = useState<"ALL" | "Mainboard" | "SME">("ALL");
  const [search, setSearch] = useState("");
  const [selectedIpo, setSelectedIpo] = useState<IpoRecord | null>(null);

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
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-forest/10 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { key: "open", label: "Current / Open", count: counts.open },
              { key: "upcoming", label: "Upcoming", count: counts.upcoming },
              { key: "closed", label: "Recently Closed", count: counts.closed },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setStatusTab(t.key)}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-bold uppercase tracking-wider transition cursor-pointer inline-flex items-center gap-2 ${
                statusTab === t.key
                  ? "bg-emerald text-white shadow-xs"
                  : "bg-canvas/70 text-sage hover:text-forest"
              }`}
            >
              <span>{t.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono-num ${
                  statusTab === t.key ? "bg-white/20 text-white" : "bg-forest/10 text-forest"
                }`}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {!compact && (
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <div className="flex rounded-xl bg-canvas p-1 border border-forest/10">
              {(["ALL", "Mainboard", "SME"] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBoardFilter(b)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-heading font-bold uppercase tracking-wider cursor-pointer transition ${
                    boardFilter === b ? "bg-white text-forest shadow-xs" : "text-sage hover:text-forest"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            <div className="relative flex-1 sm:w-56">
              <Search className="size-3.5 text-sage absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search company or sector..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-forest/15 bg-canvas/40 text-xs text-forest outline-none focus:border-emerald"
              />
            </div>
          </div>
        )}
      </div>

      {/* IPO Cards Grid */}
      {visibleList.length === 0 ? (
        <div className="bg-white rounded-3xl border border-forest/10 p-10 text-center text-sm text-sage">
          No IPOs match your current filter. Try switching categories or clearing the search box.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleList.map((ipo) => (
            <article
              key={ipo.id}
              className="bg-white rounded-3xl border border-forest/10 p-6 shadow-xs hover:border-gold transition flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                {/* Top badges */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      ipo.board === "Mainboard"
                        ? "bg-emerald/10 text-emerald"
                        : "bg-gold/15 text-forest"
                    }`}
                  >
                    {ipo.board} IPO
                  </span>
                  <span className="text-[11px] font-mono-num font-semibold text-forest bg-canvas px-2.5 py-1 rounded-full">
                    {ipo.deskView}
                  </span>
                </div>

                {/* Title & Sector */}
                <div>
                  <h3 className="font-heading text-lg font-bold text-forest leading-snug">
                    {ipo.company}
                  </h3>
                  <div className="text-xs text-sage mt-1">{ipo.sector}</div>
                </div>

                {/* Key Numbers */}
                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-canvas/60 border border-forest/5 text-xs">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-sage font-semibold">
                      Price Band
                    </div>
                    <div className="font-mono-num font-bold text-forest mt-0.5">{ipo.priceBand}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-sage font-semibold">
                      Min Investment
                    </div>
                    <div className="font-mono-num font-bold text-forest mt-0.5">
                      {ipo.minInvestment} <span className="text-[10px] font-normal text-sage">({ipo.lotSize} sh)</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-sage font-semibold">
                      Issue Size
                    </div>
                    <div className="font-mono-num font-bold text-forest mt-0.5">{ipo.issueSize}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-sage font-semibold">
                      {ipo.status === "closed" ? "Listing / Sub." : "Subscription / GMP"}
                    </div>
                    <div className="font-mono-num font-bold text-emerald mt-0.5">
                      {ipo.listingGain || ipo.subscription}
                    </div>
                  </div>
                </div>

                {/* Dates */}
                <div className="flex items-center gap-2 text-xs text-sage">
                  <Calendar className="size-3.5 text-gold shrink-0" />
                  <span>
                    {ipo.openDate} – {ipo.closeDate}
                  </span>
                  <span className="ml-auto font-mono-num text-[11px] text-emerald font-semibold">
                    {ipo.gmpIndicative}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-forest/10 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedIpo(ipo)}
                  className="btn-secondary py-2 px-4 text-[11px] flex-1 justify-center"
                >
                  <Info className="size-3.5" />
                  Key Details
                </button>
                {ipo.status !== "closed" ? (
                  <Link
                    href="/open-account"
                    className="btn-primary py-2 px-4 text-[11px] flex-1 justify-center"
                  >
                    Apply Now <ArrowUpRight className="size-3.5" />
                  </Link>
                ) : (
                  <a
                    href={SITE_CONFIG.brand.whatsappUrl(
                      `Hello Labh Capital, I want post-listing research view on ${ipo.company}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary py-2 px-4 text-[11px] flex-1 justify-center"
                  >
                    Desk View <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* IPO Detail Drawer / Modal */}
      {selectedIpo && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedIpo(null)}
        >
          <div
            className="bg-white rounded-3xl border border-forest/15 max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-forest/10 pb-4">
              <div>
                <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-gold">
                  {selectedIpo.board} IPO Dossier · {selectedIpo.sector}
                </span>
                <h3 className="font-heading text-2xl font-bold text-forest mt-1">
                  {selectedIpo.company}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIpo(null)}
                className="size-9 rounded-full bg-canvas flex items-center justify-center text-forest hover:bg-forest/10 cursor-pointer"
                aria-label="Close IPO details"
              >
                <X className="size-4" />
              </button>
            </div>

            <p className="text-sm text-sage leading-relaxed">{selectedIpo.summary}</p>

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
                { k: "Labh Desk Stance", v: selectedIpo.deskView },
              ].map((cell) => (
                <div key={cell.k} className="p-3 rounded-xl bg-canvas/60 border border-forest/8">
                  <div className="text-[10px] uppercase tracking-wider text-sage font-semibold">
                    {cell.k}
                  </div>
                  <div className="font-mono-num font-bold text-forest mt-1">{cell.v}</div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-heading font-bold uppercase tracking-wider text-emerald">
                Key Fundamental Highlights
              </div>
              <ul className="space-y-2">
                {selectedIpo.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-forest">
                    <CheckCircle2 className="size-4 text-emerald shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-[11px] text-sage bg-canvas p-3.5 rounded-xl border border-forest/10">
              Note: Grey Market Premium (GMP) &amp; indicative estimates are unofficial market sentiment indicators and not guaranteed listing prices. Always read the RHP before applying.
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/open-account" className="btn-primary flex-1 justify-center">
                Apply via Demat Account <ArrowUpRight className="size-4" />
              </Link>
              <a
                href={SITE_CONFIG.brand.whatsappUrl(
                  `Hello Labh Capital, please assist me with applying for ${selectedIpo.company} IPO (UPI / HNI ASBA).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1 justify-center"
              >
                <MessageCircle className="size-4 text-emerald" />
                Apply / HNI Form on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
