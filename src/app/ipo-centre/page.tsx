import type { Metadata } from "next";
import Link from "next/link";
import { IpoShowcase } from "@/components/labh/IpoShowcase";
import { SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, BellRing, CheckCircle2, MessageCircle } from "lucide-react";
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

export default function IpoCentrePage() {
  return (
    <div className="w-full bg-paper-white text-ink">
      {/* Banner */}
      <section className="px-3 sm:px-6 pt-4 sm:pt-6">
        <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-5 sm:px-12 py-14 lg:py-20 grid lg:grid-cols-12 gap-8 items-center text-left">
          <div className="lg:col-span-8 space-y-4">
            <div className="text-[13px] font-semibold text-metric-blue">
              Primary Markets · Mainboard &amp; SME
            </div>
            <h1 className="text-display-bevel">
              <SplitHeadline
                as="span"
                text="Labh Capital IPO Centre."
                trigger="load"
                delay={0.12}
              />
            </h1>
            <p className="text-body-bevel max-w-2xl leading-relaxed">
              Monitor live open issues, upcoming DRHP pipelines, and recent listing performance. Apply with ₹0 brokerage via UPI/ASBA inside MO Riise or get HNI NII application support from our Ahmedabad desk.
            </p>
          </div>

          <RevealSection delay={0.12} className="lg:col-span-4 card-charcoal-elevated space-y-4">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-signal-gold">
              <BellRing className="size-4" />
              <span>Instant IPO Alerts &amp; HNI Desk</span>
            </div>
            <p className="text-[13px] text-cloud-card/80 leading-relaxed">
              Receive Day-3 QIB subscription updates and Motilal Oswal RHP verdicts directly on WhatsApp before the 4:30 PM cutoff.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.brand.whatsappUrl(
                  "Hello Labh Capital, please add me to your WhatsApp IPO Alerts & Research Notes list."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cloud py-2 px-4 text-[12px] flex-1 justify-center"
              >
                <MessageCircle className="size-3.5 text-[#229b00]" />
                <span>Get IPO Alerts</span>
              </a>
              <Link
                href="/open-account"
                className="px-4 py-2 rounded-[128px] bg-white/10 hover:bg-white/20 text-paper-white text-[12px] font-medium inline-flex items-center gap-1 transition"
              >
                Open Demat <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Main Interactive IPO Board */}
      <section className="py-14 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <IpoShowcase />
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <StaggerGrid className="max-w-[1120px] mx-auto grid md:grid-cols-3 gap-6 text-left">
          {[
            {
              step: "01",
              title: "Select Open IPO & Category",
              desc: "Choose Retail (up to ₹2L), sHNI (₹2L–₹10L), or bHNI (₹10L+) via your MO Riise or MO Investor login.",
            },
            {
              step: "02",
              title: "Enter UPI ID or NetBanking ASBA",
              desc: "Submit your cut-off price bid and approve the UPI mandate block in GPay, PhonePe, or BHIM before 4:30 PM on closing day.",
            },
            {
              step: "03",
              title: "Allotment & Listing Credit",
              desc: "Shares are credited straight to your CDSL/NSDL Demat on allotment day, or blocked funds auto-release if unallotted.",
            },
          ].map((s) => (
            <StaggerItem key={s.step}>
              <SpotlightCloudCard className="h-full p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-num text-sm font-semibold text-metric-blue">{s.step}</span>
                  <CheckCircle2 className="size-4 text-[#229b00]" />
                </div>
                <h3 className="text-[20px] font-semibold text-ink">{s.title}</h3>
                <p className="text-[14px] text-body-gray leading-relaxed">{s.desc}</p>
              </SpotlightCloudCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
}
