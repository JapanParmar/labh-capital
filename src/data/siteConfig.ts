export const SITE_CONFIG = {
  brand: {
    name: "Labh Capital",
    tagline: "Authorized Partner — Motilal Oswal & JM Financial",
    established: "2026",
    city: "Ahmedabad, Gujarat",
    email: "contact@labhcapital.in",
    complianceEmail: "compliance@labhcapital.in",
    phoneDisplay: "+91 98250 12345",
    phoneHref: "tel:+919825012345",
    landlineDisplay: "079 4008 2400",
    whatsappNumber: "919825012345",
    whatsappUrl: (msg = "Hello Labh Capital, I would like to speak with an advisor regarding Demat & Wealth services.") =>
      `https://wa.me/919825012345?text=${encodeURIComponent(msg)}`,
  },
  office: {
    line1: "Floor 4, Astra House, CG Road",
    line2: "Navrangpura, Ahmedabad 380009",
    state: "Gujarat, India",
    mapEmbedUrl:
      "https://www.google.com/maps?q=CG+Road,Navrangpura,Ahmedabad,Gujarat+380009&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=CG+Road+Navrangpura+Ahmedabad+380009",
    hours: [
      { day: "Monday – Friday", time: "9:00 AM – 6:30 PM IST", note: "Live Market & Execution Desk" },
      { day: "Saturday", time: "10:00 AM – 2:30 PM IST", note: "Portfolio Reviews & Account Opening" },
      { day: "Sunday & Exchange Holidays", time: "Closed", note: "WhatsApp queries answered next business day" },
    ],
  },
  partners: {
    motilal: {
      name: "Motilal Oswal Financial Services Ltd.",
      shortName: "Motilal Oswal",
      dematLink: "https://www.motilaloswal.com/open-demat-account",
      apCode: "AP-MO-GJ-10482 (Update with active AP code)",
      sebiReg: "INZ000158836 (NSE / BSE / MCX / NCDEX)",
      dpReg: "IN-DP-16-2015 (CDSL / NSDL)",
      platforms: ["MO Investor App", "MO Trader Terminal", "Research 360"],
    },
    jm: {
      name: "JM Financial Services Ltd.",
      shortName: "JM Financial",
      dematLink: "https://www.jmfinancialservices.in/",
      apCode: "AP-JM-GJ-20914 (Update with active AP code)",
      sebiReg: "INZ000195834 (NSE / BSE / MCX)",
      dpReg: "IN-DP-541-2020 (CDSL / NSDL)",
      platforms: ["BlinkTrade Web & App", "JM Institutional Wealth", "PMS & AIF Desk"],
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
  { symbol: "JMFINANCIL", name: "JM Financial", price: 142.85, change: 3.15, changePct: 2.25 },
  { symbol: "LT", name: "Larsen & Toubro", price: 3684.0, change: 41.2, changePct: 1.13 },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", price: 1658.4, change: -9.8, changePct: -0.59 },
  { symbol: "SBIN", name: "State Bank of India", price: 846.7, change: 9.45, changePct: 1.13 },
];

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Trading & Broking" | "Wealth & Managed" | "Primary & Fixed";
  partnerRail: "Motilal Oswal" | "JM Financial" | "Motilal Oswal & JM Financial";
  summary: string;
  highlights: string[];
  idealFor: string;
  ctaLabel: string;
  ctaHref: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "equity-demat",
    title: "Equity & Stock Trading / Demat Account",
    shortTitle: "Equity & Demat",
    category: "Trading & Broking",
    partnerRail: "Motilal Oswal & JM Financial",
    summary:
      "Seamless NSE & BSE cash equity delivery and intraday execution backed by institutional fundamental research from Motilal Oswal and JM Financial.",
    highlights: [
      "10-minute paperless e-KYC Demat onboarding",
      "Access to MO Investor, MO Trader & BlinkTrade",
      "Curated research coverage across 250+ Indian companies",
      "Margin Trading Facility (MTF) & Pledge flexibility",
    ],
    idealFor: "Long-term equity compounders & active cash market investors",
    ctaLabel: "Open Demat Account",
    ctaHref: "/open-account",
  },
  {
    slug: "derivatives-fo",
    title: "Derivatives / F&O / Options",
    shortTitle: "Derivatives & F&O",
    category: "Trading & Broking",
    partnerRail: "Motilal Oswal & JM Financial",
    summary:
      "Disciplined index & stock derivatives desk with fast option-chain execution, multi-leg strategy builders, and non-directional hedging frameworks.",
    highlights: [
      "Flat ₹20/lot Options execution & competitive Futures rates",
      "Strategy builder with payoff diagrams & Greeks analytics",
      "Collateral margin against existing stocks, ETFs & MFs",
      "Risk-managed hedging calls & expiry-day volatility tracking",
    ],
    idealFor: "Hedgers, options income strategists & active F&O traders",
    ctaLabel: "Consult F&O Desk",
    ctaHref: "/contact?topic=Derivatives+and+F%26O",
  },
  {
    slug: "mutual-funds-sips",
    title: "Mutual Funds & SIPs",
    shortTitle: "Mutual Funds & SIP",
    category: "Wealth & Managed",
    partnerRail: "Motilal Oswal & JM Financial",
    summary:
      "Goal-linked Systematic Investment Plans (SIPs), STPs, SWPs, and lump-sum portfolios across 40+ AMCs with quarterly rebalancing audits.",
    highlights: [
      "Zero transaction charges on Mutual Fund & SIP setups",
      "Overlap analysis to eliminate redundant fund holdings",
      "ELSS tax-saving, Flexi-Cap, Mid-Cap & Index allocations",
      "Automated step-up SIP & retirement cashflow planning",
    ],
    idealFor: "Salaried professionals, families & automated wealth builders",
    ctaLabel: "Plan Your SIP",
    ctaHref: "/#wealth-tools",
  },
  {
    slug: "ipo-investments",
    title: "IPO Investments",
    shortTitle: "IPO Investments",
    category: "Primary & Fixed",
    partnerRail: "Motilal Oswal & JM Financial",
    summary:
      "Instant UPI & ASBA bidding for Mainboard and SME IPOs with DRHP valuation notes, subscription trackers, and allotment alerts.",
    highlights: [
      "₹0 brokerage on every retail & HNI IPO application",
      "Pre-open fundamental thesis & peer valuation checks",
      "UPI mandate support + offline HNI/NII form assistance",
      "Live GMP, QIB/NII/Retail subscription status updates",
    ],
    idealFor: "Primary market investors seeking research-backed IPO bids",
    ctaLabel: "Explore IPO Centre",
    ctaHref: "/ipo-centre",
  },
  {
    slug: "pms",
    title: "Portfolio Management Services (PMS)",
    shortTitle: "PMS Mandates",
    category: "Wealth & Managed",
    partnerRail: "Motilal Oswal & JM Financial",
    summary:
      "Concentrated, actively managed equity portfolios held directly in your own Demat account, tailored for HNI mandates above ₹50 Lakhs.",
    highlights: [
      "SEBI-regulated minimum investment of ₹50 Lakhs",
      "Direct stock ownership with complete tax & holding transparency",
      "Access to Motilal Oswal AMC & JM Financial PMS strategies",
      "Quarterly attribution reviews with our Ahmedabad desk",
    ],
    idealFor: "HNIs, business owners & family offices (₹50L+ corpus)",
    ctaLabel: "Request PMS Deck",
    ctaHref: "/contact?topic=PMS+Advisory",
  },
  {
    slug: "aifs",
    title: "Alternative Investment Funds (AIFs)",
    shortTitle: "AIFs (Cat I/II/III)",
    category: "Wealth & Managed",
    partnerRail: "JM Financial",
    summary:
      "Institutional private equity, structured credit, long-short, and pre-IPO fund structures across Category I, II, and III AIFs.",
    highlights: [
      "SEBI-mandated ₹1 Crore minimum commitment threshold",
      "Uncorrelated returns via Private Credit & Long-Short strategies",
      "Access to JM Financial & marquee boutique fund houses",
      "Taxation, lock-in & liquidity structuring guidance",
    ],
    idealFor: "UHNIs & institutional treasuries seeking alpha beyond public markets",
    ctaLabel: "Speak to UHNI Desk",
    ctaHref: "/contact?topic=Alternative+Investment+Funds+(AIF)",
  },
  {
    slug: "fixed-income-bonds",
    title: "Fixed Income / Bonds / Corporate FDs",
    shortTitle: "Bonds & Corp FDs",
    category: "Primary & Fixed",
    partnerRail: "JM Financial",
    summary:
      "Predictable cashflows through AAA/AA-rated Corporate FDs, Non-Convertible Debentures (NCDs), RBI Floating Rate Bonds, and G-Secs.",
    highlights: [
      "Curated credit-screened Corporate FDs & Listed Bonds",
      "Higher yield alternatives to traditional bank FDs",
      "Capital Gains Bonds (54EC) & Sovereign/Tax-Free instruments",
      "Laddered maturity planning for predictable liquidity",
    ],
    idealFor: "Retirees, conservative savers & corporate treasury parking",
    ctaLabel: "View Fixed Income",
    ctaHref: "/contact?topic=Bonds+%26+Corporate+FDs",
  },
  {
    slug: "unlisted-pre-ipo",
    title: "Unlisted Shares / Pre-IPO",
    shortTitle: "Unlisted & Pre-IPO",
    category: "Primary & Fixed",
    partnerRail: "Motilal Oswal & JM Financial",
    summary:
      "Verified off-market access to high-growth late-stage private companies prior to exchange listing, settled directly into your Demat.",
    highlights: [
      "Direct DIS / off-market Demat transfer with escrow safety",
      "Financials, cap-table & valuation benchmarking before purchase",
      "Liquidity guidance & 6-month post-listing lock-in advisory",
      "Access to NSE, HDB Financial, fintech & manufacturing leaders",
    ],
    idealFor: "High-conviction investors with a 2–4 year pre-listing horizon",
    ctaLabel: "Check Unlisted Desk",
    ctaHref: "/contact?topic=Unlisted+Shares+%2F+Pre-IPO",
  },
  {
    slug: "wealth-management",
    title: "Wealth Management & Financial Planning",
    shortTitle: "Wealth Planning",
    category: "Wealth & Managed",
    partnerRail: "Motilal Oswal & JM Financial",
    summary:
      "Holistic asset allocation across equity, debt, gold, insurance protection, and generational succession planning tailored to your family.",
    highlights: [
      "Comprehensive audit of scattered Demat, MF & FD holdings",
      "Risk-profiling & behavioural asset allocation architecture",
      "Tax-harvesting, capital gains & NRI repatriation coordination",
      "Annual family wealth statement & succession readiness",
    ],
    idealFor: "Business families, NRIs & professionals building generational wealth",
    ctaLabel: "Book Portfolio Audit",
    ctaHref: "/contact?topic=Wealth+Management+%26+Financial+Planning",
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
      "Currently tracked on Labh Capital Equity Desk",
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
      "Moving my scattered holdings into a single structured Motilal Oswal & JM Financial portfolio through Labh Capital gave me complete clarity. Their quarterly Ahmedabad desk reviews saved me from two major sector drawdowns.",
    name: "Mehul Parekh",
    role: "Textile Exporter · Ahmedabad",
    service: "Equity & PMS Mandate",
    metric: "Portfolio consolidated from 47 stocks to 16",
  },
  {
    quote:
      "Opening our family HUF Demat and starting disciplined Mutual Fund SIPs took less than 20 minutes with their guided onboarding. No spammy stock tips—just clean research notes and prompt WhatsApp support.",
    name: "Dr. Priyanka Raval",
    role: "Senior Surgeon · Surat",
    service: "Mutual Funds & IPO Desk",
    metric: "8-year goal-mapped SIP architecture",
  },
  {
    quote:
      "As a business owner, I needed safe corporate FDs and RBI bonds alongside hedged F&O income. Having a local CG Road partner backed by JM Financial's institutional rails gives tremendous peace of mind.",
    name: "Anilbhai Jhaveri",
    role: "Industrialist · Vadodara",
    service: "Fixed Income & Derivatives",
    metric: "Balanced 60/40 growth & yield split",
  },
  {
    quote:
      "Their IPO evaluation notes filter out hype from real fundamentals. I applied selectively across Mainboard issues and also accessed pre-IPO allocations settled cleanly into my Demat.",
    name: "Karan & Ritu Shah",
    role: "Founders, SaaS Studio · Rajkot",
    service: "IPO Centre & Unlisted Shares",
    metric: "Research-filtered primary market bids",
  },
];

export const BROKERAGE_PLANS = [
  {
    segment: "Account Opening",
    motilalPlan: "₹0 (Free Online e-KYC)",
    jmPlan: "₹0 (Free Online e-KYC)",
    notes: "Assisted Aadhaar DigiLocker onboarding via Labh Capital",
  },
  {
    segment: "Demat AMC (Annual Maintenance)",
    motilalPlan: "₹0 Year 1 · ₹199/yr onwards*",
    jmPlan: "BSDA Eligible / Standard Tariff*",
    notes: "Promotional lifetime-zero AMC plans available based on margin/corpus",
  },
  {
    segment: "Equity Delivery",
    motilalPlan: "0.20% (Negotiable on Volume/AUM)",
    jmPlan: "0.20% – 0.30% (Slab-based)",
    notes: "Includes full-service fundamental research & dedicated RM support",
  },
  {
    segment: "Equity Intraday",
    motilalPlan: "0.02% or Flat Promotional Plan",
    jmPlan: "0.02% – 0.03%",
    notes: "Custom high-volume trader slabs available on request",
  },
  {
    segment: "Equity Futures",
    motilalPlan: "0.02%",
    jmPlan: "0.02%",
    notes: "NSE/BSE Futures with collateral margin facility",
  },
  {
    segment: "Equity Options",
    motilalPlan: "₹20 per executed lot / order*",
    jmPlan: "₹20 – ₹25 per lot*",
    notes: "Flat-fee option pricing available for active strategy desks",
  },
  {
    segment: "IPO Applications & Mutual Funds",
    motilalPlan: "₹0 Brokerage / ₹0 Platform Fee",
    jmPlan: "₹0 Brokerage / ₹0 Platform Fee",
    notes: "UPI/ASBA mandates & regular/advisory MF execution",
  },
  {
    segment: "DP Sell Charges (CDSL/NSDL)",
    motilalPlan: "₹18.50 – ₹20 + GST per ISIN debit",
    jmPlan: "₹20 + GST per ISIN debit",
    notes: "Standard depository participant debit fee on delivery sell",
  },
];

export const FAQS_DATA = [
  {
    category: "Account Opening & KYC",
    q: "How long does it take to open a Demat & Trading account through Labh Capital?",
    a: "For individual residents with Aadhaar linked to their mobile number, digital e-KYC takes about 10–15 minutes. Your UCC (Unique Client Code) and Demat credentials are typically activated within 24–48 working hours post exchange verification.",
  },
  {
    category: "Account Opening & KYC",
    q: "Why should I open my Motilal Oswal or JM Financial account through Labh Capital instead of directly online?",
    a: "You get the exact same SEBI-regulated institutional platforms, direct Demat custody with CDSL/NSDL, and competitive brokerage—PLUS a dedicated local relationship desk in Ahmedabad for KYC assistance, F&O segment activation, IPO/HNI bidding, portfolio restructuring, and prompt WhatsApp/call support.",
  },
  {
    category: "Account Opening & KYC",
    q: "Can NRIs, HUFs, and Private Limited Companies open accounts with you?",
    a: "Yes. While resident individual accounts are paperless, our team handles complete end-to-end documentation for HUF, Partnership, Corporate, and NRI (PIS / Non-PIS) Demat accounts with both Motilal Oswal and JM Financial.",
  },
  {
    category: "Brokerage & Charges",
    q: "Are there any hidden charges or advisory fees when opening an account?",
    a: "No. Account opening is ₹0. Standard brokerage, DP charges, and statutory levies (STT, Exchange Transaction Charges, SEBI Turnover Fee, Stamp Duty, and 18% GST) are communicated transparently up front before activation. For PMS or AIF mandates, SEBI-approved fee schedules are shared in the official disclosure document.",
  },
  {
    category: "Brokerage & Charges",
    q: "Can I pledge my existing shares or Mutual Funds for F&O margin?",
    a: "Yes. Both Motilal Oswal and JM Financial support SEBI-compliant Margin Pledge/Re-pledge against approved NSE/BSE stocks, ETFs, and Mutual Funds so your long-term holdings keep compounding while providing collateral margin.",
  },
  {
    category: "IPOs & Mutual Funds",
    q: "How do I apply for Mainboard and SME IPOs through Labh Capital?",
    a: "Once your Demat is active, you can bid in 2 clicks using UPI/ASBA inside the MO Investor or BlinkTrade app. For HNI bids above ₹5 Lakhs or ASBA net-banking applications, our desk helps prepare and verify your bid seamlessly.",
  },
  {
    category: "PMS, AIF & Wealth",
    q: "What is the minimum investment required for PMS and AIF products?",
    a: "As per SEBI regulations, Portfolio Management Services (PMS) require a minimum investment of ₹50 Lakhs, and Alternative Investment Funds (AIFs) require a minimum commitment of ₹1 Crore. Mutual Fund SIPs start from as low as ₹500/month.",
  },
  {
    category: "Security & Regulation",
    q: "Is my money and stock holding safe with Labh Capital?",
    a: "Yes. As an Authorized Partner, Labh Capital never holds client funds or securities in its own account. Every rupee you transfer goes directly to the SEBI-registered Clearing Member / Exchange pool account of Motilal Oswal or JM Financial, and all shares reside in your own CDSL/NSDL Demat account.",
  },
];
