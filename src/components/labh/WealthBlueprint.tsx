"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RollingNumber } from "@/components/motion/AdvancedMotion";

export function WealthBlueprint() {
  const [age, setAge] = useState(32);
  const [income, setIncome] = useState(1800000);
  const [savings, setSavings] = useState(800000);
  const [monthly, setMonthly] = useState(35000);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const years = 60 - age;

  const { fv, invested, gainPct, curvePath, areaPath, investedPath, chartPoints } = useMemo(() => {
    const r = 0.13 / 12;
    const points: { yearOffset: number; ageAt: number; total: number; inv: number; x: number }[] = [];
    const steps = Math.max(2, years);

    for (let y = 0; y <= steps; y++) {
      const m = y * 12;
      const sipVal = m === 0 ? 0 : monthly * ((Math.pow(1 + r, m) - 1) / r) * (1 + r);
      const lumpVal = savings * Math.pow(1.13, y);
      const tot = sipVal + lumpVal;
      const inv = savings + monthly * m;
      points.push({ yearOffset: y, ageAt: age + y, x: y / steps, total: tot, inv });
    }

    const finalFv = points[points.length - 1]?.total ?? 0;
    const finalInv = points[points.length - 1]?.inv ?? 0;
    const maxVal = Math.max(finalFv, 1);
    const W = 320;
    const H = 96;

    const mapped = points.map((p) => ({
      ...p,
      sx: +(p.x * W).toFixed(1),
      sy: +(H - (p.total / maxVal) * (H - 14) - 4).toFixed(1),
      siy: +(H - (p.inv / maxVal) * (H - 14) - 4).toFixed(1),
    }));

    const cPath = mapped
      .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.sx} ${c.sy}`)
      .join(" ");
    const aPath = `${cPath} L ${W} ${H} L 0 ${H} Z`;
    const iPath = mapped
      .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.sx} ${c.siy}`)
      .join(" ");

    return {
      fv: finalFv,
      invested: finalInv,
      gainPct: Math.min(92, Math.max(12, Math.round(((finalFv - finalInv) / (finalFv || 1)) * 100))),
      curvePath: cPath,
      areaPath: aPath,
      investedPath: iPath,
      chartPoints: mapped,
    };
  }, [savings, monthly, years, age]);

  const fmt = (v: number) => {
    if (v >= 1e7) return `₹${(v / 1e7).toFixed(2)} Cr`;
    if (v >= 1e5) return `₹${(v / 1e5).toFixed(1)} L`;
    return `₹${Math.round(v).toLocaleString("en-IN")}`;
  };

  const handleScrub = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg || chartPoints.length === 0) return;
    const rect = svg.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const idx = Math.round(ratio * (chartPoints.length - 1));
    setHoverIdx(idx);
  };

  const activePoint = hoverIdx !== null ? chartPoints[hoverIdx] ?? null : null;

  return (
    <div className="grid lg:grid-cols-2 gap-10 items-start card-cloud text-left">
      <div>
        <div className="text-[12px] font-semibold text-metric-blue">
          Compounding Simulator · 13% Target CAGR
        </div>
        <h3 className="text-card-bevel mt-2">
          Your future, plotted.
        </h3>
        <p className="text-[17px] text-body-gray mt-3 max-w-md leading-relaxed">
          Drag any slider to watch your multi-decade compounding curve and projected corpus morph in real time. Scrub the chart to inspect any milestone year.
        </p>

        <div className="mt-8 space-y-6 max-w-md">
          {[
            { k: "Your Current Age", v: age, min: 22, max: 58, step: 1, set: setAge, fmt: (x: number) => `${x} yrs` },
            { k: "Annual Income", v: income, min: 600000, max: 20000000, step: 100000, set: setIncome, fmt },
            { k: "Current Savings", v: savings, min: 0, max: 50000000, step: 50000, set: setSavings, fmt },
            { k: "Monthly Investment (SIP)", v: monthly, min: 5000, max: 500000, step: 5000, set: setMonthly, fmt },
          ].map((f) => (
            <div key={f.k}>
              <div className="flex justify-between text-[13px] font-medium text-body-gray mb-2">
                <span>{f.k}</span>
                <span className="font-mono-num text-[14px] font-semibold text-ink">
                  {f.fmt(f.v as number)}
                </span>
              </div>
              <input
                type="range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={f.v as number}
                onChange={(e) => (f.set as (n: number) => void)(+e.target.value)}
                data-cursor="Adjust"
                className="w-full cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[20px] p-6 sm:p-8 bg-paper-white text-left space-y-6">
        <div>
          <div className="text-[11px] font-mono-num font-semibold uppercase tracking-wider text-body-gray">
            {activePoint
              ? `MILESTONE YEAR ${activePoint.yearOffset} (AGE ${activePoint.ageAt})`
              : "PROJECTED WEALTH AT AGE 60 (13% CAGR)"}
          </div>
          <div
            className="text-ink mt-3 font-semibold font-mono-num"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)", letterSpacing: "-0.03em" }}
          >
            <RollingNumber value={activePoint ? activePoint.total : fv} format={fmt} />
          </div>
        </div>

        {/* Dynamic Live SVG Compounding Curve with Interactive Crosshair */}
        <div
          className="rounded-[16px] bg-cloud-card/55 p-4 space-y-2 relative select-none"
          data-cursor="Scrub"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <div className="flex justify-between text-[11px] text-body-gray">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-metric-blue" />
              {activePoint ? `Invested: ${fmt(activePoint.inv)}` : `Principal (${100 - gainPct}%)`}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#229b00]">
              <span className="size-2 rounded-full bg-recovery-green" />
              {activePoint ? `Age ${activePoint.ageAt}: ${fmt(activePoint.total)}` : `Total Wealth (${gainPct}% Gain)`}
            </span>
          </div>
          <svg
            ref={svgRef}
            viewBox="0 0 320 96"
            className="w-full h-24 overflow-visible cursor-crosshair touch-none"
            onMouseMove={(e) => handleScrub(e.clientX)}
            onTouchMove={(e) => {
              const t = e.touches[0];
              if (t) handleScrub(t.clientX);
            }}
            onTouchEnd={() => setHoverIdx(null)}
          >
            <defs>
              <linearGradient id="wealthAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#31ce01" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#31ce01" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <motion.path
              animate={{ d: areaPath }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
              fill="url(#wealthAreaGrad)"
            />
            <motion.path
              animate={{ d: investedPath }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
              fill="none"
              stroke="#415eee"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <motion.path
              animate={{ d: curvePath }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
              fill="none"
              stroke="#31ce01"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {activePoint && (
              <g pointerEvents="none">
                <line
                  x1={activePoint.sx}
                  y1={0}
                  x2={activePoint.sx}
                  y2={96}
                  stroke="#1f2025"
                  strokeOpacity={0.25}
                  strokeWidth={1.25}
                  strokeDasharray="3 3"
                />
                <circle
                  cx={activePoint.sx}
                  cy={activePoint.siy}
                  r={3.5}
                  fill="#415eee"
                  stroke="#ffffff"
                  strokeWidth={1.5}
                />
                <circle
                  cx={activePoint.sx}
                  cy={activePoint.sy}
                  r={5}
                  fill="#31ce01"
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              </g>
            )}
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { k: "Years to compound", v: `${years} Years`, accent: "text-ink" },
            { k: "Total invested capital", v: fmt(invested), accent: "text-ink" },
            { k: "Wealth multiplier", v: `${(fv / (invested || 1)).toFixed(1)}×`, accent: "text-metric-blue" },
            { k: "Est. Monthly Yield (4%)", v: fmt((fv * 0.04) / 12), accent: "text-[#229b00]" },
          ].map((m) => (
            <div key={m.k} className="pb-3 border-b border-black/[0.06] sm:border-0 sm:pb-0">
              <div className="text-[12px] text-body-gray">{m.k}</div>
              <div className={`font-mono-num text-[20px] mt-1 font-semibold ${m.accent}`}>{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
