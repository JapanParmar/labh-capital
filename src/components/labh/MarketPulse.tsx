import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const SECTORS = [
  { name: "Financials", val: 0.82 },
  { name: "IT", val: 0.61 },
  { name: "Energy", val: 0.74 },
  { name: "Auto", val: 0.58 },
  { name: "FMCG", val: 0.46 },
  { name: "Pharma", val: 0.69 },
  { name: "Metals", val: 0.35 },
  { name: "Realty", val: 0.51 },
  { name: "PSU Bank", val: 0.77 },
  { name: "Infra", val: 0.66 },
];

/** Living "Market Pulse" — interactive radial sector strength visualization. */
export function MarketPulse() {
  const ref = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.97]);

  const cx = 270,
    cy = 270,
    rInner = 90,
    rOuter = 200;

  const activeSector = hoveredIdx !== null ? SECTORS[hoveredIdx] : SECTORS[0];

  return (
    <div
      ref={ref}
      className="grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center card-cloud"
    >
      <motion.div
        style={{ rotate: rot, scale }}
        className="relative aspect-square max-w-[320px] lg:max-w-[390px] mx-auto w-full bg-paper-white rounded-[24px] p-4"
      >
        <svg viewBox="0 0 540 540" className="size-full">
          <circle cx={cx} cy={cy} r={rOuter + 18} fill="none" stroke="#ebf0f8" strokeWidth={2} />
          <circle cx={cx} cy={cy} r={rInner - 14} fill="none" stroke="#ebf0f8" strokeWidth={2} />
          <circle cx={cx} cy={cy} r={rInner + 30} fill="none" stroke="#415eee" strokeWidth={1} opacity={0.25} />
          {SECTORS.map((s, i) => {
            const a = (i / SECTORS.length) * Math.PI * 2 - Math.PI / 2;
            const r1 = rInner + 6;
            const r2 = rInner + 6 + (rOuter - rInner - 6) * s.val;
            const x1 = cx + Math.cos(a) * r1,
              y1 = cy + Math.sin(a) * r1;
            const x2 = cx + Math.cos(a) * r2,
              y2 = cy + Math.sin(a) * r2;
            const lx = cx + Math.cos(a) * (rOuter + 32),
              ly = cy + Math.sin(a) * (rOuter + 32);
            const isHovered = hoveredIdx === i;
            return (
              <g
                key={s.name}
                onMouseEnter={() => setHoveredIdx(i)}
                onClick={() => setHoveredIdx(i)}
                className="cursor-pointer"
              >
                <motion.line
                  x1={x1}
                  y1={y1}
                  initial={{ x2: x1, y2: y1 }}
                  whileInView={{ x2, y2 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  stroke={isHovered ? "#31ce01" : s.val > 0.6 ? "#415eee" : "#b9a6ff"}
                  strokeWidth={isHovered ? 7 : s.val > 0.6 ? 5 : 3.5}
                  strokeLinecap="round"
                />
                <text
                  x={lx}
                  y={ly}
                  fill={isHovered ? "#222326" : "#747679"}
                  fontSize="10.5"
                  fontWeight={isHovered ? "700" : "600"}
                  textAnchor="middle"
                  alignmentBaseline="middle"
                >
                  {s.name.toUpperCase()}
                </text>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r={8} fill="#31ce01" />
        </svg>
      </motion.div>

      <div className="space-y-6 text-left">
        <div className="text-[12px] font-semibold text-metric-blue">
          Market Pulse Radar · Hover or Tap Sector
        </div>
        <h3 className="text-card-bevel">
          The market is a living organism.
        </h3>
        <p className="text-[17px] text-body-gray leading-relaxed">
          Motilal Oswal&apos;s research engine synthesizes market breadth, volume momentum, FII/DII flows, and volatility into a daily tactical posture for Equities, MTF, and F&amp;O.
        </p>

        <div className="p-4 rounded-[16px] bg-paper-white flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-body-gray">Selected Sector Signal</div>
            <div className="text-[18px] font-semibold text-ink mt-0.5">{activeSector.name}</div>
          </div>
          <div className="text-right">
            <div className="font-mono-num text-[24px] font-semibold text-metric-blue">
              {Math.round(activeSector.val * 100)}%
            </div>
            <div className="text-[11px] text-[#229b00] font-semibold">
              {activeSector.val > 0.6 ? "Strong Momentum" : "Consolidating"}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3.5">
          {[
            { k: "Posture", v: "Neutral", active: true },
            { k: "Breadth", v: "62%", active: false },
            { k: "Risk Idx", v: "0.38", active: false },
          ].map((m) => (
            <div
              key={m.k}
              className={`p-4 rounded-[16px] ${
                m.active ? "bg-charcoal text-paper-white" : "bg-paper-white text-ink"
              }`}
            >
              <div className={`text-[11px] mb-1 ${m.active ? "text-cloud-card/70" : "text-body-gray"}`}>
                {m.k}
              </div>
              <div className="font-mono-num text-[18px] font-semibold">{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
