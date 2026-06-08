import { useMemo, useState } from "react";

export function WealthBlueprint() {
  const [age, setAge] = useState(32);
  const [income, setIncome] = useState(1800000); // INR yearly
  const [savings, setSavings] = useState(800000);
  const [monthly, setMonthly] = useState(35000);

  const years = 60 - age;
  const fv = useMemo(() => {
    const r = 0.13 / 12;
    const n = years * 12;
    const sipFv = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const lumpFv = savings * Math.pow(1.13, years);
    return sipFv + lumpFv;
  }, [age, savings, monthly, years]);

  const fmt = (v: number) => {
    if (v >= 1e7) return `₹${(v/1e7).toFixed(2)} Cr`;
    if (v >= 1e5) return `₹${(v/1e5).toFixed(1)} L`;
    return `₹${Math.round(v).toLocaleString("en-IN")}`;
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
      <div>
        <h3 className="text-heading font-medium leading-tight text-obsidian">
          Your future, plotted.
        </h3>
        <p className="font-sans text-body text-graphite mt-6 max-w-md leading-relaxed">
          Three inputs. One trajectory. The Blueprint is a starting frame — your real plan is
          authored with our wealth desk.
        </p>

        <div className="mt-8 space-y-5 max-w-md">
          {[
            { k: "Age", v: age, min: 22, max: 58, step: 1, set: setAge, fmt: (x: number) => `${x} yrs` },
            { k: "Annual Income", v: income, min: 600000, max: 20000000, step: 100000, set: setIncome, fmt },
            { k: "Current Savings", v: savings, min: 0, max: 50000000, step: 50000, set: setSavings, fmt },
            { k: "Monthly Investment", v: monthly, min: 5000, max: 500000, step: 5000, set: setMonthly, fmt },
          ].map((f) => (
            <div key={f.k}>
              <div className="flex justify-between text-label uppercase tracking-wider text-graphite mb-2">
                <span>{f.k}</span>
                <span className="font-mono text-xs font-medium text-obsidian">{f.fmt(f.v as number)}</span>
              </div>
              <input
                type="range" min={f.min} max={f.max} step={f.step} value={f.v as number}
                onChange={(e) => (f.set as (n: number) => void)(+e.target.value)}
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

      <div className="bg-linen border border-obsidian p-6 md:p-8 rounded-[32px]">
        <div className="text-label uppercase tracking-wider text-graphite">Projected at age 60 · 13% CAGR</div>
        <div className="font-mono text-obsidian mt-4 font-medium" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "-1px" }}>
          {fmt(fv)}
        </div>
        <div className="h-px bg-obsidian/10 my-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-5">
          {[
            { k: "Years to compound", v: `${years}` },
            { k: "Total invested",   v: fmt(savings + monthly * 12 * years) },
            { k: "Wealth multiplier",v: `${(fv / (savings + monthly * 12 * years || 1)).toFixed(1)}×` },
            { k: "Monthly @ 60 (4%)", v: fmt(fv * 0.04 / 12) },
          ].map((m) => (
            <div key={m.k} className="pb-3 border-b border-obsidian/10 sm:border-0 sm:pb-0">
              <div className="text-label uppercase tracking-wider text-graphite">{m.k}</div>
              <div className="font-mono text-heading-sm mt-1 font-medium text-obsidian">{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
