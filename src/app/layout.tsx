import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "../styles.css";
import { MarketTicker } from "@/components/layout/MarketTicker";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";

const fontCormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fontOutfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fontJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fontJetBrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Labh Capital — Motilal Oswal & JM Financial Franchise Partner | Demat, IPO & Wealth Desk",
    template: "%s | Labh Capital",
  },
  description:
    "Authorized Franchise Partner of Motilal Oswal & JM Financial in Ahmedabad, Gujarat. Open a Demat account, apply for IPOs, trade Equities & F&O, invest in Mutual Funds, PMS, AIFs, Bonds & Unlisted Shares.",
  openGraph: {
    title: "Labh Capital — Motilal Oswal & JM Financial Partner Desk",
    description:
      "Institutional Equity, Demat, IPOs, F&O, Mutual Funds, PMS, AIFs & Wealth Management from our Ahmedabad advisory desk.",
    type: "website",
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
      <body
        className={`${fontCormorant.variable} ${fontOutfit.variable} ${fontJakarta.variable} ${fontJetBrains.variable} antialiased min-h-screen flex flex-col bg-canvas text-forest`}
      >
        <MarketTicker />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingActions />
      </body>
    </html>
  );
}
