"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Menu, PhoneCall, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import { MagneticWrap } from "@/components/motion/MotionPrimitives";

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

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  return (
    <header className="sticky top-3 sm:top-4 z-50 w-full px-3 sm:px-6 pointer-events-none">
      <div className="max-w-[1120px] mx-auto pointer-events-auto">
        <motion.div
          animate={{
            boxShadow: scrolled
              ? "rgba(0, 0, 0, 0.12) 0px 8px 28px 0px"
              : "rgba(0, 0, 0, 0.06) 0px 4px 18px 0px",
          }}
          transition={{ duration: 0.25 }}
          className="bg-paper-white/90 backdrop-blur-xl rounded-[32px] px-3.5 sm:px-6 h-13 sm:h-14 flex items-center justify-between gap-2 sm:gap-4 border border-black/[0.06]"
        >
          {/* Logo & Brand Name */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group min-w-0">
            <motion.img
              src="/logo.png"
              alt="Labh Capital Logo"
              whileHover={{ scale: 1.07, rotate: -4 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="size-8 sm:size-9 rounded-full shrink-0 object-contain"
            />
            <span className="text-[16px] sm:text-[18px] leading-[1.3] font-semibold tracking-[0.162px] text-ink truncate">
              Labh Capital
            </span>
          </Link>

          {/* Desktop Navigation with Shared layoutId Active Pill */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {PRIMARY_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[15px] leading-[1.4] font-medium transition-colors inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${
                    active ? "text-ink" : "text-body-gray hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="header-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-cloud-card rounded-full -z-10"
                    />
                  )}
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="relative flex size-1.5" aria-label="Live">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-recovery-green opacity-75" />
                      <span className="relative inline-flex rounded-full size-1.5 bg-recovery-green" />
                    </span>
                  )}
                </Link>
              );
            })}

            {/* Resources Animated Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setResourcesOpen((v) => !v)}
                className="text-[15px] leading-[1.4] font-medium text-body-gray hover:text-ink inline-flex items-center gap-1 px-3 py-1.5 rounded-full cursor-pointer transition-colors"
              >
                <span>Resources</span>
                <motion.span
                  animate={{ rotate: resourcesOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  <ChevronDown className="size-3.5" />
                </motion.span>
              </button>

              <AnimatePresence>
                {resourcesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 top-full pt-3 w-72 z-50 origin-top-right"
                  >
                    <div
                      className="bg-paper-white rounded-[24px] border border-black/[0.08] p-2.5 space-y-1"
                      style={{ boxShadow: "rgba(0, 0, 0, 0.12) 0px 10px 30px 0px" }}
                    >
                      {RESOURCE_LINKS.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setResourcesOpen(false)}
                          className="block px-3.5 py-2.5 rounded-[16px] hover:bg-cloud-card transition text-left group"
                        >
                          <div className="text-[14px] font-semibold text-ink group-hover:translate-x-0.5 transition-transform">
                            {sub.label}
                          </div>
                          <div className="text-[12px] text-body-gray mt-0.5">{sub.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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
            <MagneticWrap>
              <Link href="/open-account" className="btn-charcoal-sm">
                Open Demat
              </Link>
            </MagneticWrap>
          </div>

          {/* Mobile Trigger */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Link href="/open-account" className="btn-charcoal-sm md:hidden text-[12px] py-1.5 px-3 active:scale-95 transition">
              Open Demat
            </Link>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="size-9 rounded-full bg-cloud-card flex items-center justify-center text-ink cursor-pointer"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </motion.button>
          </div>
        </motion.div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden mt-2 bg-paper-white rounded-[24px] border border-black/[0.08] p-4 sm:p-5 space-y-4 max-h-[80vh] overflow-y-auto origin-top"
              style={{ boxShadow: "rgba(0, 0, 0, 0.12) 0px 10px 32px 0px" }}
            >
              <div className="grid grid-cols-2 gap-2">
                {PRIMARY_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3.5 py-2.5 rounded-[14px] text-[14px] font-medium flex items-center justify-between active:scale-[0.98] transition ${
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
                    className="block px-3 py-2.5 rounded-[12px] hover:bg-cloud-card text-[14px] font-medium text-ink transition"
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
