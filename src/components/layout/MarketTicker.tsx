"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { INITIAL_TICKER_DATA, TickerItem } from "@/data/siteConfig";
import { Pause, Play } from "lucide-react";

export function MarketTicker() {
  const [items, setItems] = useState<TickerItem[]>(INITIAL_TICKER_DATA);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) =>
        prev.map((item, idx) => {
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
        className="inline-flex items-center gap-2 px-4 py-1 border-r border-black/[0.08] shrink-0 text-[12px]"
      >
        <span className={item.isIndex ? "font-semibold text-ink" : "font-medium text-body-gray"}>
          {item.symbol}
        </span>
        <span className="font-mono-num text-ink">
          {item.isIndex ? "" : "₹"}
          {item.price.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>
        <span
          className={`font-mono-num text-[11px] font-semibold transition-colors duration-300 ${
            up ? "text-[#229b00]" : "text-[#d4573b]"
          }`}
        >
          {up ? "+" : ""}
          {item.changePct.toFixed(2)}%
        </span>
      </div>
    );
  };

  return (
    <div className="w-full max-w-[1120px] mx-auto bg-cloud-card rounded-full px-3 py-1.5 flex items-center gap-2 select-none">
      <div className="hidden sm:flex items-center gap-2 pl-2.5 pr-3 border-r border-black/[0.08] shrink-0 text-[11px] font-semibold text-ink">
        <span className="relative flex size-2">
          {!paused && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-recovery-green opacity-75" />
          )}
          <span
            className={`relative inline-flex rounded-full size-2 ${
              paused ? "bg-body-gray" : "bg-recovery-green"
            }`}
          />
        </span>
        <span>NSE / BSE Live</span>
      </div>

      <div className="overflow-hidden flex-1">
        <div
          className="ticker-track"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {items.map((item, i) => renderChip(item, `a-${i}-${item.symbol}`))}
          {items.map((item, i) => renderChip(item, `b-${i}-${item.symbol}`))}
        </div>
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.94 }}
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Resume market ticker" : "Pause market ticker"}
        className="px-3 py-1 rounded-full bg-paper-white text-[11px] font-medium text-body-gray hover:text-ink flex items-center gap-1 shrink-0 cursor-pointer transition"
      >
        {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        <span className="hidden md:inline">{paused ? "Paused" : "Live"}</span>
      </motion.button>
    </div>
  );
}
