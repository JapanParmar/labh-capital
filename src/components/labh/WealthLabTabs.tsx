"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WealthBlueprint } from "./WealthBlueprint";
import { PortfolioDoctor } from "./PortfolioDoctor";
import { InvestorDNA } from "./InvestorDNA";
import { MarketPulse } from "./MarketPulse";
import { Calculator, PieChart, Compass, Activity } from "lucide-react";

const TABS = [
  { id: "blueprint", label: "SIP & Wealth Calculator", icon: Calculator },
  { id: "doctor", label: "Portfolio Doctor", icon: PieChart },
  { id: "dna", label: "Investor Risk DNA", icon: Compass },
  { id: "pulse", label: "Sector Market Pulse", icon: Activity },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function WealthLabTabs() {
  const [active, setActive] = useState<TabId>("blueprint");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:inline-flex flex-wrap gap-1.5 bg-cloud-card p-1.5 rounded-[20px] sm:rounded-full w-full sm:w-auto">
        {TABS.map((t) => {
          const Icon = t.icon;
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              className={`relative inline-flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-[14px] sm:rounded-full text-[12px] sm:text-[13px] font-medium transition-colors cursor-pointer z-10 ${
                isActive ? "text-cloud-card" : "text-body-gray hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="wealth-lab-active-tab"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-charcoal rounded-[14px] sm:rounded-full -z-10"
                />
              )}
              <Icon className="size-3.5 shrink-0" />
              <span className="truncate">{t.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {active === "blueprint" && <WealthBlueprint />}
          {active === "doctor" && <PortfolioDoctor />}
          {active === "dna" && <InvestorDNA />}
          {active === "pulse" && <MarketPulse />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
