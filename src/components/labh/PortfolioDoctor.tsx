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

  // Titan Monochromatic Palette
  const segs = [
    { k: "equity", label: "Equity",  color: "var(--color-obsidian)" },
    { k: "debt",   label: "Debt",    color: "var(--color-graphite)" },
    { k: "gold",   label: "Gold",    color: "var(--color-ash)" },
    { k: "intl",   label: "Intl",    color: "var(--color-sand)" },
    { k: "cash",   label: "Cash",    color: "var(--color-linen)" },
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
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 md:gap-12 items-center">
      <div>
        <h3 className="text-heading font-medium leading-tight text-obsidian">
          Your portfolio is a living ecosystem.
        </h3>
        <p className="font-sans text-body text-graphite mt-6 max-w-md leading-relaxed">
          Adjust the allocation. Watch the diagnostic respond in real time. Then book a professional
          review of your actual holdings.
        </p>

        <div className="mt-8 space-y-4 max-w-md">
          {segs.map((s) => (
            <div key={s.k}>
              <div className="flex justify-between text-label uppercase tracking-wider text-graphite mb-2">
                <span>{s.label}</span>
                <span className="font-mono text-xs font-medium" style={{ color: "var(--color-obsidian)" }}>{alloc[s.k]}%</span>
              </div>
              <input
                type="range" min={0} max={100} value={alloc[s.k]}
                onChange={(e) => set(s.k, +e.target.value)}
                data-cursor="Adjust"
                className="w-full accent-obsidian cursor-pointer"
                style={{
                  WebkitAppearance: "none",
                  appearance: "none",
                  background: "var(--color-linen)",
                  height: "4px",
                  borderRadius: "10px",
                  outline: "none"
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <svg viewBox="0 0 360 360" className="w-full max-w-[280px] mx-auto overflow-visible">
          <circle cx={cx} cy={cy} r={R + 8} fill="none" stroke="var(--color-obsidian)" strokeWidth={1} opacity={0.15} />
          {ring.map((r) => (
            <path key={r.k} d={r.d} fill={r.color} opacity={0.9} stroke="var(--color-paper)" strokeWidth={2} />
          ))}
          <circle cx={cx} cy={cy} r={65} fill="var(--color-paper)" stroke="var(--color-obsidian)" strokeWidth={1} />
          <text x={cx} y={cy - 6} textAnchor="middle" fill="var(--color-graphite)" fontSize="10" fontWeight="500" fontFamily="var(--font-geist)" letterSpacing="0.05em">HEALTH</text>
          <text x={cx} y={cy + 22} textAnchor="middle" fill="var(--color-obsidian)" fontSize="32" fontWeight="700" fontFamily="var(--font-geist-mono)" style={{ fontFeatureSettings: '"ss08" on' }}>{health}</text>
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { k: "Diversification", v: diversification },
            { k: "Risk", v: risk },
            { k: "Opportunity", v: opportunity },
          ].map((m) => (
            <div key={m.k} className="bg-linen border border-obsidian p-3 rounded-[32px] text-center">
              <div className="text-caption font-medium uppercase tracking-wider text-graphite leading-tight mb-2">{m.k}</div>
              <div className="text-stat text-obsidian font-medium font-mono">
                {m.v}<span className="text-xs opacity-50 font-sans">/100</span>
              </div>
              <div className="h-1 mt-2 bg-paper rounded-full overflow-hidden border border-obsidian/10">
                <div className="h-full bg-obsidian" style={{ width: `${m.v}%` }} />
              </div>
            </div>
          ))}
        </div>

        <a href="#consult" data-cursor="Request review" className="btn-primary w-full text-center">
          Request Professional Review →
        </a>
      </div>
    </div>
  );
}
