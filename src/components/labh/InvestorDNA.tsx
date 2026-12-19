import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";

const ARCHETYPES = [
  { id: "wealth", name: "Wealth Builder", trait: "Patience compounds. You play decades, not days. Focused on structural QGLP multi-baggers." },
  { id: "alpha", name: "Alpha Hunter", trait: "You hunt asymmetry. Concentrated bets, sharp conviction, and 4× MTF delivery momentum." },
  { id: "income", name: "Income Architect", trait: "Cashflow over capital gains. You build Corporate FD ladders, Bonds, and theta-positive spreads." },
  { id: "protect", name: "Capital Protector", trait: "Preservation first. You ask 'what can break?' before allocating any rupee." },
  { id: "legacy", name: "Legacy Creator", trait: "Multigenerational thinking. You structure PMS, AIFs, and family wealth for decades." },
];

const QUESTIONS = [
  {
    q: "A 30% drawdown hits your portfolio overnight. Your first instinct?",
    a: [
      { t: "Buy more, this is a premium opportunity", w: "alpha" },
      { t: "Hold and rebalance methodically", w: "wealth" },
      { t: "Trim risk immediately, protect capital", w: "protect" },
      { t: "Check if dividends still cover your monthly needs", w: "income" },
    ],
  },
  {
    q: "Your ideal investment horizon feels like…",
    a: [
      { t: "A few quarters or swing cycle", w: "alpha" },
      { t: "A couple of years to unlock growth", w: "wealth" },
      { t: "Lifetimes and generational succession", w: "legacy" },
      { t: "Immediate monthly cash returns", w: "income" },
    ],
  },
  {
    q: "Most important metric to you?",
    a: [
      { t: "Compound annual growth rate (CAGR)", w: "wealth" },
      { t: "Alpha outperformance vs Nifty 50", w: "alpha" },
      { t: "Yield on cost / cash distributions", w: "income" },
      { t: "Max historical drawdown limit", w: "protect" },
    ],
  },
];

export function InvestorDNA() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const prefersReduced = useReducedMotion();

  const pick = (w: string) => {
    const next = { ...scores, [w]: (scores[w] ?? 0) + 1 };
    setScores(next);
    const nextStep = step + 1;
    setStep(nextStep);
    if (nextStep >= QUESTIONS.length && !prefersReduced) {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.72 },
        colors: ["#415eee", "#31ce01", "#b9a6ff", "#ffca00"],
      });
    }
  };

  const result =
    step >= QUESTIONS.length
      ? ARCHETYPES.find(
          (a) => a.id === Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0]
        ) ?? ARCHETYPES[0]
      : null;

  return (
    <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 items-center card-cloud">
      <div className="text-left space-y-3">
        <div className="text-[12px] font-semibold text-metric-blue">
          Investor Diagnosis
        </div>
        <h3 className="text-card-bevel">
          Every investor has a signature.
        </h3>
        <p className="text-[17px] text-body-gray leading-relaxed">
          This short diagnostic reveals the risk operating system behind your decisions — and helps us tailor your Motilal Oswal allocation.
        </p>
      </div>

      <div className="rounded-[20px] p-6 sm:p-8 bg-paper-white min-h-[380px] relative overflow-hidden flex flex-col justify-between text-left">
        <div>
          <div className="font-mono-num text-[11px] font-semibold text-body-gray mb-6">
            {result ? "RESULT RESOLVED" : `QUESTION ${step + 1} OF ${QUESTIONS.length}`}
          </div>

          <AnimatePresence mode="wait">
            {!result && (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <h4 className="text-[20px] text-ink font-semibold max-w-md tracking-[-0.02em]">
                  {QUESTIONS[step].q}
                </h4>
                <div className="mt-6 grid gap-2.5">
                  {QUESTIONS[step].a.map((opt, idx) => (
                    <motion.button
                      key={opt.t}
                      type="button"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.04 }}
                      whileHover={{ x: 4, backgroundColor: "#dde5f3" }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => pick(opt.w)}
                      className="text-left px-5 py-3.5 rounded-[16px] bg-cloud-card transition-colors text-[14px] font-medium text-ink cursor-pointer"
                    >
                      <span className="text-metric-blue mr-3 font-semibold">→</span>
                      {opt.t}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
            {result && (
              <motion.div
                key="r"
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cloud-card text-[11px] font-mono-num uppercase tracking-wider text-[#229b00] font-semibold">
                  <span className="size-1.5 rounded-full bg-recovery-green" />
                  Your Archetype
                </span>
                <h4 className="text-card-bevel">{result.name}</h4>
                <p className="text-[16px] text-body-gray leading-relaxed max-w-md">
                  {result.trait}
                </p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setStep(0);
                    setScores({});
                  }}
                  className="btn-charcoal mt-4 text-[13px]"
                >
                  Re-run Diagnostic
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Spring Progress Bar */}
        <div className="absolute left-0 bottom-0 right-0 h-1.5 bg-cloud-card">
          <motion.div
            className="h-full bg-recovery-green"
            animate={{
              width: `${(Math.min(step, QUESTIONS.length) / QUESTIONS.length) * 100}%`,
            }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
          />
        </div>
      </div>
    </div>
  );
}
