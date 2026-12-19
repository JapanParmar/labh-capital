import type { Metadata } from "next";
import { AdvisorForm } from "@/components/labh/AdvisorForm";
import { SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { BlurText, RevealSection, SpotlightCloudCard } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact Us — Ahmedabad Office, WhatsApp & Advisor Desk",
  description:
    "Reach Labh Capital (Motilal Oswal Franchise Partner) via click-to-call, direct WhatsApp, contact form, or visit our CG Road, Navrangpura, Ahmedabad branch.",
};

export default function ContactPage() {
  return (
    <div className="w-full bg-paper-white text-ink">
      {/* Header */}
      <section className="px-3 sm:px-6 pt-4 sm:pt-6">
        <div className="max-w-[1280px] mx-auto bg-hero-sky-gradient rounded-[24px] sm:rounded-[32px] px-5 sm:px-12 py-14 lg:py-20 space-y-4 text-left">
          <div className="text-[13px] font-semibold text-metric-blue">
            Contact Labh Capital · Motilal Oswal Franchise
          </div>
          <h1 className="text-display-bevel">
            <BlurText text="Speak directly with our Ahmedabad Desk." className="!justify-start" />
          </h1>
          <p className="text-body-bevel max-w-2xl leading-relaxed">
            Call us for immediate order/KYC help, message our WhatsApp desk, submit an inquiry below, or visit us at {SITE_CONFIG.office.line1}, {SITE_CONFIG.office.line2}.
          </p>
        </div>
      </section>

      {/* Direct Channels + Contact Form */}
      <section className="py-14 lg:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 items-start text-left">
          <RevealSection className="lg:col-span-5 space-y-5">
            <SpotlightCloudCard>
              <a href={SITE_CONFIG.brand.phoneHref} className="block group">
                <div className="flex items-start justify-between">
                  <div className="size-11 rounded-[16px] bg-paper-white text-ink flex items-center justify-center transition-transform group-hover:scale-105">
                    <PhoneCall className="size-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-metric-blue bg-paper-white px-3 py-1 rounded-full">
                    Click-to-Call
                  </span>
                </div>
                <div className="mt-4">
                  <div className="text-[12px] text-body-gray">
                    Advisory &amp; Dealing Desk
                  </div>
                  <div className="font-mono-num text-xl font-semibold text-ink mt-1">
                    {SITE_CONFIG.brand.phoneDisplay}
                  </div>
                  <div className="text-xs text-body-gray mt-1">
                    Office Landline: {SITE_CONFIG.brand.landlineDisplay}
                  </div>
                </div>
              </a>
            </SpotlightCloudCard>

            <a
              href={SITE_CONFIG.brand.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="block card-charcoal-elevated hover:-translate-y-0.5 transition"
            >
              <div className="flex items-start justify-between">
                <div className="size-11 rounded-[16px] bg-white/10 text-recovery-green flex items-center justify-center">
                  <MessageCircle className="size-5" />
                </div>
                <span className="text-[11px] font-semibold text-signal-gold inline-flex items-center gap-1">
                  Instant Chat <ArrowUpRight className="size-3" />
                </span>
              </div>
              <div className="mt-4">
                <div className="text-[12px] text-cloud-card/65">
                  Direct WhatsApp Integration
                </div>
                <div className="text-xl font-semibold text-paper-white mt-1">
                  Chat with a Wealth Strategist
                </div>
                <div className="text-[13px] text-cloud-card/75 mt-1">
                  Share KYC queries, IPO bidding requests, or portfolio audit notes directly.
                </div>
              </div>
            </a>

            <div className="card-cloud space-y-4">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-metric-blue">
                <Clock className="size-4" />
                <span>Business Hours (IST)</span>
              </div>
              <div className="space-y-3 text-xs">
                {SITE_CONFIG.office.hours.map((h) => (
                  <div key={h.day} className="pb-2.5 border-b border-black/[0.06] last:border-0 last:pb-0">
                    <div className="flex justify-between font-semibold text-ink">
                      <span>{h.day}</span>
                      <span className="font-mono-num text-[#229b00]">{h.time}</span>
                    </div>
                    <div className="text-body-gray mt-0.5">{h.note}</div>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-black/[0.06] flex items-center gap-2 text-xs text-ink">
                <Mail className="size-4 text-metric-blue" />
                <a href={`mailto:${SITE_CONFIG.brand.email}`} className="font-semibold hover:underline">
                  {SITE_CONFIG.brand.email}
                </a>
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={0.1} className="lg:col-span-7">
            <AdvisorForm />
          </RevealSection>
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
            <a
              href={SITE_CONFIG.office.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-charcoal justify-center text-[13px]"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="size-4" />
            </a>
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
