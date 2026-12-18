"use client";

import { useState } from "react";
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
              className={`inline-flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-[14px] sm:rounded-full text-[12px] sm:text-[13px] font-medium transition cursor-pointer ${
                isActive ? "bg-charcoal text-cloud-card" : "text-body-gray hover:text-ink"
              }`}
            >
              <Icon className="size-3.5 shrink-0" />
              <span className="truncate">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div>
        {active === "blueprint" && <WealthBlueprint />}
        {active === "doctor" && <PortfolioDoctor />}
        {active === "dna" && <InvestorDNA />}
        {active === "pulse" && <MarketPulse />}
      </div>
    </div>
  );
}
