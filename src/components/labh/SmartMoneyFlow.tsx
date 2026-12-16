import { useEffect, useRef } from "react";

/**
 * "Capital flows like rivers" — animated SVG flow lines representing
 * FII/DII/institutional capital moving between sector nodes.
 */
export function SmartMoneyFlow() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current!;
    const paths = svg.querySelectorAll<SVGPathElement>("path[data-flow]");
    paths.forEach((p, i) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len * 0.15} ${len}`;
      p.style.strokeDashoffset = `${len}`;
      p.style.animation = `dash 6s linear ${i * 0.4}s infinite`;
    });
    const style = document.createElement("style");
    style.textContent = `@keyframes dash { to { stroke-dashoffset: 0; } }`;
    document.head.appendChild(style);
    return () => { style.remove(); };
  }, []);

  const sources = [
    { id: "fii", label: "FII (Foreign)", x: 80, y: 120 },
    { id: "dii", label: "DII (Domestic)", x: 80, y: 260 },
    { id: "hni", label: "HNI Desk", x: 80, y: 400 },
  ];
  const sinks = [
    { id: "fin", label: "Financials", x: 820, y: 90 },
    { id: "it", label: "IT / Tech", x: 820, y: 180 },
    { id: "energy", label: "Energy & Infra", x: 820, y: 270 },
    { id: "consumer", label: "Consumption", x: 820, y: 360 },
    { id: "auto", label: "Auto / Metals", x: 820, y: 450 },
  ];

  const curve = (x1: number, y1: number, x2: number, y2: number) => {
    const cx1 = x1 + 260, cx2 = x2 - 260;
    return `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`;
  };

  return (
    <svg ref={ref} viewBox="0 0 900 520" className="w-full h-auto" data-cursor="Tracking capital">
      <defs>
        <linearGradient id="flowEmerald" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(16, 79, 55, 0)" />
          <stop offset=".5" stopColor="rgba(16, 79, 55, 0.7)" />
          <stop offset="1" stopColor="rgba(16, 79, 55, 0)" />
        </linearGradient>
        <linearGradient id="flowGold" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(184, 144, 71, 0)" />
          <stop offset=".5" stopColor="rgba(184, 144, 71, 0.6)" />
          <stop offset="1" stopColor="rgba(184, 144, 71, 0)" />
        </linearGradient>
      </defs>

      {sources.flatMap((s) =>
        sinks.map((t, j) => (
          <path
            key={s.id + t.id}
            data-flow
            d={curve(s.x, s.y, t.x, t.y)}
            fill="none"
            stroke={j % 2 ? "url(#flowGold)" : "url(#flowEmerald)"}
            strokeWidth={1.5}
            opacity={0.8}
          />
        ))
      )}

      {sources.map((s) => (
        <g key={s.id}>
          <circle cx={s.x} cy={s.y} r={7} fill="var(--color-emerald)" />
          <circle cx={s.x} cy={s.y} r={16} fill="none" stroke="var(--color-gold)" strokeWidth={1} opacity={0.3} />
          <text 
            x={s.x - 20} y={s.y + 4} 
            textAnchor="end" 
            fill="var(--color-forest)" 
            fontSize="13" 
            fontWeight="600" 
            fontFamily="var(--font-outfit)" 
            letterSpacing="0.05em"
          >
            {s.label.toUpperCase()}
          </text>
        </g>
      ))}
      {sinks.map((t) => (
        <g key={t.id}>
          <circle cx={t.x} cy={t.y} r={5} fill="var(--color-gold)" />
          <text 
            x={t.x + 16} y={t.y + 4} 
            fill="var(--color-forest)" 
            fontSize="13" 
            fontWeight="600" 
            fontFamily="var(--font-outfit)" 
            letterSpacing="0.05em"
          >
            {t.label.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
}
