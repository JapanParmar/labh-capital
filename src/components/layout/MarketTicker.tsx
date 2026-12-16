"use client";

import { useEffect, useState } from "react";
import { INITIAL_TICKER_DATA, TickerItem } from "@/data/siteConfig";
import { TrendingDown, TrendingUp, Pause, Play } from "lucide-react";

export function MarketTicker() {
  const [items, setItems] = useState<TickerItem[]>(INITIAL_TICKER_DATA);
  const [paused, setPaused] = useState(false);

  // Subtle realistic tick simulation so market indices & top stocks feel alive
  useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) =>
        prev.map((item, idx) => {
          // Update only a subset each tick for natural movement
          if (Math.random() > 0.45 && idx > 3) return item;
          const jitter = (Math.random() - 0.48) * (item.price * 0.0014);
          const nextPrice = Math.max(1, +(item.price + jitter).toFixed(2));
          const nextChange = +(item.change + jitter).toFixed(2);
          const base = nextPrice - nextChange || 1;
          const nextPct = +((nextChange / base) * 100).toFixed(2);
          return {
            ...item,
            price: nextPrice,
            change: nextChange,
            changePct: nextPct,
          };
        })
      );
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const renderChip = (item: TickerItem, key: string) => {
    const up = item.change >= 0;
    return (
      <div
        key={key}
        className="inline-flex items-center gap-2.5 px-4 py-1 border-r border-white/10 shrink-0 text-xs"
      >
        <span className={`font-heading font-bold tracking-wider ${item.isIndex ? "text-[#e5c178]" : "text-white"}`}>
          {item.symbol}
        </span>
        <span className="font-mono-num text-white/95 font-medium">
          {item.isIndex ? "" : "₹"}
          {item.price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
        <span
          className={`inline-flex items-center gap-0.5 font-mono-num text-[11px] font-semibold ${
            up ? "text-emerald-400" : "text-rose-400"
          }`}
        >
          {up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
          {up ? "+" : ""}
          {item.changePct.toFixed(2)}%
        </span>
      </div>
    );
  };

  return (
    <div className="w-full bg-[#0b1c15] text-white border-b border-white/10 select-none z-50">
      <div className="max-w-[1440px] mx-auto flex items-center">
        {/* Left status badge */}
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#104f37] text-[10px] font-heading font-bold uppercase tracking-widest shrink-0 border-r border-white/15">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>NSE / BSE Pulse</span>
        </div>

        {/* Scrolling Tape */}
        <div className="overflow-hidden flex-1 py-1.5">
          <div
            className="ticker-track"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          >
            {items.map((item, i) => renderChip(item, `a-${i}-${item.symbol}`))}
            {items.map((item, i) => renderChip(item, `b-${i}-${item.symbol}`))}
          </div>
        </div>

        {/* Pause / Play control */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume market ticker" : "Pause market ticker"}
          className="px-3 py-2 text-[10px] font-mono-num text-white/75 hover:text-white flex items-center gap-1.5 border-l border-white/10 shrink-0 cursor-pointer"
          title="Pause / Resume Ticker (Indicative Market Reference)"
        >
          {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
          <span className="hidden md:inline uppercase tracking-wider">{paused ? "Paused" : "Live"}</span>
        </button>
      </div>
    </div>
  );
}
