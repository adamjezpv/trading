"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import {
  Flame, Globe2, CalendarDays, Newspaper, LineChart, Bell, Settings,
  Sun, Moon, ChevronDown, LogOut, User, TrendingUp, Building2,
  Shield, Zap, Search, X
} from "lucide-react";
import { useTheme } from "next-themes";
import { useAuth } from "@/lib/auth-context";
import { politicians, sovereignWealthFunds } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const REGIONS = [
  { label: "🇺🇸 United States", path: "/portfolios?region=USA", highlight: true },
  { label: "🇮🇱 Israel", path: "/portfolios?region=ISRAEL", highlight: true },
  { label: "🇬🇧 United Kingdom", path: "/portfolios?region=UK" },
  { label: "🇩🇪 Germany", path: "/portfolios?region=EU" },
  { label: "🇫🇷 France", path: "/portfolios?region=EU&country=France" },
  { label: "🇮🇹 Italy", path: "/portfolios?region=EU&country=Italy" },
  { label: "🇷🇺 Russia (Proxy)", path: "/portfolios?region=RUSSIA" },
  { label: "🇨🇳 China", path: "/portfolios?region=CHINA" },
  { label: "🇸🇦 Saudi Arabia", path: "/portfolios?region=SAUDI" },
  { label: "🇦🇪 UAE", path: "/portfolios?region=UAE" },
  { label: "🇮🇳 India", path: "/portfolios?region=INDIA" },
  { label: "🇯🇵 Japan", path: "/portfolios?region=JAPAN" },
  { label: "🇦🇺 Australia", path: "/portfolios?region=AUSTRALIA" },
  { label: "🇰🇷 South Korea", path: "/portfolios?region=SOUTH_KOREA" },
  { label: "🇹🇷 Turkey", path: "/portfolios?region=TURKEY" },
  { label: "🇧🇷 Brazil", path: "/portfolios?region=BRAZIL" },
  { label: "🇨🇦 Canada", path: "/portfolios?region=CANADA" },
];

export function TopNav() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const [megaOpen, setMegaOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const megaRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const topByROI = [...politicians].sort((a, b) => b.portfolioROI - a.portfolioROI).slice(0, 5);
  const topByNetWorth = [...politicians].sort((a, b) => b.netWorth - a.netWorth).slice(0, 5);

  const searchResults = searchQ.length > 1
    ? politicians.filter(p =>
        p.name.toLowerCase().includes(searchQ.toLowerCase()) ||
        p.country.toLowerCase().includes(searchQ.toLowerCase()) ||
        p.role.toLowerCase().includes(searchQ.toLowerCase())
      ).slice(0, 6)
    : [];

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isActive = (path: string) => pathname === path || pathname?.startsWith(path + "?");

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-screen-2xl mx-auto px-4 h-12 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2 shrink-0">
          <div className="w-6 h-6 bg-foreground rounded flex items-center justify-center">
            <TrendingUp className="w-3.5 h-3.5 text-background" />
          </div>
          <span className="font-semibold text-sm tracking-tight">GovTrade<span className="text-muted-foreground font-normal"> Terminal</span></span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-0.5">
          {/* HOT RADAR */}
          <Link
            href="/hot-radar"
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors",
              "hot-glow border",
              isActive("/hot-radar")
                ? "bg-[oklch(0.65_0.22_27)]/10 text-[oklch(0.65_0.22_27)] border-[oklch(0.65_0.22_27)]/30"
                : "text-[oklch(0.65_0.22_27)] border-[oklch(0.65_0.22_27)]/20 hover:bg-[oklch(0.65_0.22_27)]/10"
            )}
          >
            <Flame className="w-3.5 h-3.5" />
            Hot Radar
          </Link>

          {/* Global Portfolios mega menu */}
          <div ref={megaRef} className="relative">
            <button
              onClick={() => setMegaOpen(!megaOpen)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors",
                megaOpen || isActive("/portfolios")
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              <Globe2 className="w-3.5 h-3.5" />
              Global Portfolios
              <ChevronDown className={cn("w-3 h-3 transition-transform", megaOpen && "rotate-180")} />
            </button>

            {megaOpen && (
              <div className="absolute top-full left-0 mt-1 w-[720px] bg-popover border border-border rounded-lg shadow-xl p-0 overflow-hidden z-50">
                <div className="grid grid-cols-3 divide-x divide-border">
                  {/* Regions */}
                  <div className="p-4">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">Regions</div>
                    <div className="space-y-0.5">
                      {REGIONS.map(r => (
                        <Link
                          key={r.path}
                          href={r.path}
                          onClick={() => setMegaOpen(false)}
                          className={cn(
                            "flex items-center gap-2 px-2 py-1 rounded text-xs transition-colors hover:bg-accent",
                            r.highlight && "font-semibold"
                          )}
                        >
                          {r.highlight && <span className="w-1.5 h-1.5 rounded-full bg-profit" />}
                          {r.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Top by ROI */}
                  <div className="p-4">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">Top Traders — ROI</div>
                    <div className="space-y-2">
                      {topByROI.map((p, i) => (
                        <Link
                          key={p.id}
                          href={`/portfolios/${p.id}`}
                          onClick={() => setMegaOpen(false)}
                          className="flex items-center gap-2 px-2 py-1 rounded hover:bg-accent transition-colors"
                        >
                          <span className="text-[10px] text-muted-foreground w-4">{i + 1}</span>
                          <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[9px] font-bold">{p.avatar.slice(0,2)}</div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium truncate">{p.name}</div>
                            <div className="text-[10px] text-muted-foreground">{p.flag} {p.country}</div>
                          </div>
                          <span className="text-xs text-profit font-medium tabular-nums">+{p.portfolioROI}%</span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-border">
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">Sovereign Wealth Funds</div>
                      {sovereignWealthFunds.slice(0, 3).map(f => (
                        <Link
                          key={f.id}
                          href={`/portfolios/swf/${f.id}`}
                          onClick={() => setMegaOpen(false)}
                          className="flex items-center gap-2 px-2 py-1 rounded hover:bg-accent transition-colors"
                        >
                          <span className="text-sm">{f.flag}</span>
                          <div className="flex-1 text-xs truncate">{f.name}</div>
                          <span className={cn("text-xs tabular-nums font-medium", f.ytdReturn >= 0 ? "text-profit" : "text-loss")}>
                            {f.ytdReturn >= 0 ? "+" : ""}{f.ytdReturn}%
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* War zones */}
                  <div className="p-4">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3 flex items-center gap-1.5">
                      <Zap className="w-3 h-3 text-warn" />War / Trending Zones
                    </div>
                    <Link href="/portfolios?tab=war" onClick={() => setMegaOpen(false)} className="block p-2.5 rounded border border-[oklch(0.65_0.22_27)]/20 bg-[oklch(0.65_0.22_27)]/5 hover:bg-[oklch(0.65_0.22_27)]/10 transition-colors mb-2">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-xs">🇺🇦🇷🇺</span>
                        <span className="text-xs font-medium">Ukraine-Russia</span>
                        <span className="ml-auto text-[10px] text-[oklch(0.65_0.22_27)] font-semibold">CRITICAL</span>
                      </div>
                      <div className="text-[10px] text-muted-foreground">LMT +142% · RTX +89% · GD +68%</div>
                    </Link>
                    <Link href="/portfolios?tab=war&zone=middle-east" onClick={() => setMegaOpen(false)} className="block p-2.5 rounded border border-warn/20 bg-warn/5 hover:bg-warn/10 transition-colors mb-2">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-xs">🇮🇱🇵🇸</span>
                        <span className="text-xs font-medium">Israel-Gaza</span>
                        <span className="ml-auto text-[10px] text-warn font-semibold">CRITICAL</span>
                      </div>
                      <div className="text-[10px] text-muted-foreground">ESLT +98% · IAI +84% · OIL +23%</div>
                    </Link>
                    <Link href="/portfolios?tab=war&zone=taiwan" onClick={() => setMegaOpen(false)} className="block p-2.5 rounded border border-border hover:bg-accent transition-colors">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-xs">🇹🇼🇨🇳</span>
                        <span className="text-xs font-medium">Taiwan Strait</span>
                        <span className="ml-auto text-[10px] text-yellow-500 font-semibold">HIGH</span>
                      </div>
                      <div className="text-[10px] text-muted-foreground">TSM -18% · NVDA -8% · AAPL -5%</div>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/intel-calendar" className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors", isActive("/intel-calendar") ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent")}>
            <CalendarDays className="w-3.5 h-3.5" />
            Intel Calendar
          </Link>

          <Link href="/news" className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors", isActive("/news") ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent")}>
            <Newspaper className="w-3.5 h-3.5" />
            News & Impact
          </Link>

          <Link href="/paper-trading" className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors", isActive("/paper-trading") ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent")}>
            <LineChart className="w-3.5 h-3.5" />
            Paper Trading
          </Link>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          {/* Search */}
          <div className="relative">
            <button
              onClick={() => { setSearchOpen(!searchOpen); if (searchOpen) setSearchQ(""); }}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
            >
              {searchOpen ? <X className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
            </button>
            {searchOpen && (
              <div className="absolute right-0 top-full mt-1 w-72 bg-popover border border-border rounded-lg shadow-xl z-50">
                <div className="p-2">
                  <input
                    autoFocus
                    type="text"
                    value={searchQ}
                    onChange={e => setSearchQ(e.target.value)}
                    placeholder="Search politicians, funds, tickers..."
                    className="w-full bg-background border border-border rounded px-3 py-1.5 text-xs outline-none focus:border-foreground/30"
                  />
                </div>
                {searchResults.length > 0 && (
                  <div className="pb-2">
                    {searchResults.map(p => (
                      <Link
                        key={p.id}
                        href={`/portfolios/${p.id}`}
                        onClick={() => { setSearchOpen(false); setSearchQ(""); }}
                        className="flex items-center gap-2.5 px-3 py-2 hover:bg-accent transition-colors"
                      >
                        <span className="text-sm">{p.flag}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium truncate">{p.name}</div>
                          <div className="text-[10px] text-muted-foreground truncate">{p.role}</div>
                        </div>
                        <span className={cn("text-xs tabular-nums font-medium", p.portfolioROI >= 0 ? "text-profit" : "text-loss")}>
                          {p.portfolioROI >= 0 ? "+" : ""}{p.portfolioROI}%
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-accent transition-colors text-muted-foreground hover:text-foreground relative">
            <Bell className="w-3.5 h-3.5" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[oklch(0.65_0.22_27)]" />
          </button>

          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-8 h-8 flex items-center justify-center rounded hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
          >
            {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          {/* User menu */}
          <div ref={userRef} className="relative ml-1">
            <button
              onClick={() => setUserOpen(!userOpen)}
              className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full border border-border hover:bg-accent transition-colors"
            >
              <div className="w-5 h-5 rounded-full bg-foreground flex items-center justify-center text-[9px] font-bold text-background">{user?.avatar || "U"}</div>
              <span className="text-xs font-medium">{user?.name?.split(" ")[0] || "User"}</span>
              <span className="text-[9px] px-1 py-0.5 rounded bg-profit/10 text-profit font-semibold">{user?.plan || "FREE"}</span>
            </button>
            {userOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded-lg shadow-xl z-50 overflow-hidden">
                <div className="p-3 border-b border-border">
                  <div className="text-xs font-semibold">{user?.name}</div>
                  <div className="text-[10px] text-muted-foreground">{user?.email}</div>
                </div>
                <div className="p-1">
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded hover:bg-accent transition-colors">
                    <User className="w-3.5 h-3.5" />Profile
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded hover:bg-accent transition-colors">
                    <Shield className="w-3.5 h-3.5" />Upgrade to Enterprise
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded hover:bg-accent transition-colors">
                    <Settings className="w-3.5 h-3.5" />Settings
                  </button>
                  <div className="border-t border-border my-1" />
                  <button
                    onClick={() => { logout(); setUserOpen(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
