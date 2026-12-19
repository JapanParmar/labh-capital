"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { RollingNumber } from "@/components/motion/AdvancedMotion";

/** Portfolio Doctor — interactive sliders simulate a portfolio's health. */
export function PortfolioDoctor() {
  const [alloc, setAlloc] = useState({ equity: 60, debt: 20, gold: 10, intl: 5, cash: 5 });
  const [hoveredKey, setHoveredKey] = useState<keyof typeof alloc | null>(null);

  const set = (k: keyof typeof alloc, v: number) => {
    const others = (Object.keys(alloc) as (keyof typeof alloc)[]).filter((x) => x !== k);
    const remain = 100 - v;
    const sumOthers = others.reduce((s, x) => s + alloc[x], 0) || 1;
    const next: typeof alloc = { ...alloc, [k]: v };
    others.forEach((x) => {
      next[x] = Math.max(0, Math.round((alloc[x] / sumOthers) * remain));
    });
    setAlloc(next);
  };

  const { health, diversification, risk, opportunity } = useMemo(() => {
    const div = 100 - Math.max(...Object.values(alloc));
    const eq = alloc.equity;
    const risk = Math.round(eq * 0.7 + alloc.intl * 0.4 - alloc.debt * 0.2);
    const opp = Math.round(eq * 0.5 + alloc.intl * 0.6 + alloc.gold * 0.2);
    const health = Math.round(
      div * 0.4 + (100 - Math.abs(60 - eq)) * 0.3 + (100 - Math.abs(15 - alloc.debt)) * 0.3
    );
    return {
      health: Math.max(20, Math.min(98, health)),
      diversification: Math.max(20, Math.min(98, div + 30)),
      risk: Math.max(10, Math.min(95, risk)),
      opportunity: Math.max(15, Math.min(95, opp)),
    };
  }, [alloc]);

  const segs = [
    { k: "equity", label: "Equity", color: "#31ce01" },
    { k: "debt", label: "Debt", color: "#415eee" },
    { k: "gold", label: "Gold", color: "#ffca00" },
    { k: "intl", label: "Intl", color: "#b9a6ff" },
    { k: "cash", label: "Cash", color: "#ffab94" },
  ] as const;

  let acc = 0;
  const cx = 180,
    cy = 180,
    R = 130;
  const ring = segs.map((s) => {
    const v = alloc[s.k];
    const start = (acc / 100) * Math.PI * 2 - Math.PI / 2;
    acc += v;
    const end = (acc / 100) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + Math.cos(start) * R,
      y1 = cy + Math.sin(start) * R;
    const x2 = cx + Math.cos(end) * R,
      y2 = cy + Math.sin(end) * R;
    const large = end - start > Math.PI ? 1 : 0;
    return { ...s, v, d: `M ${cx} ${cy} L ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} Z` };
  });

  return (
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center card-cloud text-left">
      <div>
        <div className="text-[12px] font-semibold text-metric-blue">
          Portfolio Diagnostician
        </div>
        <h3 className="text-card-bevel mt-2">
          Your portfolio is a living ecosystem.
        </h3>
        <p className="text-[17px] text-body-gray mt-3 max-w-md leading-relaxed">
          Adjust the allocation sliders below — or hover any slice — to inspect diversification, risk index, and asset health in real time.
        </p>

        <div className="mt-8 space-y-5 max-w-md">
          {segs.map((s) => {
            const isActive = hoveredKey === s.k;
            const isDim = hoveredKey !== null && hoveredKey !== s.k;
            return (
              <div
                key={s.k}
                onMouseEnter={() => setHoveredKey(s.k)}
                onMouseLeave={() => setHoveredKey(null)}
                className={`transition-opacity duration-200 ${isDim ? "opacity-55" : "opacity-100"}`}
              >
                <div className="flex justify-between text-[13px] font-medium text-body-gray mb-2">
                  <span className="inline-flex items-center gap-2">
                    <motion.span
                      animate={{ scale: isActive ? 1.35 : 1 }}
                      className="size-2.5 rounded-full inline-block"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className={isActive ? "text-ink font-semibold" : ""}>{s.label}</span>
                  </span>
                  <span className="font-mono-num text-[14px] font-semibold text-ink">
                    {alloc[s.k]}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={alloc[s.k]}
                  onChange={(e) => set(s.k, +e.target.value)}
                  data-cursor="Adjust"
                  className="w-full cursor-pointer"
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-paper-white rounded-[20px] p-6 sm:p-7 space-y-6">
        <svg viewBox="0 0 360 360" className="w-full max-w-[250px] mx-auto overflow-visible select-none">
          <circle cx={cx} cy={cy} r={R + 10} fill="none" stroke="#ebf0f8" strokeWidth={2} />
          {ring.map((r) => {
            const isHovered = hoveredKey === r.k;
            const isDim = hoveredKey !== null && hoveredKey !== r.k;
            return (
              <motion.path
                key={r.k}
                onMouseEnter={() => setHoveredKey(r.k)}
                onMouseLeave={() => setHoveredKey(null)}
                animate={{
                  d: r.d,
                  opacity: isDim ? 0.4 : 1,
                  scale: isHovered ? 1.04 : 1,
                }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                fill={r.color}
                stroke="#ffffff"
                strokeWidth={3}
                className="cursor-pointer"
              />
            );
          })}
          <circle cx={cx} cy={cy} r={62} fill="#ffffff" />
          <text
            x={cx}
            y={cy - 10}
            textAnchor="middle"
            fill="#747679"
            fontSize="11"
            fontWeight="600"
          >
            {hoveredKey ? hoveredKey.toUpperCase() : "HEALTH"}
          </text>
          <text
            x={cx}
            y={cy + 24}
            textAnchor="middle"
            fill="#222326"
            fontSize="34"
            fontWeight="600"
            fontFamily="var(--font-mono-num)"
          >
            {hoveredKey ? `${alloc[hoveredKey]}%` : `${health}`}
          </text>
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { k: "Diversified", v: diversification, color: "#31ce01" },
            { k: "Risk Index", v: risk, color: "#ffab94" },
            { k: "Opportunity", v: opportunity, color: "#415eee" },
          ].map((m) => (
            <div key={m.k} className="p-3.5 rounded-[16px] bg-cloud-card text-left">
              <div className="text-[11px] text-body-gray mb-1">{m.k}</div>
              <div className="font-mono-num text-[18px] text-ink font-semibold">
                <RollingNumber value={m.v} format={(n) => `${Math.round(n)}`} />
                <span className="text-[11px] text-body-gray">/100</span>
              </div>
              <div className="h-1.5 mt-2 bg-paper-white rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  animate={{ width: `${m.v}%` }}
                  transition={{ type: "spring", stiffness: 240, damping: 26 }}
                  style={{ backgroundColor: m.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <a href="#talk-to-advisor" className="btn-charcoal w-full justify-center text-[14px]">
          Request Motilal Oswal Portfolio Audit
        </a>
      </div>
    </div>
  );
}
