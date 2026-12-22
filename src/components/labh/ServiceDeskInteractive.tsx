"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RollingNumber } from "@/components/motion/AdvancedMotion";

const STRAT_OPTIONS = [
  {
    name: "Bull Call Spread",
    bias: "Moderately Bullish",
    marginPct: "38% of Naked",
    maxRisk: "Limited (Net Debit)",
    maxReward: "Capped at Short Strike",
    bars: [28, 45, 76, 92],
  },
  {
    name: "Iron Condor",
    bias: "Range-Bound Neutral",
    marginPct: "42% of Strangle",
    maxRisk: "Defined Wing Width",
    maxReward: "Net Credit Collected",
    bars: [88, 92, 85, 34],
  },
  {
    name: "Covered Call",
    bias: "Mildly Bullish + Yield",
    marginPct: "Pledged Stock Margin",
    maxRisk: "Underlying Holding",
    maxReward: "Strike + Premium Yield",
    bars: [40, 66, 82, 82],
  },
];

const PMS_STRATEGIES = [
  { name: "Value Migration", cap: "Large & Flexi Cap", style: "Structural Market Leaders", horizon: "5+ Yrs", weight: "50% Core" },
  { name: "NTDOP Strategy", cap: "Mid & Large Cap", style: "Next Trillion Dollar Themes", horizon: "5+ Yrs", weight: "30% Growth" },
  { name: "IOP Strategy", cap: "Mid & Small Cap", style: "High-ROE Emerging Compounders", horizon: "5–7 Yrs", weight: "20% Alpha" },
];

export function ServiceDeskInteractive({ slug }: { slug: string }) {
  // MTF Simulator State
  const [mtfCapital, setMtfCapital] = useState(250000);
  const [mtfLev, setMtfLev] = useState(4);
  const [mtfDays, setMtfDays] = useState(30);

  // F&O Strategy Selector State
  const [stratIdx, setStratIdx] = useState(0);

  // Step-Up SIP State
  const [sipMonthly, setSipMonthly] = useState(25000);
  const [sipYears, setSipYears] = useState(15);
  const [stepUp, setStepUp] = useState(10);

  // Bond Ladder State
  const [bondCorpus, setBondCorpus] = useState(1500000);
  const [bondMode, setBondMode] = useState<"corp" | "tax54ec" | "bankfd">("corp");

  // PMS / AIF Allocator State
  const [pmsIdx, setPmsIdx] = useState(0);

  // IPO Slab Selector
  const [ipoCategory, setIpoCategory] = useState<"retail" | "shni" | "bhni">("retail");

  const fmtInr = (n: number) => {
    if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
    if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
    return `₹${Math.round(n).toLocaleString("en-IN")}`;
  };

  // MTF computations
  const mtfCalc = useMemo(() => {
    const buyingPower = mtfCapital * mtfLev;
    const funded = buyingPower - mtfCapital;
    // Indicative ~14.99% p.a. standard funding illustration
    const interest = funded * 0.1499 * (mtfDays / 365);
    return { buyingPower, funded, interest };
  }, [mtfCapital, mtfLev, mtfDays]);

  // Step-Up SIP computations
  const sipCalc = useMemo(() => {
    const r = 0.13 / 12;
    let flatTotal = 0;
    let stepTotal = 0;
    let curSip = sipMonthly;
    for (let y = 0; y < sipYears; y++) {
      for (let m = 0; m < 12; m++) {
        flatTotal = (flatTotal + sipMonthly) * (1 + r);
        stepTotal = (stepTotal + curSip) * (1 + r);
      }
      curSip = curSip * (1 + stepUp / 100);
    }
    return { flatTotal, stepTotal, diff: stepTotal - flatTotal };
  }, [sipMonthly, sipYears, stepUp]);

  if (slug === "margin-trading-mtf") {
    return (
      <div className="card-cloud grid lg:grid-cols-12 gap-8 items-center text-left">
        <div className="lg:col-span-6 space-y-5">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
            Interactive 4× MTF Buying-Power Simulator
          </div>
          <h3 className="text-card-bevel">Model leverage &amp; holding cost before entering.</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[13px] mb-1.5">
                <span className="text-body-gray">Upfront Cash / Pledged Margin</span>
                <span className="font-mono-num font-semibold text-ink">{fmtInr(mtfCapital)}</span>
              </div>
              <input type="range" min={50000} max={2500000} step={25000} value={mtfCapital} onChange={(e) => setMtfCapital(+e.target.value)} />
            </div>
            <div>
              <div className="flex justify-between text-[13px] mb-1.5">
                <span className="text-body-gray">MTF Leverage Multiplier</span>
                <span className="font-mono-num font-semibold text-metric-blue">{mtfLev}× Power</span>
              </div>
              <input type="range" min={2} max={4} step={0.5} value={mtfLev} onChange={(e) => setMtfLev(+e.target.value)} />
            </div>
            <div>
              <div className="flex justify-between text-[13px] mb-1.5">
                <span className="text-body-gray">Planned Holding Period</span>
                <span className="font-mono-num font-semibold text-ink">{mtfDays} Days</span>
              </div>
              <input type="range" min={7} max={180} step={1} value={mtfDays} onChange={(e) => setMtfDays(+e.target.value)} />
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 bg-paper-white rounded-[20px] p-6 sm:p-7 space-y-5">
          <div>
            <div className="text-[11px] font-mono-num uppercase tracking-wider text-body-gray">Total Equity Buying Power</div>
            <div className="text-[34px] sm:text-[42px] font-semibold font-mono-num text-ink tracking-[-0.03em]">
              <RollingNumber value={mtfCalc.buyingPower} format={fmtInr} />
            </div>
          </div>
          <div className="h-3 rounded-full overflow-hidden flex gap-1 bg-cloud-card">
            <motion.div
              animate={{ width: `${(1 / mtfLev) * 100}%` }}
              transition={{ type: "spring", stiffness: 240, damping: 26 }}
              className="bg-charcoal rounded-full"
            />
            <motion.div
              animate={{ width: `${((mtfLev - 1) / mtfLev) * 100}%` }}
              transition={{ type: "spring", stiffness: 240, damping: 26 }}
              className="bg-metric-blue rounded-full"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 pt-1 text-[13px]">
            <div className="p-3.5 rounded-[14px] bg-cloud-card/60">
              <div className="text-body-gray text-[11px]">Funded by Motilal Oswal</div>
              <div className="font-mono-num font-semibold text-metric-blue text-[17px] mt-0.5">{fmtInr(mtfCalc.funded)}</div>
            </div>
            <div className="p-3.5 rounded-[14px] bg-cloud-card/60">
              <div className="text-body-gray text-[11px]">Est. Interest ({mtfDays}d @ ~14.99%*)</div>
              <div className="font-mono-num font-semibold text-ink text-[17px] mt-0.5">{fmtInr(mtfCalc.interest)}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "derivatives-fo") {
    const active = STRAT_OPTIONS[stratIdx];
    return (
      <div className="card-cloud grid lg:grid-cols-12 gap-8 items-center text-left">
        <div className="lg:col-span-6 space-y-5">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
            Option Store Interactive Strategy Preview
          </div>
          <h3 className="text-card-bevel">Structured hedges over naked speculation.</h3>
          <div className="flex flex-wrap gap-2">
            {STRAT_OPTIONS.map((s, idx) => {
              const on = stratIdx === idx;
              return (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setStratIdx(idx)}
                  className={`relative px-4 py-2 rounded-full text-[13px] font-medium cursor-pointer z-10 ${
                    on ? "text-cloud-card" : "bg-paper-white text-body-gray hover:text-ink"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="fo-strat-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                      className="absolute inset-0 bg-charcoal rounded-full -z-10"
                    />
                  )}
                  {s.name}
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={active.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="text-[15px] text-body-gray leading-relaxed"
            >
              Market Bias: <strong className="text-ink">{active.bias}</strong>. Margin requirement drops to{" "}
              <strong className="text-[#229b00]">{active.marginPct}</strong> via multi-leg hedging inside MO Option Store.
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-6 bg-paper-white rounded-[20px] p-6 space-y-5">
          <div className="flex justify-between text-[12px]">
            <span className="font-semibold text-ink">Payoff Envelope ({active.name})</span>
            <span className="font-mono-num text-[#229b00] font-semibold">{active.marginPct}</span>
          </div>
          <div className="grid grid-cols-4 gap-3 items-end h-28 pt-2">
            {active.bars.map((h, i) => (
              <motion.div
                key={`${active.name}-${i}`}
                initial={{ height: 12 }}
                animate={{ height: `${h}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 24, delay: i * 0.04 }}
                className={`rounded-t-[10px] ${i >= 2 ? "bg-recovery-green" : "bg-metric-blue/75"}`}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 text-[12px]">
            <div className="p-3 rounded-[14px] bg-cloud-card/60">
              <div className="text-body-gray">Max Loss Profile</div>
              <div className="font-semibold text-ink mt-0.5">{active.maxRisk}</div>
            </div>
            <div className="p-3 rounded-[14px] bg-cloud-card/60">
              <div className="text-body-gray">Reward Zone</div>
              <div className="font-semibold text-ink mt-0.5">{active.maxReward}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "mutual-funds-sips") {
    const stepRatio = Math.min(100, Math.round((sipCalc.flatTotal / (sipCalc.stepTotal || 1)) * 100));
    return (
      <div className="card-cloud grid lg:grid-cols-12 gap-8 items-center text-left">
        <div className="lg:col-span-6 space-y-4">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
            Step-Up SIP Accelerator (13% Illustrative CAGR)
          </div>
          <h3 className="text-card-bevel">See how a {stepUp}% annual top-up compounds.</h3>
          <div className="space-y-4 pt-1">
            <div>
              <div className="flex justify-between text-[13px] mb-1">
                <span className="text-body-gray">Starting Monthly SIP</span>
                <span className="font-mono-num font-semibold text-ink">{fmtInr(sipMonthly)}</span>
              </div>
              <input type="range" min={5000} max={200000} step={5000} value={sipMonthly} onChange={(e) => setSipMonthly(+e.target.value)} />
            </div>
            <div>
              <div className="flex justify-between text-[13px] mb-1">
                <span className="text-body-gray">Annual Step-Up Rate</span>
                <span className="font-mono-num font-semibold text-metric-blue">{stepUp}% / yr</span>
              </div>
              <input type="range" min={5} max={20} step={5} value={stepUp} onChange={(e) => setStepUp(+e.target.value)} />
            </div>
            <div>
              <div className="flex justify-between text-[13px] mb-1">
                <span className="text-body-gray">Investment Horizon</span>
                <span className="font-mono-num font-semibold text-ink">{sipYears} Years</span>
              </div>
              <input type="range" min={5} max={30} step={1} value={sipYears} onChange={(e) => setSipYears(+e.target.value)} />
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 bg-paper-white rounded-[20px] p-6 space-y-5">
          <div>
            <div className="text-[11px] font-mono-num uppercase text-body-gray">Step-Up SIP Projected Corpus</div>
            <div className="text-[34px] font-semibold font-mono-num text-ink">
              <RollingNumber value={sipCalc.stepTotal} format={fmtInr} />
            </div>
            <div className="text-[12px] font-semibold text-[#229b00] mt-1">
              +{fmtInr(sipCalc.diff)} extra wealth vs flat SIP
            </div>
          </div>
          <div className="space-y-3 text-[12px]">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-body-gray">Flat SIP ({fmtInr(sipMonthly)}/mo fixed)</span>
                <span className="font-mono-num font-semibold text-ink">{fmtInr(sipCalc.flatTotal)}</span>
              </div>
              <div className="h-2.5 bg-cloud-card rounded-full overflow-hidden">
                <motion.div animate={{ width: `${stepRatio}%` }} className="h-full bg-metric-blue rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-ink font-semibold">Automated {stepUp}% Step-Up SIP</span>
                <span className="font-mono-num font-semibold text-[#229b00]">{fmtInr(sipCalc.stepTotal)}</span>
              </div>
              <div className="h-2.5 bg-cloud-card rounded-full overflow-hidden">
                <div className="h-full w-full bg-recovery-green rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "fixed-income-bonds") {
    const rates = { corp: 0.088, tax54ec: 0.0525, bankfd: 0.068 };
    const labels = {
      corp: "AAA / AA+ Corporate FD & Listed Bond (~8.8% p.a.)",
      tax54ec: "54EC Sovereign Tax-Saving Bond (5.25% + 12.5% LTCG Saved)",
      bankfd: "Standard Large Bank FD (~6.8% p.a.)",
    };
    const annualGross = bondCorpus * rates[bondMode];
    const taxSaved54ec = bondMode === "tax54ec" ? bondCorpus * 0.125 : 0;

    return (
      <div className="card-cloud grid lg:grid-cols-12 gap-8 items-center text-left">
        <div className="lg:col-span-6 space-y-4">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
            Fixed Income Yield &amp; 54EC Tax Comparator
          </div>
          <h3 className="text-card-bevel">Compare steady yield across instruments.</h3>
          <div>
            <div className="flex justify-between text-[13px] mb-1.5">
              <span className="text-body-gray">Fixed Income / Gain Corpus</span>
              <span className="font-mono-num font-semibold text-ink">{fmtInr(bondCorpus)}</span>
            </div>
            <input type="range" min={500000} max={5000000} step={250000} value={bondCorpus} onChange={(e) => setBondCorpus(+e.target.value)} />
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {(["corp", "tax54ec", "bankfd"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setBondMode(m)}
                className={`px-3.5 py-2 rounded-full text-[12px] font-medium cursor-pointer transition-colors ${
                  bondMode === m ? "bg-charcoal text-cloud-card" : "bg-paper-white text-body-gray hover:text-ink"
                }`}
              >
                {m === "corp" ? "AAA Corp Bond (8.8%)" : m === "tax54ec" ? "54EC Bond (Tax Shield)" : "Bank FD (6.8%)"}
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6 bg-paper-white rounded-[20px] p-6 space-y-4">
          <div className="text-[12px] font-medium text-metric-blue">{labels[bondMode]}</div>
          <div className="text-[32px] font-semibold font-mono-num text-ink">
            <RollingNumber value={annualGross} format={fmtInr} />
            <span className="text-[14px] text-body-gray font-normal"> / yr coupon</span>
          </div>
          {taxSaved54ec > 0 && (
            <div className="p-3.5 rounded-[14px] bg-cloud-card text-[13px] font-semibold text-[#229b00]">
              Upfront 12.5% Property LTCG Saved: {fmtInr(taxSaved54ec)} (up to ₹50L cap/FY)
            </div>
          )}
        </div>
      </div>
    );
  }

  if (slug === "ipo-investments") {
    const bids = {
      retail: { title: "Retail Category (Up to ₹2L)", method: "UPI (GPay / PhonePe / BHIM)", lots: "1 to 13 Lots", allotment: "Lottery across all valid applicants" },
      shni: { title: "Small HNI (₹2L – ₹10L)", method: "UPI (up to ₹5L) or Bank ASBA", lots: "₹2,00,001+", allotment: "Separate sHNI allotment bucket" },
      bhni: { title: "Big HNI (Above ₹10L)", method: "Bank Netbanking ASBA (with CG Road Help)", lots: "₹10,00,001+", allotment: "Dedicated bHNI institutional-scale bucket" },
    }[ipoCategory];

    return (
      <div className="card-cloud space-y-6 text-left">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              IPO Bid Category Comparator
            </div>
            <h3 className="text-card-bevel mt-1">Match bid size to the right UPI or ASBA rail.</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["retail", "shni", "bhni"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setIpoCategory(cat)}
                className={`px-4 py-2 rounded-full text-[12px] font-medium uppercase cursor-pointer transition-colors ${
                  ipoCategory === cat ? "bg-charcoal text-cloud-card" : "bg-paper-white text-body-gray"
                }`}
              >
                {cat === "retail" ? "Retail (<₹2L)" : cat === "shni" ? "sHNI (₹2L–10L)" : "bHNI (>₹10L)"}
              </button>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-paper-white rounded-[16px] p-4">
            <div className="text-[11px] text-body-gray">Category</div>
            <div className="text-[15px] font-semibold text-ink mt-1">{bids.title}</div>
          </div>
          <div className="bg-paper-white rounded-[16px] p-4">
            <div className="text-[11px] text-body-gray">Payment Rail</div>
            <div className="text-[15px] font-semibold text-metric-blue mt-1">{bids.method}</div>
          </div>
          <div className="bg-paper-white rounded-[16px] p-4">
            <div className="text-[11px] text-body-gray">Allotment Basis</div>
            <div className="text-[14px] font-medium text-ink mt-1">{bids.allotment}</div>
          </div>
        </div>
      </div>
    );
  }

  // Default interactive QGLP Strategy / Architecture Inspector (for equity-demat, pms, aifs, global-insurance-wealth)
  return (
    <div className="card-cloud grid lg:grid-cols-12 gap-8 items-center text-left">
      <div className="lg:col-span-6 space-y-4">
        <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
          Motilal Oswal Core Model Sleeve
        </div>
        <h3 className="text-card-bevel">Inspect how our desks structure capital.</h3>
        <div className="flex flex-wrap gap-2">
          {PMS_STRATEGIES.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              onClick={() => setPmsIdx(idx)}
              className={`px-4 py-2 rounded-full text-[13px] font-medium cursor-pointer transition-colors ${
                pmsIdx === idx ? "bg-charcoal text-cloud-card" : "bg-paper-white text-body-gray hover:text-ink"
              }`}
            >
              {st.name}
            </button>
          ))}
        </div>
      </div>
      <div className="lg:col-span-6 bg-paper-white rounded-[20px] p-6 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-[18px] font-semibold text-ink">{PMS_STRATEGIES[pmsIdx].name}</span>
          <span className="px-3 py-1 rounded-full bg-cloud-card text-[11px] font-semibold text-metric-blue">
            {PMS_STRATEGIES[pmsIdx].weight}
          </span>
        </div>
        <p className="text-[14px] text-body-gray">
          Universe: <strong className="text-ink">{PMS_STRATEGIES[pmsIdx].cap}</strong> · Focus:{" "}
          <strong className="text-ink">{PMS_STRATEGIES[pmsIdx].style}</strong>
        </p>
        <div className="text-[12px] font-mono-num text-[#229b00] font-semibold">
          Recommended Horizon: {PMS_STRATEGIES[pmsIdx].horizon}
        </div>
      </div>
    </div>
  );
}
