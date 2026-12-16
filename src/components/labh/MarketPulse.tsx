import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** Living "Market Pulse" — a breathing radial organism with sector strength bars. */
export function MarketPulse() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.97]);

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
    { name: "Infrastructure", val: 0.66 },
  ];

  const cx = 270, cy = 270, rInner = 90, rOuter = 200;

  return (
    <div ref={ref} className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center bg-white text-forest p-8 rounded-3xl border border-sage/10 shadow-sm">
      <motion.div style={{ rotate: rot, scale }} className="relative aspect-square max-w-[320px] lg:max-w-[420px] mx-auto w-full">
        <svg viewBox="0 0 540 540" className="size-full">
          {/* Hairline concentric guides */}
          <circle cx={cx} cy={cy} r={rOuter + 18} fill="none" stroke="var(--color-sage)" strokeWidth={1} opacity={0.12} />
          <circle cx={cx} cy={cy} r={rInner - 14} fill="none" stroke="var(--color-sage)" strokeWidth={1} opacity={0.12} />
          <circle cx={cx} cy={cy} r={rInner + 30} fill="none" stroke="var(--color-gold)" strokeWidth={0.5} opacity={0.15} />
          {sectors.map((s, i) => {
            const a = (i / sectors.length) * Math.PI * 2 - Math.PI / 2;
            const r1 = rInner + 6;
            const r2 = rInner + 6 + (rOuter - rInner - 6) * s.val;
            const x1 = cx + Math.cos(a) * r1, y1 = cy + Math.sin(a) * r1;
            const x2 = cx + Math.cos(a) * r2, y2 = cy + Math.sin(a) * r2;
            const lx = cx + Math.cos(a) * (rOuter + 30), ly = cy + Math.sin(a) * (rOuter + 30);
            return (
              <g key={s.name}>
                {/* Sector line bar */}
                <line 
                  x1={x1} y1={y1} x2={x2} y2={y2} 
                  stroke={s.val > 0.6 ? "var(--color-emerald)" : "var(--color-gold)"} 
                  strokeWidth={s.val > 0.6 ? 3.5 : 2} 
                  strokeLinecap="round" 
                  opacity={0.85} 
                />
                {/* Text Label */}
                <text 
                  x={lx} y={ly} 
                  fill="var(--color-forest)" 
                  opacity={0.7} 
                  fontSize="11" 
                  fontWeight="600" 
                  fontFamily="var(--font-outfit)" 
                  letterSpacing="0.05em" 
                  textAnchor="middle"
                  alignmentBaseline="middle"
                >
                  {s.name.toUpperCase()}
                </text>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r={6} fill="var(--color-gold)" />
        </svg>
      </motion.div>

      <div className="space-y-6 text-left">
        <div className="inline-block bg-emerald/10 text-emerald text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
          Market Pulse Radar
        </div>
        <h3 className="text-3xl font-display font-medium leading-tight text-forest">
          The market is a living organism.
        </h3>
        <p className="font-sans text-base text-sage leading-relaxed">
          Our proprietary pulse engine synthesizes market breadth, volume momentum, institutional FII/DII positioning, and volatility into a daily tactical posture. This guides our active equity and F&amp;O setups.
        </p>
        
        <div className="grid grid-cols-3 gap-4">
          {[
            { k: "Posture", v: "Neutral", active: true },
            { k: "Breadth", v: "62%", active: false },
            { k: "Risk Idx", v: "0.38", active: false },
          ].map((m) => (
            <div 
              key={m.k} 
              className={`p-4 rounded-2xl border transition-all duration-300 ${
                m.active 
                  ? "border-emerald bg-emerald/5 text-emerald" 
                  : "border-sage/10 bg-canvas/40 text-forest"
              }`}
            >
              <div className="text-[10px] uppercase tracking-wider text-sage font-semibold mb-1">{m.k}</div>
              <div className="font-heading text-lg font-bold">{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
