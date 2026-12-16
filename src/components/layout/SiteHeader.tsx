"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, PhoneCall, MessageCircle, X, ArrowUpRight } from "lucide-react";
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
  { label: "Open Demat Account", href: "/open-account", desc: "Step-by-step e-KYC & partner links" },
  { label: "FAQs", href: "/faqs", desc: "Demat, brokerage, IPO & PMS answers" },
  { label: "Downloads & KYC", href: "/downloads", desc: "Forms, checklists & nomination guides" },
  { label: "Regulatory & Investor Charter", href: "/regulatory", desc: "SEBI details, SCORES & ODR" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-forest/10 shadow-xs">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-18 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <svg className="size-11 shrink-0 select-none" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="46" fill="#f7f5f0" stroke="#b89047" strokeWidth="2" />
            <path id="headerCirclePath" d="M 14, 50 a 36,36 0 1,1 72,0 36,36 0 1,1 -72,0" fill="transparent" />
            <circle cx="50" cy="50" r="14" fill="#104f37" />
            <text x="50" y="54" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-outfit)">
              LC
            </text>
            <text fill="#11221b" fontSize="7.4" fontWeight="700" fontFamily="var(--font-outfit)" letterSpacing="1.3">
              <textPath href="#headerCirclePath" startOffset="4%">
                LABH CAPITAL · MOTILAL · JM FINANCIAL ·
              </textPath>
            </text>
          </svg>
          <div className="leading-tight">
            <div className="font-heading font-extrabold text-base sm:text-lg tracking-tight text-forest group-hover:text-emerald transition">
              LABH CAPITAL
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-gold">
              Motilal Oswal &amp; JM Financial Partner
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1">
          {PRIMARY_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-pill ${
                  active ? "bg-emerald/10 text-emerald font-bold" : ""
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald text-white leading-none">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setResourcesOpen((v) => !v)}
              className="nav-pill cursor-pointer"
            >
              <span>Resources</span>
              <ChevronDown className="size-3.5" />
            </button>
            {resourcesOpen && (
              <div className="absolute right-0 top-full pt-2 w-72 z-50">
                <div className="bg-white rounded-2xl border border-forest/12 shadow-xl p-2 space-y-1">
                  {RESOURCE_LINKS.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setResourcesOpen(false)}
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-canvas transition text-left"
                    >
                      <div className="font-heading text-xs font-bold uppercase tracking-wider text-forest">
                        {sub.label}
                      </div>
                      <div className="text-[11px] text-sage mt-0.5">{sub.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={SITE_CONFIG.brand.whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-forest/15 bg-canvas text-forest hover:border-emerald hover:text-emerald text-xs font-heading font-semibold uppercase tracking-wider transition"
          >
            <MessageCircle className="size-3.5 text-emerald" />
            <span>Talk to Advisor</span>
          </a>
          <Link href="/open-account" className="btn-primary py-2.5 px-5 text-xs">
            <span>Open Demat Account</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex xl:hidden items-center gap-2">
          <Link
            href="/open-account"
            className="md:hidden px-3 py-2 rounded-full bg-emerald text-white text-[11px] font-heading font-bold uppercase tracking-wider"
          >
            Open Demat
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="size-10 rounded-full border border-forest/15 bg-canvas flex items-center justify-center text-forest cursor-pointer"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-forest/10 bg-white px-6 py-5 space-y-4 shadow-lg max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            {PRIMARY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-heading font-bold uppercase tracking-wider border ${
                  pathname === item.href
                    ? "border-emerald bg-emerald/10 text-emerald"
                    : "border-forest/10 bg-canvas/50 text-forest"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-forest/10 space-y-1.5">
            <div className="text-[10px] font-heading font-bold uppercase tracking-widest text-gold px-1">
              Account &amp; Compliance Resources
            </div>
            {RESOURCE_LINKS.map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg hover:bg-canvas text-xs font-semibold text-forest"
              >
                {sub.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-forest/10 grid grid-cols-2 gap-2.5">
            <a
              href={SITE_CONFIG.brand.phoneHref}
              className="btn-secondary py-2.5 px-3 text-[11px] justify-center"
            >
              <PhoneCall className="size-3.5" />
              Call Desk
            </a>
            <a
              href={SITE_CONFIG.brand.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-2.5 px-3 text-[11px] justify-center"
            >
              <MessageCircle className="size-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
