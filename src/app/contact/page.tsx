import type { Metadata } from "next";
import { AdvisorForm } from "@/components/labh/AdvisorForm";
import { ContactQuickChannels } from "@/components/labh/ContactQuickChannels";
import { SITE_CONFIG } from "@/data/siteConfig";
import { Briefcase, Compass, MapPin, ShieldCheck } from "lucide-react";
import { RevealSection, SpotlightCloudCard, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";
import { SecondaryHero } from "@/components/motion/SecondaryHero";
import { MagneticPill } from "@/components/motion/MagneticPill";
import { AnimatedCounterStrip } from "@/components/motion/AdvancedMotion";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

export const metadata: Metadata = {
  title: "Contact Us — Ahmedabad Office, WhatsApp & Advisor Desk",
  description:
    "Reach Labh Capital (Motilal Oswal Franchise Partner) via click-to-call, direct WhatsApp, contact form, or visit our CG Road, Navrangpura, Ahmedabad branch.",
};

export default function ContactPage() {
  return (
    <div className="w-full bg-paper-white text-ink">
      <SecondaryHero
        eyebrow="Contact Labh Capital · Motilal Oswal Franchise"
        title="Speak directly with our Ahmedabad Desk."
        description={`Call us for immediate order or KYC help, message our WhatsApp desk, submit an inquiry below, or visit us at ${SITE_CONFIG.office.line1}, ${SITE_CONFIG.office.line2}.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <MagneticPill href={SITE_CONFIG.brand.phoneHref} variant="charcoal" cursorLabel="Call Now" showSwapArrow>
            Call {SITE_CONFIG.brand.phoneDisplay}
          </MagneticPill>
          <MagneticPill
            href={SITE_CONFIG.brand.whatsappUrl()}
            external
            variant="cloud"
            cursorLabel="WhatsApp"
            className="bg-paper-white/85"
          >
            Direct WhatsApp Desk
          </MagneticPill>
        </div>
      </SecondaryHero>

      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <AnimatedCounterStrip
            stats={[
              { label: "Branch Hub", value: "CG Road", hint: "Navrangpura, Ahmedabad", accent: "text-metric-blue" },
              { label: "Market Hours", value: "9 AM – 6:30", hint: "Live Mon–Fri Dealing Desk" },
              { label: "Saturday Desk", value: "10 AM – 2:30", hint: "Portfolio & KYC Reviews", accent: "text-[#229b00]" },
              { label: "Callback SLA", value: "< 30 Mins", hint: "During market trading hours" },
            ]}
          />
        </div>
      </section>

      {/* Direct Channels + Contact Form */}
      <section className="py-10 lg:py-16 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 items-start text-left">
          <RevealSection className="lg:col-span-5">
            <ContactQuickChannels />
          </RevealSection>

          <RevealSection delay={0.1} className="lg:col-span-7">
            <AdvisorForm />
          </RevealSection>
        </div>
      </section>

      {/* Department Routing */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-6 text-left">
          <SplitHeadline
            as="h2"
            text="Specialized routing for every mandate."
            className="text-card-bevel"
          />
          <StaggerGrid className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Demat e-KYC & Transfers",
                desc: "Resident DigiLocker help, HUF/NRI documentation, CDSL Easiest share transfers, and physical share dematerialisation.",
                href: "/open-account",
              },
              {
                icon: Compass,
                title: "Active F&O, MTF & MCX Desk",
                desc: "Option Store margin benefits, collateral share pledging, 4× MTF queries, and custom trader brokerage slabs.",
                href: "/services/derivatives-fo",
              },
              {
                icon: Briefcase,
                title: "PMS, AIF & Family Wealth",
                desc: "In-person portfolio overlap audits, ₹50L+ Motilal Oswal PMS comparisons, 54EC Bonds, and retirement SWP design.",
                href: "/services/pms",
              },
            ].map((dept) => {
              const Icon = dept.icon;
              return (
                <StaggerItem key={dept.title}>
                  <SpotlightCloudCard className="h-full p-6 space-y-3">
                    <div className="size-10 rounded-[14px] bg-paper-white flex items-center justify-center text-metric-blue">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="text-[19px] font-semibold text-ink">{dept.title}</h3>
                    <p className="text-[14px] text-body-gray leading-relaxed">{dept.desc}</p>
                  </SpotlightCloudCard>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Office Address & Google Maps */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-8 items-stretch text-left">
          <div className="lg:col-span-4 card-cloud flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-metric-blue">
                <MapPin className="size-4" />
                <span>Branch Location</span>
              </div>
              <h2 className="text-[24px] font-semibold text-ink">
                Ahmedabad Advisory Office
              </h2>
              <p className="text-[15px] text-ink leading-relaxed">
                {SITE_CONFIG.office.line1}
                <br />
                {SITE_CONFIG.office.line2}
                <br />
                {SITE_CONFIG.office.state}
              </p>
              <p className="text-[13px] text-body-gray leading-relaxed">
                Located in the heart of Navrangpura&apos;s commercial corridor on CG Road. Prior appointment recommended for detailed PMS &amp; family portfolio reviews.
              </p>
            </div>
            <MagneticPill
              href={SITE_CONFIG.office.mapDirectionsUrl}
              external
              variant="charcoal"
              cursorLabel="Directions"
              showSwapArrow
              className="w-full text-[13px]"
            >
              Open in Google Maps
            </MagneticPill>
          </div>

          <div className="lg:col-span-8 rounded-[24px] overflow-hidden min-h-[360px] bg-cloud-card shadow-media-lift">
            <iframe
              title="Labh Capital Ahmedabad Office Google Map"
              src={SITE_CONFIG.office.mapEmbedUrl}
              className="w-full h-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
