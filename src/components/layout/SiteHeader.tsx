"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, PhoneCall, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "IPO Centre", href: "/ipo-centre", badge: "Live" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

const RESOURCE_LINKS = [
  { label: "Open Demat Account", href: "/open-account", desc: "Motilal Oswal e-KYC & step-by-step guide" },
  { label: "FAQs", href: "/faqs", desc: "Demat, MTF, brokerage, IPO & PMS answers" },
  { label: "Downloads & KYC", href: "/downloads", desc: "Forms, checklists & nomination guides" },
  { label: "Regulatory & Investor Charter", href: "/regulatory", desc: "SEBI details, SCORES & ODR" },
];

/**
 * Floating Capsule Navigation — Paper White (#ffffff) rounded 32px capsule with backdrop blur.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  return (
    <header className="sticky top-3 sm:top-4 z-50 w-full px-3 sm:px-6 pointer-events-none">
      <div className="max-w-[1120px] mx-auto pointer-events-auto">
        <div
          className="bg-paper-white/90 backdrop-blur-xl rounded-[32px] px-3.5 sm:px-6 h-13 sm:h-14 flex items-center justify-between gap-2 sm:gap-4 border border-black/[0.06]"
          style={{ boxShadow: "rgba(0, 0, 0, 0.08) 0px 4px 20px 0px" }}
        >
          {/* Logo & Brand Name */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group min-w-0">
            <img
              src="/logo.png"
              alt="Labh Capital Logo"
              className="size-8 sm:size-9 rounded-full shrink-0 object-contain"
            />
            <span className="text-[16px] sm:text-[18px] leading-[1.3] font-semibold tracking-[0.162px] text-ink truncate">
              Labh Capital
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4">
            {PRIMARY_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[15px] leading-[1.4] font-medium transition inline-flex items-center gap-1.5 px-2 py-1 rounded-full ${
                    active ? "text-ink" : "text-body-gray hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="inline-block size-1.5 rounded-full bg-recovery-green" aria-label="Live" />
                  )}
                </Link>
              );
            })}

            <div
              className="relative"
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setResourcesOpen((v) => !v)}
                className="text-[15px] leading-[1.4] font-medium text-body-gray hover:text-ink inline-flex items-center gap-1 px-2 py-1 cursor-pointer"
              >
                <span>Resources</span>
                <ChevronDown className="size-3.5" />
              </button>
              {resourcesOpen && (
                <div className="absolute right-0 top-full pt-3 w-72 z-50">
                  <div
                    className="bg-paper-white rounded-[24px] border border-black/[0.08] p-2.5 space-y-1"
                    style={{ boxShadow: "rgba(0, 0, 0, 0.12) 0px 8px 28px 0px" }}
                  >
                    {RESOURCE_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setResourcesOpen(false)}
                        className="block px-3.5 py-2.5 rounded-[16px] hover:bg-cloud-card transition text-left"
                      >
                        <div className="text-[14px] font-semibold text-ink">{sub.label}</div>
                        <div className="text-[12px] text-body-gray mt-0.5">{sub.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Charcoal Pill */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href={SITE_CONFIG.brand.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 text-[14px] font-medium text-body-gray hover:text-ink transition"
            >
              <PhoneCall className="size-3.5" />
              <span className="font-mono-num">{SITE_CONFIG.brand.phoneDisplay}</span>
            </a>
            <Link href="/open-account" className="btn-charcoal-sm">
              Open Demat
            </Link>
          </div>

          {/* Mobile Trigger */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Link href="/open-account" className="btn-charcoal-sm md:hidden text-[12px] py-1.5 px-3">
              Open Demat
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="size-9 rounded-full bg-cloud-card flex items-center justify-center text-ink cursor-pointer"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            className="lg:hidden mt-2 bg-paper-white rounded-[24px] border border-black/[0.08] p-4 sm:p-5 space-y-4 max-h-[80vh] overflow-y-auto"
            style={{ boxShadow: "rgba(0, 0, 0, 0.12) 0px 8px 28px 0px" }}
          >
            <div className="grid grid-cols-2 gap-2">
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-[14px] text-[14px] font-medium flex items-center justify-between ${
                    pathname === item.href
                      ? "bg-charcoal text-cloud-card"
                      : "bg-cloud-card text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && <span className="size-1.5 rounded-full bg-recovery-green" />}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-black/[0.08] space-y-1 text-left">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-body-gray px-1 mb-1">
                Account &amp; Compliance
              </div>
              {RESOURCE_LINKS.map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-[12px] hover:bg-cloud-card text-[14px] font-medium text-ink"
                >
                  {sub.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-black/[0.08] grid grid-cols-2 gap-2.5">
              <a href={SITE_CONFIG.brand.phoneHref} className="btn-cloud py-2.5 px-3 text-[13px] justify-center">
                <PhoneCall className="size-3.5" />
                <span>Call Desk</span>
              </a>
              <a
                href={SITE_CONFIG.brand.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-charcoal py-2.5 px-3 text-[13px] justify-center"
              >
                <MessageCircle className="size-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
