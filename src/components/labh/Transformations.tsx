import { useState } from "react";

const STORIES = [
  {
    before: "Confused investor chasing tips",
    after: "Disciplined long-term compounder",
    name: "Mehul P., Ahmedabad",
    detail: "Consolidated 47 random stock holdings into a 14-stock conviction portfolio. 3-year XIRR reached 28.4%.",
  },
  {
    before: "F&O gambler, no statistical edge",
    after: "Structured options income strategist",
    name: "Priyanka R., Surat",
    detail: "Replaced speculative directional trades with theta-positive spreads. Generates monthly yield of 1.8% on capital.",
  },
  {
    before: "Conservative FD-only saver",
    after: "Balanced wealth builder",
    name: "Anil J., Vadodara",
    detail: "Moved 40% from low-yield fixed deposits into a diversified equity/debt mandate. Inflation-adjusted return doubled.",
  },
  {
    before: "Family business, no liquidity plan",
    after: "Generational wealth architecture",
    name: "Shah Family, Rajkot",
    detail: "Designed a 20-year structured liquidity and succession plan combining insurance sleeves with custom mutual fund allocations.",
  },
];

export function Transformations() {
  const [i, setI] = useState(0);
  const s = STORIES[i];
  return (
    <div className="bg-white text-forest p-8 rounded-3xl border border-sage/10 shadow-sm text-left">
      <div className="space-y-2">
        <div className="inline-block bg-emerald/10 text-emerald text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
          Success Case Studies
        </div>
        <h3 className="text-3xl font-display font-medium leading-tight text-forest">
          We track becoming.
        </h3>
      </div>

      <div className="mt-8 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-stretch">
        {/* Active Transformation Card */}
        <div className="border border-sage/10 bg-canvas/30 text-forest p-6 rounded-2xl flex flex-col justify-between space-y-6">
          <div>
            <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-sage mb-6">
              TRANSFORMATION {String(i+1).padStart(2,"0")} / {String(STORIES.length).padStart(2,"0")}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center">
              <div>
                <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-sage">BEFORE</div>
                <div className="text-base mt-2 text-sage font-medium leading-tight">{s.before}</div>
              </div>
              <div className="text-gold text-xl text-center hidden md:block">→</div>
              <div>
                <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald">AFTER</div>
                <div className="text-base mt-2 font-bold text-emerald leading-tight">{s.after}</div>
              </div>
            </div>
            <p className="font-sans text-base text-forest mt-8 max-w-xl leading-relaxed">
              {s.detail.split(" ").map((word, idx) => {
                if (word.includes("%") || word.match(/\d/)) {
                  return <span key={idx} className="font-mono text-emerald font-bold">{word} </span>;
                }
                return word + " ";
              })}
            </p>
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-gold">— {s.name}</div>
        </div>

        {/* Tab buttons */}
        <div className="space-y-3 flex flex-col justify-center">
          {STORIES.map((st, idx) => {
            const isActive = idx === i;
            return (
              <button
                key={idx}
                onClick={() => setI(idx)}
                data-cursor="Read"
                className={`block w-full text-left p-4 rounded-xl border transition duration-200 cursor-pointer ${
                  isActive 
                    ? "border-emerald bg-emerald/5 text-emerald font-bold" 
                    : "border-sage/20 bg-white hover:border-sage text-sage"
                }`}
              >
                <div className="text-[9px] font-mono font-semibold text-sage">{String(idx+1).padStart(2,"0")}</div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wider">{st.after}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
