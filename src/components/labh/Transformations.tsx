import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORIES = [
  {
    before: "Confused investor chasing tips",
    after: "Disciplined QGLP compounder",
    name: "Mehul P., Ahmedabad",
    detail: "Consolidated 47 random stock holdings into a 14-stock Motilal Oswal conviction portfolio. 3-year XIRR reached 28.4%.",
  },
  {
    before: "F&O gambler, no statistical edge",
    after: "Option Store income strategist",
    name: "Priyanka R., Surat",
    detail: "Replaced speculative directional trades with theta-positive spreads. Generates monthly yield of 1.8% on capital.",
  },
  {
    before: "Conservative FD-only saver",
    after: "Balanced wealth builder",
    name: "Anil J., Vadodara",
    detail: "Moved 40% from low-yield fixed deposits into a diversified equity/bond mandate. Inflation-adjusted return doubled.",
  },
  {
    before: "Family business, no liquidity plan",
    after: "Generational wealth architecture",
    name: "Shah Family, Rajkot",
    detail: "Designed a 20-year structured liquidity and succession plan combining PMS sleeves with custom mutual fund allocations.",
  },
];

export function Transformations() {
  const [i, setI] = useState(0);
  const s = STORIES[i];
  return (
    <div className="card-cloud text-left">
      <div className="space-y-2">
        <div className="text-[12px] font-semibold text-metric-blue">
          Success Case Studies
        </div>
        <h3 className="text-card-bevel">
          We track becoming.
        </h3>
      </div>

      <div className="mt-8 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-stretch">
        <div className="bg-paper-white text-ink p-6 sm:p-7 rounded-[20px] flex flex-col justify-between space-y-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between h-full space-y-6"
            >
              <div>
                <div className="font-mono-num text-[11px] font-semibold text-body-gray mb-6">
                  TRANSFORMATION {String(i + 1).padStart(2, "0")} / {String(STORIES.length).padStart(2, "0")}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-5 items-center">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-body-gray">Before</div>
                    <div className="text-[17px] mt-1 text-body-gray font-medium leading-snug">
                      {s.before}
                    </div>
                  </div>
                  <div className="text-metric-blue text-xl text-center hidden md:block">→</div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#229b00] font-semibold">
                      After
                    </div>
                    <div className="text-[17px] mt-1 font-semibold text-ink leading-snug">
                      {s.after}
                    </div>
                  </div>
                </div>
                <p className="text-[16px] text-ink mt-7 max-w-xl leading-relaxed">
                  {s.detail.split(" ").map((word, idx) => {
                    if (word.includes("%") || word.match(/\d/)) {
                      return (
                        <span key={idx} className="font-mono-num text-metric-blue font-semibold">
                          {word}{" "}
                        </span>
                      );
                    }
                    return word + " ";
                  })}
                </p>
              </div>
              <div className="text-[13px] font-semibold text-body-gray">— {s.name}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="space-y-2.5 flex flex-col justify-center">
          {STORIES.map((st, idx) => {
            const isActive = idx === i;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setI(idx)}
                className={`relative block w-full text-left px-5 py-4 rounded-[16px] transition-colors cursor-pointer z-10 ${
                  isActive ? "text-cloud-card font-semibold" : "bg-paper-white text-ink hover:bg-paper-white/80"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="transformation-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-charcoal rounded-[16px] -z-10"
                  />
                )}
                <div className={`font-mono-num text-[10px] ${isActive ? "text-cloud-card/65" : "text-body-gray"}`}>
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <div className="mt-0.5 text-[14px]">{st.after}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
