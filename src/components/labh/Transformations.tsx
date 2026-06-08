import { useState } from "react";

const STORIES = [
  {
    before: "Confused investor chasing tips",
    after: "Disciplined long-term compounder",
    name: "Mehul P., Ahmedabad",
    detail: "Consolidated 47 random holdings into a 14-stock conviction portfolio. 3-year XIRR 28.4%.",
  },
  {
    before: "F&O gambler, no edge",
    after: "Structured options income strategist",
    name: "Priyanka R., Surat",
    detail: "Replaced directional trading with theta-positive spreads. Monthly yield: 1.8% on capital.",
  },
  {
    before: "Conservative FD-only saver",
    after: "Balanced wealth builder",
    name: "Anil J., Vadodara",
    detail: "Moved 40% from FDs into a hybrid equity/debt mandate. Inflation-adjusted return doubled.",
  },
  {
    before: "Family business, no liquidity plan",
    after: "Multigenerational wealth architecture",
    name: "Shah Family, Rajkot",
    detail: "Built a 20-year structured liquidity & succession plan with insurance + equity sleeves.",
  },
];

export function Transformations() {
  const [i, setI] = useState(0);
  const s = STORIES[i];
  return (
    <div>
      <h3 className="text-heading font-medium leading-tight text-obsidian">
        We track becoming.
      </h3>

      <div className="mt-8 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-stretch">
        {/* Active Transformation Card */}
        <div className="bg-linen text-obsidian p-6 rounded-[32px] border border-obsidian flex flex-col justify-between space-y-6">
          <div>
            <div className="text-label uppercase tracking-wider text-graphite mb-6">
              TRANSFORMATION {String(i+1).padStart(2,"0")} / {String(STORIES.length).padStart(2,"0")}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center">
              <div>
                <div className="text-label uppercase tracking-wider text-graphite">BEFORE</div>
                <div className="text-heading-sm mt-2 text-graphite font-normal leading-tight">{s.before}</div>
              </div>
              <div className="text-obsidian text-2xl text-center hidden md:block">→</div>
              <div>
                <div className="text-label uppercase tracking-wider text-obsidian">AFTER</div>
                <div className="text-heading-sm mt-2 font-medium text-obsidian leading-tight">{s.after}</div>
              </div>
            </div>
            <p className="font-sans text-body text-graphite mt-8 max-w-xl leading-relaxed">
              {s.detail.split(" ").map((word, idx) => {
                if (word.includes("%") || word.match(/\d/)) {
                  return <span key={idx} className="font-mono font-medium text-obsidian">{word} </span>;
                }
                return word + " ";
              })}
            </p>
          </div>
          <div className="text-label uppercase tracking-wider text-obsidian">— {s.name}</div>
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
                className={`block w-full text-left p-4 rounded-[32px] border transition duration-200 cursor-pointer ${
                  isActive 
                    ? "border-obsidian bg-sand text-obsidian" 
                    : "border-obsidian/10 bg-linen hover:bg-sand/30 text-obsidian/75"
                }`}
              >
                <div className="text-[10px] font-mono text-graphite">{String(idx+1).padStart(2,"0")}</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider">{st.after}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
