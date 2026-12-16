import type { Metadata } from "next";
import { AdvisorForm } from "@/components/labh/AdvisorForm";
import { SITE_CONFIG } from "@/data/siteConfig";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us — Ahmedabad Office, WhatsApp & Advisor Desk",
  description:
    "Reach Labh Capital via click-to-call, direct WhatsApp, contact form, or visit our CG Road, Navrangpura, Ahmedabad branch.",
};

export default function ContactPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-white border-b border-forest/10 py-14 lg:py-18">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-4 text-left">
          <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
            Contact Labh Capital
          </div>
          <h1 className="text-display text-forest">
            Speak directly with our <span className="italic text-emerald">Ahmedabad Desk.</span>
          </h1>
          <p className="text-base text-sage max-w-2xl leading-relaxed">
            Call us for immediate order/KYC help, message our WhatsApp desk, submit an inquiry below, or visit us on CG Road, Navrangpura.
          </p>
        </div>
      </section>

      {/* Direct Channels + Contact Form */}
      <section className="py-14 lg:py-18 border-b border-forest/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-start text-left">
          {/* Left Channels */}
          <div className="lg:col-span-5 space-y-5">
            {/* Click to Call */}
            <a
              href={SITE_CONFIG.brand.phoneHref}
              className="block bg-white rounded-3xl border border-forest/12 p-6 shadow-xs hover:border-emerald transition group"
            >
              <div className="flex items-start justify-between">
                <div className="size-11 rounded-2xl bg-emerald/10 text-emerald flex items-center justify-center">
                  <PhoneCall className="size-5" />
                </div>
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-emerald bg-emerald/10 px-2.5 py-1 rounded-full">
                  Click-to-Call
                </span>
              </div>
              <div className="mt-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-sage">
                  Advisory &amp; Dealing Desk
                </div>
                <div className="font-mono-num text-xl font-bold text-forest group-hover:text-emerald transition mt-1">
                  {SITE_CONFIG.brand.phoneDisplay}
                </div>
                <div className="text-xs text-sage mt-1">
                  Office Landline: {SITE_CONFIG.brand.landlineDisplay}
                </div>
              </div>
            </a>

            {/* Direct WhatsApp */}
            <a
              href={SITE_CONFIG.brand.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#0b1c15] text-white rounded-3xl border border-white/10 p-6 shadow-sm hover:bg-[#10291f] transition"
            >
              <div className="flex items-start justify-between">
                <div className="size-11 rounded-2xl bg-white/10 text-emerald-400 flex items-center justify-center">
                  <MessageCircle className="size-5" />
                </div>
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-[#e5c178] inline-flex items-center gap-1">
                  Instant Chat <ArrowUpRight className="size-3" />
                </span>
              </div>
              <div className="mt-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                  Direct WhatsApp Integration
                </div>
                <div className="font-heading text-xl font-bold text-white mt-1">
                  Chat with a Wealth Strategist
                </div>
                <div className="text-xs text-white/75 mt-1">
                  Share KYC queries, IPO bidding requests, or portfolio audit notes directly.
                </div>
              </div>
            </a>

            {/* Business Hours & Email */}
            <div className="bg-white rounded-3xl border border-forest/12 p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-heading font-bold uppercase tracking-wider text-gold">
                <Clock className="size-4" />
                <span>Business Hours (IST)</span>
              </div>
              <div className="space-y-3 text-xs">
                {SITE_CONFIG.office.hours.map((h) => (
                  <div key={h.day} className="pb-2.5 border-b border-forest/8 last:border-0 last:pb-0">
                    <div className="flex justify-between font-bold text-forest">
                      <span>{h.day}</span>
                      <span className="font-mono-num text-emerald">{h.time}</span>
                    </div>
                    <div className="text-sage mt-0.5">{h.note}</div>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-forest/10 flex items-center gap-2 text-xs text-forest">
                <Mail className="size-4 text-emerald" />
                <a href={`mailto:${SITE_CONFIG.brand.email}`} className="font-semibold hover:underline">
                  {SITE_CONFIG.brand.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <AdvisorForm />
          </div>
        </div>
      </section>

      {/* Office Address & Google Maps */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-8 items-stretch text-left">
          <div className="lg:col-span-4 bg-canvas/50 rounded-3xl border border-forest/12 p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-widest text-gold">
                <MapPin className="size-4" />
                <span>Branch Location</span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-forest">
                Ahmedabad Advisory Office
              </h2>
              <p className="text-sm text-forest leading-relaxed">
                {SITE_CONFIG.office.line1}
                <br />
                {SITE_CONFIG.office.line2}
                <br />
                {SITE_CONFIG.office.state}
              </p>
              <p className="text-xs text-sage leading-relaxed">
                Located in the heart of Navrangpura&apos;s commercial corridor on CG Road. Prior appointment recommended for detailed PMS &amp; family portfolio reviews.
              </p>
            </div>
            <a
              href={SITE_CONFIG.office.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary justify-center text-xs"
            >
              Open in Google Maps <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-forest/12 shadow-sm min-h-[360px] bg-canvas">
            <iframe
              title="Labh Capital Ahmedabad Office Google Map"
              src={SITE_CONFIG.office.mapEmbedUrl}
              className="w-full h-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
