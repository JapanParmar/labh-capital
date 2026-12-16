import { useState, useRef } from "react";

export function WealthEngine() {
  const [activeX, setActiveX] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate 20 years compounding curve (13% CAGR)
  const baseLump = 1000000;
  const annualContrib = 240000;
  const cagr = 0.13;

  const data = Array.from({ length: 21 }).map((_, i) => {
    let value = baseLump * Math.pow(1 + cagr, i);
    for (let yr = 1; yr <= i; yr++) {
      value += annualContrib * Math.pow(1 + cagr, i - yr);
    }
    return {
      year: i,
      label: `Yr ${i}`,
      val: Math.round(value),
      optimistic: Math.round(value * (1 + i * 0.035)),
      pessimistic: Math.round(value * (1 - i * 0.025)),
    };
  });

  const maxVal = data[data.length - 1].optimistic;
  const width = 500, height = 300, padding = 40;

  const getCoords = (d: typeof data[0], i: number) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - (d.val / maxVal) * (height - padding * 2);
    const yOpt = height - padding - (d.optimistic / maxVal) * (height - padding * 2);
    const yPes = height - padding - (d.pessimistic / maxVal) * (height - padding * 2);
    return { x, y, yOpt, yPes };
  };

  const coords = data.map((d, i) => getCoords(d, i));

  // Build SVG Paths
  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
  
  // Area path for confidence interval
  const areaPath = [
    ...coords.map((c) => `L ${c.x} ${c.yOpt}`),
    ...[...coords].reverse().map((c) => `L ${c.x} ${c.yPes}`),
  ].join(" ").replace(/^L/, "M") + " Z";

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPos = e.clientX - rect.left;
    const innerW = width - padding * 2;
    const pct = (xPos - padding) / innerW;
    const idx = Math.max(0, Math.min(data.length - 1, Math.round(pct * (data.length - 1))));
    setActiveX(idx);
  };

  const fmt = (v: number) => {
    if (v >= 1e7) return `₹${(v/1e7).toFixed(2)} Cr`;
    if (v >= 1e5) return `₹${(v/1e5).toFixed(1)} L`;
    return `₹${v.toLocaleString("en-IN")}`;
  };

  const activeData = activeX !== null ? data[activeX] : null;
  const activeCoord = activeX !== null ? coords[activeX] : null;

  return (
    <div ref={containerRef} className="w-full relative select-none bg-white text-forest p-6 rounded-3xl border border-sage/10 shadow-sm">
      <svg 
        viewBox={`0 0 ${width} ${height}`} 
        className="w-full h-auto cursor-crosshair overflow-visible"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setActiveX(null)}
      >
        {/* Grids */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--color-sage)" strokeWidth={1} opacity={0.12} />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--color-sage)" strokeWidth={1} opacity={0.12} />
        
        {/* Confidence Interval Fill */}
        <path d={areaPath} fill="var(--color-emerald)" opacity={0.06} />

        {/* Compounding Curve */}
        <path d={linePath} fill="none" stroke="var(--color-emerald)" strokeWidth={3} strokeLinecap="round" />

        {/* Dynamic Indicator Line */}
        {activeCoord && activeData && (
          <g>
            <line x1={activeCoord.x} y1={padding} x2={activeCoord.x} y2={height - padding} stroke="var(--color-gold)" strokeWidth={1} strokeDasharray="3 3" opacity={0.5} />
            <circle cx={activeCoord.x} cy={activeCoord.y} r={5} fill="var(--color-gold)" />
          </g>
        )}

        {/* Year Markers */}
        {coords.filter((_, idx) => idx % 5 === 0).map((c, idx) => (
          <g key={idx}>
            <text x={c.x} y={height - padding + 18} textAnchor="middle" fill="var(--color-sage)" opacity={0.8} fontSize="9" fontWeight="600" fontFamily="var(--font-outfit)">
              {idx === 0 ? "START" : `YR ${idx * 5}`}
            </text>
          </g>
        ))}
      </svg>

      {/* Tooltip Overlay */}
      {activeData && activeCoord && (
        <div 
          className="absolute pointer-events-none border border-sage/15 bg-white p-4 rounded-xl text-xs z-10 shadow-md transition-all duration-150 text-left"
          style={{
            left: `${(activeCoord.x / width) * 100}%`,
            top: `${(activeCoord.y / height) * 100 - 35}%`,
            transform: "translate(-50%, -100%)",
          }}
        >
          <div className="font-bold text-forest mb-2">Year {activeData.year}</div>
          <div className="space-y-1 font-sans">
            <div className="flex justify-between gap-6 text-sage">
              <span>Expected:</span>
              <span className="font-mono font-bold text-emerald">{fmt(activeData.val)}</span>
            </div>
            <div className="flex justify-between gap-6 text-sage">
              <span>Optimistic:</span>
              <span className="font-mono font-bold text-forest">{fmt(activeData.optimistic)}</span>
            </div>
            <div className="flex justify-between gap-6 text-sage">
              <span>Pessimistic:</span>
              <span className="font-mono font-bold text-sage">{fmt(activeData.pessimistic)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
