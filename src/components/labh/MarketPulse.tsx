import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** Living "Market Pulse" — a breathing radial organism with sector strength bars. */
export function MarketPulse() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  const sectors = [
    { name: "Financials", val: 0.82 },
    { name: "IT",         val: 0.61 },
    { name: "Energy",     val: 0.74 },
    { name: "Auto",       val: 0.58 },
    { name: "FMCG",       val: 0.46 },
    { name: "Pharma",     val: 0.69 },
    { name: "Metals",     val: 0.35 },
    { name: "Realty",     val: 0.51 },
    { name: "PSU Bank",   val: 0.77 },
    { name: "Capital Gds",val: 0.66 },
  ];

  const cx = 270, cy = 270, rInner = 90, rOuter = 200;

  return (
    <div ref={ref} className="relative grid lg:grid-cols-[1.1fr_1fr] gap-8 items-center">
      <motion.div style={{ rotate: rot, scale }} className="relative aspect-square max-w-[320px] lg:max-w-[420px] mx-auto w-full">
        <svg viewBox="0 0 540 540" className="size-full">
          {/* Outer hairline circles */}
          <circle cx={cx} cy={cy} r={rOuter + 18} fill="none" stroke="var(--color-obsidian)" strokeWidth={1} opacity={0.15} />
          <circle cx={cx} cy={cy} r={rInner - 14} fill="none" stroke="var(--color-obsidian)" strokeWidth={1} opacity={0.15} />
          <circle cx={cx} cy={cy} r={rInner + 30} fill="var(--color-linen)" opacity={0.5} />
          {sectors.map((s, i) => {
            const a = (i / sectors.length) * Math.PI * 2 - Math.PI / 2;
            const r1 = rInner + 6;
            const r2 = rInner + 6 + (rOuter - rInner - 6) * s.val;
            const x1 = cx + Math.cos(a) * r1, y1 = cy + Math.sin(a) * r1;
            const x2 = cx + Math.cos(a) * r2, y2 = cy + Math.sin(a) * r2;
            const lx = cx + Math.cos(a) * (rOuter + 28), ly = cy + Math.sin(a) * (rOuter + 28);
            return (
              <g key={s.name}>
                <line 
                  x1={x1} y1={y1} x2={x2} y2={y2} 
                  stroke="var(--color-obsidian)" 
                  strokeWidth={s.val > 0.6 ? 2.5 : 1} 
                  strokeLinecap="square" 
                  opacity={s.val > 0.6 ? 0.9 : 0.4} 
                />
                <text 
                  x={lx} y={ly} 
                  fill="var(--color-obsidian)" 
                  opacity={0.8} 
                  fontSize="10" 
                  fontWeight="500" 
                  fontFamily="var(--font-geist)" 
                  letterSpacing="0.05em" 
                  textAnchor="middle"
                  alignmentBaseline="middle"
                >
                  {s.name.toUpperCase()}
                </text>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r={5} fill="var(--color-onyx)" />
        </svg>
      </motion.div>

      <div className="space-y-6">
        <h3 className="text-heading font-medium leading-tight text-obsidian">
          The market is a living organism.
        </h3>
        <p className="font-sans text-body text-graphite max-w-xl leading-relaxed">
          A proprietary pulse engine that synthesizes breadth, momentum, institutional positioning and
          volatility into a single daily posture — Bullish, Neutral, or Defensive.
        </p>
        
        <div className="grid grid-cols-3 gap-4">
          {[
            { k: "Posture", v: "Neutral", active: true },
            { k: "Breadth", v: "62%", active: false },
            { k: "Risk Idx", v: "0.38", active: false },
          ].map((m) => (
            <div 
              key={m.k} 
              className={`p-4 text-center rounded-[32px] border border-obsidian ${
                m.active 
                  ? "bg-onyx text-paper" 
                  : "bg-linen text-obsidian"
              }`}
            >
              <div className="text-label uppercase tracking-wider text-graphite mb-2">{m.k}</div>
              <div className="font-mono text-stat font-medium">{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
