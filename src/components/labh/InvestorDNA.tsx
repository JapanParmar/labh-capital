import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ARCHETYPES = [
  { id: "wealth", name: "Wealth Builder", trait: "Patience compounds. You play decades, not days. Focused on structural multi-baggers." },
  { id: "alpha",  name: "Alpha Hunter",   trait: "You hunt asymmetry. Concentrated bets, sharp conviction, looking for momentum spikes." },
  { id: "income", name: "Income Architect", trait: "Cashflow over capital gains. You build dividend streams and theta-positive spreads." },
  { id: "protect",name: "Capital Protector", trait: "Preservation first. You ask 'what can break?' before allocating any rupee." },
  { id: "legacy", name: "Legacy Creator", trait: "Multigenerational thinking. You invest for grandchildren and secure family assets." },
];

const QUESTIONS = [
  { q: "A 30% drawdown hits your portfolio overnight. Your first instinct?", a: [
    { t: "Buy more, this is a premium opportunity", w: "alpha" },
    { t: "Hold and rebalance methodically", w: "wealth" },
    { t: "Trim risk immediately, protect capital", w: "protect" },
    { t: "Check if dividends still cover your monthly needs", w: "income" },
  ]},
  { q: "Your ideal investment horizon feels like…", a: [
    { t: "A few quarters or swing cycle", w: "alpha" },
    { t: "A couple of years to unlock growth", w: "wealth" },
    { t: "Lifetimes and generational succession", w: "legacy" },
    { t: "Immediate monthly cash returns", w: "income" },
  ]},
  { q: "Most important metric to you?", a: [
    { t: "Compound annual growth rate (CAGR)", w: "wealth" },
    { t: "Alpha outperformance vs Nifty 50", w: "alpha" },
    { t: "Yield on cost / cash distributions", w: "income" },
    { t: "Max historical drawdown limit", w: "protect" },
  ]},
];

export function InvestorDNA() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});

  const pick = (w: string) => {
    const next = { ...scores, [w]: (scores[w] ?? 0) + 1 };
    setScores(next);
    setStep((s) => s + 1);
  };

  const result = step >= QUESTIONS.length
    ? ARCHETYPES.find((a) => a.id === Object.entries(scores).sort((a,b) => b[1]-a[1])[0]?.[0]) ?? ARCHETYPES[0]
    : null;

  return (
    <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 items-center bg-white text-forest p-8 rounded-3xl border border-sage/10 shadow-sm">
      <div className="text-left space-y-4">
        <div className="inline-block bg-emerald/10 text-emerald text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
          Investor Diagnosis
        </div>
        <h3 className="text-3xl font-display font-medium leading-tight text-forest">
          Every investor has a signature.
        </h3>
        <p className="font-sans text-base text-sage leading-relaxed">
          Not a generic quiz. This short diagnostic reveals the risk operating system behind your decisions — and helps us customize your wealth mandate.
        </p>
      </div>

      <div className="border border-sage/10 rounded-2xl p-8 bg-canvas/35 min-h-[420px] relative overflow-hidden flex flex-col justify-between text-left">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-wider text-sage mb-6">
            {result ? "Result Resolved" : `Question ${step + 1} of ${QUESTIONS.length}`}
          </div>
          
          <AnimatePresence mode="wait">
            {!result && (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
                transition={{ duration: 0.4 }}
              >
                <h4 className="text-lg text-forest font-semibold max-w-md">{QUESTIONS[step].q}</h4>
                <div className="mt-6 grid gap-3">
                  {QUESTIONS[step].a.map((opt) => (
                    <button
                      key={opt.t}
                      onClick={() => pick(opt.w)}
                      data-cursor="Select"
                      className="text-left p-4 rounded-xl border border-sage/20 bg-white hover:border-emerald hover:bg-emerald/5 hover:text-emerald transition duration-200 group text-sm font-medium text-forest cursor-pointer"
                    >
                      <span className="text-gold group-hover:text-emerald mr-3">→</span>
                      {opt.t}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
            {result && (
              <motion.div
                key="r"
                initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-gold">Your Archetype</div>
                <h4 className="text-2xl text-emerald font-bold">{result.name}</h4>
                <p className="font-sans text-base text-sage leading-relaxed max-w-md">{result.trait}</p>
                <button
                  onClick={() => { setStep(0); setScores({}); }}
                  data-cursor="Reset"
                  className="mt-8 text-xs font-semibold uppercase tracking-wider text-gold hover:text-emerald transition cursor-pointer"
                >
                  ← Re-run diagnostic
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* progress bar */}
        <div className="absolute left-0 bottom-0 right-0 h-1.5 bg-sage/10">
          <div 
            className="h-full bg-emerald" 
            style={{
              width: `${(Math.min(step, QUESTIONS.length) / QUESTIONS.length) * 100}%`,
              transition: "width .5s ease",
            }} 
          />
        </div>
      </div>
    </div>
  );
}
