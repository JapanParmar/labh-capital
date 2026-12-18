const phoneDisplay = process.env.NEXT_PUBLIC_PHONE || "+91 98250 12345";
const sanitizedPhone = phoneDisplay.replace(/[^\d+]/g, "");
const phoneHref = `tel:${sanitizedPhone}`;
const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || sanitizedPhone.replace(/^\+/, "");
const landlineDisplay = process.env.NEXT_PUBLIC_LANDLINE || "079 4008 2400";
const email = process.env.NEXT_PUBLIC_EMAIL || "contact@labhcapital.in";
const complianceEmail =
  process.env.NEXT_PUBLIC_COMPLIANCE_EMAIL || "compliance@labhcapital.in";

const addressLine1 =
  process.env.NEXT_PUBLIC_ADDRESS_LINE1 || "Floor 4, Astra House, CG Road";
const addressLine2 =
  process.env.NEXT_PUBLIC_ADDRESS_LINE2 || "Navrangpura, Ahmedabad 380009";
const addressState =
  process.env.NEXT_PUBLIC_ADDRESS_STATE || "Gujarat, India";
const mapQuery =
  process.env.NEXT_PUBLIC_MAP_QUERY ||
  `${addressLine1}, ${addressLine2}, ${addressState}`;

const motilalApCode = process.env.NEXT_PUBLIC_MOTILAL_AP_CODE || "AP-MO-GJ-10482";
const motilalDematLink =
  process.env.NEXT_PUBLIC_MOTILAL_DEMAT_LINK ||
  "https://www.motilaloswal.com/open-demat-account";

export const SITE_CONFIG = {
  brand: {
    name: "Labh Capital",
    tagline: "Authorized Franchise Partner — Motilal Oswal Financial Services Ltd.",
    established: "2026",
    city: "Ahmedabad, Gujarat",
    email,
    complianceEmail,
    phoneDisplay,
    phoneHref,
    landlineDisplay,
    whatsappNumber,
    whatsappUrl: (
      msg = "Hello Labh Capital, I would like to speak with a Motilal Oswal franchise advisor regarding Demat & Wealth services."
    ) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,
  },
  office: {
    line1: addressLine1,
    line2: addressLine2,
    state: addressState,
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`,
    mapDirectionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
    hours: [
      { day: "Monday – Friday", time: "9:00 AM – 6:30 PM IST", note: "Live NSE/BSE/MCX Dealing & Advisory Desk" },
      { day: "Saturday", time: "10:00 AM – 2:30 PM IST", note: "Portfolio Reviews & Account Opening" },
      { day: "Sunday & Exchange Holidays", time: "Closed", note: "WhatsApp queries answered next business day" },
    ],
  },
  partners: {
    motilal: {
      name: "Motilal Oswal Financial Services Ltd.",
      shortName: "Motilal Oswal",
      dematLink: motilalDematLink,
      apCode: motilalApCode,
      sebiReg: "INZ000158836 (NSE / BSE / MCX / NCDEX)",
      dpReg: "IN-DP-16-2015 (CDSL / NSDL)",
      amfiReg: "ARN / AMFI Mutual Fund Distribution Rail",
      researchReg: "INH000000412 (SEBI Research Analyst)",
      platforms: ["MO Riise App", "MO Investor & MO Trader", "Research 360", "Option Store"],
    },
  },
  primaryDematLink: "/open-account",
} as const;

export interface TickerItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePct: number;
  isIndex?: boolean;
}

export const INITIAL_TICKER_DATA: TickerItem[] = [
  { symbol: "SENSEX", name: "BSE Sensex", price: 81426.55, change: 412.8, changePct: 0.51, isIndex: true },
  { symbol: "NIFTY 50", name: "NSE Nifty 50", price: 24768.3, change: 128.45, changePct: 0.52, isIndex: true },
  { symbol: "BANKNIFTY", name: "Nifty Bank", price: 52890.15, change: 304.2, changePct: 0.58, isIndex: true },
  { symbol: "INDIA VIX", name: "Volatility Index", price: 13.84, change: -0.42, changePct: -2.94, isIndex: true },
  { symbol: "RELIANCE", name: "Reliance Industries", price: 1294.6, change: 16.4, changePct: 1.28 },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: 1782.25, change: 21.8, changePct: 1.24 },
  { symbol: "ICICIBANK", name: "ICICI Bank", price: 1326.9, change: 14.1, changePct: 1.07 },
  { symbol: "TCS", name: "Tata Consultancy", price: 4186.4, change: -18.5, changePct: -0.44 },
  { symbol: "INFY", name: "Infosys Ltd", price: 1942.75, change: 11.25, changePct: 0.58 },
  { symbol: "MOTILALOFS", name: "Motilal Oswal Fin", price: 948.3, change: 24.6, changePct: 2.66 },
  { symbol: "LT", name: "Larsen & Toubro", price: 3684.0, change: 41.2, changePct: 1.13 },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", price: 1658.4, change: -9.8, changePct: -0.59 },
  { symbol: "SBIN", name: "State Bank of India", price: 846.7, change: 9.45, changePct: 1.13 },
];

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Trading & Broking" | "Wealth & Managed" | "Primary & Fixed";
  partnerRail: string;
  summary: string;
  highlights: string[];
  idealFor: string;
  ctaLabel: string;
  ctaHref: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "equity-demat",
    title: "Equity Broking & 3-in-1 Demat Account",
    shortTitle: "Equity & Demat",
    category: "Trading & Broking",
    partnerRail: "MO Riise · MO Trader · Research 360",
    summary:
      "NSE & BSE cash equity delivery and intraday execution backed by Motilal Oswal's 30-year QGLP (Quality, Growth, Longevity, Price) institutional research covering 250+ Indian companies.",
    highlights: [
      "10-minute paperless Aadhaar DigiLocker e-KYC onboarding",
      "Full access to MO Riise, MO Investor, MO Trader & Research 360",
      "Ready-made curated stock baskets, TGS signals & 250+ stock reports",
      "Instant Margin Pledge against existing stocks, ETFs & Mutual Funds",
    ],
    idealFor: "Long-term equity compounders & active cash market investors",
    ctaLabel: "Open Demat Account",
    ctaHref: "/open-account",
  },
  {
    slug: "derivatives-fo",
    title: "Derivatives (F&O), Currency & Commodities",
    shortTitle: "F&O & Commodities",
    category: "Trading & Broking",
    partnerRail: "Option Store · NSE F&O · MCX · NCDEX",
    summary:
      "High-speed execution across NSE Index & Stock Futures/Options, Currency Derivatives, and MCX/NCDEX Commodities (Gold, Silver, Crude, Natural Gas, Agri) via Motilal Oswal's Option Store.",
    highlights: [
      "Multi-leg Option Store strategy builder with live payoff & Greeks",
      "Pre-built hedged spreads, straddles & non-directional income setups",
      "MCX Gold, Silver, Crude & Base Metals institutional research calls",
      "Collateral margin facility against approved Demat holdings",
    ],
    idealFor: "Options hedgers, commodity traders & disciplined F&O strategists",
    ctaLabel: "Consult F&O Desk",
    ctaHref: "/contact?topic=Derivatives+F%26O+and+Commodities",
  },
  {
    slug: "margin-trading-mtf",
    title: "Margin Trading Facility (MTF — Trade & Invest)",
    shortTitle: "Margin Trading (MTF)",
    category: "Trading & Broking",
    partnerRail: "Motilal Oswal MTF Rail",
    summary:
      "Amplify your high-conviction equity delivery trades with up to 4× buying power across 900+ approved NSE/BSE stocks—pay only a fraction upfront and hold beyond T+1.",
    highlights: [
      "Up to 4× leverage on 900+ SEBI-approved liquid equities",
      "Use existing shares or cash as collateral margin",
      "Transparent daily interest tracking inside MO Riise & MO Trader",
      "Seamless conversion between MTF and full delivery anytime",
    ],
    idealFor: "Conviction delivery traders capturing multi-week equity breakouts",
    ctaLabel: "Activate MTF",
    ctaHref: "/contact?topic=Margin+Trading+Facility+(MTF)",
  },
  {
    slug: "mutual-funds-sips",
    title: "Mutual Funds, SIPs, NFOs & ETFs",
    shortTitle: "Mutual Funds & SIP",
    category: "Wealth & Managed",
    partnerRail: "Motilal Oswal AMC & 40+ AMCs",
    summary:
      "Goal-linked SIPs, STPs, SWPs, NFOs, and Index/Passive ETFs (including Motilal Oswal Nifty, Midcap, Nasdaq 100 & S&P 500 funds) with ₹0 transaction fees and quarterly overlap audits.",
    highlights: [
      "₹0 brokerage / platform charges on Mutual Fund & SIP setups",
      "Access to 40+ AMCs plus Motilal Oswal's flagship passive & growth funds",
      "Portfolio overlap audit to eliminate redundant fund holdings",
      "Automated Step-Up SIPs, ELSS tax saving & retirement SWPs",
    ],
    idealFor: "Salaried professionals, families & automated wealth builders",
    ctaLabel: "Plan Your SIP",
    ctaHref: "/#wealth-tools",
  },
  {
    slug: "ipo-investments",
    title: "IPO Investments (Mainboard & SME)",
    shortTitle: "IPO Investments",
    category: "Primary & Fixed",
    partnerRail: "Motilal Oswal UPI / ASBA Desk",
    summary:
      "Seamless 2-click UPI and ASBA bidding for Mainboard and SME IPOs backed by Motilal Oswal DRHP valuation notes, subscription velocity trackers, and allotment alerts.",
    highlights: [
      "₹0 brokerage on every Retail & HNI (sHNI/bHNI) IPO application",
      "Pre-open fundamental RHP verdicts & peer valuation benchmarks",
      "UPI mandate guidance + offline HNI/NII form assistance in Ahmedabad",
      "Pre-apply window before issue open & live QIB/NII/Retail tracking",
    ],
    idealFor: "Primary market investors seeking research-filtered IPO bids",
    ctaLabel: "Explore IPO Centre",
    ctaHref: "/ipo-centre",
  },
  {
    slug: "pms",
    title: "Portfolio Management Services (Motilal Oswal PMS)",
    shortTitle: "PMS Mandates",
    category: "Wealth & Managed",
    partnerRail: "Motilal Oswal AMC PMS",
    summary:
      "Concentrated, QGLP-driven equity portfolios (Value Migration, NTDOP, IOP, Founders Strategy) held directly in your own Demat account for HNI mandates above ₹50 Lakhs.",
    highlights: [
      "SEBI-regulated minimum investment threshold of ₹50 Lakhs",
      "Direct stock ownership in your personal Demat with full tax visibility",
      "Access to Motilal Oswal AMC's 20+ year PMS track record",
      "Quarterly attribution & strategy reviews at our CG Road desk",
    ],
    idealFor: "HNIs, business owners & family offices (₹50L+ equity corpus)",
    ctaLabel: "Request PMS Deck",
    ctaHref: "/contact?topic=Motilal+Oswal+PMS+Advisory",
  },
  {
    slug: "aifs",
    title: "Alternative Investment Funds (AIFs — Cat II & III)",
    shortTitle: "AIFs (Cat I/II/III)",
    category: "Wealth & Managed",
    partnerRail: "Motilal Oswal Alternates",
    summary:
      "Institutional private equity, growth credit, long-short, and real estate funds through Motilal Oswal Alternates and select marquee managers for ₹1 Crore+ commitments.",
    highlights: [
      "SEBI-mandated ₹1 Crore minimum commitment structure",
      "Uncorrelated alpha via Private Growth Equity & Long-Short strategies",
      "Institutional due diligence, taxation & lock-in structuring",
      "Dedicated UHNI relationship management from Ahmedabad",
    ],
    idealFor: "UHNIs & corporate treasuries seeking institutional alternatives",
    ctaLabel: "Speak to UHNI Desk",
    ctaHref: "/contact?topic=Alternative+Investment+Funds+(AIF)",
  },
  {
    slug: "fixed-income-bonds",
    title: "Fixed Income, Bonds, NCDs, SGBs & Corp FDs",
    shortTitle: "Bonds, NCDs & FDs",
    category: "Primary & Fixed",
    partnerRail: "Motilal Oswal Fixed Income",
    summary:
      "Capital preservation and predictable cashflows via AAA/AA Corporate FDs, Listed NCDs, 54EC Capital Gains Bonds, RBI Floating Rate Bonds, G-Secs, and Sovereign Gold Bonds.",
    highlights: [
      "Credit-screened Corporate FDs & Listed Bonds beating standard bank FDs",
      "54EC Capital Gains Tax-Saving Bonds & RBI Floating Rate Savings Bonds",
      "Sovereign Gold Bonds (SGB) & secondary-market G-Sec liquidity",
      "Laddered maturity architecture for retirees & corporate treasuries",
    ],
    idealFor: "Retirees, conservative savers & capital-preservation mandates",
    ctaLabel: "View Fixed Income",
    ctaHref: "/contact?topic=Bonds+%26+Corporate+FDs",
  },
  {
    slug: "global-insurance-wealth",
    title: "Global ETFs, Insurance, Pre-IPO & Wealth Planning",
    shortTitle: "Global, Insurance & Wealth",
    category: "Wealth & Managed",
    partnerRail: "Motilal Oswal Wealth & Distribution",
    summary:
      "Complete family financial architecture combining US/Global ETFs, Term & Health protection, Unlisted/Pre-IPO equity access, NRI PIS/Non-PIS onboarding, and legacy planning.",
    highlights: [
      "Global diversification via Nasdaq 100 & S&P 500 funds/ETFs",
      "Verified off-market Pre-IPO shares settled directly into your Demat",
      "Physical share dematerialisation, SH-13 nomination & HUF/NRI setup",
      "Comprehensive tax-harvesting & annual family wealth audits",
    ],
    idealFor: "Business families, NRIs & multi-generational wealth builders",
    ctaLabel: "Book Wealth Audit",
    ctaHref: "/contact?topic=Wealth+Management+%26+Global+Planning",
  },
];

export type IpoStatus = "open" | "upcoming" | "closed";

export interface IpoRecord {
  id: string;
  company: string;
  sector: string;
  board: "Mainboard" | "SME";
  status: IpoStatus;
  openDate: string;
  closeDate: string;
  allotmentDate: string;
  listingDate: string;
  priceBand: string;
  lotSize: number;
  minInvestment: string;
  issueSize: string;
  subscription: string;
  gmpIndicative: string;
  listingGain?: string;
  deskView: "Apply" | "Apply (Long Term)" | "Neutral / Selective" | "Listed";
  summary: string;
  highlights: string[];
}

export const IPO_DATA: IpoRecord[] = [
  {
    id: "aravalli-precision-2026",
    company: "Aravalli Precision Engineering Ltd.",
    sector: "Aerospace & Defence Components",
    board: "Mainboard",
    status: "open",
    openDate: "15 Dec 2026",
    closeDate: "17 Dec 2026",
    allotmentDate: "18 Dec 2026",
    listingDate: "22 Dec 2026",
    priceBand: "₹462 – ₹486",
    lotSize: 30,
    minInvestment: "₹14,580",
    issueSize: "₹1,420 Cr",
    subscription: "6.84× (Day 2)",
    gmpIndicative: "+₹92 (+18.9%)",
    deskView: "Apply",
    summary:
      "Tier-1 precision machining supplier for domestic defence programmes and European aviation OEMs with 26% EBITDA margins.",
    highlights: [
      "Order book at ₹3,180 Cr (3.4× FY26 revenue)",
      "Debt-to-equity drops to 0.14× post IPO proceeds",
      "Valued at 28.5× FY26 P/E vs peer average of 36×",
    ],
  },
  {
    id: "saurashtra-grid-2026",
    company: "Saurashtra Green Grid Infra Ltd.",
    sector: "Renewable Transmission & EPC",
    board: "Mainboard",
    status: "open",
    openDate: "16 Dec 2026",
    closeDate: "18 Dec 2026",
    allotmentDate: "21 Dec 2026",
    listingDate: "24 Dec 2026",
    priceBand: "₹218 – ₹230",
    lotSize: 65,
    minInvestment: "₹14,950",
    issueSize: "₹890 Cr",
    subscription: "2.15× (Day 1)",
    gmpIndicative: "+₹34 (+14.8%)",
    deskView: "Apply (Long Term)",
    summary:
      "Gujarat-headquartered high-voltage substation and solar evacuation EPC developer executing hybrid park corridors in Kutch.",
    highlights: [
      "82% fresh issue earmarked for working capital & equipment",
      "ROE consistently above 21% over the past three fiscals",
      "High revenue visibility from central transmission bids",
    ],
  },
  {
    id: "kaveri-medtech-sme",
    company: "Kaveri MedTech Diagnostics Ltd.",
    sector: "Healthcare & Medical Devices",
    board: "SME",
    status: "open",
    openDate: "14 Dec 2026",
    closeDate: "17 Dec 2026",
    allotmentDate: "18 Dec 2026",
    listingDate: "22 Dec 2026",
    priceBand: "₹132 – ₹140",
    lotSize: 1000,
    minInvestment: "₹1,40,000",
    issueSize: "₹64.5 Cr",
    subscription: "14.30× (Day 3)",
    gmpIndicative: "+₹38 (+27.1%)",
    deskView: "Apply",
    summary:
      "Domestic manufacturer of automated point-of-care diagnostics cartridges with distribution across 1,900+ hospitals.",
    highlights: [
      "Consumables account for 68% recurring gross margin",
      "R&D expansion facility commissioning in Q1 FY28",
      "High retail & NII subscription velocity",
    ],
  },
  {
    id: "navkar-fincorp-2026",
    company: "Navkar Micro & MSME Finance Ltd.",
    sector: "NBFC / Secured MSME Lending",
    board: "Mainboard",
    status: "upcoming",
    openDate: "22 Dec 2026",
    closeDate: "24 Dec 2026",
    allotmentDate: "28 Dec 2026",
    listingDate: "30 Dec 2026",
    priceBand: "₹310 – ₹326 (Est.)",
    lotSize: 45,
    minInvestment: "₹14,670",
    issueSize: "₹1,150 Cr",
    subscription: "Opens Soon",
    gmpIndicative: "+₹45 (Indicative)",
    deskView: "Apply (Long Term)",
    summary:
      "Western India secured MSME lender with 94% collateralised LAP portfolio and industry-low GNPA of 0.88%.",
    highlights: [
      "AUM compounded at 34% CAGR over FY23–FY26",
      "Strong presence across Gujarat & Maharashtra industrial belts",
      "Priced near 2.4× post-issue Book Value",
    ],
  },
  {
    id: "velox-data-cloud",
    company: "Velox Edge Data Centres Ltd.",
    sector: "Digital Infrastructure / Cloud",
    board: "Mainboard",
    status: "upcoming",
    openDate: "05 Jan 2027",
    closeDate: "07 Jan 2027",
    allotmentDate: "08 Jan 2027",
    listingDate: "12 Jan 2027",
    priceBand: "₹540 – ₹570 (Est.)",
    lotSize: 26,
    minInvestment: "₹14,820",
    issueSize: "₹2,400 Cr",
    subscription: "DRHP Approved",
    gmpIndicative: "Awaiting Price Band",
    deskView: "Apply",
    summary:
      "Hyperscale and edge data-centre operator expanding 180 MW liquid-cooled AI rack capacity across Mumbai, Chennai, and GIFT City.",
    highlights: [
      "10-year contracted power & colocation leases with hyperscalers",
      "Anchor book backed by sovereign & domestic mutual funds",
      "Strong structural tailwinds from India data localization",
    ],
  },
  {
    id: "bharat-speciality-chem",
    company: "Bharat Speciality Intermediates Ltd.",
    sector: "Fluorochemicals & Agro-Intermediates",
    board: "Mainboard",
    status: "closed",
    openDate: "02 Dec 2026",
    closeDate: "04 Dec 2026",
    allotmentDate: "05 Dec 2026",
    listingDate: "09 Dec 2026",
    priceBand: "₹375 – ₹395",
    lotSize: 38,
    minInvestment: "₹15,010",
    issueSize: "₹960 Cr",
    subscription: "24.60× Final",
    gmpIndicative: "Listed at ₹494",
    listingGain: "+25.1% on Listing",
    deskView: "Listed",
    summary:
      "Export-oriented fluorochemicals supplier serving global life-sciences and EV electrolyte manufacturers.",
    highlights: [
      "Listed at ₹494 vs issue price of ₹395 (+25.1%)",
      "QIB book subscribed 48.2× on final bidding day",
      "Tracked on Labh Capital · Motilal Oswal Equity Desk",
    ],
  },
  {
    id: "vijay-logistics-2026",
    company: "Vijay Cold-Chain & Ports Ltd.",
    sector: "Logistics & Warehousing",
    board: "Mainboard",
    status: "closed",
    openDate: "25 Nov 2026",
    closeDate: "27 Nov 2026",
    allotmentDate: "28 Nov 2026",
    listingDate: "02 Dec 2026",
    priceBand: "₹180 – ₹190",
    lotSize: 78,
    minInvestment: "₹14,820",
    issueSize: "₹620 Cr",
    subscription: "9.40× Final",
    gmpIndicative: "Listed at ₹214",
    listingGain: "+12.6% on Listing",
    deskView: "Listed",
    summary:
      "Temperature-controlled pharma and agri-port warehousing operator connected to Mundra and Pipavav corridors.",
    highlights: [
      "Listed at ₹214 vs issue price of ₹190 (+12.6%)",
      "Retail portion subscribed 11.8×",
      "Steady post-listing institutional accumulation observed",
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Moving my scattered holdings into a single structured Motilal Oswal portfolio through Labh Capital gave me complete clarity. Their quarterly Ahmedabad desk reviews saved me from two major sector drawdowns.",
    name: "Mehul Parekh",
    role: "Textile Exporter · Ahmedabad",
    service: "Equity & Motilal PMS",
    metric: "47 stocks consolidated to 16",
  },
  {
    quote:
      "Opening our family HUF Demat and starting disciplined Mutual Fund SIPs took less than 20 minutes with their guided onboarding. No spammy tips—just Research 360 notes and prompt WhatsApp support.",
    name: "Dr. Priyanka Raval",
    role: "Senior Surgeon · Surat",
    service: "Mutual Funds & IPO Desk",
    metric: "8-year goal-mapped SIP plan",
  },
  {
    quote:
      "As a business owner, I needed safe Corporate FDs and 54EC bonds alongside hedged F&O spreads. Having a local CG Road Motilal Oswal partner gives tremendous peace of mind.",
    name: "Anilbhai Jhaveri",
    role: "Industrialist · Vadodara",
    service: "Fixed Income & Derivatives",
    metric: "60/40 growth & yield split",
  },
  {
    quote:
      "Their Motilal Oswal IPO research notes filter out hype from real fundamentals. I apply selectively across Mainboard issues via UPI and track every holding inside MO Riise.",
    name: "Karan & Ritu Shah",
    role: "Founders, SaaS Studio · Rajkot",
    service: "IPO Centre & MO Riise",
    metric: "Research-filtered primary bids",
  },
];

export const BROKERAGE_PLANS = [
  {
    segment: "Account Opening (3-in-1 Demat & Trading)",
    standardPlan: "₹0 (Free Online DigiLocker e-KYC)",
    hniPlan: "₹0 + Dedicated Assisted Onboarding",
    notes: "Instant activation on NSE, BSE, MCX, NCDEX & CDSL/NSDL",
  },
  {
    segment: "Demat AMC (Annual Maintenance)",
    standardPlan: "₹0 Year 1 · Standard / BSDA Tariff*",
    hniPlan: "Promotional Lifetime-Zero AMC Options*",
    notes: "Zero AMC options available under qualifying margin/corpus plans",
  },
  {
    segment: "Equity Delivery",
    standardPlan: "0.20% (Full-Service Research Included)",
    hniPlan: "Custom Volume / AUM Slabs Available",
    notes: "Includes Motilal Oswal QGLP Research 360 & dedicated RM desk",
  },
  {
    segment: "Equity Intraday & Futures",
    standardPlan: "0.02% on Executed Turnover",
    hniPlan: "Custom Active Trader Slabs",
    notes: "Backed by MO Trader, TGS & Margin Pledge collateral facility",
  },
  {
    segment: "Equity & Index Options",
    standardPlan: "₹20 per executed lot / order*",
    hniPlan: "Flat / High-Volume Strategy Pricing",
    notes: "Includes Option Store multi-leg strategy builder & payoff Greeks",
  },
  {
    segment: "Commodities (MCX / NCDEX) & Currency",
    standardPlan: "0.02% Futures · ₹20/lot Options",
    hniPlan: "Custom Hedger & Bullion Slabs",
    notes: "Gold, Silver, Crude Oil, Natural Gas, Base Metals & Agri contracts",
  },
  {
    segment: "Margin Trading Facility (MTF)",
    standardPlan: "Up to 4× Leverage on 900+ Stocks",
    hniPlan: "Preferential Funding Interest Rates*",
    notes: "Hold delivery positions beyond T+1 with transparent daily billing",
  },
  {
    segment: "IPO Applications & Mutual Funds",
    standardPlan: "₹0 Brokerage / ₹0 Platform Fee",
    hniPlan: "₹0 Fee + Offline HNI/ASBA Desk Support",
    notes: "UPI/ASBA mandates, 40+ AMC SIPs & Motilal Oswal Passive/Active funds",
  },
  {
    segment: "DP Sell Charges (CDSL / NSDL)",
    standardPlan: "₹20 + GST per ISIN debit",
    hniPlan: "Standard Depository Debit Tariff",
    notes: "Standard CDSL/NSDL depository fee on equity delivery sell",
  },
];

export const FAQS_DATA = [
  {
    category: "Account Opening & KYC",
    q: "How long does it take to open a Motilal Oswal Demat & Trading account through Labh Capital?",
    a: "For resident individuals with Aadhaar linked to their mobile number, digital DigiLocker e-KYC takes 10–15 minutes. Your UCC (Unique Client Code) and MO Riise / MO Trader credentials are typically activated within 24–48 working hours post exchange verification.",
  },
  {
    category: "Account Opening & KYC",
    q: "Why should I open my Motilal Oswal account through Labh Capital instead of directly online?",
    a: "You get every platform, research report, and SEBI-regulated protection of Motilal Oswal Financial Services Ltd.—PLUS a dedicated local Relationship Manager in Ahmedabad for KYC assistance, F&O/MCX activation, MTF setup, HNI IPO bids, portfolio reviews, and prompt WhatsApp/call support.",
  },
  {
    category: "Account Opening & KYC",
    q: "Do you provide every product and service that Motilal Oswal offers?",
    a: "Yes. As an Authorized Franchise Partner of Motilal Oswal, Labh Capital gives you full access to Equity Broking, F&O, Commodities (MCX/NCDEX), Currency, Margin Trading Facility (MTF), Mutual Funds & SIPs, Mainboard/SME IPOs, Motilal Oswal AMC PMS, Category II/III AIFs, Fixed Income Bonds & Corporate FDs, Global ETFs, Insurance, and Unlisted/Pre-IPO opportunities.",
  },
  {
    category: "Account Opening & KYC",
    q: "Can NRIs, HUFs, and Private Limited Companies open accounts with you?",
    a: "Yes. While resident individual accounts are 100% paperless, our Ahmedabad desk handles complete documentation for HUF, Partnership, Corporate, and NRI (PIS / Non-PIS) Demat accounts with Motilal Oswal.",
  },
  {
    category: "Brokerage & Charges",
    q: "Can I pledge my existing shares or Mutual Funds for F&O and MTF margin?",
    a: "Yes. Motilal Oswal supports SEBI-compliant Margin Pledge/Re-pledge across 900+ approved NSE/BSE stocks, ETFs, and Mutual Funds so your long-term holdings keep compounding while generating trading collateral.",
  },
  {
    category: "IPOs & Mutual Funds",
    q: "How do I apply for Mainboard and SME IPOs through Labh Capital?",
    a: "Once your Motilal Oswal Demat is active, you can pre-apply or bid in 2 clicks using UPI/ASBA inside MO Riise or MO Investor. For HNI bids above ₹5 Lakhs or physical ASBA applications, our CG Road desk assists end-to-end.",
  },
  {
    category: "PMS, AIF & Wealth",
    q: "What is the minimum investment required for Motilal Oswal PMS and AIFs?",
    a: "As per SEBI regulations, Portfolio Management Services (PMS) require a minimum investment of ₹50 Lakhs, and Alternative Investment Funds (AIFs) require a minimum commitment of ₹1 Crore. Mutual Fund SIPs start from ₹500/month.",
  },
  {
    category: "Security & Regulation",
    q: "Is my money and stock holding safe with Labh Capital?",
    a: "Yes. Labh Capital never holds client funds or securities in its own account. Every rupee goes directly to the SEBI-registered Clearing Member / Exchange pool account of Motilal Oswal Financial Services Ltd., and all shares sit securely in your own CDSL/NSDL Demat account.",
  },
];
