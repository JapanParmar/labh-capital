"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MarketPulse } from "@/components/labh/MarketPulse";
import { SmartMoneyFlow } from "@/components/labh/SmartMoneyFlow";
import { InvestorDNA } from "@/components/labh/InvestorDNA";
import { PortfolioDoctor } from "@/components/labh/PortfolioDoctor";
import { OpportunityRadar } from "@/components/labh/OpportunityRadar";
import { WealthBlueprint } from "@/components/labh/WealthBlueprint";
import { WealthEngine } from "@/components/labh/WealthEngine";
import { Transformations } from "@/components/labh/Transformations";
import { Consultation } from "@/components/labh/Consultation";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-obsidian font-sans">
      <Masthead />
      
      {/* Page layout centered container with 1200px max-width */}
      <div className="max-w-[1200px] mx-auto px-6 pb-20">
        <Hero />
        <StatTriptych />
        
        <MarqueeStrip />

        <Letter />
        
        <Section title="THE METHOD" id="method">
          <Method />
        </Section>
        
        <PullQuote 
          text="We do not sell tips. We compile conviction — slowly, on paper, in ink." 
          attrib="EDITORIAL, LABH CAPITAL" 
        />
        
        <Section title="THE MARKET PULSE" id="market-pulse">
          <div className="bg-linen p-6 md:p-8 rounded-[32px] border border-obsidian">
            <MarketPulse />
          </div>
        </Section>
        
        <Section title="SMART MONEY FLOW" id="smart-money">
          <SmartMoneyChapter />
        </Section>
        
        <Section title="INVESTOR DNA" id="investor-dna">
          <div className="bg-linen p-6 md:p-8 rounded-[32px] border border-obsidian">
            <InvestorDNA />
          </div>
        </Section>
        
        <Section title="PORTFOLIO DOCTOR" id="portfolio-doctor">
          <div className="bg-linen p-6 md:p-8 rounded-[32px] border border-obsidian">
            <PortfolioDoctor />
          </div>
        </Section>
        
        <Section title="OPPORTUNITY RADAR" id="opportunity-radar">
          <div className="bg-linen p-6 md:p-8 rounded-[32px] border border-obsidian">
            <OpportunityRadar />
          </div>
        </Section>
        
        <Section title="WEALTH BLUEPRINT" id="wealth-blueprint">
          <div className="bg-linen p-6 md:p-8 rounded-[32px] border border-obsidian">
            <WealthBlueprint />
          </div>
        </Section>
        
        <Section title="THE RESEARCH DESK" id="research-desk">
          <ResearchDesk />
        </Section>
        
        <PullQuote 
          text="Twenty years from now, your wealth will either have a story — or an excuse." 
          attrib="HOUSE VIEW, FY27" 
        />
        
        <Section title="CASE NOTES" id="case-notes">
          <div className="bg-linen p-6 md:p-8 rounded-[32px] border border-obsidian">
            <Transformations />
          </div>
        </Section>

        <Section title="THE PARTNERS & RAILS" id="partners">
          <InvestorGrid />
        </Section>
        
        <Section title="THE COMPOUNDING GARDEN" id="garden">
          <FutureWealth />
        </Section>
        
        <Section title="REQUEST AN AUDIENCE" id="last-page">
          <div className="bg-linen p-6 md:p-8 rounded-[32px] border border-obsidian">
            <Consultation />
          </div>
          <Disclaimer />
        </Section>
      </div>

      <Footer />
    </div>
  );
}

/* ───────── HEADER BAR (Sticky Masthead) ───────── */
function Masthead() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-obsidian w-full">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-sans font-bold text-lg text-obsidian uppercase tracking-wider">
          <span className="size-3 rounded-full bg-onyx inline-block" />
          <span>Labh Capital</span>
        </div>

        <nav className="hidden md:flex items-center gap-2">
          {["ABOUT", "METHOD", "RESEARCH", "CONTACT"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="nav-pill uppercase text-xs tracking-wider"
            >
              {l}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#last-page"
            className="nav-pill-cta text-xs uppercase tracking-wider"
          >
            Request Audience
          </a>
          
          {/* Hamburger — mobile only */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden flex flex-col justify-center items-center gap-[5px] w-8 h-8 rounded-full border border-obsidian bg-transparent"
          >
            <span className={`block w-4 h-[1.5px] bg-obsidian transition-all duration-200 ${open ? "rotate-45 translate-y-[6.5px]" : ""}`} />
            <span className={`block w-4 h-[1.5px] bg-obsidian transition-all duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-4 h-[1.5px] bg-obsidian transition-all duration-200 ${open ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="absolute top-[60px] left-6 right-6 z-40 bg-white border border-obsidian rounded-[32px] p-5 flex flex-col gap-3 md:hidden">
          {["ABOUT", "METHOD", "RESEARCH", "CONTACT"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="font-sans font-medium text-sm uppercase tracking-wider text-obsidian py-2 border-b border-obsidian/10 last:border-0"
            >
              {l}
            </a>
          ))}
          <a
            href="#last-page"
            onClick={() => setOpen(false)}
            className="mt-2 text-center nav-pill-cta text-xs uppercase tracking-wider py-2.5"
          >
            Request Audience
          </a>
        </div>
      )}
    </header>
  );
}

/* ───────── HERO SPLIT PANEL ───────── */
function Hero() {
  return (
    <section className="grid md:grid-cols-2 gap-12 py-20 items-center border-b border-obsidian">
      <div className="space-y-6 text-left">
        <h1 className="text-display text-obsidian leading-none uppercase">
          LABH CAPITAL
        </h1>
        <p className="text-body-lg text-obsidian max-w-lg leading-relaxed">
          A quarterly journal of compounding conviction. India's private wealth-intelligence desk compiling institutional research on equity, PMS, and F&amp;O systems — based in Ahmedabad.
        </p>
        <div className="flex items-center gap-5 pt-4">
          <a href="#last-page" className="btn-primary">
            Request Audience →
          </a>
          <a href="#about" className="btn-ghost">
            See why →
          </a>
        </div>
      </div>
      <div className="w-full flex justify-center md:justify-end">
        <HeroIllustration />
      </div>
    </section>
  );
}

/* Architectural spot engraving SVG for the Hero Panel */
function HeroIllustration() {
  return (
    <div className="w-full max-w-[380px] h-[300px] border border-obsidian bg-white flex items-center justify-center p-4">
      <svg className="w-full h-full" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Editorial style architectural pillars and horizontal hatching */}
        <line x1="10" y1="20" x2="190" y2="20" stroke="var(--color-obsidian)" strokeWidth="0.75" />
        <line x1="10" y1="40" x2="190" y2="40" stroke="var(--color-obsidian)" strokeWidth="0.75" />
        <line x1="10" y1="60" x2="190" y2="60" stroke="var(--color-obsidian)" strokeWidth="0.75" />
        <line x1="10" y1="80" x2="190" y2="80" stroke="var(--color-obsidian)" strokeWidth="0.75" />
        <line x1="10" y1="100" x2="190" y2="100" stroke="var(--color-obsidian)" strokeWidth="0.75" />
        <line x1="10" y1="120" x2="190" y2="120" stroke="var(--color-obsidian)" strokeWidth="0.75" />
        <line x1="10" y1="140" x2="190" y2="140" stroke="var(--color-obsidian)" strokeWidth="0.75" />

        {/* Pillar 1 */}
        <rect x="30" y="60" width="16" height="80" stroke="var(--color-obsidian)" strokeWidth="1" fill="white" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1="30" y1={65 + i * 8} x2="46" y2={65 + i * 8} stroke="var(--color-obsidian)" strokeWidth="0.5" />
        ))}
        
        {/* Pillar 2 */}
        <rect x="65" y="45" width="16" height="95" stroke="var(--color-obsidian)" strokeWidth="1" fill="white" />
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={i} x1="65" y1={50 + i * 8} x2="81" y2={50 + i * 8} stroke="var(--color-obsidian)" strokeWidth="0.5" />
        ))}

        {/* Pillar 3 */}
        <rect x="100" y="30" width="16" height="110" stroke="var(--color-obsidian)" strokeWidth="1" fill="white" />
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={i} x1="100" y1={35 + i * 8} x2="116" y2={35 + i * 8} stroke="var(--color-obsidian)" strokeWidth="0.5" />
        ))}

        {/* Pillar 4 */}
        <rect x="135" y="15" width="16" height="125" stroke="var(--color-obsidian)" strokeWidth="1" fill="white" />
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={i} x1="135" y1={20 + i * 8} x2="151" y2={20 + i * 8} stroke="var(--color-obsidian)" strokeWidth="0.5" />
        ))}
      </svg>
    </div>
  );
}

/* ───────── STAT TRIPTYCH ───────── */
function StatTriptych() {
  return (
    <section className="grid grid-cols-3 gap-6 py-8 border-b border-obsidian items-baseline text-left">
      <div className="space-y-1">
        <div className="text-label text-graphite uppercase tracking-[0.36px]">AUM COVERED</div>
        <div className="text-stat text-obsidian font-mono font-medium">$1.1B AUM</div>
      </div>
      <div className="space-y-1">
        <div className="text-label text-graphite uppercase tracking-[0.36px]">FEE RATE</div>
        <div className="text-stat text-obsidian font-mono font-medium">0.4% fee</div>
      </div>
      <div className="space-y-1">
        <div className="text-label text-graphite uppercase tracking-[0.36px]">FLAT FEE</div>
        <div className="text-stat text-obsidian font-mono font-medium">$0 fee</div>
      </div>
    </section>
  );
}

/* ───────── MARQUEE STRIP ───────── */
function MarqueeStrip() {
  const items = [
    "FASTEST WEALTH COMPILATION", 
    "POWERED BY DISCIPLINE", 
    "AHMEDABAD'S PRIVATE DESK", 
    "JM FINANCIAL & ANGEL ONE EXECUTION RAILS",
    "EQUITY", 
    "PMS ADVISORY", 
    "F&O SYSTEMS"
  ];
  return (
    <div className="w-full border-b border-obsidian py-4 overflow-hidden bg-linen">
      <div className="marquee-scroll flex whitespace-nowrap">
        {[...items, ...items, ...items].map((t, i) => (
          <span 
            key={i} 
            className="font-sans font-medium text-xs uppercase tracking-wider text-obsidian flex items-center gap-6 mx-6"
          >
            <span>{t}</span>
            <span className="size-1.5 rounded-full bg-obsidian inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────── LETTER FROM THE EDITOR ───────── */
function Letter() {
  return (
    <section id="about" className="py-20 border-b border-obsidian space-y-8 text-left">
      <h2 className="text-heading-lg text-obsidian leading-tight tracking-tight">
        We are not a brokerage. We are a method.
      </h2>
      
      <div className="grid md:grid-cols-2 gap-12 text-body text-graphite leading-relaxed">
        <p className="border-l-2 border-obsidian pl-6 text-obsidian font-medium">
          The Indian retail investor has, for two decades, been handed two products: a tip, and a tipster. Both are forms of noise dressed as intelligence. We built Labh Capital because the country deserves a third thing — a serious, written, defensible point of view on every rupee of risk.
        </p>
        <p>
          What you are reading is the public face of a private discipline. Behind it sits a research desk that covers two hundred and twenty businesses, a quant overlay that rejects four in five ideas, and a position-sizing framework adapted from institutional practice. It is slow. It is unfashionable. It is, in our experience, the only thing that compounds.
          <span className="block mt-4 font-semibold text-obsidian">— Jay &amp; the partners, Ahmedabad</span>
        </p>
      </div>
    </section>
  );
}

/* ───────── SECTION LAYOUT UTILITY ───────── */
function Section({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-20 border-b border-obsidian last:border-b-0 text-left">
      <h2 className="text-heading-lg text-obsidian mb-20 tracking-tight font-medium uppercase">
        {title}
      </h2>
      <div className="w-full">
        {children}
      </div>
    </section>
  );
}

/* ───────── PULL QUOTE ───────── */
function PullQuote({ text, attrib }: { text: string; attrib: string }) {
  return (
    <section className="py-16 border-b border-obsidian text-center max-w-3xl mx-auto">
      <blockquote className="text-heading text-obsidian font-medium leading-normal">
        "{text}"
      </blockquote>
      <div className="mt-4 text-label text-graphite uppercase tracking-[0.36px]">
        — {attrib}
      </div>
    </section>
  );
}

/* ───────── METHOD (Numbered Rows) ───────── */
function Method() {
  const stages = [
    { n: "1", k: "Research",        d: "Bottoms-up coverage of 220+ Indian businesses, refreshed weekly. Written by hand, in long form." },
    { n: "2", k: "Rejection",       d: "Quant overlay on fundamental theses; four in five ideas are discarded before they reach a client." },
    { n: "3", k: "Risk Control",    d: "Position sizing, drawdown controls and scenario stress at the portfolio level — never at the position." },
    { n: "4", k: "Execution Rails",  d: "Through our JM Financial and Angel One partnerships, on institutional execution rails." },
    { n: "5", k: "Compounding",     d: "Measured in decades, reviewed every quarter, and reported to you on paper." },
  ];

  return (
    <div className="divide-y divide-obsidian border-t border-b border-obsidian">
      {stages.map((s) => (
        <div key={s.n} className="py-6 grid md:grid-cols-2 gap-6 items-center">
          <div className="flex items-center gap-5">
            <div className="size-8 rounded-[160px] border border-obsidian flex items-center justify-center font-mono text-sm text-obsidian bg-white">
              {s.n}
            </div>
            <h3 className="text-heading-sm text-obsidian font-medium">
              {s.k}
            </h3>
          </div>
          <p className="text-body text-graphite">
            {s.d}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ───────── SMART MONEY CHAPTER ───────── */
function SmartMoneyChapter() {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <h3 className="text-heading text-obsidian font-medium leading-tight">
          Capital moves like rivers. We map the deltas.
        </h3>
        <p className="text-body text-graphite leading-relaxed">
          Track how institutional capital migrates across sectors in real time — where it accumulates, where it exits, and the early signal in between.
        </p>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center py-3 border-b border-obsidian/10">
            <span className="text-label text-graphite uppercase tracking-[0.36px]">FII inflow · 5d</span>
            <span className="font-mono text-sm text-obsidian font-medium">₹+6,420 Cr</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-obsidian/10">
            <span className="text-label text-graphite uppercase tracking-[0.36px]">DII inflow · 5d</span>
            <span className="font-mono text-sm text-obsidian font-medium">₹+4,180 Cr</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-obsidian/10">
            <span className="text-label text-graphite uppercase tracking-[0.36px]">Rotation</span>
            <span className="font-sans text-sm text-obsidian font-medium">IT → Financials</span>
          </div>
        </div>
      </div>
      <div className="bg-linen p-6 rounded-[32px] border border-obsidian flex items-center justify-center">
        <SmartMoneyFlow />
      </div>
    </div>
  );
}

/* ───────── RESEARCH DESK (Editorial Cards) ───────── */
function ResearchDesk() {
  const reports = [
    { tag: "DAILY",    title: "Pre-market briefing", note: "Gap-up likely on positive global cues; IT to lead." },
    { tag: "WEEKLY",   title: "The Banking Tape",    note: "Credit growth divergence between PSU and private banks." },
    { tag: "STRATEGY", title: "Q1 FY27 PMS Outlook", note: "Tilt to capex cyclicals; trim consumer discretionary." },
    { tag: "DEEP DIVE",title: "India's Defence Decade", note: "₹6.2 lakh Cr order pipeline · eight names on radar." },
    { tag: "RESEARCH", title: "F&O Positioning Map", note: "Heavy call writing at 24,600; resistance confirmed." },
    { tag: "MACRO",    title: "RBI Policy Watch",    note: "Hold expected; liquidity commentary is the trade." },
  ];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {reports.map((r) => (
        <article 
          key={r.title} 
          className="card-editorial flex flex-col justify-between min-h-[220px]"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-label font-mono text-graphite">{r.tag}</span>
            </div>
            <h4 className="text-body-lg font-medium text-obsidian">
              {r.title} →
            </h4>
            <p className="text-body-sm text-graphite leading-relaxed">
              {r.note}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ───────── STATEFUL PARTNER SPOTLIGHT GRID ───────── */
function InvestorGrid() {
  const partners = [
    { name: "Angel One", role: "Trading & Execution Partner" },
    { name: "JM Financial", role: "PMS & Custodian Rails" },
    { name: "Astra House", role: "Asset Architecture & Desk" },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {partners.map((p) => (
        <div
          key={p.name}
          className="bg-linen p-8 rounded-[32px] border border-obsidian flex flex-col justify-between min-h-[140px]"
        >
          <div className="text-label text-graphite uppercase tracking-wider">
            {p.role}
          </div>
          <h3 className="text-heading-sm text-obsidian font-medium mt-4">
            {p.name}
          </h3>
        </div>
      ))}
    </div>
  );
}

/* ───────── FUTURE WEALTH ───────── */
function FutureWealth() {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <h3 className="text-heading text-obsidian font-medium leading-tight">
          A wealth garden, grown slowly.
        </h3>
        <p className="text-body text-graphite leading-relaxed">
          Compounding is unfashionable because it is patient. The chart below is not a forecast — it is a habit, drawn over twenty years.
        </p>
      </div>
      <div className="bg-linen p-6 rounded-[32px] border border-obsidian flex items-center justify-center">
        <WealthEngine />
      </div>
    </div>
  );
}

/* ───────── DISCLAIMER & FINE PRINT ───────── */
function Disclaimer() {
  return (
    <div className="flex items-start gap-2 mt-6 text-[10px] text-graphite">
      <span className="text-ash text-xs leading-none">ⓘ</span>
      <span>Regulatory fine print: Labh Capital is a private research and advisory desk. Past performance is not indicative of future compounding. All investments involve market risk. Read all scheme documents carefully.</span>
    </div>
  );
}

/* ───────── SOCIAL FOOTER ───────── */
function Footer() {
  return (
    <footer className="border-t border-obsidian bg-linen py-16 mt-20 text-left">
      <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-12 gap-8 text-obsidian">
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-sans font-bold text-xl uppercase tracking-wider">
              Labh Capital
            </span>
          </div>
          <p className="text-body-sm text-graphite max-w-sm leading-relaxed">
            A quarterly journal of Indian wealth, published in Ahmedabad since the year capital first learned to read.
          </p>
          <div className="text-xs text-graphite space-y-1">
            <div>Floor 4, Astra House, CG Road</div>
            <div>Navrangpura, Ahmedabad 380009</div>
            <div>contact@labhcapital.in</div>
          </div>
        </div>
        
        <div className="md:col-span-3">
          <div className="text-label text-graphite mb-4 uppercase tracking-wider">SERVICES</div>
          <ul className="space-y-2 text-sm text-graphite">
            {["Equity Investing","Portfolio Management","Wealth Planning","SIP Advisory","F&O Advisory","Research Reports"].map(s => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        
        <div className="md:col-span-3">
          <div className="text-label text-graphite mb-4 uppercase tracking-wider">INTELLIGENCE</div>
          <ul className="space-y-2 text-sm text-graphite">
            {["Market Pulse","Smart Money Flow","Investor DNA","Portfolio Doctor","Opportunity Radar","Wealth Blueprint"].map(s => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        
        <div className="md:col-span-1 text-xs text-graphite md:text-right">
          VOL. XII<br />NO. 02
        </div>
      </div>
      
      <div className="max-w-[1200px] mx-auto px-6 mt-12 pt-6 border-t border-obsidian/10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-ash uppercase tracking-wider">
          <div>© {new Date().getFullYear()} Labh Capital · Authorised Partner: JM Financial · Angel One</div>
          <div>Investments are subject to market risk. Read all scheme documents carefully.</div>
        </div>
      </div>
    </footer>
  );
}
