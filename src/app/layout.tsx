import type { Metadata } from "next";
import "../styles.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { AppMotionProvider } from "@/components/motion/AppMotionProvider";

export const metadata: Metadata = {
  title: {
    default: "Labh Capital — Authorized Franchise Partner of Motilal Oswal | Demat, IPO, MTF & Wealth",
    template: "%s | Labh Capital",
  },
  description:
    "Authorized Franchise Partner of Motilal Oswal Financial Services Ltd. in Ahmedabad, Gujarat. Open a Demat account, trade Equities, F&O, Commodities & MTF, apply for IPOs, and invest in Mutual Funds, PMS, AIFs & Fixed Income.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/logo192.png", sizes: "192x192", type: "image/png" }],
  },
  openGraph: {
    title: "Labh Capital — Motilal Oswal Franchise Partner Desk",
    description:
      "Everything Motilal Oswal offers — Equities, F&O, Commodities, MTF, IPOs, Mutual Funds, PMS, AIFs & Wealth Management — delivered personally from Ahmedabad.",
    type: "website",
    images: ["/logo512.png"],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col bg-paper-white text-ink">
        <AppMotionProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingActions />
        </AppMotionProvider>
      </body>
    </html>
  );
}
