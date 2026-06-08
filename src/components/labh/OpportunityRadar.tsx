import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CATS = ["Growth", "Value", "Momentum", "Dividend", "Swing"] as const;
type Cat = typeof CATS[number];

interface StockSignal {
  sym: string;
  name: string;
  thesis: string;
  metric: string;
  waveType: "sine" | "sawtooth" | "square" | "pulse" | "complex";
  conviction: number;
  allocation: string;
  range: string;
  catalyst: string;
}

const STOCKS: Record<Cat, StockSignal[]> = {
  Growth: [
    {
      sym: "AVA-GR",
      name: "Avalon Growth Co.",
      thesis: "Positioned at the convergence of public capex tailwinds and domestic manufacturing expansion. Operating margins are inflecting as production capacity scales past structural breakeven.",
      metric: "+34% Rev CAGR",
      waveType: "complex",
      conviction: 89,
      allocation: "4.5%",
      range: "Accumulate under ₹1,420",
      catalyst: "Q2 capacity expansion commissioning"
    },
    {
      sym: "NEO-DG",
      name: "Neo Digital Labs",
      thesis: "Enterprise software economics displaying major operating leverage. High customer switching costs and structural pricing power in B2B financial infrastructure platforms.",
      metric: "+58% ARR Growth",
      waveType: "complex",
      conviction: 92,
      allocation: "5.0%",
      range: "Accumulate near ₹890–₹940",
      catalyst: "Onboarding of new enterprise partners"
    },
    {
      sym: "BLU-IN",
      name: "Blue Industries",
      thesis: "Direct beneficiary of import substitution initiatives. Structural volume growth driven by new domestic manufacturing plants reaching 90%+ utilization rates.",
      metric: "+22% Op Margin",
      waveType: "pulse",
      conviction: 84,
      allocation: "3.5%",
      range: "Buy on dips below ₹410",
      catalyst: "Regulatory export clearance approval"
    }
  ],
  Value: [
    {
      sym: "HRT-FN",
      name: "Heritage Financials",
      thesis: "Price-to-book valuation sits at a decade-low while Return on Equity (ROE) exhibits structural recovery. Capital adequacy ratio remains comfortable at 18.2%.",
      metric: "P/B 0.9x",
      waveType: "sine",
      conviction: 81,
      allocation: "4.0%",
      range: "Value buy below ₹220",
      catalyst: "Resolution of legacy bad assets"
    },
    {
      sym: "SNT-OG",
      name: "Sentinel Oil & Gas",
      thesis: "Net replacement value of physical assets exceeds current market capitalization by 45%. Strong cash conversion cycle provides downside protection.",
      metric: "EV/EBITDA 3.1x",
      waveType: "sine",
      conviction: 87,
      allocation: "3.0%",
      range: "Accumulate under ₹180",
      catalyst: "Asset divestment timeline release"
    }
  ],
  Momentum: [
    {
      sym: "VLT-DF",
      name: "Volt Defence Systems",
      thesis: "Order book visibility extends to 5 years. Solid tailwinds from indigenization of domestic defense systems. Stock is breaking out of a multi-year consolidation base.",
      metric: "RSI 71 / Strong",
      waveType: "sawtooth",
      conviction: 94,
      allocation: "6.0%",
      range: "Buy on breakout above ₹3,450",
      catalyst: "Signing of large bilateral export contract"
    },
    {
      sym: "CRN-RL",
      name: "Crane Realty Group",
      thesis: "Multi-year breakout pattern with high volume validation. Residential real estate inventory cycle turning; sales velocity is at its highest in 7 quarters.",
      metric: "+18% MoM Velocity",
      waveType: "sawtooth",
      conviction: 88,
      allocation: "4.0%",
      range: "Accumulate near ₹680",
      catalyst: "Phase-2 project launch clearances"
    }
  ],
  Dividend: [
    {
      sym: "STL-UT",
      name: "Steel Utilities",
      thesis: "Regulated pricing model guarantees highly predictable return on equity. Track record of 12+ consecutive years of consistent payouts and stable growth.",
      metric: "7.2% Yield",
      waveType: "sine",
      conviction: 83,
      allocation: "3.0%",
      range: "Buy in ₹160–₹170 range",
      catalyst: "State electricity board tariff hike"
    },
    {
      sym: "PSU-EN",
      name: "PSU Energy Grid",
      thesis: "Transmission volume expanding with green energy corridor integration. High dividend payout ratio mandated by national asset ownership guidelines.",
      metric: "8.4% Yield",
      waveType: "sine",
      conviction: 86,
      allocation: "3.5%",
      range: "Accumulate under ₹250",
      catalyst: "Commissioning of interstate corridors"
    }
  ],
  Swing: [
    {
      sym: "QNT-AT",
      name: "Quanta Auto Systems",
      thesis: "Imminent earnings catalyst with supply-chain bottlenecks easing faster than consensus forecasts. Short-term options flow shows accumulation patterns.",
      metric: "IV 42 / Active",
      waveType: "square",
      conviction: 78,
      allocation: "2.0%",
      range: "Tactical entry near ₹1,200",
      catalyst: "Monthly production figures release"
    },
    {
      sym: "ARC-PH",
      name: "Arc Pharma Labs",
      thesis: "Favorable asymmetric risk-reward setup. Waiting for critical regulatory clearance for a major API plant. High-beta setup for agile allocations.",
      metric: "Beta 1.6 / High Beta",
      waveType: "square",
      conviction: 75,
      allocation: "1.5%",
      range: "Speculative buy below ₹520",
      catalyst: "US FDA audit report publication"
    }
  ]
};

export function OpportunityRadar() {
  const [cat, setCat] = useState<Cat>("Growth");
  const [activeStock, setActiveStock] = useState<StockSignal>(STOCKS["Growth"][0]);

  const handleCatChange = (c: Cat) => {
    setCat(c);
    setActiveStock(STOCKS[c][0]);
  };

  const pathRef = useRef<SVGPathElement>(null);
  const ghostPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    let phase = 0;
    let frameId: number;

    const drawWave = () => {
      if (!pathRef.current) return;

      const width = 600;
      const height = 180;
      const centerY = height / 2;

      // Adjust amplitude and properties based on active stock conviction
      const amp = (activeStock.conviction / 100) * 52;
      const freq = activeStock.waveType === "sine" ? 0.015 : activeStock.waveType === "complex" ? 0.02 : 0.025;
      const type = activeStock.waveType;

      // Draw Main Signal Path
      let mainD = `M 0 ${centerY}`;
      for (let x = 0; x <= width; x += 4) {
        const progress = x / width;
        const fade = Math.sin(progress * Math.PI); // Taper at the edges
        let y = centerY;
        const angle = x * freq + phase;

        switch (type) {
          case "sine":
            y = centerY + Math.sin(angle) * amp * fade;
            break;
          case "sawtooth":
            y = centerY + (((angle / (Math.PI * 2)) % 1) - 0.5) * 2 * amp * fade;
            break;
          case "square":
            y = centerY + (Math.sin(angle) >= 0 ? amp : -amp) * 0.75 * fade;
            break;
          case "pulse":
            y = centerY + (Math.sin(angle) > 0.7 ? amp : Math.sin(angle) < -0.7 ? -amp : 0) * 0.85 * fade;
            break;
          case "complex":
          default:
            y = centerY + (Math.sin(angle) * 0.7 + Math.sin(angle * 2.5 + phase) * 0.3) * amp * fade;
            break;
        }
        mainD += ` L ${x} ${y}`;
      }
      pathRef.current.setAttribute("d", mainD);

      // Draw Background Baseline Grid Path
      if (ghostPathRef.current) {
        let ghostD = `M 0 ${centerY}`;
        const gFreq = 0.008;
        const gAmp = 10;
        const gPhase = phase * 0.35;
        for (let x = 0; x <= width; x += 8) {
          const progress = x / width;
          const fade = Math.sin(progress * Math.PI);
          const y = centerY + Math.sin(x * gFreq - gPhase) * gAmp * fade;
          ghostD += ` L ${x} ${y}`;
        }
        ghostPathRef.current.setAttribute("d", ghostD);
      }

      phase += 0.045;
      frameId = requestAnimationFrame(drawWave);
    };

    frameId = requestAnimationFrame(drawWave);
    return () => cancelAnimationFrame(frameId);
  }, [activeStock]);

  const filledBlocks = Math.round(activeStock.conviction / 10);

  return (
    <div>
      {/* Component Title & Category Selector Tabs */}
      <div className="flex items-end justify-between flex-wrap gap-6 mb-8">
        <div>
          <h3 className="text-heading font-medium leading-tight text-obsidian">
            Not stock tips. An intelligence map.
          </h3>
        </div>
        <div className="flex gap-1.5 p-1 bg-linen rounded-[140px] border border-obsidian overflow-x-auto max-w-full scrollbar-none whitespace-nowrap">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => handleCatChange(c)}
              className={`px-3.5 py-1.5 rounded-[140px] text-xs font-medium uppercase tracking-wider transition duration-200 shrink-0 cursor-pointer ${
                cat === c 
                  ? "bg-onyx text-paper border border-onyx" 
                  : "text-obsidian border border-transparent hover:bg-sand/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Main Signal Matrix Dashboard Container */}
      <div className="grid lg:grid-cols-12 gap-8 items-stretch mt-6">
        
        {/* Left Column: Oscilloscope Screen & Stock Selection Cards */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          
          {/* Oscilloscope Plotter Screen */}
          <div className="bg-linen border border-obsidian rounded-[32px] p-5 relative overflow-hidden h-[240px] flex flex-col justify-between select-none">
            {/* Grid overlay */}
            <svg className="absolute inset-0 size-full opacity-[0.06] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="oscilloscope-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--color-obsidian)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#oscilloscope-grid)" />
            </svg>

            {/* Sweep bar */}
            <motion.div 
              className="absolute top-0 bottom-0 w-[1px] bg-obsidian pointer-events-none opacity-20"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 4, ease: "linear", repeat: Infinity }}
            />

            {/* Screen Telemetry Indicators */}
            <div className="flex items-center justify-between text-[10px] font-mono text-graphite relative z-10">
              <span>[ TELEMETRY ACTIVE // CH.{activeStock.sym.substring(0, 3)} ]</span>
              <span>[ FREQ: {(activeStock.conviction * 0.12).toFixed(1)}Hz ]</span>
            </div>

            {/* Dynamic Waveform Canvas SVG */}
            <div className="relative w-full h-[140px] flex items-center justify-center z-10">
              <svg viewBox="0 0 600 180" className="w-full h-full" preserveAspectRatio="none">
                {/* Secondary ghost reference line */}
                <path 
                  ref={ghostPathRef} 
                  fill="none" 
                  stroke="var(--color-obsidian)" 
                  strokeWidth="1" 
                  strokeDasharray="4 4" 
                  className="opacity-[0.1]" 
                />
                {/* Main animated signal wave */}
                <path 
                  ref={pathRef} 
                  fill="none" 
                  stroke="var(--color-obsidian)" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                />
              </svg>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-graphite relative z-10">
              <span>[ SIGNAL: {activeStock.waveType.toUpperCase()} ]</span>
              <span>[ SCANNER: RESOLVED ]</span>
            </div>
          </div>

          {/* Active Tickers Channel Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {STOCKS[cat].map((s) => {
              const isActive = activeStock.sym === s.sym;
              return (
                <button
                  key={s.sym}
                  onClick={() => setActiveStock(s)}
                  className={`flex items-center justify-between p-4 rounded-[32px] border text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-sand text-obsidian border-obsidian font-medium"
                      : "bg-linen hover:bg-sand/30 text-obsidian border-transparent"
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="font-display font-bold text-sm tracking-wide">{s.sym}</span>
                    <span className={`text-[10px] font-medium truncate max-w-[110px] ${isActive ? "text-obsidian" : "text-graphite"}`}>
                      {s.name}
                    </span>
                  </div>
                  <div className="flex flex-col items-end shrink-0 pl-2">
                    <span className="text-xs font-mono font-medium text-obsidian">
                      {s.metric.split(" ")[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

        {/* Right Column: Classified Intel Dossier */}
        <div className="lg:col-span-5">
          <div className="bg-linen border border-obsidian rounded-[32px] p-6 flex flex-col justify-between min-h-[380px] h-full relative overflow-hidden">
            
            {/* Dossier Content */}
            <div className="space-y-4">
              {/* Header block */}
              <div className="flex items-center justify-between text-[10px] font-mono text-graphite">
                <span>CLASSIFIED INTEL REPORT</span>
                <span>VOL. XII // RADAR</span>
              </div>
              <div className="h-px bg-obsidian/10" />

              {/* Ticker & Name */}
              <div>
                <div className="flex items-baseline gap-2.5">
                  <h4 className="text-2xl font-display font-bold tracking-tight text-obsidian uppercase">
                    {activeStock.sym}
                  </h4>
                  <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-sand border border-obsidian">
                    {activeStock.metric}
                  </span>
                </div>
                <h5 className="text-xs font-sans text-graphite mt-1">
                  — {activeStock.name}
                </h5>
              </div>

              {/* Conviction Strengths Plot */}
              <div className="flex items-center gap-3.5 py-3 border-y border-obsidian/10 my-3">
                <span className="text-[10px] font-mono text-graphite uppercase shrink-0">
                  CONVICTION
                </span>
                <div className="flex gap-0.5 items-center grow">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-3 w-full border border-obsidian/30 transition-all duration-300 ${
                        i < filledBlocks 
                          ? "bg-obsidian border-obsidian" 
                          : "bg-transparent"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-xs font-medium text-obsidian shrink-0">
                  {activeStock.conviction}%
                </span>
              </div>

              {/* Dossier Metadata Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs font-sans py-1">
                <div>
                  <div className="text-[9px] font-mono text-graphite uppercase">exposure limit</div>
                  <div className="font-mono font-medium text-obsidian mt-0.5">{activeStock.allocation} of portfolio</div>
                </div>
                <div>
                  <div className="text-[9px] font-mono text-graphite uppercase">entry window</div>
                  <div className="font-sans font-medium text-obsidian mt-0.5">{activeStock.range}</div>
                </div>
                <div className="col-span-2">
                  <div className="text-[9px] font-mono text-graphite uppercase">key catalyst</div>
                  <div className="font-sans font-medium text-obsidian mt-0.5">{activeStock.catalyst}</div>
                </div>
              </div>

              <div className="h-px bg-obsidian/10" />

              {/* Thesis Paragraph */}
              <div>
                <div className="text-[9px] font-mono text-graphite uppercase mb-1.5">tactical thesis</div>
                <p className="font-sans text-xs text-graphite leading-relaxed font-normal">
                  {activeStock.thesis}
                </p>
              </div>
            </div>

            {/* Bottom zine metadata stamp */}
            <div className="pt-4 mt-4 border-t border-obsidian/10 flex items-center justify-between text-[9px] font-mono text-ash uppercase">
              <span>despatch desk ahmedabad</span>
              <span>signed partners_</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
