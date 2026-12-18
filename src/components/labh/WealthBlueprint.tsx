import { useMemo, useState } from "react";

export function WealthBlueprint() {
  const [age, setAge] = useState(32);
  const [income, setIncome] = useState(1800000);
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
    if (v >= 1e7) return `₹${(v / 1e7).toFixed(2)} Cr`;
    if (v >= 1e5) return `₹${(v / 1e5).toFixed(1)} L`;
    return `₹${Math.round(v).toLocaleString("en-IN")}`;
  };

  return (
    <div className="grid lg:grid-cols-2 gap-10 items-start card-cloud text-left">
      <div>
        <div className="text-[12px] font-semibold text-metric-blue">
          Compounding Simulator · 13% Target CAGR
        </div>
        <h3 className="text-card-bevel mt-2">
          Your future, plotted.
        </h3>
        <p className="text-[17px] text-body-gray mt-3 max-w-md leading-relaxed">
          Estimate your trajectory based on active monthly SIP contributions and initial capital.
        </p>

        <div className="mt-8 space-y-6 max-w-md">
          {[
            { k: "Your Current Age", v: age, min: 22, max: 58, step: 1, set: setAge, fmt: (x: number) => `${x} yrs` },
            { k: "Annual Income", v: income, min: 600000, max: 20000000, step: 100000, set: setIncome, fmt },
            { k: "Current Savings", v: savings, min: 0, max: 50000000, step: 50000, set: setSavings, fmt },
            { k: "Monthly Investment (SIP)", v: monthly, min: 5000, max: 500000, step: 5000, set: setMonthly, fmt },
          ].map((f) => (
            <div key={f.k}>
              <div className="flex justify-between text-[13px] font-medium text-body-gray mb-2">
                <span>{f.k}</span>
                <span className="font-mono-num text-[14px] font-semibold text-ink">
                  {f.fmt(f.v as number)}
                </span>
              </div>
              <input
                type="range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={f.v as number}
                onChange={(e) => (f.set as (n: number) => void)(+e.target.value)}
                className="w-full cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[20px] p-7 sm:p-8 bg-paper-white text-left">
        <div className="text-[11px] font-mono-num font-semibold uppercase tracking-wider text-body-gray">
          PROJECTED WEALTH AT AGE 60 (13% CAGR)
        </div>
        <div
          className="text-ink mt-3 font-semibold font-mono-num"
          style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)", letterSpacing: "-0.03em" }}
        >
          {fmt(fv)}
        </div>
        <div className="h-px bg-black/[0.08] my-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-5">
          {[
            { k: "Years to compound", v: `${years} Years`, accent: "text-ink" },
            { k: "Total invested capital", v: fmt(savings + monthly * 12 * years), accent: "text-ink" },
            { k: "Wealth multiplier", v: `${(fv / (savings + monthly * 12 * years || 1)).toFixed(1)}×`, accent: "text-metric-blue" },
            { k: "Est. Monthly Yield (4%)", v: fmt((fv * 0.04) / 12), accent: "text-[#229b00]" },
          ].map((m) => (
            <div key={m.k} className="pb-3 border-b border-black/[0.06] sm:border-0 sm:pb-0">
              <div className="text-[12px] text-body-gray">{m.k}</div>
              <div className={`font-mono-num text-[20px] mt-1 font-semibold ${m.accent}`}>{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
