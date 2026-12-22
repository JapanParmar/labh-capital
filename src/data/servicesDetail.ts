export interface ServiceFeature {
  title: string;
  desc: string;
  tag: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  detail: string;
  tag: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceDeepDetail {
  slug: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  badge: string;
  stats: { label: string; value: string; hint: string; accent?: string }[];
  platforms: { name: string; role: string }[];
  features: ServiceFeature[];
  process: ServiceStep[];
  tariffs: { label: string; value: string }[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}

export const SERVICES_DETAIL: Record<string, ServiceDeepDetail> = {
  "equity-demat": {
    slug: "equity-demat",
    eyebrow: "Desk 01 · Equities & 3-in-1 Demat",
    headline: "Institutional QGLP equity research meets effortless CDSL Demat execution.",
    subheadline:
      "Invest across NSE & BSE cash markets on MO Riise & MO Trader, backed by Motilal Oswal's 30-year QGLP research covering 250+ Indian companies and curated model baskets.",
    badge: "MO Riise · Research 360",
    stats: [
      { label: "Demat Opening", value: "₹0", hint: "10-min DigiLocker e-KYC", accent: "text-[#229b00]" },
      { label: "Research Coverage", value: "250+ Co.", hint: "Institutional QGLP reports", accent: "text-metric-blue" },
      { label: "Pledge Margin", value: "900+ Stocks", hint: "Use holdings as F&O collateral" },
      { label: "Execution Rails", value: "NSE / BSE", hint: "Zero hidden platform markup" },
    ],
    platforms: [
      { name: "MO Riise App", role: "Unified retail Demat, SIPs, IPOs & Research ideas" },
      { name: "MO Trader", role: "Multi-screen technical charting, TGS & fast order slicing" },
      { name: "Research 360", role: "Deep fundamental screeners, earnings models & baskets" },
    ],
    features: [
      {
        tag: "QGLP Research",
        title: "250+ Institutional Stock Reports & TGS Signals",
        desc: "Access Motilal Oswal's quarterly earnings previews, target price revisions, and technical/derivative Buy-Sell triggers directly inside your dashboard.",
      },
      {
        tag: "Curated Baskets",
        title: "Goal-Mapped Stock Portfolios (Edumo / IAP)",
        desc: "Replicate research-curated themes—from Indian Defence and PSU Turnarounds to Quality Large Caps—with one-click basket rebalancing.",
      },
      {
        tag: "Collateral Power",
        title: "Instant Margin Pledge Against Holdings",
        desc: "Pledge approved shares, ETFs, and Mutual Funds via CDSL OTP to unlock trading collateral without selling your long-term compounders.",
      },
      {
        tag: "Local Advisory",
        title: "Portfolio Consolidation & Demat Transfers",
        desc: "Our Ahmedabad desk helps consolidate scattered holdings across multiple brokers, dematerialise physical certificates, and set SH-13 nominations.",
      },
    ],
    process: [
      { step: "STEP 01", title: "10-Minute Digital KYC", detail: "Complete PAN, Aadhaar DigiLocker & bank linkage with ₹0 online account opening fee.", tag: "Paperless" },
      { step: "STEP 02", title: "MO Riise & Research 360 Access", detail: "Receive your Motilal Oswal UCC, login credentials, and Research 360 activation.", tag: "24–48 Hrs" },
      { step: "STEP 03", title: "Portfolio Transfer or Fresh Allocation", detail: "Move existing Demat holdings seamlessly or build positions via QGLP research calls.", tag: "Zero Friction" },
      { step: "STEP 04", title: "Quarterly Review at CG Road", detail: "Eliminate sector overlap and track tax-loss harvesting with your local Labh Capital RM.", tag: "Ongoing" },
    ],
    tariffs: [
      { label: "Online Account Opening", value: "₹0 (Free)" },
      { label: "Equity Delivery (Standard)", value: "0.20% (Custom HNI Slabs Available)" },
      { label: "Equity Intraday", value: "0.02% on Executed Turnover" },
      { label: "DP Debit Charge", value: "₹20 + GST per ISIN on sell" },
    ],
    faqs: [
      {
        q: "Can I transfer shares from Zerodha, Groww, or another broker into Motilal Oswal?",
        a: "Yes. Using CDSL Easiest or a simple Closure-cum-Transfer form handled by our Ahmedabad desk, your shares transfer off-market without capital gains tax impact.",
      },
      {
        q: "Do I pay extra for Research 360 or MO Riise access?",
        a: "No. Standard Research 360 coverage, curated model baskets, and MO Riise app execution are included for all Labh Capital Motilal Oswal clients.",
      },
      {
        q: "Can you handle physical share certificates or IEPF claims?",
        a: "Yes, our CG Road compliance desk guides DRF (Dematerialisation Request Form) submission, KYC updation, and transmission/nomination paperwork.",
      },
    ],
    relatedSlugs: ["margin-trading-mtf", "mutual-funds-sips"],
  },

  "derivatives-fo": {
    slug: "derivatives-fo",
    eyebrow: "Desk 02 · F&O, Commodities & Currency",
    headline: "Multi-leg Option Store precision across NSE, BSE, MCX & NCDEX.",
    subheadline:
      "Execute index options, hedged futures, bullion, crude, and currency pairs with low-latency order routing, live strategy payoff graphs, and margin-pledged collateral.",
    badge: "Option Store · MCX · NSE F&O",
    stats: [
      { label: "Options Flat Fee", value: "₹20 / lot", hint: "Simple per-lot derivatives tariff", accent: "text-metric-blue" },
      { label: "Futures Tariff", value: "0.02%", hint: "Custom active trader slabs" },
      { label: "Asset Classes", value: "4 Exch.", hint: "NSE · BSE · MCX · NCDEX" },
      { label: "Strategy Engine", value: "Option Store", hint: "Live Greeks & basket execution", accent: "text-[#229b00]" },
    ],
    platforms: [
      { name: "Option Store", role: "Pre-built spreads, straddles, iron condors & payoff curves" },
      { name: "MO Trader Desktop/Web", role: "Multi-monitor DOM, basket orders & 1-click square-off" },
      { name: "MCX Commodity Desk", role: "Gold, Silver, Crude Oil & Natural Gas institutional levels" },
    ],
    features: [
      {
        tag: "Option Store",
        title: "Multi-Leg Payoff Builder & Basket Execution",
        desc: "Build Bull Call Spreads, Iron Condors, or Strangles with pre-calculated margin requirements, probability of profit, and live Delta/Theta/Vega exposure.",
      },
      {
        tag: "MCX & Bullion",
        title: "Dedicated Commodities & Gujarat Hedging Support",
        desc: "Execute Gold, Silver, Crude Oil, Copper, Zinc, and NCDEX agri contracts backed by Motilal Oswal's fundamental commodity research.",
      },
      {
        tag: "Collateral F&O",
        title: "Trade Against Pledged Equities & Liquid ETFs",
        desc: "Maintain 50:50 cash-to-collateral efficiency by pledging approved shares or LiquidBees ETFs instead of leaving idle cash in your bank.",
      },
      {
        tag: "Risk Discipline",
        title: "Daily Research Calls & Defined-Risk Setups",
        desc: "We prioritize structured spreads and capital-defined position sizing over naked speculative calls—supported by live dealing desk phone support.",
      },
    ],
    process: [
      { step: "STEP 01", title: "Enable F&O / MCX Segment", detail: "Upload 6-month bank statement, ITR, or Demat holding proof for instant SEBI segment activation.", tag: "Same Day" },
      { step: "STEP 02", title: "Pledge Holdings for Margin", detail: "Optional CDSL OTP pledge converts idle delivery holdings into F&O margin power.", tag: "Higher Efficiency" },
      { step: "STEP 03", title: "Select Strategy in Option Store", detail: "Inspect breakevens, max loss, and margin benefit before firing multi-leg basket orders.", tag: "Controlled Risk" },
      { step: "STEP 04", title: "Dealing Desk Phone Backup", detail: "Trade online anytime, or call our Ahmedabad NISM-certified dealers for emergency square-offs.", tag: "Zero Slippage" },
    ],
    tariffs: [
      { label: "Index & Stock Options", value: "₹20 per lot (Custom slabs for high volume)" },
      { label: "Index & Stock Futures", value: "0.02% on Executed Turnover" },
      { label: "MCX / NCDEX Commodities", value: "0.02% Futures · ₹20/lot Options" },
      { label: "Currency Derivatives", value: "0.02% Futures · ₹20/lot Options" },
    ],
    faqs: [
      {
        q: "What income documents are required to activate F&O and MCX?",
        a: "As per SEBI guidelines, any one of: last 6 months bank statement (>₹10,000 balance), latest ITR acknowledgement, Form 16, 3-month salary slip, or Demat holding statement.",
      },
      {
        q: "How much margin benefit do spreads give in Option Store?",
        a: "Hedged multi-leg strategies like Bull Call Spreads or Iron Condors typically reduce SPAN + Exposure margin requirements by 55–75% compared to naked option selling.",
      },
      {
        q: "Can I trade MCX Gold Mini and Silver Micro contracts?",
        a: "Yes. Motilal Oswal offers all active MCX contract variants including Gold, Gold Mini, Gold Guinea, Silver Mini, Silver Micro, and Crude Mini.",
      },
    ],
    relatedSlugs: ["margin-trading-mtf", "equity-demat"],
  },

  "margin-trading-mtf": {
    slug: "margin-trading-mtf",
    eyebrow: "Desk 03 · Margin Trading Facility (MTF)",
    headline: "Hold high-conviction equities beyond T+1 with up to 4× buying power.",
    subheadline:
      "Trade & Invest via Motilal Oswal MTF across 900+ approved NSE/BSE stocks—pay only 25–30% upfront (cash or pledged stock) and scale delivery positions cleanly.",
    badge: "Up to 4× Leverage · 900+ Stocks",
    stats: [
      { label: "Max Leverage", value: "4× Power", hint: "Up to 75% broker funding", accent: "text-metric-blue" },
      { label: "Approved Universe", value: "900+ Stocks", hint: "Liquid Group-1 NSE/BSE" },
      { label: "Upfront Margin", value: "Cash / Pledge", hint: "Pledge shares as MTF margin", accent: "text-[#229b00]" },
      { label: "Holding Window", value: "Beyond T+1", hint: "Hold as long as maintained" },
    ],
    platforms: [
      { name: "MO Riise MTF Tab", role: "Instant 1-toggle conversion between Delivery & MTF orders" },
      { name: "MO Trader MTF Ledger", role: "Clear daily interest tracking & margin utilization alerts" },
    ],
    features: [
      {
        tag: "Buying Power",
        title: "4× Amplification on Institutional Quality Picks",
        desc: "With ₹2.5 Lakhs upfront cash or pledged shares, control up to ₹10 Lakhs worth of Motilal Oswal research-backed delivery stocks.",
      },
      {
        tag: "Collateral Margin",
        title: "Zero Liquid Cash Required if Holdings Are Pledged",
        desc: "Use your existing long-term equity/ETF portfolio as the initial margin requirement so your core wealth remains undisturbed.",
      },
      {
        tag: "Flexibility",
        title: "Convert to Full Delivery Anytime",
        desc: "Pay off the funded portion anytime via funds transfer to convert MTF shares into zero-interest permanent Demat holdings.",
      },
      {
        tag: "Transparent Costing",
        title: "Predictable Daily Interest & Zero Surprise Fees",
        desc: "Interest applies strictly on the funded amount for exact calendar days held—displayed live in your ledger before order placement.",
      },
    ],
    process: [
      { step: "STEP 01", title: "Sign Digital MTF Agreement", detail: "Activate the SEBI MTF addendum in 2 clicks inside MO Riise or via our KYC link.", tag: "1-Min Setup" },
      { step: "STEP 02", title: "Check Approved MTF Stock Haircut", detail: "View real-time leverage (up to 4×) and margin percent beside any NSE stock.", tag: "900+ Stocks" },
      { step: "STEP 03", title: "Select 'MTF' Order Type", detail: "Place delivery buy orders funded up to 75% by Motilal Oswal with CDSL pledge confirmation.", tag: "OTP Pledge" },
      { step: "STEP 04", title: "Track, Book Profit, or Convert", detail: "Hold past T+1 with clear margin alerts from Labh Capital's Ahmedabad desk.", tag: "Full Control" },
    ],
    tariffs: [
      { label: "Brokerage Slab", value: "Same as Standard / Active Equity Delivery" },
      { label: "Funding Interest", value: "Competitive tiered daily interest on funded principal" },
      { label: "Preferential HNI Slab", value: "Lower funding rates on ₹25L+ MTF books" },
      { label: "Margin Pledge / Unpledge", value: "Standard CDSL ₹20 + GST per request" },
    ],
    faqs: [
      {
        q: "How long can I hold stocks bought under Motilal Oswal MTF?",
        a: "There is no fixed expiry like F&O contracts—you can hold MTF positions as long as required margin is maintained and the stock remains on the SEBI MTF approved list.",
      },
      {
        q: "Do I still get dividends and corporate actions on MTF stocks?",
        a: "Yes! Shares bought in MTF remain in your own Demat (under MTF pledge flag), so dividends and bonuses accrue directly to you.",
      },
      {
        q: "What happens if the stock price drops sharply?",
        a: "Our MO Riise alerts and Labh Capital's local desk notify you proactively if MTM losses approach maintenance thresholds so you can add funds/collateral orderly.",
      },
    ],
    relatedSlugs: ["equity-demat", "derivatives-fo"],
  },

  "mutual-funds-sips": {
    slug: "mutual-funds-sips",
    eyebrow: "Desk 04 · Mutual Funds, SIPs & ETFs",
    headline: "Goal-linked Mutual Fund architecture across 40+ AMCs at ₹0 platform fee.",
    subheadline:
      "Build multi-decade wealth through automated Step-Up SIPs, Motilal Oswal AMC active & passive index funds (Nifty, Midcap, Nasdaq 100), ELSS tax savers, and retirement SWPs.",
    badge: "40+ AMCs · ₹0 Platform Fee",
    stats: [
      { label: "Platform Fee", value: "₹0", hint: "Zero entry/platform charges", accent: "text-[#229b00]" },
      { label: "AMC Coverage", value: "40+ Houses", hint: "Motilal Oswal AMC + peers" },
      { label: "Min. SIP", value: "₹500 / mo", hint: "Automated e-NACH mandates", accent: "text-metric-blue" },
      { label: "Audit Frequency", value: "Quarterly", hint: "Overlap & drift rebalancing" },
    ],
    platforms: [
      { name: "Motilal Oswal AMC Suite", role: "Midcap, Large & Midcap, Flexi Cap, Nifty & Nasdaq 100 funds" },
      { name: "MO Riise MF Hub", role: "Unified CAS tracking, XIRR telemetry & 1-click Step-Up SIP" },
    ],
    features: [
      {
        tag: "Zero Overlap",
        title: "Portfolio Overlap Audit Before Adding Funds",
        desc: "Most retail investors own 12 funds holding the exact same top-30 Nifty stocks. We consolidate down to 4–5 distinct category leaders.",
      },
      {
        tag: "Step-Up SIPs",
        title: "10–15% Annual Automatic Top-Up Schedules",
        desc: "Sync your monthly SIPs with annual salary or business profit growth to nearly double 20-year terminal wealth without lifestyle strain.",
      },
      {
        tag: "Index & Global",
        title: "Motilal Oswal Passive, Midcap & US ETF Access",
        desc: "Invest seamlessly in Nifty 500, Nifty Microcap 250, Nifty Next 50, Nasdaq 100 FOF, and S&P 500 Index strategies.",
      },
      {
        tag: "STP & SWP",
        title: "Systematic Transfers & Retirement Cashflow Ladders",
        desc: "Deploy lump-sum business proceeds gradually via Liquid-to-Equity STPs, or generate tax-efficient monthly retirement pensions via SWP.",
      },
    ],
    process: [
      { step: "STEP 01", title: "Existing Fund Overlap Scan", detail: "Share your NSDL/CDSL CAS or import funds in MO Riise to spot redundant holdings.", tag: "Free Audit" },
      { step: "STEP 02", title: "Goal & Horizon Mapping", detail: "Separate short-term emergency liquidity, 3–5 yr goals, and 10+ yr compounding buckets.", tag: "Structured" },
      { step: "STEP 03", title: "Activate e-NACH Auto-Debit", detail: "Paperless mandate links your bank in 2 minutes for automatic SIP & Step-Up execution.", tag: "Automated" },
      { step: "STEP 04", title: "Tax Harvesting & Rebalancing", detail: "Annual LTCG ₹1.25L exemption harvesting and category drift rebalancing by our desk.", tag: "Value Add" },
    ],
    tariffs: [
      { label: "SIP & Lumpsum Setup Fee", value: "₹0 (Nil)" },
      { label: "AMC Research & Overlap Audit", value: "Complimentary for Labh Capital clients" },
      { label: "STPs, SWPs & Switch Orders", value: "₹0 Transaction Fee" },
      { label: "Minimum SIP Ticket", value: "₹500 / month" },
    ],
    faqs: [
      {
        q: "Can I invest in AMCs other than Motilal Oswal (like HDFC, Parag Parikh, Nippon, SBI)?",
        a: "Yes! While we showcase Motilal Oswal AMC's strong Midcap and Passive suite, we distribute and track 40+ leading Indian AMCs inside one unified Demat/SOA dashboard.",
      },
      {
        q: "What is the benefit of investing in Mutual Funds through Labh Capital vs random apps?",
        a: "DIY apps rank funds by past 1-year returns, causing investors to buy at market peaks and panic-sell in corrections. Our behavioral coaching and overlap audits keep you compounding across full market cycles.",
      },
      {
        q: "Do you help families set up SWP retirement income?",
        a: "Yes. We architect 2-bucket SWP models pairing Debt/Arbitrage stability for 3 years of withdrawals with Equity growth for inflation protection.",
      },
    ],
    relatedSlugs: ["fixed-income-bonds", "pms"],
  },

  "ipo-investments": {
    slug: "ipo-investments",
    eyebrow: "Desk 05 · Primary Markets & IPO Desk",
    headline: "Zero-brokerage Mainboard & SME IPO bidding filtered by research.",
    subheadline:
      "Pre-apply before market open, place 2-click UPI or HNI ASBA bids via Motilal Oswal, inspect institutional DRHP notes, and track live QIB Day-3 demand before allocating.",
    badge: "₹0 Brokerage · UPI & ASBA",
    stats: [
      { label: "IPO Brokerage", value: "₹0 Fee", hint: "Retail, sHNI & bHNI bids", accent: "text-[#229b00]" },
      { label: "Pre-Apply", value: "24×7 Open", hint: "Queue mandates pre-open" },
      { label: "HNI Bids", value: "₹2L–₹5Cr+", hint: "ASBA & physical form help", accent: "text-metric-blue" },
      { label: "Research Filter", value: "RHP Verdicts", hint: "Apply vs Skip clarity" },
    ],
    platforms: [
      { name: "MO Riise UPI Bid", role: "Instant Retail & sHNI mandates up to ₹5 Lakhs" },
      { name: "ASBA / HNI Desk", role: "Netbanking ASBA & offline bHNI support above ₹5 Lakhs" },
      { name: "Labh IPO Centre", role: "Curated GMP, QIB demand & Motilal Oswal verdict tracking" },
    ],
    features: [
      {
        tag: "RHP Research",
        title: "Avoid Value Traps with Valuation Verdicts",
        desc: "Before bidding, inspect Motilal Oswal's P/E vs peer comparison, OFS vs fresh issue split, and balance-sheet debt metrics.",
      },
      {
        tag: "Day-3 Alerts",
        title: "Live QIB & NII WhatsApp Checkpoints",
        desc: "Receive concise Day-3 institutional subscription momentum alerts on WhatsApp before the 4:30 PM cutoff so you bid on genuine demand.",
      },
      {
        tag: "HNI / NII Support",
        title: "Seamless sHNI (₹2L+) & bHNI (₹10L+) Execution",
        desc: "Avoid UPI limit failures on large bids—our Ahmedabad desk walks you through ASBA & family-member PAN multi-lot planning.",
      },
      {
        tag: "Listing Strategy",
        title: "Post-Listing Hold vs Exit Guidance",
        desc: "Decide systematically whether to book listing gains or fold strong Compounders into your core long-term QGLP portfolio.",
      },
    ],
    process: [
      { step: "STEP 01", title: "Review RHP Verdict", detail: "Check Labh Capital's IPO Centre for price band, peer valuation, and Motilal Oswal rating.", tag: "Before Bidding" },
      { step: "STEP 02", title: "Watch Day-2/Day-3 QIB Subscription", detail: "Wait for institutional QIB subscription traction before locking capital.", tag: "Risk Filter" },
      { step: "STEP 03", title: "Place Bid via UPI or ASBA", detail: "Approve GPay/PhonePe UPI mandate (<=₹5L) or submit bank ASBA (>=₹5L) before 4:30 PM.", tag: "Zero Fee" },
      { step: "STEP 04", title: "Verify Allotment & Listing Action", detail: "Check allotment in MO Riise and follow a structured stop/hold plan on listing morning.", tag: "Disciplined" },
    ],
    tariffs: [
      { label: "Retail IPO Bid (up to ₹2L)", value: "₹0 Brokerage (UPI Mandate)" },
      { label: "sHNI Bid (₹2L – ₹10L)", value: "₹0 Brokerage (UPI up to ₹5L / ASBA)" },
      { label: "bHNI Bid (Above ₹10L)", value: "₹0 Brokerage (Bank ASBA)" },
      { label: "SME IPO Bids", value: "₹0 Brokerage (Full Mainboard & SME support)" },
    ],
    faqs: [
      {
        q: "Can I apply for an IPO using multiple family Demat accounts from one bank?",
        a: "SEBI requires UPI / ASBA bank accounts to be owned by the same applicant or joint holder matching the Demat account's primary holder PAN.",
      },
      {
        q: "Why did my UPI IPO mandate fail above ₹5 Lakhs?",
        a: "NPCI caps UPI IPO mandates at ₹5 Lakhs per transaction. For bHNI bids above ₹5 Lakhs, always bid directly using bank netbanking ASBA quoting your Motilal Oswal DP/Client ID.",
      },
      {
        q: "Do you support SME IPO applications too?",
        a: "Yes, both Retail and HNI SME IPO categories are supported on MO Riise alongside valuation caution advisories.",
      },
    ],
    relatedSlugs: ["equity-demat", "mutual-funds-sips"],
  },

  "pms": {
    slug: "pms",
    eyebrow: "Desk 06 · Portfolio Management Services (₹50L+)",
    headline: "Concentrated QGLP equity mandates held directly in your own Demat.",
    subheadline:
      "Partner with India's premier PMS franchise—Motilal Oswal AMC—featuring Value Migration, NTDOP, IOP, and Founders strategies with 20+ years of wealth creation discipline.",
    badge: "SEBI Reg. PMS · ₹50L Minimum",
    stats: [
      { label: "Minimum Corpus", value: "₹50 Lakhs", hint: "SEBI-regulated threshold", accent: "text-metric-blue" },
      { label: "Stock Count", value: "20–25 Co.", hint: "High-conviction QGLP focus" },
      { label: "Asset Custody", value: "Your Demat", hint: "Stocks held in your name", accent: "text-[#229b00]" },
      { label: "PMS Heritage", value: "20+ Yrs", hint: "Flagship Value & NTDOP" },
    ],
    platforms: [
      { name: "Motilal Oswal Value Migration", role: "Large & Flexi-cap structural market leaders" },
      { name: "NTDOP & IOP Strategies", role: "Next Trillion Dollar Opportunity & India Opportunity Midcaps" },
      { name: "Founders & Growth PMS", role: "Promoter-led high-ROE compounders across sectors" },
    ],
    features: [
      {
        tag: "Direct Ownership",
        title: "Every Underlying Stock Sits in Your Own Name",
        desc: "Unlike pooled Mutual Funds, PMS buys actual stocks directly inside a dedicated Demat & Pool Bank setup—giving you full transparency.",
      },
      {
        tag: "No Forced Flows",
        title: "Insulated from Panic Mutual Fund Redemptions",
        desc: "Your portfolio isn't forced to sell quality mid-caps during market dips just because other retail investors panicked and redeemed.",
      },
      {
        tag: "QGLP DNA",
        title: "Quality, Growth, Longevity & Reasonable Price",
        desc: "Backed by Motilal Oswal's flagship Wealth Creation Studies, portfolios target businesses doubling earnings every 3–4 years.",
      },
      {
        tag: "Gujarat Desk",
        title: "Quarterly CG Road Attribution & Tax Reviews",
        desc: "Sit down in Navrangpura with our senior strategists to review TWRR performance, capital gains schedules, and cash deployment tranches.",
      },
    ],
    process: [
      { step: "STEP 01", title: "Suitability & Risk Profiling", detail: "Confirm 5+ year equity horizon and core-satellite balance before committing ₹50L+.", tag: "SEBI Compliant" },
      { step: "STEP 02", title: "Strategy Selection & Stock Transfer", detail: "Fund via bank RTGS OR transfer existing listed stocks cleanly into the PMS mandate.", tag: "Cash or Stocks" },
      { step: "STEP 03", title: "Staggered Deployment (STP/Tranches)", detail: "Deploy lump sums systematically over 2–4 months to optimize entry valuations.", tag: "Smart Entry" },
      { step: "STEP 04", title: "Monthly Factsheets & Annual Audit Pack", detail: "Automated audited tax statements for your CA plus quarterly reviews at Labh Capital.", tag: "CA Ready" },
    ],
    tariffs: [
      { label: "Minimum Investment (SEBI)", value: "₹50,00,000 (Funds or Eligible Shares)" },
      { label: "Fee Models", value: "Fixed Fee OR Hybrid / Performance-linked Options*" },
      { label: "Distribution Onboarding Charge", value: "Transparent Direct/Regular Disclosures" },
      { label: "Exit Load", value: "As per selected PMS strategy PPM" },
    ],
    faqs: [
      {
        q: "Can I fund a Motilal Oswal PMS by transferring my existing stocks instead of cash?",
        a: "Yes! You can transfer existing Demat shares valued at ₹50 Lakhs+; the fund manager reviews and gradually transitions non-core names into the strategy stocks.",
      },
      {
        q: "How is PMS taxed compared to Mutual Funds?",
        a: "Every buy/sell inside your PMS triggers STCG (20%) or LTCG (12.5% above ₹1.25L) just like personal equity investing, with full CA-ready audited statements provided annually.",
      },
      {
        q: "Can NRIs invest in Motilal Oswal PMS?",
        a: "Yes, NRIs can invest via PIS / NRE / NRO accounts, and our Ahmedabad desk manages the complete custodian coordination.",
      },
    ],
    relatedSlugs: ["aifs", "fixed-income-bonds"],
  },

  "aifs": {
    slug: "aifs",
    eyebrow: "Desk 07 · Alternative Investment Funds (₹1Cr+)",
    headline: "Private Equity, Growth Credit & Long-Short mandates for UHNIs.",
    subheadline:
      "Access Category II Private Equity / Real Estate / Structured Credit funds and Category III Hedged Long-Short strategies through Motilal Oswal Alternates and select marquee managers.",
    badge: "Cat II & III AIFs · ₹1Cr Minimum",
    stats: [
      { label: "Minimum Ticket", value: "₹1 Crore", hint: "SEBI AIF Regulation norm", accent: "text-metric-blue" },
      { label: "Categories", value: "Cat II & III", hint: "PE, Credit & Long-Short" },
      { label: "Manager Access", value: "MO Alternates", hint: "Pre-IPO, Growth & Real Estate", accent: "text-[#229b00]" },
      { label: "Horizon", value: "3–7 Years", hint: "Drawdown & exit schedules" },
    ],
    platforms: [
      { name: "Motilal Oswal Alternates", role: "India Business Excellence Funds (PE) & IREF (Real Estate)" },
      { name: "Cat III Long-Short Desks", role: "Market-neutral, equity-plus & absolute return derivatives" },
    ],
    features: [
      {
        tag: "Private Growth",
        title: "Invest Before Companies Reach Public Markets",
        desc: "Participate in late-stage private equity rounds across manufacturing, consumer brands, healthcare, and financials via MO Alternates.",
      },
      {
        tag: "Long-Short Alpha",
        title: "Smooth Volatility with Category III Hedged Equity",
        desc: "Benefit from hedging tools unavailable to regular Mutual Funds—targeting Nifty-like returns with dramatically lower drawdowns.",
      },
      {
        tag: "Private Credit",
        title: "Senior-Secured Yield Above Traditional Debt",
        desc: "Lock in structured mid-teens target yields backed by tangible cashflows and covenant protections for family offices.",
      },
      {
        tag: "Single Desk Care",
        title: "PPM Due Diligence & Capital Call Tracking",
        desc: "Labh Capital tracks staggered drawdown notices, distributions, K-1/Form 64C tax certificates, and liquidity milestones.",
      },
    ],
    process: [
      { step: "STEP 01", title: "Treasury & Liquidity Audit", detail: "Assess family office / corporate surplus to ring-fence illiquid 4–7 yr Cat II buckets vs liquid Cat III.", tag: "UHNI Desk" },
      { step: "STEP 02", title: "PPM & Track-Record Briefing", detail: "Compare vintage IRRs, hurdle rates, carry structures, and post-tax net yields.", tag: "Transparent" },
      { step: "STEP 03", title: "Staggered Capital Calls (Drawdowns)", detail: "Commit ₹1Cr+ with phased drawdowns typically across 18–30 months.", tag: "Phased" },
      { step: "STEP 04", title: "Consolidated Reporting & Exits", detail: "Quarterly NAV / valuation notes and Form 64C pass-through taxation assistance.", tag: "Full Lifecycle" },
    ],
    tariffs: [
      { label: "SEBI Minimum Commitment", value: "₹1 Crore (₹25L for employees/directors of AMC)" },
      { label: "Drawdown Schedule", value: "Typically 20–30% initial tranche, rest on call" },
      { label: "Management Fee & Carry", value: "Disclosed transparently in Fund PPM" },
      { label: "Corporate / Trust Eligibility", value: "Individuals, NRIs, HUFs, Trusts & Pvt Ltd Cos" },
    ],
    faqs: [
      {
        q: "How is taxation handled in Category II vs Category III AIFs?",
        a: "Category II AIFs generally enjoy tax pass-through (taxed in the investor's hands like direct gains via Form 64C), whereas Category III AIFs pay tax at the fund level.",
      },
      {
        q: "Do I have to pay the entire ₹1 Crore on Day 1?",
        a: "No! Most Category II Private Equity and Real Estate AIFs call capital in 3–5 tranches over 18–36 months as deals close.",
      },
      {
        q: "Are corporate treasuries in Gujarat allowed to invest in AIFs?",
        a: "Yes. Private Limited companies, LLPs, and Family Trusts are active AIF investors alongside individual UHNIs.",
      },
    ],
    relatedSlugs: ["pms", "fixed-income-bonds"],
  },

  "fixed-income-bonds": {
    slug: "fixed-income-bonds",
    eyebrow: "Desk 08 · Bonds, NCDs, SGBs & Corporate FDs",
    headline: "Capital preservation & predictable yield ladders above bank FDs.",
    subheadline:
      "Lock in curated AAA/AA Corporate FDs, Listed Secured Bonds, 54EC Capital Gains Tax-Saving Bonds, RBI Floating Rate Bonds, and Sovereign Gold Bonds with zero guesswork.",
    badge: "AAA/AA Bonds · 54EC · SGBs",
    stats: [
      { label: "54EC Tax Limit", value: "₹50L / FY", hint: "Save 12.5% LTCG on property", accent: "text-[#229b00]" },
      { label: "Corp FD Spread", value: "+1.2–2.2%", hint: "Over large bank FDs", accent: "text-metric-blue" },
      { label: "Credit Filter", value: "AA to AAA+", hint: "Sovereign & top NBFC paper" },
      { label: "Minimum Ticket", value: "₹10,000+", hint: "Accessible listed lot sizes" },
    ],
    platforms: [
      { name: "Motilal Oswal Bond Desk", role: "Primary & secondary G-Secs, SDLs & Listed NCDs" },
      { name: "54EC & RBI Bond Portal", role: "NHAI, REC, PFC, IRFC & RBI FRSB seamless processing" },
    ],
    features: [
      {
        tag: "Property Tax Shield",
        title: "54EC Capital Gains Bonds Within 6 Months",
        desc: "Sold real estate? Invest up to ₹50 Lakhs per financial year in AAA sovereign-backed REC/PFC/IRFC 54EC bonds to save LTCG tax.",
      },
      {
        tag: "Bond Laddering",
        title: "Monthly / Quarterly Cashflow Architecture",
        desc: "Combine 1-yr, 3-yr, and 5-yr AAA Corporate FDs & NCDs with staggered coupon dates for retirees and business working-capital buffers.",
      },
      {
        tag: "Credit Discipline",
        title: "Strict Balance-Sheet Screening Before Yield",
        desc: "We never chase risky junk NCDs for an extra 1% coupon—every issuer is filtered for promoter pedigree, CAR, and interest coverage.",
      },
      {
        tag: "Sovereign Safety",
        title: "RBI Floating Bonds, G-Secs & Sovereign Gold",
        desc: "Pair government sovereign guarantees with Sovereign Gold Bonds paying 2.5% fixed annual interest plus gold appreciation.",
      },
    ],
    process: [
      { step: "STEP 01", title: "Define Cashflow & Tax Bracket", detail: "Identify whether you need monthly senior-citizen income, 54EC tax saving, or 2-yr treasury parking.", tag: "Goal First" },
      { step: "STEP 02", title: "Compare Credit & Net Post-Tax Yield", detail: "Compare AAA Corporate FDs, Listed Bonds & Arbitrage Mutual Funds on net post-tax return.", tag: "Tax Smart" },
      { step: "STEP 03", title: "Demat Settlement via RFQ / ASBA", detail: "Bonds settle directly into your Motilal Oswal Demat via NSE/BSE Clearing Corporation.", tag: "Safe Custody" },
      { step: "STEP 04", title: "Maturity & Reinvestment Alerts", detail: "We notify you ahead of bond call/maturity dates so capital never sits idle.", tag: "Tracked" },
    ],
    tariffs: [
      { label: "Bond & Corp FD Advisory Fee", value: "₹0 Extra Client Advisory Fee" },
      { label: "Listed Bond Minimums", value: "₹10,000 – ₹1,00,000 face value units" },
      { label: "54EC Lock-In", value: "5 Years (Govt. Sovereign AAA issuers)" },
      { label: "Demat Holding", value: "Settled directly inside your CDSL/NSDL Demat" },
    ],
    faqs: [
      {
        q: "Are Corporate FDs covered by DICGC ₹5L bank insurance?",
        a: "No—Corporate FDs are unsecured deposits backed by the issuer's balance sheet. That is why we restrict selections strictly to AAA/AA+ pedigreed institutions like Bajaj Finance, Mahindra Finance, ICICI Home Finance, and HDFC/LIC Housing.",
      },
      {
        q: "Can NRIs invest in 54EC bonds or RBI Bonds?",
        a: "NRIs can invest in 54EC Capital Gains bonds on a non-repatriable basis; however, RBI Floating Rate Savings Bonds are restricted to Resident Individuals and HUFs.",
      },
      {
        q: "Do listed bonds go into my existing Motilal Oswal Demat account?",
        a: "Yes! Coupon interest arrives directly in your linked bank account and the bond ISIN appears cleanly in your MO Riise holdings.",
      },
    ],
    relatedSlugs: ["mutual-funds-sips", "pms"],
  },

  "global-insurance-wealth": {
    slug: "global-insurance-wealth",
    eyebrow: "Desk 09 · Global ETFs, Protection & Legacy",
    headline: "US Equities, Term Protection, Pre-IPO & NRI Wealth under one desk.",
    subheadline:
      "Future-proof your family balance sheet by combining USD-linked Global ETF exposure (Nasdaq 100, S&P 500), pure Term & Health safety nets, verified Pre-IPO shares, and HUF/NRI structuring.",
    badge: "Global · Insurance · NRI · Legacy",
    stats: [
      { label: "Global Markets", value: "Nasdaq / S&P", hint: "INR & LRS global options", accent: "text-metric-blue" },
      { label: "Pre-IPO Settlement", value: "Your Demat", hint: "Direct off-market transfer" },
      { label: "NRI Accounts", value: "PIS & Non-PIS", hint: "FEMA & FATCA handled", accent: "text-[#229b00]" },
      { label: "Family Setup", value: "HUF & Nominee", hint: "Estate & tax readiness" },
    ],
    platforms: [
      { name: "Motilal Oswal Global", role: "Nasdaq 100 ETF, S&P 500 & Global feeders" },
      { name: "Risk & Succession Desk", role: "Pure Term Life, Super Top-Up Health & Demat succession" },
    ],
    features: [
      {
        tag: "USD Hedge",
        title: "Invest in Global Tech Leaders Without LRS Complexity",
        desc: "Build global currency and education-goal hedges using Motilal Oswal's Nasdaq 100 / S&P 500 rails or structured LRS guidance.",
      },
      {
        tag: "Income Shield",
        title: "Pure Term & Comprehensive Health Coverage",
        desc: "Protect family compounding before investing—zero-commission-bias pure Term Life and high-deductible Health Super Top-Ups.",
      },
      {
        tag: "Unlisted / Pre-IPO",
        title: "Verified Late-Stage Pre-IPO Equity Access",
        desc: "Select pre-listing leaders with transparent escrow settlement directly into your CDSL/NSDL Demat account.",
      },
      {
        tag: "NRI & Legacy",
        title: "Complete NRI (PIS/Non-PIS), HUF & Transmission Aid",
        desc: "End-to-end FEMA, PIS bank coordination, foreign address KYC, physical share demat, and family estate checklists.",
      },
    ],
    process: [
      { step: "STEP 01", title: "Balance Sheet & Protection Audit", detail: "Verify emergency corpus and pure Term/Health adequacy before taking equity concentration.", tag: "Foundation" },
      { step: "STEP 02", title: "Currency & Child-Goal Mapping", detail: "Allocate 10–15% toward USD-denominated Global ETFs for overseas education or diversification.", tag: "Global Hedge" },
      { step: "STEP 03", title: "Entity Setup (HUF / NRI / Trust)", detail: "Structure tax-efficient family HUFs or FEMA-compliant NRI Demat rails at CG Road.", tag: "Tax Efficient" },
      { step: "STEP 04", title: "Succession & Nomination Lock", detail: "Verify SH-13 nominees across all Demat, MF, Bond & Bank holdings in one annual checklist.", tag: "Peace of Mind" },
    ],
    tariffs: [
      { label: "Family Balance Sheet Review", value: "Complimentary at Labh Capital" },
      { label: "Global ETF Trading", value: "Standard Equity Delivery Tariff on NSE/BSE" },
      { label: "NRI Onboarding Coordination", value: "Assisted FEMA / PIS / Bank Documentation" },
      { label: "Pre-IPO Ticket Sizes", value: "Flexible curated lots (case-by-case)" },
    ],
    faqs: [
      {
        q: "Can I get Nasdaq 100 exposure simply in INR without opening a US bank account?",
        a: "Yes, listed ETFs/FoFs allow INR-based Nasdaq/Global diversification subject to SEBI industry overseas investment limits, alongside LRS global routes.",
      },
      {
        q: "Do Pre-IPO shares carry a lock-in after listing?",
        a: "As per SEBI ICDR rules, all pre-IPO shares held by non-promoters carry a mandatory 6-month lock-in period from the date of IPO allotment.",
      },
      {
        q: "Do you support US, UK, UAE, and Singapore NRIs remotely?",
        a: "Yes! Our CG Road team guides notarization/apostille/embassy attestation steps over video call and coordinates directly with PIS banks.",
      },
    ],
    relatedSlugs: ["pms", "mutual-funds-sips"],
  },
};
