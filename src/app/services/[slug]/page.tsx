import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Layers, MessageCircle, ShieldCheck } from "lucide-react";
import { SERVICES_DATA, SITE_CONFIG } from "@/data/siteConfig";
import { SERVICES_DETAIL } from "@/data/servicesDetail";
import { SecondaryHero } from "@/components/motion/SecondaryHero";
import { MagneticPill } from "@/components/motion/MagneticPill";
import {
  RevealSection,
  SpotlightCloudCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import {
  AnimatedCounterStrip,
  BorderBeam,
  InteractiveTimelineList,
} from "@/components/motion/AdvancedMotion";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { ServiceDeskInteractive } from "@/components/labh/ServiceDeskInteractive";
import { AdvisorForm } from "@/components/labh/AdvisorForm";

export function generateStaticParams() {
  return SERVICES_DATA.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  const deep = SERVICES_DETAIL[slug];
  if (!service || !deep) {
    return { title: "Service Desk — Labh Capital" };
  }
  return {
    title: `${service.shortTitle} — Motilal Oswal Desk | Labh Capital`,
    description: deep.subheadline,
  };
}

export default async function DedicatedServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  const deep = SERVICES_DETAIL[slug];

  if (!service || !deep) {
    notFound();
  }

  const related = deep.relatedSlugs
    .map((r) => SERVICES_DATA.find((s) => s.slug === r))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="w-full bg-paper-white text-ink">
      {/* ─── Hero with Breadcrumbs, Magnetic CTAs & Platform Badge Card ─── */}
      <SecondaryHero
        eyebrow={deep.eyebrow}
        title={deep.headline}
        description={deep.subheadline}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
        aside={
          <div className="relative card-charcoal-elevated p-6 sm:p-7 space-y-5 overflow-hidden text-left">
            <BorderBeam roundedClass="rounded-[16px]" />
            <div className="flex items-center justify-between relative z-10">
              <span className="text-[11px] font-mono-num uppercase tracking-wider text-cloud-card/65">
                MOTILAL OSWAL DESK SPEC
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-semibold text-recovery-green">
                Active Desk
              </span>
            </div>

            <div className="space-y-3 relative z-10">
              <div className="text-[20px] font-semibold text-paper-white">{service.title}</div>
              <div className="text-[13px] text-cloud-card/75 leading-relaxed">
                <strong className="text-paper-white">Ideal For:</strong> {service.idealFor}
              </div>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4 relative z-10">
              {deep.platforms.map((plat) => (
                <div key={plat.name} className="rounded-[12px] bg-white/[0.06] p-3">
                  <div className="text-[12px] font-semibold text-signal-gold">{plat.name}</div>
                  <div className="text-[12px] text-cloud-card/80 mt-0.5">{plat.role}</div>
                </div>
              ))}
            </div>
          </div>
        }
      >
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <MagneticPill
            href={service.slug === "equity-demat" ? "/open-account" : "#desk-consultation"}
            variant="charcoal"
            cursorLabel="Consult Desk"
            showSwapArrow
            className="w-full sm:w-auto"
          >
            {service.ctaLabel}
          </MagneticPill>
          <MagneticPill
            href={SITE_CONFIG.brand.whatsappUrl(
              `Hello Labh Capital, I would like advisory details on Motilal Oswal ${service.title}.`
            )}
            external
            variant="cloud"
            cursorLabel="WhatsApp"
            className="w-full sm:w-auto bg-paper-white/85"
          >
            <MessageCircle className="size-4 text-[#229b00]" />
            <span>WhatsApp {service.shortTitle} Desk</span>
          </MagneticPill>
        </div>
      </SecondaryHero>

      {/* ─── Animated Key Stats Strip ─── */}
      <section className="py-10 sm:py-12 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <AnimatedCounterStrip stats={deep.stats} />
        </div>
      </section>

      {/* ─── Interactive Desk Simulator / Strategy Widget ─── */}
      <section className="py-8 sm:py-12 px-4 sm:px-6">
        <RevealSection className="max-w-[1120px] mx-auto">
          <ServiceDeskInteractive slug={slug} />
        </RevealSection>
      </section>

      {/* ─── Deep Capabilities Grid ─── */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-10 text-left">
          <RevealSection className="max-w-2xl space-y-3">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              Core Capabilities
            </div>
            <SplitHeadline
              as="h2"
              text={`Why execute ${service.shortTitle} with Labh Capital.`}
              className="text-display-bevel"
            />
          </RevealSection>

          <StaggerGrid className="grid md:grid-cols-2 gap-6">
            {deep.features.map((feat, i) => (
              <StaggerItem key={feat.title}>
                <SpotlightCloudCard className="h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-paper-white text-[11px] font-semibold text-metric-blue">
                        {feat.tag}
                      </span>
                      <span className="font-mono-num text-[12px] text-body-gray">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="text-[22px] sm:text-[24px] font-semibold text-ink leading-snug">
                      {feat.title}
                    </h3>
                    <p className="text-[15px] sm:text-[16px] text-body-gray leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </SpotlightCloudCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ─── Onboarding Workflow Timeline & Tariff Snapshot ─── */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 items-start text-left">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
                Execution Process
              </div>
              <h2 className="text-card-bevel">How our CG Road desk runs {service.shortTitle}.</h2>
            </div>
            <InteractiveTimelineList steps={deep.process} />
          </div>

          <RevealSection delay={0.08} className="lg:col-span-5 space-y-6">
            <div className="card-cloud space-y-5">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
                <Layers className="size-4" />
                <span>Tariff &amp; Eligibility Highlights</span>
              </div>
              <div className="space-y-3">
                {deep.tariffs.map((t) => (
                  <div key={t.label} className="bg-paper-white rounded-[16px] p-4 space-y-1">
                    <div className="text-[11px] font-medium text-body-gray">{t.label}</div>
                    <div className="text-[14px] font-semibold text-ink">{t.value}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-2.5 text-[12px] text-body-gray pt-1">
                <ShieldCheck className="size-4 text-[#229b00] shrink-0 mt-0.5" />
                <span>
                  100% custody inside Motilal Oswal Financial Services Ltd. ({SITE_CONFIG.partners.motilal.sebiReg}).
                </span>
              </div>
            </div>

            <div className="card-paper space-y-3">
              <div className="text-[13px] font-semibold text-ink">Checklist Included</div>
              <ul className="space-y-2 text-[13px] text-body-gray">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-ink">
                    <CheckCircle2 className="size-4 text-[#229b00] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ─── Desk-Specific FAQs ─── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-6 text-left">
          <RevealSection className="space-y-2">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
              Questions &amp; Answers
            </div>
            <h2 className="text-card-bevel">{service.shortTitle} FAQs.</h2>
          </RevealSection>

          <StaggerGrid className="grid md:grid-cols-3 gap-5">
            {deep.faqs.map((f) => (
              <StaggerItem key={f.q}>
                <SpotlightCloudCard className="h-full p-6">
                  <div className="space-y-2.5">
                    <h3 className="text-[16px] font-semibold text-ink leading-snug">{f.q}</h3>
                    <p className="text-[14px] text-body-gray leading-relaxed">{f.a}</p>
                  </div>
                </SpotlightCloudCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ─── Related Desks + Pre-Tagged Advisor Form ─── */}
      <section id="desk-consultation" className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto space-y-12 text-left">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <RevealSection className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-metric-blue">
                  Speak With Our Specialists
                </div>
                <SplitHeadline
                  as="h2"
                  text={`Start ${service.shortTitle} with Ahmedabad guidance.`}
                  className="text-card-bevel"
                />
                <p className="text-[16px] text-body-gray leading-relaxed">
                  Request a structured walkthrough, custom brokerage slab, or live portfolio check directly with our CG Road desk.
                </p>
              </div>

              {related.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-body-gray">
                    Complementary Motilal Oswal Desks
                  </div>
                  <div className="grid gap-3">
                    {related.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/services/${rel.slug}`}
                        className="card-cloud p-4 flex items-center justify-between gap-3 group hover:-translate-y-0.5 transition-transform"
                      >
                        <div>
                          <div className="text-[14px] font-semibold text-ink group-hover:text-metric-blue transition-colors">
                            {rel.shortTitle}
                          </div>
                          <div className="text-[12px] text-body-gray">{rel.partnerRail}</div>
                        </div>
                        <ArrowUpRight className="size-4 text-ink shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </RevealSection>

            <RevealSection delay={0.08} className="lg:col-span-7">
              <AdvisorForm defaultTopic={service.title} />
            </RevealSection>
          </div>
        </div>
      </section>
    </div>
  );
}
