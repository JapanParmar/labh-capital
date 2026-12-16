import { useMemo, useState } from "react";

/** Portfolio Doctor — interactive sliders simulate a portfolio's health. */
export function PortfolioDoctor() {
  const [alloc, setAlloc] = useState({ equity: 60, debt: 20, gold: 10, intl: 5, cash: 5 });

  const set = (k: keyof typeof alloc, v: number) => {
    const others = (Object.keys(alloc) as (keyof typeof alloc)[]).filter((x) => x !== k);
    const remain = 100 - v;
    const sumOthers = others.reduce((s, x) => s + alloc[x], 0) || 1;
    const next: typeof alloc = { ...alloc, [k]: v };
    others.forEach((x) => { next[x] = Math.max(0, Math.round((alloc[x] / sumOthers) * remain)); });
    setAlloc(next);
  };

  const { health, diversification, risk, opportunity } = useMemo(() => {
    const div = 100 - Math.max(...Object.values(alloc));
    const eq = alloc.equity;
    const risk = Math.round(eq * 0.7 + alloc.intl * 0.4 - alloc.debt * 0.2);
    const opp = Math.round(eq * 0.5 + alloc.intl * 0.6 + alloc.gold * 0.2);
    const health = Math.round((div * 0.4 + (100 - Math.abs(60 - eq)) * 0.3 + (100 - Math.abs(15 - alloc.debt)) * 0.3));
    return {
      health: Math.max(20, Math.min(98, health)),
      diversification: Math.max(20, Math.min(98, div + 30)),
      risk: Math.max(10, Math.min(95, risk)),
      opportunity: Math.max(15, Math.min(95, opp)),
    };
  }, [alloc]);

  // Luxury Indian Theme Palette
  const segs = [
    { k: "equity", label: "Equity",  color: "#104f37" }, // Emerald
    { k: "debt",   label: "Debt",    color: "#b89047" }, // Gold
    { k: "gold",   label: "Gold",    color: "#f1ebd9" }, // Soft Gold
    { k: "intl",   label: "Intl",    color: "#cde3d8" }, // Sage Tint
    { k: "cash",   label: "Cash",    color: "#cbd5e1" }, // Muted slate
  ] as const;

  let acc = 0;
  const cx = 180, cy = 180, R = 130;
  const ring = segs.map((s) => {
    const v = alloc[s.k];
    const start = (acc / 100) * Math.PI * 2 - Math.PI / 2;
    acc += v;
    const end = (acc / 100) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + Math.cos(start) * R, y1 = cy + Math.sin(start) * R;
    const x2 = cx + Math.cos(end) * R,   y2 = cy + Math.sin(end) * R;
    const large = end - start > Math.PI ? 1 : 0;
    return { ...s, v, d: `M ${cx} ${cy} L ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} Z` };
  });

  return (
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center bg-white text-forest p-8 rounded-3xl border border-sage/10 shadow-sm text-left">
      <div>
        <div className="inline-block bg-emerald/10 text-emerald text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
          Portfolio Diagnostician
        </div>
        <h3 className="text-3xl font-display font-medium leading-tight text-forest mt-4">
          Your portfolio is a living ecosystem.
        </h3>
        <p className="font-sans text-base text-sage mt-6 max-w-md leading-relaxed">
          Adjust the allocation sliders below. Watch how diversification, risk index, and asset health respond in real time, then request an audit.
        </p>

        <div className="mt-8 space-y-6 max-w-md">
          {segs.map((s) => (
            <div key={s.k}>
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-sage mb-2">
                <span>{s.label}</span>
                <span className="font-mono text-sm text-forest">{alloc[s.k]}%</span>
              </div>
              <input
                type="range" min={0} max={100} value={alloc[s.k]}
                onChange={(e) => set(s.k, +e.target.value)}
                data-cursor="Adjust"
                className="w-full accent-emerald cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <svg viewBox="0 0 360 360" className="w-full max-w-[280px] mx-auto overflow-visible select-none">
          <circle cx={cx} cy={cy} r={R + 8} fill="none" stroke="var(--color-sage)" strokeWidth={1} opacity={0.12} />
          {ring.map((r) => (
            <path key={r.k} d={r.d} fill={r.color} opacity={0.9} stroke="var(--color-surface)" strokeWidth={2} />
          ))}
          <circle cx={cx} cy={cy} r={65} fill="var(--color-surface)" stroke="var(--color-sage)" strokeWidth={1} opacity={0.15} />
          <circle cx={cx} cy={cy} r={60} fill="var(--color-surface)" />
          <text x={cx} y={cy - 6} textAnchor="middle" fill="var(--color-sage)" fontSize="11" fontWeight="600" fontFamily="var(--font-outfit)" letterSpacing="0.05em">HEALTH</text>
          <text x={cx} y={cy + 22} textAnchor="middle" fill="var(--color-emerald)" fontSize="32" fontWeight="700" fontFamily="var(--font-outfit)">{health}</text>
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { k: "Diversified", v: diversification },
            { k: "Risk Index", v: risk },
            { k: "Opportunity", v: opportunity },
          ].map((m) => (
            <div key={m.k} className="border border-sage/15 p-4 rounded-xl bg-canvas/30 text-left">
              <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-sage leading-tight mb-2">{m.k}</div>
              <div className="text-lg text-forest font-bold">
                {m.v}<span className="text-[10px] opacity-60">/100</span>
              </div>
              <div className="h-1.5 mt-2 bg-white rounded-full overflow-hidden border border-sage/10">
                <div className="h-full bg-emerald" style={{ width: `${m.v}%` }} />
              </div>
            </div>
          ))}
        </div>

        <a href="#talk-to-advisor" className="btn-primary w-full block text-center">
          Request Professional Audit →
        </a>
      </div>
    </div>
  );
}
