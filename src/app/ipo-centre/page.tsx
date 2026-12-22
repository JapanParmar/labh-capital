import type { Metadata } from "next";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { IpoShowcase } from "@/components/labh/IpoShowcase";
import { SITE_CONFIG } from "@/data/siteConfig";
import { SecondaryHero } from "@/components/motion/SecondaryHero";
import { MagneticPill } from "@/components/motion/MagneticPill";
import {
  AnimatedCounterStrip,
  BorderBeam,
  InteractiveTimelineList,
} from "@/components/motion/AdvancedMotion";
import {
  RevealSection,
  SpotlightCloudCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

export const metadata: Metadata = {
  title: "IPO Centre — Open, Upcoming & Closed IPOs",
  description:
    "Track Current/Open, Upcoming, and Recently Closed Mainboard & SME IPOs with Motilal Oswal research notes, lot sizes, price bands, and instant UPI/ASBA apply options.",
};

const IPO_STEPS = [
  {
    step: "STEP 01",
    title: "Inspect Motilal Oswal RHP Verdict",
    detail: "Review valuation vs listed peers, OFS vs fresh issue capital deployment, and balance sheet health inside our IPO Centre.",
    tag: "Research Filter",
  },
  {
    step: "STEP 02",
    title: "Track Day-2 & Day-3 QIB Demand",
    detail: "Wait until Day 3 (~2:00 PM) to confirm strong QIB institutional subscription before locking capital via mandate.",
    tag: "QIB Signal",
  },
  {
    step: "STEP 03",
    title: "Approve UPI (<=₹5L) or Bank ASBA",
    detail: "Place cut-off bids inside MO Riise (<=₹5L UPI) or NetBanking ASBA (bHNI >₹5L) well ahead of the 4:30 PM cutoff.",
    tag: "₹0 Brokerage",
  },
];

export default function IpoCentrePage() {
  return (
    <div className="w-full bg-paper-white text-ink">
      <SecondaryHero
        eyebrow="Primary Markets · Mainboard & SME"
        title="Labh Capital IPO Centre."
        description="Monitor live open issues, upcoming DRHP pipelines, and recent listing performance. Apply with ₹0 brokerage via UPI/ASBA inside MO Riise or get HNI NII application support from our Ahmedabad desk."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "IPO Centre" },
        ]}
        aside={
          <div className="relative card-charcoal-elevated p-6 sm:p-7 space-y-4 overflow-hidden text-left">
            <BorderBeam roundedClass="rounded-[16px]" />
            <div className="text-[11px] font-semibold uppercase tracking-wider text-signal-gold relative z-10">
              Instant IPO Alerts &amp; HNI Desk
            </div>
            <p className="text-[14px] text-cloud-card/80 leading-relaxed relative z-10">
              Receive Day-3 QIB subscription updates and Motilal Oswal RHP verdicts directly on WhatsApp before the 4:30 PM closing cutoff.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1 relative z-10">
              <MagneticPill
                href={SITE_CONFIG.brand.whatsappUrl("Hello Labh Capital, please add me to your WhatsApp IPO Alerts & Research Notes list.")}
                external
                variant="cloud"
                cursorLabel="WhatsApp Alerts"
                className="flex-1 text-[12px] py-2 px-4"
              >
                <MessageCircle className="size-3.5 text-[#229b00]" />
                <span>Get IPO Alerts</span>
              </MagneticPill>
              <MagneticPill
                href="/open-account"
                variant="charcoal"
                cursorLabel="Open Demat"
                showSwapArrow
                className="border border-white/15 text-[12px] py-2 px-4"
              >
                Open Demat
              </MagneticPill>
            </div>
          </div>
        }
      />

      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <AnimatedCounterStrip
            stats={[
              { label: "IPO Brokerage", value: "₹0 Fee", hint: "Retail, sHNI & bHNI bids", accent: "text-[#229b00]" },
              { label: "UPI Mandate Cap", value: "₹5 Lakhs", hint: "Use ASBA for bHNI >₹5L", accent: "text-metric-blue" },
              { label: "Issue Types", value: "Main + SME", hint: "Full NSE & BSE coverage" },
              { label: "Research Filter", value: "RHP Notes", hint: "Curated by MO Analysts" },
            ]}
          />
        </div>
      </section>

      {/* Main Interactive IPO Board */}
      <section className="py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <IpoShowcase />
        </div>
      </section>

      {/* Mainboard vs SME & Category Allocation Guide */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-8 text-left">
          <RevealSection className="max-w-2xl space-y-2">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              Bid Architecture
            </div>
            <SplitHeadline
              as="h2"
              text="Understanding Retail, sHNI & bHNI IPO Quotas."
              className="text-card-bevel"
            />
          </RevealSection>

          <StaggerGrid className="grid md:grid-cols-3 gap-6">
            {[
              {
                tag: "RETAIL (UP TO ₹2 LAKHS)",
                title: "Single-Lot Cut-Off Bidding",
                pts: ["Always select 'Cut-Off Price' on oversubscribed issues.", "Multiple lots in oversubscribed IPOs only give 1-lot equal lottery chance.", "Use separate family PAN Demat accounts to improve odds legally."],
              },
              {
                tag: "sHNI (₹2L – ₹10 LAKHS)",
                title: "Small Non-Institutional Bucket",
                pts: ["Minimum application size > ₹2 Lakhs (typically 14+ lots).", "Bids up to ₹5L work via UPI; ₹5L–₹10L require Bank NetBanking ASBA.", "Allotted on minimum-lot lottery basis inside the 1/3rd NII pool."],
              },
              {
                tag: "bHNI (ABOVE ₹10 LAKHS)",
                title: "Big Non-Institutional Bucket",
                pts: ["2/3rd of the NII reservation is earmarked exclusively for bHNI bids.", "Processed cleanly via Bank ASBA quoting Motilal Oswal DP/Client ID.", "Dedicated CG Road offline/telephonic check available before 4 PM cutoff."],
              },
            ].map((b) => (
              <StaggerItem key={b.tag}>
                <SpotlightCloudCard className="h-full p-6 space-y-4">
                  <div className="text-[11px] font-mono-num font-semibold text-metric-blue">{b.tag}</div>
                  <h3 className="text-[20px] font-semibold text-ink">{b.title}</h3>
                  <ul className="space-y-2.5 text-[14px] text-body-gray">
                    {b.pts.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-ink">
                        <CheckCircle2 className="size-4 text-[#229b00] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCloudCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* How to Apply Timeline */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 items-start text-left">
          <RevealSection className="lg:col-span-5 space-y-3">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              3-Step Execution
            </div>
            <h2 className="text-card-bevel">Clean UPI &amp; ASBA mandate execution.</h2>
            <p className="text-[15px] text-body-gray leading-relaxed">
              Follow our Day-3 institutional demand rule before approving any IPO mandate so your capital targets high-conviction listings.
            </p>
          </RevealSection>
          <div className="lg:col-span-7">
            <InteractiveTimelineList steps={IPO_STEPS} />
          </div>
        </div>
      </section>
    </div>
  );
}
