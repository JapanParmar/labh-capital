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
    <div className="grid lg:grid-cols-2 gap-12 items-start bg-white text-forest p-8 rounded-3xl border border-sage/10 shadow-sm text-left">
      <div>
        <div className="inline-block bg-emerald/10 text-emerald text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
          Compounding Simulator
        </div>
        <h3 className="text-3xl font-display font-medium leading-tight text-forest mt-4">
          Your future, plotted.
        </h3>
        <p className="font-sans text-base text-sage mt-6 max-w-md leading-relaxed">
          Estimate your trajectory based on active monthly contributions and initial savings, targeted at 13% average compounding CAGR.
        </p>

        <div className="mt-8 space-y-6 max-w-md">
          {[
            { k: "Your Current Age", v: age, min: 22, max: 58, step: 1, set: setAge, fmt: (x: number) => `${x} yrs` },
            { k: "Annual Income", v: income, min: 600000, max: 20000000, step: 100000, set: setIncome, fmt },
            { k: "Current Savings", v: savings, min: 0, max: 50000000, step: 50000, set: setSavings, fmt },
            { k: "Monthly Investment (SIP)", v: monthly, min: 5000, max: 500000, step: 5000, set: setMonthly, fmt },
          ].map((f) => (
            <div key={f.k}>
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-sage mb-2">
                <span>{f.k}</span>
                <span className="font-mono text-sm text-forest">{f.fmt(f.v as number)}</span>
              </div>
              <input
                type="range" min={f.min} max={f.max} step={f.step} value={f.v as number}
                onChange={(e) => (f.set as (n: number) => void)(+e.target.value)}
                data-cursor="Adjust"
                className="w-full accent-emerald cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="border border-sage/10 rounded-2xl p-8 bg-canvas/30 text-left">
        <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-sage">PROJECTED WEALTH AT AGE 60 (13% CAGR)</div>
        <div className="font-heading text-emerald mt-4 font-bold" style={{ fontSize: "clamp(2rem, 3.5vw, 3.2rem)", letterSpacing: "-1px" }}>
          {fmt(fv)}
        </div>
        <div className="h-px bg-sage/15 my-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-5">
          {[
            { k: "Years to compound", v: `${years} Years` },
            { k: "Total invested capital",   v: fmt(savings + monthly * 12 * years) },
            { k: "Wealth multiplier",v: `${(fv / (savings + monthly * 12 * years || 1)).toFixed(1)}×` },
            { k: "Est. Monthly Yield (4%)", v: fmt(fv * 0.04 / 12) },
          ].map((m) => (
            <div key={m.k} className="pb-3 border-b border-sage/10 sm:border-0 sm:pb-0">
              <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-sage">{m.k}</div>
              <div className="font-heading text-lg mt-1 font-bold text-forest">{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
