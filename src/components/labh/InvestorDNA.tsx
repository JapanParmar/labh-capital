import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ARCHETYPES = [
  { id: "wealth", name: "Wealth Builder", trait: "Patience compounds. You play decades, not days." },
  { id: "alpha",  name: "Alpha Hunter",   trait: "You hunt asymmetry. Concentrated bets, sharp conviction." },
  { id: "income", name: "Income Architect", trait: "Cashflow over capital gains. You build streams." },
  { id: "protect",name: "Capital Protector", trait: "Preservation first. You ask 'what can break?'" },
  { id: "legacy", name: "Legacy Creator", trait: "Multigenerational thinking. You invest for grandchildren." },
];

const QUESTIONS = [
  { q: "A 30% drawdown hits your portfolio overnight. Your first instinct?", a: [
    { t: "Buy more, this is opportunity", w: "alpha" },
    { t: "Hold and rebalance methodically", w: "wealth" },
    { t: "Trim risk, protect capital", w: "protect" },
    { t: "Check if dividends still cover expenses", w: "income" },
  ]},
  { q: "Your ideal investment horizon feels like…", a: [
    { t: "Quarters", w: "alpha" },
    { t: "Years", w: "wealth" },
    { t: "Lifetimes", w: "legacy" },
    { t: "Whatever pays this month", w: "income" },
  ]},
  { q: "Most important metric to you?", a: [
    { t: "Compound annual growth", w: "wealth" },
    { t: "Alpha vs benchmark", w: "alpha" },
    { t: "Yield on cost", w: "income" },
    { t: "Max drawdown", w: "protect" },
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
    <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 items-center">
      <div>
        <h3 className="text-heading font-medium leading-tight text-obsidian">
          Every investor has a signature.
        </h3>
        <p className="font-sans text-body text-graphite mt-6 max-w-md leading-relaxed">
          Not a quiz. A short diagnostic that reveals the operating system behind your decisions —
          and reshapes how we work with you.
        </p>
      </div>

      <div className="bg-linen border border-obsidian p-8 md:p-10 rounded-[32px] min-h-[420px] relative overflow-hidden flex flex-col justify-between">
        <div>
          <div className="text-label uppercase tracking-wider text-graphite mb-6">
            {result ? "Result" : `Question ${step + 1} of ${QUESTIONS.length}`}
          </div>
          <AnimatePresence mode="wait">
            {!result && (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -14, filter: "blur(8px)" }}
                transition={{ duration: 0.5 }}
              >
                <h4 className="text-heading-sm text-obsidian font-medium max-w-md">{QUESTIONS[step].q}</h4>
                <div className="mt-8 grid gap-3">
                  {QUESTIONS[step].a.map((opt) => (
                    <button
                      key={opt.t}
                      onClick={() => pick(opt.w)}
                      data-cursor="Select"
                      className="text-left p-4 rounded-[160px] border border-obsidian bg-paper hover:bg-onyx hover:text-paper transition duration-200 group text-sm font-medium text-obsidian"
                    >
                      <span className="text-obsidian group-hover:text-paper mr-3 font-medium">→</span>
                      {opt.t}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
            {result && (
              <motion.div
                key="r"
                initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <div className="text-label uppercase tracking-wider text-graphite">Your archetype</div>
                <h4 className="text-heading-lg text-obsidian font-bold">{result.name}</h4>
                <p className="font-sans text-body text-graphite leading-relaxed max-w-md">{result.trait}</p>
                <button
                  onClick={() => { setStep(0); setScores({}); }}
                  data-cursor="Reset"
                  className="mt-8 text-label uppercase tracking-wider text-graphite hover:text-obsidian transition"
                >
                  ← Re-run diagnostic
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* progress bar */}
        <div className="absolute left-0 bottom-0 right-0 h-1.5 bg-sand">
          <div 
            className="h-full bg-onyx" 
            style={{
              width: `${(Math.min(step, QUESTIONS.length) / QUESTIONS.length) * 100}%`,
              transition: "width .6s ease",
            }} 
          />
        </div>
      </div>
    </div>
  );
}
