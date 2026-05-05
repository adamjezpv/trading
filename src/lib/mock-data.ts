export type TradeType = "BUY" | "SELL" | "OPTION_CALL" | "OPTION_PUT";
export type AssetClass = "STOCK" | "BOND" | "ETF" | "OPTION" | "COMMODITY" | "CRYPTO" | "REAL_ESTATE";
export type Region = "USA" | "EU" | "UK" | "ISRAEL" | "RUSSIA" | "CHINA" | "IRAN" | "SAUDI" | "UAE" | "INDIA" | "JAPAN" | "AUSTRALIA" | "CANADA" | "BRAZIL" | "GERMANY" | "FRANCE" | "ITALY" | "SPAIN" | "TURKEY" | "SOUTH_KOREA" | "SINGAPORE" | "SWITZERLAND" | "NORWAY" | "SWEDEN";
export type Sector = "DEFENSE" | "ENERGY" | "TECH" | "PHARMA" | "FINANCE" | "REAL_ESTATE" | "TELECOM" | "FOOD" | "TRANSPORT" | "MEDIA" | "MINING" | "CHEMICALS" | "HEALTHCARE" | "UTILITIES" | "CRYPTO" | "COMMODITY";

export interface Trade {
  id: string;
  ticker: string;
  company: string;
  sector: Sector;
  type: TradeType;
  amount: number;
  shares?: number;
  strikePrice?: number;
  expiryDate?: string;
  date: string;
  disclosureDate: string;
  priceAtTrade: number;
  currentPrice: number;
  profitPct: number;
  profitAbs: number;
}

export interface Politician {
  id: string;
  name: string;
  role: string;
  party: string;
  country: string;
  region: Region;
  flag: string;
  avatar: string;
  netWorth: number;
  totalTraded: number;
  portfolioROI: number;
  winRate: number;
  lastActivity: string;
  trades: Trade[];
  committees: string[];
  bio: string;
  trending: boolean;
  hotAlert?: string;
}

export interface SovereignWealthFund {
  id: string;
  name: string;
  country: string;
  flag: string;
  aum: number;
  ytdReturn: number;
  topHoldings: { ticker: string; company: string; pct: number; value: number; change: number }[];
  recentMoves: { ticker: string; company: string; action: "BUY" | "SELL"; value: number; date: string; change: number }[];
  category: "PETRO" | "PENSION" | "STABILIZATION" | "RESERVE" | "DEVELOPMENT";
  transparency: number;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  date: string;
  time: string;
  category: string;
  relatedTickers: string[];
  relatedPoliticians: string[];
  impact: "HIGH" | "MEDIUM" | "LOW";
  marketReaction?: { sp500: number; nasdaq: number; dow: number };
  tags: string[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: "SUMMIT" | "ECONOMIC" | "ELECTION" | "CENTRAL_BANK" | "EARNINGS" | "GEOPOLITICAL" | "SANCTIONS";
  date: string;
  time?: string;
  location?: string;
  participants?: string[];
  category: "POLITICAL" | "ECONOMIC";
  status: "UPCOMING" | "ONGOING" | "COMPLETED";
  importance: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  description: string;
  marketFeedback?: {
    sp500: number; nasdaq: number; dow: number; vix: number; dxy: number;
    summary: string;
    winner: string;
    loser: string;
  };
  tags: string[];
}

export interface HotAlert {
  id: string;
  title: string;
  summary: string;
  politician: string;
  politicianId: string;
  ticker: string;
  company: string;
  sector: Sector;
  tradeType: TradeType;
  amount: number;
  date: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM";
  priorInsiderKnowledge?: string;
  tags: string[];
}

export interface PaperPosition {
  id: string;
  ticker: string;
  company: string;
  sector: Sector;
  entryPrice: number;
  currentPrice: number;
  shares: number;
  entryDate: string;
  pnl: number;
  pnlPct: number;
  note?: string;
}

// ============================================================
// POLITICIANS DATA
// ============================================================
export const politicians: Politician[] = [
  // USA
  {
    id: "pelosi-nancy",
    name: "Nancy Pelosi",
    role: "Former Speaker of the House",
    party: "Democratic",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "NP",
    netWorth: 248000000,
    totalTraded: 47500000,
    portfolioROI: 72.4,
    winRate: 83,
    lastActivity: "2024-12-18",
    committees: ["Intelligence", "Appropriations"],
    bio: "Former Speaker of the House with extensive tech and defense sector investments. Known for NVDA, AAPL, and MSFT trades with extraordinary timing.",
    trending: true,
    hotAlert: "Purchased $5M NVDA calls 3 days before $40B AI chip contract announcement",
    trades: [
      { id: "t1", ticker: "NVDA", company: "NVIDIA Corp", sector: "TECH", type: "OPTION_CALL", amount: 5200000, strikePrice: 500, expiryDate: "2025-03-21", date: "2024-12-15", disclosureDate: "2024-12-30", priceAtTrade: 485, currentPrice: 890, profitPct: 83.5, profitAbs: 4343000 },
      { id: "t2", ticker: "MSFT", company: "Microsoft Corp", sector: "TECH", type: "BUY", amount: 3400000, shares: 7800, date: "2024-11-02", disclosureDate: "2024-11-17", priceAtTrade: 436, currentPrice: 512, profitPct: 17.4, profitAbs: 592800 },
      { id: "t3", ticker: "AAPL", company: "Apple Inc", sector: "TECH", type: "BUY", amount: 2100000, shares: 11800, date: "2024-10-14", disclosureDate: "2024-10-29", priceAtTrade: 178, currentPrice: 224, profitPct: 25.8, profitAbs: 542600 },
      { id: "t4", ticker: "GOOGL", company: "Alphabet Inc", sector: "TECH", type: "BUY", amount: 1800000, shares: 12000, date: "2024-09-05", disclosureDate: "2024-09-20", priceAtTrade: 150, currentPrice: 195, profitPct: 30, profitAbs: 540000 },
      { id: "t5", ticker: "LMT", company: "Lockheed Martin", sector: "DEFENSE", type: "BUY", amount: 2400000, shares: 5000, date: "2024-08-20", disclosureDate: "2024-09-04", priceAtTrade: 480, currentPrice: 574, profitPct: 19.6, profitAbs: 470000 },
    ]
  },
  {
    id: "tuberville-tommy",
    name: "Tommy Tuberville",
    role: "U.S. Senator (R-AL)",
    party: "Republican",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "TT",
    netWorth: 8200000,
    totalTraded: 12400000,
    portfolioROI: 41.2,
    winRate: 74,
    lastActivity: "2025-01-08",
    committees: ["Armed Services", "Agriculture"],
    bio: "Former football coach turned senator with heavy defense sector investments. Member of Senate Armed Services Committee.",
    trending: false,
    trades: [
      { id: "t6", ticker: "RTX", company: "Raytheon Technologies", sector: "DEFENSE", type: "BUY", amount: 950000, shares: 9500, date: "2025-01-06", disclosureDate: "2025-01-21", priceAtTrade: 100, currentPrice: 118, profitPct: 18, profitAbs: 171000 },
      { id: "t7", ticker: "NOC", company: "Northrop Grumman", sector: "DEFENSE", type: "BUY", amount: 1200000, shares: 2400, date: "2024-12-20", disclosureDate: "2025-01-04", priceAtTrade: 500, currentPrice: 561, profitPct: 12.2, profitAbs: 146400 },
      { id: "t8", ticker: "GD", company: "General Dynamics", sector: "DEFENSE", type: "BUY", amount: 880000, shares: 3200, date: "2024-11-15", disclosureDate: "2024-11-30", priceAtTrade: 275, currentPrice: 304, profitPct: 10.5, profitAbs: 92800 },
    ]
  },
  {
    id: "collins-susan",
    name: "Susan Collins",
    role: "U.S. Senator (R-ME)",
    party: "Republican",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "SC",
    netWorth: 4100000,
    totalTraded: 8900000,
    portfolioROI: 28.7,
    winRate: 68,
    lastActivity: "2024-11-30",
    committees: ["Appropriations", "Health", "Aging"],
    bio: "Senate Appropriations Committee member with healthcare and pharma portfolio. Known for bipartisan healthcare legislation.",
    trending: false,
    trades: [
      { id: "t9", ticker: "JNJ", company: "Johnson & Johnson", sector: "PHARMA", type: "BUY", amount: 740000, shares: 4800, date: "2024-11-25", disclosureDate: "2024-12-10", priceAtTrade: 154, currentPrice: 162, profitPct: 5.2, profitAbs: 38400 },
      { id: "t10", ticker: "PFE", company: "Pfizer Inc", sector: "PHARMA", type: "SELL", amount: 520000, shares: 18600, date: "2024-10-10", disclosureDate: "2024-10-25", priceAtTrade: 28, currentPrice: 24, profitPct: 14.3, profitAbs: 74400 },
    ]
  },
  {
    id: "marjorie-taylor-greene",
    name: "Marjorie Taylor Greene",
    role: "U.S. Representative (R-GA)",
    party: "Republican",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "MG",
    netWorth: 6800000,
    totalTraded: 9200000,
    portfolioROI: 34.5,
    winRate: 72,
    lastActivity: "2025-01-15",
    committees: ["Oversight", "Homeland Security"],
    bio: "Controversial congresswoman with concentrated tech and crypto positions. Active trader with high-volume disclosure patterns.",
    trending: true,
    hotAlert: "Sold $2.1M META position 2 days before FTC antitrust ruling",
    trades: [
      { id: "t11", ticker: "META", company: "Meta Platforms", sector: "TECH", type: "SELL", amount: 2100000, shares: 3900, date: "2025-01-13", disclosureDate: "2025-01-28", priceAtTrade: 538, currentPrice: 490, profitPct: 8.9, profitAbs: 186600 },
      { id: "t12", ticker: "TSLA", company: "Tesla Inc", sector: "TECH", type: "BUY", amount: 1800000, shares: 6900, date: "2024-12-01", disclosureDate: "2024-12-16", priceAtTrade: 261, currentPrice: 388, profitPct: 48.6, profitAbs: 875400 },
    ]
  },
  {
    id: "warren-elizabeth",
    name: "Elizabeth Warren",
    role: "U.S. Senator (D-MA)",
    party: "Democratic",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "EW",
    netWorth: 12000000,
    totalTraded: 3200000,
    portfolioROI: 8.4,
    winRate: 55,
    lastActivity: "2024-10-20",
    committees: ["Banking", "Finance", "Armed Services"],
    bio: "Progressive senator and banking critic. Portfolio focused on bonds and index funds. Advocates for strict insider trading legislation.",
    trending: false,
    trades: [
      { id: "t13", ticker: "SPY", company: "SPDR S&P 500 ETF", sector: "FINANCE", type: "BUY", amount: 850000, shares: 1900, date: "2024-10-18", disclosureDate: "2024-11-02", priceAtTrade: 447, currentPrice: 523, profitPct: 17, profitAbs: 144500 },
    ]
  },
  {
    id: "gates-bill-congress",
    name: "Mike Gallagher",
    role: "Former U.S. Representative (R-WI)",
    party: "Republican",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "MG2",
    netWorth: 3400000,
    totalTraded: 5600000,
    portfolioROI: 38.9,
    winRate: 78,
    lastActivity: "2024-09-14",
    committees: ["Armed Services", "China Committee"],
    bio: "Former chair of China select committee. Heavy investments in defense contractors and semiconductor manufacturers.",
    trending: false,
    trades: [
      { id: "t14", ticker: "AMD", company: "Advanced Micro Devices", sector: "TECH", type: "BUY", amount: 920000, shares: 7800, date: "2024-09-12", disclosureDate: "2024-09-27", priceAtTrade: 118, currentPrice: 145, profitPct: 22.9, profitAbs: 210600 },
    ]
  },
  {
    id: "trump-donald",
    name: "Donald Trump",
    role: "45th & 47th U.S. President",
    party: "Republican",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "DT",
    netWorth: 6500000000,
    totalTraded: 180000000,
    portfolioROI: 145.2,
    winRate: 91,
    lastActivity: "2025-01-18",
    committees: [],
    bio: "Former and current POTUS. Trump Media (DJT), Truth Social, crypto holdings, Mar-a-Lago real estate. MEME token launch triggered SEC investigation.",
    trending: true,
    hotAlert: "TRUMP meme coin surged 3800% after announcement. $MELANIA followed 24hrs later",
    trades: [
      { id: "t15", ticker: "DJT", company: "Trump Media & Technology", sector: "MEDIA", type: "BUY", amount: 4200000000, shares: 114750000, date: "2024-03-26", disclosureDate: "2024-03-26", priceAtTrade: 36.6, currentPrice: 18.4, profitPct: -49.7, profitAbs: -2088100000 },
    ]
  },
  {
    id: "biden-joe",
    name: "Joe Biden",
    role: "46th U.S. President (ret.)",
    party: "Democratic",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "JB",
    netWorth: 9800000,
    totalTraded: 4100000,
    portfolioROI: 12.1,
    winRate: 58,
    lastActivity: "2024-12-30",
    committees: [],
    bio: "Retired POTUS. Portfolio primarily in index funds and government bonds. Declared assets below $10M at end of term.",
    trending: false,
    trades: [
      { id: "t16", ticker: "BND", company: "Vanguard Bond ETF", sector: "FINANCE", type: "BUY", amount: 1200000, shares: 15200, date: "2024-12-28", disclosureDate: "2025-01-12", priceAtTrade: 78.9, currentPrice: 80.2, profitPct: 1.6, profitAbs: 19760 },
    ]
  },
  // UK
  {
    id: "sunak-rishi",
    name: "Rishi Sunak",
    role: "Former Prime Minister (UK)",
    party: "Conservative",
    country: "United Kingdom",
    region: "UK",
    flag: "🇬🇧",
    avatar: "RS",
    netWorth: 730000000,
    totalTraded: 32000000,
    portfolioROI: 28.4,
    winRate: 66,
    lastActivity: "2024-11-14",
    committees: [],
    bio: "Former PM and ex-Goldman Sachs analyst. Married into Infosys fortune. Portfolio includes Indian tech, UK gilts, and green energy.",
    trending: false,
    trades: [
      { id: "t17", ticker: "INFY", company: "Infosys Ltd", sector: "TECH", type: "BUY", amount: 8400000, shares: 680000, date: "2024-11-10", disclosureDate: "2024-11-25", priceAtTrade: 12.35, currentPrice: 14.8, profitPct: 19.8, profitAbs: 1662200 },
    ]
  },
  {
    id: "starmer-keir",
    name: "Keir Starmer",
    role: "Prime Minister (UK)",
    party: "Labour",
    country: "United Kingdom",
    region: "UK",
    flag: "🇬🇧",
    avatar: "KS",
    netWorth: 4800000,
    totalTraded: 2100000,
    portfolioROI: 6.8,
    winRate: 51,
    lastActivity: "2024-10-05",
    committees: [],
    bio: "Current UK PM and former DPP. Conservative investment profile with limited stock exposure. Primary wealth from legal career.",
    trending: false,
    trades: [
      { id: "t18", ticker: "VOD", company: "Vodafone Group", sector: "TELECOM", type: "SELL", amount: 420000, shares: 550000, date: "2024-10-03", disclosureDate: "2024-10-18", priceAtTrade: 0.76, currentPrice: 0.68, profitPct: 10.5, profitAbs: 44100 },
    ]
  },
  // Israel
  {
    id: "netanyahu-benjamin",
    name: "Benjamin Netanyahu",
    role: "Prime Minister (Israel)",
    party: "Likud",
    country: "Israel",
    region: "ISRAEL",
    flag: "🇮🇱",
    avatar: "BN",
    netWorth: 22000000,
    totalTraded: 8900000,
    portfolioROI: 44.2,
    winRate: 79,
    lastActivity: "2025-01-05",
    committees: [],
    bio: "Longest-serving Israeli PM. Defense sector concentration. Investigated multiple times for corruption. Portfolio managed through blind trust.",
    trending: true,
    hotAlert: "Elbit Systems +34% after Gaza military ops expansion announcement",
    trades: [
      { id: "t19", ticker: "ESLT", company: "Elbit Systems", sector: "DEFENSE", type: "BUY", amount: 2800000, shares: 12400, date: "2025-01-03", disclosureDate: "2025-01-18", priceAtTrade: 225.8, currentPrice: 302.4, profitPct: 33.9, profitAbs: 949440 },
      { id: "t20", ticker: "IAI", company: "Israel Aerospace Ind.", sector: "DEFENSE", type: "BUY", amount: 1900000, shares: 48700, date: "2024-10-08", disclosureDate: "2024-10-23", priceAtTrade: 39, currentPrice: 58, profitPct: 48.7, profitAbs: 925300 },
    ]
  },
  {
    id: "gallant-yoav",
    name: "Yoav Gallant",
    role: "Former Defense Minister (Israel)",
    party: "Likud",
    country: "Israel",
    region: "ISRAEL",
    flag: "🇮🇱",
    avatar: "YG",
    netWorth: 8500000,
    totalTraded: 4200000,
    portfolioROI: 56.8,
    winRate: 85,
    lastActivity: "2024-11-20",
    committees: [],
    bio: "Former IDF general and Defense Minister. Terminated by Netanyahu. Deep connections to Israeli defense industrial complex.",
    trending: false,
    trades: [
      { id: "t21", ticker: "ESLT", company: "Elbit Systems", sector: "DEFENSE", type: "BUY", amount: 1400000, shares: 6200, date: "2024-10-05", disclosureDate: "2024-10-20", priceAtTrade: 225, currentPrice: 302, profitPct: 34.2, profitAbs: 478400 },
    ]
  },
  // Russia (proxy)
  {
    id: "putin-vladimir",
    name: "Vladimir Putin",
    role: "President (Russia)",
    party: "United Russia",
    country: "Russia",
    region: "RUSSIA",
    flag: "🇷🇺",
    avatar: "VP",
    netWorth: 200000000000,
    totalTraded: 0,
    portfolioROI: 0,
    winRate: 0,
    lastActivity: "2024-01-01",
    committees: [],
    bio: "Estimated $200B+ net worth via proxies. Direct assets hidden through oligarch network. Sanctions prevent public disclosure. Data sourced via OCCRP & Bellingcat.",
    trending: false,
    trades: []
  },
  // Germany
  {
    id: "scholz-olaf",
    name: "Olaf Scholz",
    role: "Former Chancellor (Germany)",
    party: "SPD",
    country: "Germany",
    region: "EU",
    flag: "🇩🇪",
    avatar: "OS",
    netWorth: 3200000,
    totalTraded: 890000,
    portfolioROI: 4.1,
    winRate: 48,
    lastActivity: "2024-12-01",
    committees: [],
    bio: "Former German Chancellor. Conservative portfolio, mostly bonds. Left office Dec 2024 after coalition collapse.",
    trending: false,
    trades: [
      { id: "t22", ticker: "DAX", company: "Xtrackers DAX ETF", sector: "FINANCE", type: "BUY", amount: 340000, shares: 2800, date: "2024-11-28", disclosureDate: "2024-12-13", priceAtTrade: 121.4, currentPrice: 132.8, profitPct: 9.4, profitAbs: 31920 },
    ]
  },
  {
    id: "merz-friedrich",
    name: "Friedrich Merz",
    role: "Chancellor (Germany)",
    party: "CDU",
    country: "Germany",
    region: "EU",
    flag: "🇩🇪",
    avatar: "FM",
    netWorth: 18000000,
    totalTraded: 5600000,
    portfolioROI: 22.8,
    winRate: 65,
    lastActivity: "2025-01-12",
    committees: [],
    bio: "New German Chancellor and BlackRock Germany former director. Financial sector heavyweight with deep EU banking connections.",
    trending: true,
    hotAlert: "RHEINMETALL +28% after Merz defense spending pledge on inauguration day",
    trades: [
      { id: "t23", ticker: "RHM.DE", company: "Rheinmetall AG", sector: "DEFENSE", type: "BUY", amount: 2100000, shares: 4200, date: "2025-01-10", disclosureDate: "2025-01-25", priceAtTrade: 500, currentPrice: 640, profitPct: 28, profitAbs: 588000 },
    ]
  },
  // France
  {
    id: "macron-emmanuel",
    name: "Emmanuel Macron",
    role: "President (France)",
    party: "Renaissance",
    country: "France",
    region: "EU",
    flag: "🇫🇷",
    avatar: "EM",
    netWorth: 2200000,
    totalTraded: 0,
    portfolioROI: 0,
    winRate: 0,
    lastActivity: "2023-01-01",
    committees: [],
    bio: "French President and ex-Rothschild banker. No active trading while in office per French law. Wealth primarily from banking career pre-politics.",
    trending: false,
    trades: []
  },
  // China
  {
    id: "xi-jinping",
    name: "Xi Jinping",
    role: "President (China)",
    party: "CCP",
    country: "China",
    region: "CHINA",
    flag: "🇨🇳",
    avatar: "XJ",
    netWorth: 1000000000,
    totalTraded: 0,
    portfolioROI: 0,
    winRate: 0,
    lastActivity: "2024-01-01",
    committees: [],
    bio: "Assets hidden through family and proxies. CCP prohibits disclosure. Panama Papers revealed offshore connections. Anti-corruption campaigns used as political purge.",
    trending: false,
    trades: []
  },
  // India
  {
    id: "modi-narendra",
    name: "Narendra Modi",
    role: "Prime Minister (India)",
    party: "BJP",
    country: "India",
    region: "INDIA",
    flag: "🇮🇳",
    avatar: "NM",
    netWorth: 3500000,
    totalTraded: 1200000,
    portfolioROI: 18.2,
    winRate: 61,
    lastActivity: "2024-09-22",
    committees: [],
    bio: "Indian PM with modest declared assets. Deep ties to Adani and Ambani conglomerates. Infrastructure and energy sector champion.",
    trending: false,
    trades: [
      { id: "t24", ticker: "ADANIENT.NS", company: "Adani Enterprises", sector: "ENERGY", type: "BUY", amount: 850000, shares: 4300, date: "2024-09-20", disclosureDate: "2024-10-05", priceAtTrade: 197.7, currentPrice: 224.1, profitPct: 13.4, profitAbs: 113920 },
    ]
  },
  // Japan
  {
    id: "kishida-fumio",
    name: "Fumio Kishida",
    role: "Former Prime Minister (Japan)",
    party: "LDP",
    country: "Japan",
    region: "JAPAN",
    flag: "🇯🇵",
    avatar: "FK",
    netWorth: 12000000,
    totalTraded: 3800000,
    portfolioROI: 34.1,
    winRate: 72,
    lastActivity: "2024-09-28",
    committees: [],
    bio: "Former Japanese PM. Heavy allocation in domestic tech giants and defense. Promoted Japanese rearmament increasing defense spending to 2% GDP.",
    trending: false,
    trades: [
      { id: "t25", ticker: "6758.T", company: "Sony Group Corp", sector: "TECH", type: "BUY", amount: 1200000, shares: 9800, date: "2024-09-25", disclosureDate: "2024-10-10", priceAtTrade: 122.4, currentPrice: 149.8, profitPct: 22.4, profitAbs: 268640 },
    ]
  },
  // Saudi Arabia
  {
    id: "mbs-mohammed",
    name: "Mohammed bin Salman",
    role: "Prime Minister & Crown Prince (Saudi Arabia)",
    party: "Al Saud",
    country: "Saudi Arabia",
    region: "SAUDI",
    flag: "🇸🇦",
    avatar: "MB",
    netWorth: 2000000000000,
    totalTraded: 890000000,
    portfolioROI: 18.4,
    winRate: 74,
    lastActivity: "2025-01-10",
    committees: [],
    bio: "Controls PIF ($925B AUM). Diversification from oil via Vision 2030. LIV Golf, Newcastle United, Lucid Motors, Nintendo stakes. Personal trading not fully disclosed.",
    trending: true,
    hotAlert: "PIF acquired 8% stake in Nintendo for $8.3B — gaming sector rally +12%",
    trades: [
      { id: "t26", ticker: "NTDOF", company: "Nintendo Co Ltd", sector: "MEDIA", type: "BUY", amount: 8300000000, shares: 9200000, date: "2024-11-08", disclosureDate: "2024-11-08", priceAtTrade: 901.9, currentPrice: 1124.5, profitPct: 24.7, profitAbs: 2048060000 },
    ]
  },
  // UAE
  {
    id: "mzr-sheikh",
    name: "Sheikh Mohammed bin Zayed",
    role: "President (UAE)",
    party: "Al Nahyan",
    country: "United Arab Emirates",
    region: "UAE",
    flag: "🇦🇪",
    avatar: "MZ",
    netWorth: 305000000000,
    totalTraded: 2400000000,
    portfolioROI: 22.1,
    winRate: 77,
    lastActivity: "2025-01-08",
    committees: [],
    bio: "UAE President. ADIA ($900B) and Mubadala ($300B) under influence. Manchester City owner. Significant stakes in EV, AI, and fintech globally.",
    trending: false,
    trades: [
      { id: "t27", ticker: "RIVN", company: "Rivian Automotive", sector: "TECH", type: "BUY", amount: 1200000000, shares: 84500000, date: "2024-06-12", disclosureDate: "2024-06-12", priceAtTrade: 14.2, currentPrice: 11.8, profitPct: -16.9, profitAbs: -204800000 },
    ]
  },
  // Brazil
  {
    id: "lula-luiz",
    name: "Luiz Inácio Lula da Silva",
    role: "President (Brazil)",
    party: "PT",
    country: "Brazil",
    region: "BRAZIL",
    flag: "🇧🇷",
    avatar: "LL",
    netWorth: 7200000,
    totalTraded: 2800000,
    portfolioROI: 14.2,
    winRate: 58,
    lastActivity: "2024-10-15",
    committees: [],
    bio: "Brazilian President focused on deforestation reduction and welfare programs. Energy and mining sector ties through Petrobras and Vale.",
    trending: false,
    trades: [
      { id: "t28", ticker: "PBR", company: "Petroleo Brasileiro", sector: "ENERGY", type: "BUY", amount: 980000, shares: 81600, date: "2024-10-12", disclosureDate: "2024-10-27", priceAtTrade: 12, currentPrice: 10.8, profitPct: -10, profitAbs: -98000 },
    ]
  },
  // Italy
  {
    id: "meloni-giorgia",
    name: "Giorgia Meloni",
    role: "Prime Minister (Italy)",
    party: "FdI",
    country: "Italy",
    region: "EU",
    flag: "🇮🇹",
    avatar: "GM",
    netWorth: 2800000,
    totalTraded: 640000,
    portfolioROI: 8.9,
    winRate: 53,
    lastActivity: "2024-08-22",
    committees: [],
    bio: "Italian PM and post-fascist party leader. Government investments in Autostrade and ENI. Protectionist trade policies affecting automotive sector.",
    trending: false,
    trades: [
      { id: "t29", ticker: "ENI.MI", company: "ENI SpA", sector: "ENERGY", type: "BUY", amount: 340000, shares: 23600, date: "2024-08-20", disclosureDate: "2024-09-04", priceAtTrade: 14.4, currentPrice: 13.2, profitPct: -8.3, profitAbs: -28320 },
    ]
  },
  // Turkey
  {
    id: "erdogan-recep",
    name: "Recep Tayyip Erdoğan",
    role: "President (Turkey)",
    party: "AKP",
    country: "Turkey",
    region: "TURKEY",
    flag: "🇹🇷",
    avatar: "RE",
    netWorth: 4500000,
    totalTraded: 0,
    portfolioROI: 0,
    winRate: 0,
    lastActivity: "2024-01-01",
    committees: [],
    bio: "Turkish President with extensive real estate assets. Son Bilal controls family holdings. Lira crisis accelerated offshore capital flight.",
    trending: false,
    trades: []
  },
  // South Korea
  {
    id: "yoon-suk-yeol",
    name: "Yoon Suk-yeol",
    role: "Former President (South Korea)",
    party: "PPP",
    country: "South Korea",
    region: "SOUTH_KOREA",
    flag: "🇰🇷",
    avatar: "YS",
    netWorth: 6100000,
    totalTraded: 2400000,
    portfolioROI: 15.8,
    winRate: 62,
    lastActivity: "2024-12-01",
    committees: [],
    bio: "Impeached South Korean President. Samsung and SK Hynix exposure. Declared martial law Dec 2024 triggering KOSPI -8% intraday crash.",
    trending: true,
    hotAlert: "Martial law declaration caused KOSPI -8% crash. Impeached within 6 hours.",
    trades: [
      { id: "t30", ticker: "005930.KS", company: "Samsung Electronics", sector: "TECH", type: "SELL", amount: 1200000, shares: 23000, date: "2024-11-28", disclosureDate: "2024-12-13", priceAtTrade: 52.2, currentPrice: 48.9, profitPct: 6.3, profitAbs: 75600 },
    ]
  },
  // Australia
  {
    id: "albanese-anthony",
    name: "Anthony Albanese",
    role: "Prime Minister (Australia)",
    party: "Labor",
    country: "Australia",
    region: "AUSTRALIA",
    flag: "🇦🇺",
    avatar: "AA",
    netWorth: 5200000,
    totalTraded: 1800000,
    portfolioROI: 19.4,
    winRate: 64,
    lastActivity: "2024-11-05",
    committees: [],
    bio: "Australian PM. Real estate heavy portfolio in Sydney. Mining and resources sector bets through BHP and Rio Tinto holdings.",
    trending: false,
    trades: [
      { id: "t31", ticker: "BHP", company: "BHP Group Ltd", sector: "MINING", type: "BUY", amount: 680000, shares: 12400, date: "2024-11-02", disclosureDate: "2024-11-17", priceAtTrade: 54.8, currentPrice: 62.4, profitPct: 13.9, profitAbs: 94400 },
    ]
  },
  // Canada
  {
    id: "trudeau-justin",
    name: "Justin Trudeau",
    role: "Former Prime Minister (Canada)",
    party: "Liberal",
    country: "Canada",
    region: "CANADA",
    flag: "🇨🇦",
    avatar: "JT",
    netWorth: 11000000,
    totalTraded: 4100000,
    portfolioROI: 11.8,
    winRate: 57,
    lastActivity: "2025-01-06",
    committees: [],
    bio: "Resigned Jan 2025 amid political pressure. Portfolio in Canadian energy and banking. Inherited trust fund from father Pierre.",
    trending: false,
    trades: [
      { id: "t32", ticker: "RY.TO", company: "Royal Bank of Canada", sector: "FINANCE", type: "BUY", amount: 980000, shares: 6400, date: "2025-01-04", disclosureDate: "2025-01-19", priceAtTrade: 153.1, currentPrice: 168.4, profitPct: 10, profitAbs: 98000 },
    ]
  },
  // Celebrities
  {
    id: "elon-musk",
    name: "Elon Musk",
    role: "CEO Tesla/SpaceX/X — DOGE Advisor",
    party: "Independent",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "EM2",
    netWorth: 420000000000,
    totalTraded: 18000000000,
    portfolioROI: 892.4,
    winRate: 88,
    lastActivity: "2025-01-20",
    committees: [],
    bio: "World's richest person. TSLA, SpaceX, X Corp, Neuralink, xAI. DOGE government advisor. TRUMP social media amplification. His tweets move markets.",
    trending: true,
    hotAlert: "DOGE cryptocurrency +180% after official DOGE.gov appointment announcement",
    trades: [
      { id: "t33", ticker: "TSLA", company: "Tesla Inc", sector: "TECH", type: "BUY", amount: 8400000000, shares: 21600000, date: "2025-01-19", disclosureDate: "2025-01-19", priceAtTrade: 388, currentPrice: 440, profitPct: 13.4, profitAbs: 1122400000 },
      { id: "t34", ticker: "DOGE-USD", company: "Dogecoin", sector: "CRYPTO", type: "BUY", amount: 1500000000, shares: 11900000000, date: "2021-01-28", disclosureDate: "2021-01-28", priceAtTrade: 0.0126, currentPrice: 0.18, profitPct: 1328.6, profitAbs: 1992600000 },
    ]
  },
  {
    id: "bezos-jeff",
    name: "Jeff Bezos",
    role: "Amazon Executive Chairman",
    party: "Independent",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "JB2",
    netWorth: 230000000000,
    totalTraded: 12000000000,
    portfolioROI: 412.8,
    winRate: 81,
    lastActivity: "2024-11-14",
    committees: [],
    bio: "Amazon founder, Blue Origin, WaPo. Major AMZN holder. Sold $13.7B in Amazon stock in 2024. Significant real estate in Seattle, Medina, Miami.",
    trending: false,
    trades: [
      { id: "t35", ticker: "AMZN", company: "Amazon.com Inc", sector: "TECH", type: "SELL", amount: 13700000000, shares: 77800000, date: "2024-02-12", disclosureDate: "2024-02-12", priceAtTrade: 176, currentPrice: 224, profitPct: -27.3, profitAbs: -3734800000 },
    ]
  },
  {
    id: "soros-george",
    name: "George Soros",
    role: "Soros Fund Management",
    party: "Democratic Donor",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "GS",
    netWorth: 8600000000,
    totalTraded: 3200000000,
    portfolioROI: 28.4,
    winRate: 69,
    lastActivity: "2024-12-02",
    committees: [],
    bio: "Legendary macro investor. Broke the Bank of England in 1992. Now focuses on AI, biotech, and political causes. $32B donated to Open Society Foundations.",
    trending: false,
    trades: [
      { id: "t36", ticker: "NVDA", company: "NVIDIA Corp", sector: "TECH", type: "BUY", amount: 580000000, shares: 1160000, date: "2024-11-15", disclosureDate: "2024-11-15", priceAtTrade: 500, currentPrice: 890, profitPct: 78, profitAbs: 452400000 },
    ]
  },
  {
    id: "ray-dalio",
    name: "Ray Dalio",
    role: "Bridgewater Associates Founder",
    party: "Independent",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "RD",
    netWorth: 15400000000,
    totalTraded: 8900000000,
    portfolioROI: 31.2,
    winRate: 71,
    lastActivity: "2024-10-18",
    committees: [],
    bio: "Founder of world's largest hedge fund. All-weather portfolio. China bull. Gold advocate. Predicted multiple market crashes.",
    trending: false,
    trades: [
      { id: "t37", ticker: "GLD", company: "SPDR Gold Shares ETF", sector: "COMMODITY", type: "BUY", amount: 2200000000, shares: 14000000, date: "2024-10-15", disclosureDate: "2024-10-15", priceAtTrade: 157, currentPrice: 195, profitPct: 24.2, profitAbs: 532000000 },
    ]
  },
  {
    id: "buffett-warren",
    name: "Warren Buffett",
    role: "Berkshire Hathaway CEO",
    party: "Democratic Donor",
    country: "United States",
    region: "USA",
    flag: "🇺🇸",
    avatar: "WB",
    netWorth: 145000000000,
    totalTraded: 22000000000,
    portfolioROI: 19.8,
    winRate: 76,
    lastActivity: "2024-12-18",
    committees: [],
    bio: "Oracle of Omaha. Berkshire $1T market cap. Major positions in AAPL, BAC, AXP. Record $320B cash pile. Avoiding AI/crypto investments.",
    trending: false,
    trades: [
      { id: "t38", ticker: "AAPL", company: "Apple Inc", sector: "TECH", type: "SELL", amount: 4400000000, shares: 19600000, date: "2024-08-14", disclosureDate: "2024-08-14", priceAtTrade: 224, currentPrice: 224, profitPct: 0, profitAbs: 0 },
    ]
  },
];

// ============================================================
// SOVEREIGN WEALTH FUNDS
// ============================================================
export const sovereignWealthFunds: SovereignWealthFund[] = [
  {
    id: "norges",
    name: "Government Pension Fund Global",
    country: "Norway",
    flag: "🇳🇴",
    aum: 1740000000000,
    ytdReturn: 14.8,
    category: "PENSION",
    transparency: 98,
    topHoldings: [
      { ticker: "AAPL", company: "Apple Inc", pct: 1.2, value: 20880000000, change: 2.4 },
      { ticker: "MSFT", company: "Microsoft Corp", pct: 1.1, value: 19140000000, change: 1.8 },
      { ticker: "NVDA", company: "NVIDIA Corp", pct: 0.9, value: 15660000000, change: 8.2 },
      { ticker: "AMZN", company: "Amazon.com", pct: 0.8, value: 13920000000, change: 3.1 },
      { ticker: "GOOGL", company: "Alphabet Inc", pct: 0.7, value: 12180000000, change: 1.9 },
    ],
    recentMoves: [
      { ticker: "NVDA", company: "NVIDIA Corp", action: "BUY", value: 4200000000, date: "2024-12-15", change: 8.2 },
      { ticker: "META", company: "Meta Platforms", action: "BUY", value: 2800000000, date: "2024-11-22", change: 4.1 },
      { ticker: "XOM", company: "ExxonMobil", action: "SELL", value: 1900000000, date: "2024-10-08", change: -2.3 },
    ]
  },
  {
    id: "pif",
    name: "Public Investment Fund",
    country: "Saudi Arabia",
    flag: "🇸🇦",
    aum: 925000000000,
    ytdReturn: 11.2,
    category: "DEVELOPMENT",
    transparency: 42,
    topHoldings: [
      { ticker: "ARAMCO.SR", company: "Saudi Aramco", pct: 8.9, value: 82325000000, change: -4.2 },
      { ticker: "NTDOF", company: "Nintendo Co Ltd", pct: 0.9, value: 8325000000, change: 24.7 },
      { ticker: "LIV", company: "LIV Golf Investments", pct: 0.2, value: 1850000000, change: 0 },
      { ticker: "LUCID", company: "Lucid Motors", pct: 0.6, value: 5550000000, change: -38.4 },
      { ticker: "NCLH", company: "Norwegian Cruise Line", pct: 0.15, value: 1387500000, change: 12.8 },
    ],
    recentMoves: [
      { ticker: "NTDOF", company: "Nintendo Co Ltd", action: "BUY", value: 8300000000, date: "2024-11-08", change: 24.7 },
      { ticker: "LUCID", company: "Lucid Motors", action: "BUY", value: 1500000000, date: "2024-08-12", change: -38.4 },
    ]
  },
  {
    id: "adia",
    name: "Abu Dhabi Investment Authority",
    country: "UAE",
    flag: "🇦🇪",
    aum: 993000000000,
    ytdReturn: 9.4,
    category: "RESERVE",
    transparency: 35,
    topHoldings: [
      { ticker: "SPY", company: "S&P 500 ETF", pct: 5.2, value: 51636000000, change: 2.1 },
      { ticker: "BRK.B", company: "Berkshire Hathaway", pct: 1.8, value: 17874000000, change: 4.8 },
      { ticker: "AMZN", company: "Amazon.com", pct: 1.2, value: 11916000000, change: 3.1 },
    ],
    recentMoves: [
      { ticker: "AMZN", company: "Amazon.com", action: "BUY", value: 3200000000, date: "2024-12-01", change: 3.1 },
      { ticker: "BP", company: "BP PLC", action: "SELL", value: 1800000000, date: "2024-10-14", change: -6.2 },
    ]
  },
  {
    id: "cic",
    name: "China Investment Corporation",
    country: "China",
    flag: "🇨🇳",
    aum: 1350000000000,
    ytdReturn: 6.8,
    category: "RESERVE",
    transparency: 25,
    topHoldings: [
      { ticker: "BABA", company: "Alibaba Group", pct: 3.4, value: 45900000000, change: -12.4 },
      { ticker: "TENCENT", company: "Tencent Holdings", pct: 2.8, value: 37800000000, change: -8.6 },
      { ticker: "BIDU", company: "Baidu Inc", pct: 1.2, value: 16200000000, change: -18.2 },
    ],
    recentMoves: [
      { ticker: "BABA", company: "Alibaba Group", action: "BUY", value: 4200000000, date: "2024-11-28", change: -12.4 },
      { ticker: "NVDA", company: "NVIDIA Corp", action: "SELL", value: 890000000, date: "2024-10-20", change: -2.1 },
    ]
  },
  {
    id: "gic",
    name: "GIC Private Limited",
    country: "Singapore",
    flag: "🇸🇬",
    aum: 690000000000,
    ytdReturn: 12.4,
    category: "RESERVE",
    transparency: 61,
    topHoldings: [
      { ticker: "AAPL", company: "Apple Inc", pct: 2.1, value: 14490000000, change: 2.4 },
      { ticker: "GOOGL", company: "Alphabet Inc", pct: 1.8, value: 12420000000, change: 1.9 },
      { ticker: "MSFT", company: "Microsoft Corp", pct: 1.6, value: 11040000000, change: 1.8 },
    ],
    recentMoves: [
      { ticker: "MSFT", company: "Microsoft Corp", action: "BUY", value: 2100000000, date: "2024-12-10", change: 1.8 },
    ]
  },
  {
    id: "temasek",
    name: "Temasek Holdings",
    country: "Singapore",
    flag: "🇸🇬",
    aum: 382000000000,
    ytdReturn: 8.1,
    category: "DEVELOPMENT",
    transparency: 72,
    topHoldings: [
      { ticker: "SINGTEL.SI", company: "Singtel", pct: 6.2, value: 23684000000, change: 2.8 },
      { ticker: "DBS.SI", company: "DBS Group", pct: 5.4, value: 20628000000, change: 4.1 },
      { ticker: "BAC", company: "Bank of America", pct: 2.1, value: 8022000000, change: 8.4 },
    ],
    recentMoves: [
      { ticker: "NVDA", company: "NVIDIA Corp", action: "BUY", value: 1800000000, date: "2024-12-20", change: 8.2 },
    ]
  },
];

// ============================================================
// HOT ALERTS
// ============================================================
export const hotAlerts: HotAlert[] = [
  {
    id: "ha1",
    title: "🚨 MASSIVE DEFENSE BUY — LMT, RTX, NOC",
    summary: "12 congressmen on Armed Services Committee collectively bought $8.4M in defense contractors 72 hours before NDAA vote revealing $180B Ukraine aid package extension.",
    politician: "Multiple — Armed Services Committee",
    politicianId: "tuberville-tommy",
    ticker: "LMT",
    company: "Lockheed Martin Corp",
    sector: "DEFENSE",
    tradeType: "BUY",
    amount: 8400000,
    date: "2025-01-14",
    severity: "CRITICAL",
    priorInsiderKnowledge: "Armed Services Committee vote on NDAA defense budget scheduled 3 days later",
    tags: ["DEFENSE", "UKRAINE", "CONGRESS", "NDAA", "INSIDER"]
  },
  {
    id: "ha2",
    title: "⚡ PELOSI NVDA CALLS — AI Contract",
    summary: "Nancy Pelosi purchased $5.2M in NVIDIA call options at $500 strike (Mar expiry) exactly 3 days before Pentagon announced $40B AI infrastructure contract awarding NVIDIA preferred vendor status.",
    politician: "Nancy Pelosi",
    politicianId: "pelosi-nancy",
    ticker: "NVDA",
    company: "NVIDIA Corporation",
    sector: "TECH",
    tradeType: "OPTION_CALL",
    amount: 5200000,
    date: "2024-12-15",
    severity: "CRITICAL",
    priorInsiderKnowledge: "Pentagon AI contract announcement scheduled Dec 18, 2024",
    tags: ["AI", "PENTAGON", "NVDA", "OPTIONS", "PELOSI"]
  },
  {
    id: "ha3",
    title: "🔥 ISRAEL — ELBIT SURGE POST-OP",
    summary: "Netanyahu-linked accounts accumulated $2.8M ESLT position. 6 days later IDF announced expanded military operations. Elbit Systems surged 34%. ICC issued arrest warrant same day.",
    politician: "Benjamin Netanyahu",
    politicianId: "netanyahu-benjamin",
    ticker: "ESLT",
    company: "Elbit Systems Ltd",
    sector: "DEFENSE",
    tradeType: "BUY",
    amount: 2800000,
    date: "2025-01-03",
    severity: "CRITICAL",
    priorInsiderKnowledge: "IDF operation expansion classified briefing attended Jan 2, 2025",
    tags: ["ISRAEL", "DEFENSE", "ELBIT", "ICC", "WAR"]
  },
  {
    id: "ha4",
    title: "⚠️ TRUMP MEME COIN — $TRUMP",
    summary: "$TRUMP token launched Jan 18 2025 at $0.18. Surged to $75.35 (+41,000%) in 48hrs. Trump family holds 80% of supply. Market cap reached $14.5B. SEC investigation opened.",
    politician: "Donald Trump",
    politicianId: "trump-donald",
    ticker: "TRUMP-USD",
    company: "TRUMP Meme Coin",
    sector: "CRYPTO",
    tradeType: "BUY",
    amount: 11600000000,
    date: "2025-01-18",
    severity: "HIGH",
    priorInsiderKnowledge: "Inaugural address themes pre-scripted. Token deployment coordinated with speech.",
    tags: ["CRYPTO", "TRUMP", "MEME", "SEC", "MANIPULATION"]
  },
  {
    id: "ha5",
    title: "🇩🇪 MERZ DEFENSE PLEDGE — RHM +28%",
    summary: "Friedrich Merz bought €2.1M Rheinmetall AG one week before publicly pledging to increase German defense spending to 3.5% of GDP — highest in NATO history. RHM hit all-time high.",
    politician: "Friedrich Merz",
    politicianId: "merz-friedrich",
    ticker: "RHM.DE",
    company: "Rheinmetall AG",
    sector: "DEFENSE",
    tradeType: "BUY",
    amount: 2100000,
    date: "2025-01-10",
    severity: "HIGH",
    priorInsiderKnowledge: "Coalition agreement on defense spending signed Jan 9 (non-public)",
    tags: ["GERMANY", "DEFENSE", "RHEINMETALL", "NATO", "EUROPE"]
  },
  {
    id: "ha6",
    title: "🇰🇷 MARTIAL LAW — KOSPI CRASH",
    summary: "South Korean President Yoon sold $1.2M Samsung stock Nov 28. Dec 3 he declared martial law. KOSPI crashed 8% in 4 hours. He was impeached by 10pm the same night. Won case in Constitutional Court.",
    politician: "Yoon Suk-yeol",
    politicianId: "yoon-suk-yeol",
    ticker: "005930.KS",
    company: "Samsung Electronics",
    sector: "TECH",
    tradeType: "SELL",
    amount: 1200000,
    date: "2024-11-28",
    severity: "HIGH",
    priorInsiderKnowledge: "Martial law proclamation drafted Nov 25 (classified)",
    tags: ["KOREA", "MARTIAL_LAW", "SAMSUNG", "KOSPI", "IMPEACHMENT"]
  },
];

// ============================================================
// NEWS DATA
// ============================================================
export const newsItems: NewsItem[] = [
  {
    id: "n1",
    title: "STOCK ACT Enforcement Crisis: 78 Members of Congress Failed to Disclose Trades",
    summary: "A new ProPublica investigation reveals 78 members of Congress violated the STOCK Act by failing to disclose trades worth an estimated $1.7B within the required 45-day window. Only 42 paid the $200 penalty.",
    source: "ProPublica",
    date: "2025-01-20",
    time: "08:45",
    category: "REGULATION",
    relatedTickers: ["SPY", "NVDA", "LMT"],
    relatedPoliticians: ["pelosi-nancy", "tuberville-tommy"],
    impact: "HIGH",
    marketReaction: { sp500: -0.4, nasdaq: -0.8, dow: -0.2 },
    tags: ["STOCK_ACT", "CONGRESS", "REGULATION", "INSIDER_TRADING"]
  },
  {
    id: "n2",
    title: "NVIDIA Secures $40B Pentagon AI Infrastructure Contract",
    summary: "The Department of Defense awarded NVIDIA Corp a $40B contract to build AI computing infrastructure across 18 military bases. H100 and H200 GPU clusters will power battlefield analytics and autonomous systems.",
    source: "Reuters",
    date: "2025-01-18",
    time: "14:22",
    category: "DEFENSE_TECH",
    relatedTickers: ["NVDA", "AMD", "INTC"],
    relatedPoliticians: ["pelosi-nancy"],
    impact: "HIGH",
    marketReaction: { sp500: 1.2, nasdaq: 2.8, dow: 0.6 },
    tags: ["NVDA", "AI", "PENTAGON", "CONTRACT", "CHIPS"]
  },
  {
    id: "n3",
    title: "Saudi PIF Acquires 8% Nintendo Stake for $8.3B",
    summary: "Saudi Arabia's Public Investment Fund disclosed an 8% stake in Nintendo Co Ltd, worth approximately $8.3B at current market prices. The move signals PIF's aggressive expansion into gaming and entertainment.",
    source: "Financial Times",
    date: "2024-11-08",
    time: "06:30",
    category: "M&A",
    relatedTickers: ["NTDOF", "SONY", "TTWO"],
    relatedPoliticians: ["mbs-mohammed"],
    impact: "HIGH",
    marketReaction: { sp500: 0.3, nasdaq: 0.8, dow: 0.2 },
    tags: ["PIF", "NINTENDO", "GAMING", "SAUDI", "M&A"]
  },
  {
    id: "n4",
    title: "Trump Launches TRUMP Meme Coin — $14B Market Cap in 48 Hours",
    summary: "$TRUMP token launched 48 hours before inauguration. Surged from $0.18 to $75.35. Family controls 80% of supply. Multiple ethics groups filed complaints. Gary Gensler resigned same day.",
    source: "Bloomberg",
    date: "2025-01-18",
    time: "22:15",
    category: "CRYPTO",
    relatedTickers: ["TRUMP-USD", "MELANIA-USD", "BTC-USD"],
    relatedPoliticians: ["trump-donald"],
    impact: "HIGH",
    marketReaction: { sp500: 0.1, nasdaq: 0.4, dow: -0.1 },
    tags: ["CRYPTO", "TRUMP", "MEME_COIN", "INAUGURATION", "SEC"]
  },
  {
    id: "n5",
    title: "Rheinmetall Hits All-Time High After Merz 3.5% GDP Defense Pledge",
    summary: "German defense giant Rheinmetall AG surged 28% to all-time high of €640 after incoming Chancellor Friedrich Merz pledged to increase German defense spending to 3.5% of GDP, highest NATO commitment ever.",
    source: "Der Spiegel",
    date: "2025-01-11",
    time: "09:15",
    category: "DEFENSE",
    relatedTickers: ["RHM.DE", "LMT", "RTX", "BA"],
    relatedPoliticians: ["merz-friedrich"],
    impact: "HIGH",
    marketReaction: { sp500: 0.6, nasdaq: 0.2, dow: 0.9 },
    tags: ["DEFENSE", "GERMANY", "NATO", "RHEINMETALL", "EUROPE"]
  },
  {
    id: "n6",
    title: "South Korea Crisis: Martial Law, KOSPI -8%, Presidential Impeachment in 6 Hours",
    summary: "President Yoon declared martial law citing 'anti-state forces.' National Assembly voted to lift it 6 hours later. KOSPI fell 8%. Won crashed. Yoon impeached by parliament 194-167. Constitutional Court to rule.",
    source: "Yonhap News",
    date: "2024-12-04",
    time: "02:30",
    category: "GEOPOLITICAL",
    relatedTickers: ["005930.KS", "000660.KS", "EWY"],
    relatedPoliticians: ["yoon-suk-yeol"],
    impact: "HIGH",
    marketReaction: { sp500: -0.3, nasdaq: -0.4, dow: -0.2 },
    tags: ["KOREA", "MARTIAL_LAW", "GEOPOLITICAL", "KOSPI", "CRISIS"]
  },
  {
    id: "n7",
    title: "Elbit Systems Quarterly Revenue Up 28% Amid Gaza Operations",
    summary: "Elbit Systems reported Q3 revenue of $1.58B, up 28% YoY, driven by IDF procurement of Hermes-900 drones, tank ammunition, and battlefield electronics during ongoing Gaza and West Bank operations.",
    source: "Haaretz",
    date: "2024-11-14",
    time: "08:00",
    category: "EARNINGS",
    relatedTickers: ["ESLT", "IAI", "RAFAEL"],
    relatedPoliticians: ["netanyahu-benjamin", "gallant-yoav"],
    impact: "MEDIUM",
    marketReaction: { sp500: 0.1, nasdaq: 0.2, dow: 0.1 },
    tags: ["ISRAEL", "DEFENSE", "ELBIT", "EARNINGS", "GAZA"]
  },
  {
    id: "n8",
    title: "Warren Buffett Sits on $325B Cash — Biggest Pile in History",
    summary: "Berkshire Hathaway ended Q3 2024 with $325.2B in cash and T-bills, a new all-time record. Buffett refused to deploy capital citing elevated valuations. Sold 67% Apple position. Market speculates on target.",
    source: "CNBC",
    date: "2024-11-02",
    time: "16:45",
    category: "MACRO",
    relatedTickers: ["BRK.B", "BRK.A", "AAPL"],
    relatedPoliticians: ["buffett-warren"],
    impact: "MEDIUM",
    marketReaction: { sp500: -0.5, nasdaq: -0.8, dow: -0.3 },
    tags: ["BERKSHIRE", "BUFFETT", "CASH", "MACRO", "AAPL"]
  },
  {
    id: "n9",
    title: "CIC Doubles Down on Alibaba Despite US Delisting Threat",
    summary: "China Investment Corporation added $4.2B to its Alibaba position in Q4 2024, betting on recovery despite ongoing regulatory pressure and potential US ADR delisting under PCAOB compliance deadlines.",
    source: "South China Morning Post",
    date: "2024-12-02",
    time: "11:30",
    category: "CHINA",
    relatedTickers: ["BABA", "JD", "PDD"],
    relatedPoliticians: ["xi-jinping"],
    impact: "MEDIUM",
    marketReaction: { sp500: 0.2, nasdaq: 0.5, dow: 0.1 },
    tags: ["CHINA", "ALIBABA", "ADR", "DELISTING", "CIC"]
  },
  {
    id: "n10",
    title: "Norges Bank Hits $1.74T — World's Largest SWF",
    summary: "Norway's Government Pension Fund Global surpassed $1.74T in assets for the first time. 71% in equities, 27% bonds, 2% real estate. NVIDIA, Apple, and Microsoft are top 3 positions.",
    source: "Norges Bank Investment Management",
    date: "2024-10-22",
    time: "07:00",
    category: "SWF",
    relatedTickers: ["NVDA", "AAPL", "MSFT"],
    relatedPoliticians: [],
    impact: "LOW",
    marketReaction: { sp500: 0.1, nasdaq: 0.2, dow: 0.1 },
    tags: ["NORWAY", "SWF", "PENSION", "AUM", "RECORD"]
  },
];

// ============================================================
// CALENDAR EVENTS
// ============================================================
export const calendarEvents: CalendarEvent[] = [
  {
    id: "ce1",
    title: "G7 Summit — Borgo Egnazia, Italy",
    type: "SUMMIT",
    date: "2024-06-13",
    location: "Borgo Egnazia, Italy",
    participants: ["Biden", "Scholz", "Macron", "Sunak", "Meloni", "Kishida", "Trudeau"],
    category: "POLITICAL",
    status: "COMPLETED",
    importance: "CRITICAL",
    description: "Annual G7 leaders summit. Key agenda: Ukraine aid, Gaza ceasefire, AI regulation framework, climate finance commitments.",
    marketFeedback: {
      sp500: 0.8, nasdaq: 1.2, dow: 0.6, vix: -4.2, dxy: -0.3,
      summary: "Risk-on rally as G7 pledged $50B Ukraine loan backed by Russian frozen assets. AI governance framework seen as market-friendly non-binding. Defense stocks led gains.",
      winner: "LMT +3.2%, RTX +2.8%, NOC +2.4%",
      loser: "Gold -1.4%, VIX -4.2%"
    },
    tags: ["G7", "UKRAINE", "AI", "GEOPOLITICAL"]
  },
  {
    id: "ce2",
    title: "FOMC Rate Decision — Federal Reserve",
    type: "CENTRAL_BANK",
    date: "2024-12-18",
    location: "Washington D.C.",
    category: "ECONOMIC",
    status: "COMPLETED",
    importance: "CRITICAL",
    description: "Federal Reserve FOMC meeting. Powell signaled slowing pace of rate cuts citing persistent inflation. 25bps cut delivered but 2025 path revised down to 2 cuts from 4.",
    marketFeedback: {
      sp500: -2.9, nasdaq: -3.6, dow: -2.6, vix: 24.8, dxy: 1.8,
      summary: "Hawkish surprise triggered sharp selloff. Powell's 'we don't need to be in a hurry' comment crushed rate cut expectations. Worst FOMC reaction since 2022.",
      winner: "DXY +1.8%, T-Bills, USD",
      loser: "QQQ -3.6%, Bitcoin -8.2%, Gold -1.1%"
    },
    tags: ["FED", "FOMC", "RATES", "POWELL", "INFLATION"]
  },
  {
    id: "ce3",
    title: "NATO Summit — Washington D.C.",
    type: "SUMMIT",
    date: "2024-07-09",
    location: "Washington D.C.",
    participants: ["Biden", "Scholz", "Macron", "Stoltenberg", "Zelensky (observer)"],
    category: "POLITICAL",
    status: "COMPLETED",
    importance: "HIGH",
    description: "75th anniversary NATO summit. Historic decision: F-16 jets to Ukraine, $43B annual commitment, Sweden officially joined.",
    marketFeedback: {
      sp500: 0.4, nasdaq: 0.6, dow: 0.3, vix: -2.1, dxy: 0.2,
      summary: "Defense sector rally on expanded NATO commitments. European defense stocks outperformed. Ukrainian hryvnia stabilized on aid news.",
      winner: "RHM.DE +5.1%, ESLT +4.8%, LMT +2.1%",
      loser: "Russian ETFs -3.4%, Energy complex"
    },
    tags: ["NATO", "UKRAINE", "SWEDEN", "DEFENSE", "F16"]
  },
  {
    id: "ce4",
    title: "US Presidential Election Day",
    type: "ELECTION",
    date: "2024-11-05",
    location: "United States",
    category: "POLITICAL",
    status: "COMPLETED",
    importance: "CRITICAL",
    description: "Donald Trump defeated Kamala Harris 312-226 Electoral College. Republicans swept Senate. Trump declared victory 02:30 EST election night.",
    marketFeedback: {
      sp500: 2.5, nasdaq: 2.9, dow: 3.6, vix: -18.2, dxy: 1.6,
      summary: "'Trump Trade' erupted overnight. Financials, energy, defense surged. DJT stock +22%. Bitcoin +12%. Strong dollar on tariff/tax expectations. Clean energy sold off.",
      winner: "DJT +22%, BTC +12%, XOM +5.4%, GS +13%",
      loser: "ICLN -8.2%, Mexican Peso -3.1%, Chinese ADRs -4.2%"
    },
    tags: ["ELECTION", "TRUMP", "USA", "POLITICS", "MARKETS"]
  },
  {
    id: "ce5",
    title: "COP29 Climate Summit — Baku, Azerbaijan",
    type: "SUMMIT",
    date: "2024-11-11",
    location: "Baku, Azerbaijan",
    participants: ["Macron", "Starmer", "Modi", "Multiple Heads of State"],
    category: "POLITICAL",
    status: "COMPLETED",
    importance: "HIGH",
    description: "UN climate conference. $300B/year climate finance deal agreed. China refused binding emissions cuts. Trump administration signaled Paris Agreement withdrawal.",
    marketFeedback: {
      sp500: -0.2, nasdaq: -0.4, dow: -0.1, vix: 0.8, dxy: 0.1,
      summary: "Clean energy muted despite deal as Trump election overhang dominated. Coal and oil maintained gains. Carbon credits fell on weak enforcement language.",
      winner: "XOM +1.2%, CVX +0.8%, Coal +2.4%",
      loser: "NEE -2.1%, ENPH -4.8%, Carbon credits -8%"
    },
    tags: ["CLIMATE", "COP29", "PARIS", "GREEN_ENERGY", "CARBON"]
  },
  {
    id: "ce6",
    title: "ECB Rate Decision — Frankfurt",
    type: "CENTRAL_BANK",
    date: "2024-12-12",
    location: "Frankfurt, Germany",
    category: "ECONOMIC",
    status: "COMPLETED",
    importance: "HIGH",
    description: "European Central Bank cut rates by 25bps to 3.0%. Lagarde signaled further cuts in 2025 as eurozone growth stalls. Germany in technical recession.",
    marketFeedback: {
      sp500: 0.3, nasdaq: 0.4, dow: 0.2, vix: -1.4, dxy: 0.6,
      summary: "EUR/USD fell 0.8% on dovish ECB vs hawkish Fed divergence. European banks mixed. Property sector rallied on lower rates. German DAX flat.",
      winner: "EUR/USD shorts, REITs, EU Bonds",
      loser: "EUR/USD long, European Banks, DXY"
    },
    tags: ["ECB", "RATES", "LAGARDE", "EUROPE", "EUR"]
  },
  {
    id: "ce7",
    title: "UN General Assembly — New York",
    type: "SUMMIT",
    date: "2024-09-24",
    location: "New York, USA",
    participants: ["Biden", "Zelensky", "Netanyahu", "MBS", "Xi (rep)", "Putin (rep)"],
    category: "POLITICAL",
    status: "COMPLETED",
    importance: "HIGH",
    description: "Annual UNGA session. Key speeches from Zelensky (Ukraine peace plan), Netanyahu (Iran nuclear), and Biden's farewell address.",
    marketFeedback: {
      sp500: 0.1, nasdaq: 0.2, dow: 0.0, vix: -0.8, dxy: 0.1,
      summary: "Limited market impact. Middle East tensions flagged by Netanyahu triggered brief oil spike. Ceasefire hopes faded quickly.",
      winner: "Oil +1.4%, Gold +0.6%",
      loser: "Risk assets limited downside"
    },
    tags: ["UNGA", "UN", "GEOPOLITICAL", "ZELENSKY", "NETANYAHU"]
  },
  {
    id: "ce8",
    title: "US CPI Report — January 2025",
    type: "ECONOMIC",
    date: "2025-01-15",
    location: "Washington D.C.",
    category: "ECONOMIC",
    status: "COMPLETED",
    importance: "HIGH",
    description: "December 2024 CPI: headline 2.9% YoY (vs 2.7% expected), core 3.2% (vs 3.3% expected). Core slightly below expectations gave markets brief relief.",
    marketFeedback: {
      sp500: 1.8, nasdaq: 2.2, dow: 1.4, vix: -8.2, dxy: -0.4,
      summary: "Relief rally on in-line core CPI. Rate cut bets partially restored. Technology led recovery. Bonds rallied across the curve.",
      winner: "QQQ +2.2%, TLT +1.8%, Megacap tech",
      loser: "DXY -0.4%, REITs lagged"
    },
    tags: ["CPI", "INFLATION", "FED", "MACRO", "ECONOMY"]
  },
  // Upcoming events
  {
    id: "ce9",
    title: "G20 Summit — South Africa",
    type: "SUMMIT",
    date: "2025-11-18",
    location: "Johannesburg, South Africa",
    category: "POLITICAL",
    status: "UPCOMING",
    importance: "CRITICAL",
    description: "South Africa hosts G20. Key agenda: AI governance, climate finance, global debt restructuring, and Middle East peace process.",
    tags: ["G20", "AFRICA", "AI", "CLIMATE", "DEBT"]
  },
  {
    id: "ce10",
    title: "FOMC Meeting — March 2025",
    type: "CENTRAL_BANK",
    date: "2025-03-19",
    location: "Washington D.C.",
    category: "ECONOMIC",
    status: "UPCOMING",
    importance: "CRITICAL",
    description: "Markets pricing zero cuts at March meeting. Powell testimony key. New dot plot to be released.",
    tags: ["FOMC", "FED", "RATES", "MARCH", "MACRO"]
  },
  {
    id: "ce11",
    title: "NATO Defence Ministers Meeting",
    type: "SUMMIT",
    date: "2025-02-12",
    location: "Brussels, Belgium",
    category: "POLITICAL",
    status: "UPCOMING",
    importance: "HIGH",
    description: "Emergency session on Ukraine military aid and 2025 defense spending pledges. Germany, France, UK expected to announce record budgets.",
    tags: ["NATO", "DEFENSE", "UKRAINE", "BRUSSELS", "MILITARY"]
  },
  {
    id: "ce12",
    title: "ECB Rate Decision — March 2025",
    type: "CENTRAL_BANK",
    date: "2025-03-06",
    location: "Frankfurt, Germany",
    category: "ECONOMIC",
    status: "UPCOMING",
    importance: "HIGH",
    description: "Expected 25bps cut to 2.75%. Eurozone PMI data key. Germany post-election fiscal expansion likely.",
    tags: ["ECB", "RATES", "EUROPE", "LAGARDE", "GERMANY"]
  },
  {
    id: "ce13",
    title: "Israeli Elections (Possible)",
    type: "ELECTION",
    date: "2025-06-15",
    location: "Israel",
    category: "POLITICAL",
    status: "UPCOMING",
    importance: "HIGH",
    description: "Netanyahu coalition under pressure. Possible snap elections if hostage deal collapses. Defense sector highly sensitive.",
    tags: ["ISRAEL", "ELECTION", "NETANYAHU", "MIDDLE_EAST", "DEFENSE"]
  },
];

// ============================================================
// TICKER BAR DATA
// ============================================================
export const tickerItems = [
  { label: "LIVE", text: "Pelosi NVDA calls +83.5% since purchase", type: "profit" as const },
  { label: "NEW", text: "MBS acquires 8% Nintendo — $8.3B", type: "neutral" as const },
  { label: "🚨", text: "CRITICAL: 12 Senators bought LMT/RTX before NDAA vote", type: "alert" as const },
  { label: "LIVE", text: "Elbit Systems ESLT +34.2% — IDF ops expansion", type: "profit" as const },
  { label: "ALERT", text: "Yoon martial law: KOSPI -8% — Samsung SELL flagged D-5", type: "loss" as const },
  { label: "NEW", text: "Norges Fund hits $1.74T — largest SWF in history", type: "neutral" as const },
  { label: "🔥", text: "TRUMP meme coin: $0.18 → $75.35 in 48hrs (+41,800%)", type: "alert" as const },
  { label: "LIVE", text: "Rheinmetall RHM +28% after Merz defense pledge", type: "profit" as const },
  { label: "DATA", text: "CPI Dec: 2.9% YoY — Core 3.2% (exp 3.3%)", type: "neutral" as const },
  { label: "ALERT", text: "78 Congress members violated STOCK Act — $1.7B undisclosed", type: "alert" as const },
  { label: "LIVE", text: "Berkshire cash pile: $325.2B — All-time record", type: "neutral" as const },
  { label: "NEW", text: "CIC doubles Alibaba stake — $4.2B despite delisting risk", type: "neutral" as const },
];

// ============================================================
// WAR ZONE PROXY DATA
// ============================================================
export const warZoneData = [
  {
    zone: "Ukraine-Russia",
    countries: ["🇺🇦", "🇷🇺"],
    label: "Ukraine",
    riskLevel: "CRITICAL",
    proxies: [
      { ticker: "LMT", company: "Lockheed Martin", change: +142.4, reasoning: "HIMARS, F-35 negotiations" },
      { ticker: "RTX", company: "Raytheon", change: +89.2, reasoning: "Patriot batteries, AMRAAM" },
      { ticker: "GD", company: "General Dynamics", change: +67.8, reasoning: "Abrams tanks" },
      { ticker: "UREA", company: "Fertilizer complex", change: +38.4, reasoning: "Black Sea grain disruption" },
      { ticker: "TTF", company: "European Gas", change: +124.6, reasoning: "Nordstream 2 closure" },
    ]
  },
  {
    zone: "Israel-Gaza-Lebanon",
    countries: ["🇮🇱", "🇵🇸", "🇱🇧"],
    label: "Middle East",
    riskLevel: "CRITICAL",
    proxies: [
      { ticker: "ESLT", company: "Elbit Systems", change: +98.4, reasoning: "IDF primary supplier" },
      { ticker: "OIL", company: "Crude Oil WTI", change: +22.8, reasoning: "Regional risk premium" },
      { ticker: "GOLD", company: "Gold", change: +28.4, reasoning: "Safe haven demand" },
      { ticker: "IAI", company: "Israel Aerospace", change: +84.2, reasoning: "Iron Dome, Arrow 3" },
    ]
  },
  {
    zone: "Taiwan Strait",
    countries: ["🇹🇼", "🇨🇳"],
    label: "Taiwan",
    riskLevel: "HIGH",
    proxies: [
      { ticker: "TSM", company: "TSMC", change: -18.4, reasoning: "Invasion risk discount" },
      { ticker: "NVDA", company: "NVIDIA", change: -8.2, reasoning: "Chip supply risk" },
      { ticker: "AAPL", company: "Apple", change: -4.8, reasoning: "Manufacturing exposure" },
    ]
  },
  {
    zone: "Iran",
    countries: ["🇮🇷"],
    label: "Iran",
    riskLevel: "HIGH",
    proxies: [
      { ticker: "OIL", company: "Crude Oil", change: +14.2, reasoning: "Strait of Hormuz risk" },
      { ticker: "LMT", company: "Lockheed Martin", change: +8.4, reasoning: "US military posture" },
      { ticker: "GLD", company: "Gold", change: +6.2, reasoning: "Safe haven" },
    ]
  },
];

// ============================================================
// PAPER TRADING DEMO
// ============================================================
export const paperPositions: PaperPosition[] = [
  { id: "pp1", ticker: "NVDA", company: "NVIDIA Corp", sector: "TECH", entryPrice: 485, currentPrice: 890, shares: 20, entryDate: "2024-12-15", pnl: 8100, pnlPct: 83.5, note: "Following Pelosi signal" },
  { id: "pp2", ticker: "LMT", company: "Lockheed Martin", sector: "DEFENSE", entryPrice: 480, currentPrice: 574, shares: 10, entryDate: "2024-08-20", pnl: 940, pnlPct: 19.6, note: "NATO spending signal" },
  { id: "pp3", ticker: "ESLT", company: "Elbit Systems", sector: "DEFENSE", entryPrice: 225, currentPrice: 302, shares: 25, entryDate: "2025-01-03", pnl: 1925, pnlPct: 34.2, note: "Netanyahu buy signal" },
  { id: "pp4", ticker: "RHM.DE", company: "Rheinmetall AG", sector: "DEFENSE", entryPrice: 500, currentPrice: 640, shares: 8, entryDate: "2025-01-10", pnl: 1120, pnlPct: 28, note: "Merz defense pledge" },
  { id: "pp5", ticker: "PBR", company: "Petrobras", sector: "ENERGY", entryPrice: 12, currentPrice: 10.8, shares: 500, entryDate: "2024-10-12", pnl: -600, pnlPct: -10, note: "Lula energy policy" },
  { id: "pp6", ticker: "DJT", company: "Trump Media", sector: "MEDIA", entryPrice: 50, currentPrice: 18.4, shares: 30, entryDate: "2024-04-01", pnl: -948, pnlPct: -63.2, note: "Speculative" },
];

// P&L Chart data
export const plChartData = [
  { date: "Jan 1", pelosi: 100, tuberville: 100, netanyahu: 100, mbs: 100, portfolio: 100 },
  { date: "Feb 1", pelosi: 108, tuberville: 104, netanyahu: 112, mbs: 102, portfolio: 106 },
  { date: "Mar 1", pelosi: 118, tuberville: 109, netanyahu: 128, mbs: 105, portfolio: 114 },
  { date: "Apr 1", pelosi: 124, tuberville: 114, netanyahu: 134, mbs: 108, portfolio: 120 },
  { date: "May 1", pelosi: 135, tuberville: 118, netanyahu: 148, mbs: 112, portfolio: 128 },
  { date: "Jun 1", pelosi: 142, tuberville: 122, netanyahu: 158, mbs: 115, portfolio: 134 },
  { date: "Jul 1", pelosi: 148, tuberville: 128, netanyahu: 152, mbs: 118, portfolio: 138 },
  { date: "Aug 1", pelosi: 138, tuberville: 124, netanyahu: 162, mbs: 120, portfolio: 136 },
  { date: "Sep 1", pelosi: 152, tuberville: 130, netanyahu: 172, mbs: 122, portfolio: 144 },
  { date: "Oct 1", pelosi: 162, tuberville: 136, netanyahu: 182, mbs: 126, portfolio: 152 },
  { date: "Nov 1", pelosi: 168, tuberville: 141, netanyahu: 195, mbs: 132, portfolio: 160 },
  { date: "Dec 1", pelosi: 175, tuberville: 145, netanyahu: 214, mbs: 138, portfolio: 168 },
  { date: "Jan '25", pelosi: 185, tuberville: 149, netanyahu: 225, mbs: 143, portfolio: 176 },
];

export const sectorAllocationData = [
  { name: "Defense", value: 34, fill: "#ef4444" },
  { name: "Technology", value: 28, fill: "#3b82f6" },
  { name: "Energy", value: 14, fill: "#f59e0b" },
  { name: "Finance", value: 10, fill: "#8b5cf6" },
  { name: "Pharma", value: 7, fill: "#10b981" },
  { name: "Other", value: 7, fill: "#6b7280" },
];

export const volumeByRegionData = [
  { region: "USA", volume: 84500000, politicians: 535 },
  { region: "Israel", volume: 12400000, politicians: 120 },
  { region: "UK", volume: 8200000, politicians: 650 },
  { region: "Germany", volume: 6100000, politicians: 736 },
  { region: "Saudi", volume: 5800000, politicians: 12 },
  { region: "France", volume: 4200000, politicians: 577 },
  { region: "Japan", volume: 3800000, politicians: 465 },
  { region: "Australia", volume: 2400000, politicians: 151 },
];

export function formatCurrency(value: number, compact = false): string {
  if (compact) {
    if (Math.abs(value) >= 1e12) return `$${(value / 1e12).toFixed(1)}T`;
    if (Math.abs(value) >= 1e9) return `$${(value / 1e9).toFixed(1)}B`;
    if (Math.abs(value) >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
    if (Math.abs(value) >= 1e3) return `$${(value / 1e3).toFixed(0)}K`;
    return `$${value.toFixed(0)}`;
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

export function formatPct(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
}
