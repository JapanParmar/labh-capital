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
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => {
          const Icon = t.icon;
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition cursor-pointer border ${
                isActive
                  ? "bg-emerald text-white border-emerald shadow-sm"
                  : "bg-white text-forest border-forest/15 hover:border-gold"
              }`}
            >
              <Icon className="size-3.5" />
              <span>{t.label}</span>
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
