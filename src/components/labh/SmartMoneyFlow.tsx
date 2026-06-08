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
      p.style.strokeDasharray = `${len * 0.1} ${len}`;
      p.style.strokeDashoffset = `${len}`;
      p.style.animation = `dash 8s linear ${i * 0.5}s infinite`;
    });
    const style = document.createElement("style");
    style.textContent = `@keyframes dash { to { stroke-dashoffset: 0; } }`;
    document.head.appendChild(style);
    return () => { style.remove(); };
  }, []);

  const sources = [
    { id: "fii", label: "FII", x: 80, y: 120 },
    { id: "dii", label: "DII", x: 80, y: 260 },
    { id: "retail", label: "Retail", x: 80, y: 400 },
  ];
  const sinks = [
    { id: "fin", label: "Financials", x: 820, y: 90 },
    { id: "it", label: "IT", x: 820, y: 180 },
    { id: "energy", label: "Energy", x: 820, y: 270 },
    { id: "consumer", label: "Consumer", x: 820, y: 360 },
    { id: "auto", label: "Auto", x: 820, y: 450 },
  ];

  const curve = (x1: number, y1: number, x2: number, y2: number) => {
    const cx1 = x1 + 260, cx2 = x2 - 260;
    return `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`;
  };

  return (
    <svg ref={ref} viewBox="0 0 900 520" className="w-full h-auto" data-cursor="Tracking capital">
      <defs>
        <linearGradient id="flowObsidian" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(17, 17, 17, 0)" />
          <stop offset=".5" stopColor="rgba(17, 17, 17, 0.65)" />
          <stop offset="1" stopColor="rgba(17, 17, 17, 0)" />
        </linearGradient>
        <linearGradient id="flowGraphite" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(97, 94, 91, 0)" />
          <stop offset=".5" stopColor="rgba(97, 94, 91, 0.4)" />
          <stop offset="1" stopColor="rgba(97, 94, 91, 0)" />
        </linearGradient>
      </defs>

      {sources.flatMap((s) =>
        sinks.map((t, j) => (
          <path
            key={s.id + t.id}
            data-flow
            d={curve(s.x, s.y, t.x, t.y)}
            fill="none"
            stroke={j % 2 ? "url(#flowGraphite)" : "url(#flowObsidian)"}
            strokeWidth={1}
            opacity={0.8}
          />
        ))
      )}

      {sources.map((s) => (
        <g key={s.id}>
          <circle cx={s.x} cy={s.y} r={6} fill="var(--color-obsidian)" />
          <circle cx={s.x} cy={s.y} r={16} fill="none" stroke="var(--color-obsidian)" strokeWidth={1} opacity={0.15} />
          <text 
            x={s.x - 18} y={s.y + 4} 
            textAnchor="end" 
            fill="var(--color-obsidian)" 
            fontSize="12" 
            fontWeight="500" 
            fontFamily="var(--font-geist)" 
            letterSpacing="0.05em"
          >
            {s.label.toUpperCase()}
          </text>
        </g>
      ))}
      {sinks.map((t) => (
        <g key={t.id}>
          <circle cx={t.x} cy={t.y} r={4} fill="var(--color-obsidian)" />
          <text 
            x={t.x + 14} y={t.y + 4} 
            fill="var(--color-obsidian)" 
            fontSize="12" 
            fontWeight="500" 
            fontFamily="var(--font-geist)" 
            letterSpacing="0.05em"
          >
            {t.label.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
}
