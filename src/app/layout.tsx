import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles.css";

const fontGeist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const fontGeistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Labh Capital — Wealth Intelligence Desk",
  description:
    "A private journal of capital, conviction, and compounding. Private wealth-intelligence desk for serious equity, PMS, and F&O systems.",
  openGraph: {
    title: "Labh Capital — Wealth Intelligence",
    description:
      "A private journal of capital, conviction and compounding.",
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
        className={`${fontGeist.variable} ${fontGeistMono.variable} bg-white text-[#111111] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
