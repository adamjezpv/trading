"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { TrendingUp, Building2, Zap, Shield, Globe2, Filter, ArrowUpDown, Eye } from "lucide-react";
import { politicians, sovereignWealthFunds, warZoneData, formatCurrency, formatPct } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

type Tab = "politicians" | "swf" | "war";

function PortfoliosContent() {
  const params = useSearchParams();
  const [tab, setTab] = useState<Tab>((params.get("tab") as Tab) || "politicians");
  const [regionFilter, setRegionFilter] = useState(params.get("region") || "ALL");
  const [sortBy, setSortBy] = useState<"portfolioROI" | "netWorth" | "totalTraded">("portfolioROI");

  const TABS = [
    { id: "politicians" as Tab, label: "Politicians & Leaders", icon: Globe2 },
    { id: "swf" as Tab, label: "Sovereign Wealth Funds", icon: Building2 },
    { id: "war" as Tab, label: "War / Conflict Zones", icon: Zap },
  ];

  const REGIONS = ["ALL", "USA", "ISRAEL", "UK", "EU", "RUSSIA", "CHINA", "SAUDI", "UAE", "INDIA", "JAPAN", "AUSTRALIA", "CANADA", "BRAZIL"];

  const filteredPoliticians = politicians
    .filter(p => regionFilter === "ALL" || p.region === regionFilter)
    .sort((a, b) => {
      if (sortBy === "portfolioROI") return b.portfolioROI - a.portfolioROI;
      if (sortBy === "netWorth") return b.netWorth - a.netWorth;
      return b.totalTraded - a.totalTraded;
    });

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-semibold">Global Portfolios</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Track political and sovereign capital movements worldwide</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-border mb-6">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border-b-2 transition-colors -mb-px",
              tab === t.id ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            <t.icon className="w-3.5 h-3.5" />
            {t.label}
          </button>
        ))}
      </div>

      {tab === "politicians" && (
        <>
          {/* Region filters */}
          <div className="flex items-center gap-1 flex-wrap mb-4">
            {REGIONS.map(r => (
              <button key={r} onClick={() => setRegionFilter(r)}
                className={cn("px-2.5 py-1 rounded text-[10px] font-medium transition-colors",
                  regionFilter === r ? "bg-foreground text-background" : "border border-border text-muted-foreground hover:bg-accent"
                )}>
                {r === "USA" ? "🇺🇸 USA" : r === "ISRAEL" ? "🇮🇱 Israel" : r === "UK" ? "🇬🇧 UK" : r === "EU" ? "🇪🇺 EU" : r === "RUSSIA" ? "🇷🇺 Russia" : r === "CHINA" ? "🇨🇳 China" : r === "SAUDI" ? "🇸🇦 Saudi" : r === "UAE" ? "🇦🇪 UAE" : r === "INDIA" ? "🇮🇳 India" : r === "JAPAN" ? "🇯🇵 Japan" : r === "AUSTRALIA" ? "🇦🇺 AU" : r === "CANADA" ? "🇨🇦 CA" : r === "BRAZIL" ? "🇧🇷 BR" : r}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-1">
              {(["portfolioROI", "netWorth", "totalTraded"] as const).map(s => (
                <button key={s} onClick={() => setSortBy(s)}
                  className={cn("flex items-center gap-1 px-2.5 py-1 rounded text-[10px] transition-colors",
                    sortBy === s ? "bg-foreground text-background" : "border border-border text-muted-foreground hover:bg-accent"
                  )}>
                  <ArrowUpDown className="w-2.5 h-2.5" />
                  {s === "portfolioROI" ? "ROI" : s === "netWorth" ? "Net Worth" : "Traded"}
                </button>
              ))}
            </div>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-4 gap-3">
            {filteredPoliticians.map((p, i) => (
              <Link key={p.id} href={`/portfolios/${p.id}`} className="border border-border rounded-lg p-4 bg-card hover:border-foreground/20 hover:bg-accent/20 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <div className="w-9 h-9 rounded-full bg-secondary border border-border flex items-center justify-center text-xs font-bold group-hover:border-foreground/20 transition-colors">
                        {p.avatar.slice(0,2)}
                      </div>
                      {p.trending && <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-loss border-2 border-background" />}
                    </div>
                    <div>
                      <div className="text-xs font-medium leading-tight">{p.name.split(' ').slice(-1)[0]}</div>
                      <div className="text-[9px] text-muted-foreground">{p.flag} {p.country}</div>
                    </div>
                  </div>
                  <span className="text-[9px] text-muted-foreground">#{i+1}</span>
                </div>

                <div className="text-[10px] text-muted-foreground mb-2 line-clamp-1">{p.role}</div>

                <div className="grid grid-cols-2 gap-1.5">
                  <div className="bg-secondary/50 rounded p-1.5">
                    <div className="text-[8px] uppercase text-muted-foreground/70">ROI</div>
                    <div className={cn("text-xs font-semibold tabular-nums", p.portfolioROI > 0 ? "text-profit" : "text-muted-foreground")}>
                      {p.portfolioROI > 0 ? `+${p.portfolioROI}%` : "N/A"}
                    </div>
                  </div>
                  <div className="bg-secondary/50 rounded p-1.5">
                    <div className="text-[8px] uppercase text-muted-foreground/70">Net Worth</div>
                    <div className="text-xs font-semibold tabular-nums">{formatCurrency(p.netWorth, true)}</div>
                  </div>
                </div>

                {p.trades.length > 0 && (
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className={cn("text-[8px] px-1.5 py-0.5 rounded font-semibold",
                      p.trades[0].type === "BUY" || p.trades[0].type === "OPTION_CALL" ? "bg-profit/10 text-profit" : "bg-loss/10 text-loss"
                    )}>{p.trades[0].type}</span>
                    <span className="text-[10px] font-medium">{p.trades[0].ticker}</span>
                    <span className={cn("text-[10px] font-medium ml-auto tabular-nums", p.trades[0].profitPct >= 0 ? "text-profit" : "text-loss")}>
                      {p.trades[0].profitPct >= 0 ? "+" : ""}{p.trades[0].profitPct.toFixed(1)}%
                    </span>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </>
      )}

      {tab === "swf" && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="border border-border rounded-lg p-4 bg-card">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Total SWF Assets</div>
              <div className="text-2xl font-semibold">$6.4T</div>
              <div className="text-xs text-muted-foreground">6 major funds tracked</div>
            </div>
            <div className="border border-border rounded-lg p-4 bg-card">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Avg YTD Return</div>
              <div className="text-2xl font-semibold text-profit">+10.5%</div>
              <div className="text-xs text-muted-foreground">vs S&P 500 +26.2%</div>
            </div>
            <div className="border border-border rounded-lg p-4 bg-card">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Most Active (7d)</div>
              <div className="text-2xl font-semibold">PIF</div>
              <div className="text-xs text-muted-foreground">$8.3B Nintendo acquisition</div>
            </div>
          </div>

          {sovereignWealthFunds.map(fund => (
            <div key={fund.id} className="border border-border rounded-lg bg-card overflow-hidden">
              <div className="px-5 py-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{fund.flag}</span>
                    <div>
                      <div className="text-sm font-semibold">{fund.name}</div>
                      <div className="text-[10px] text-muted-foreground flex items-center gap-2">
                        <span>{fund.country}</span>
                        <span>·</span>
                        <span className="capitalize">{fund.category.toLowerCase().replace('_', ' ')}</span>
                        <span>·</span>
                        <span>Transparency: {fund.transparency}/100</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold tabular-nums">{formatCurrency(fund.aum, true)}</div>
                    <div className={cn("text-xs font-medium tabular-nums", fund.ytdReturn >= 0 ? "text-profit" : "text-loss")}>
                      {fund.ytdReturn >= 0 ? "+" : ""}{fund.ytdReturn}% YTD
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 grid grid-cols-2 gap-6">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">Top Holdings</div>
                  <div className="space-y-2">
                    {fund.topHoldings.slice(0, 4).map(h => (
                      <div key={h.ticker} className="flex items-center gap-2">
                        <span className="text-xs font-mono font-semibold w-14 shrink-0">{h.ticker}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-muted-foreground">{h.pct}% · {formatCurrency(h.value, true)}</span>
                            <span className={cn("text-[10px] tabular-nums", h.change >= 0 ? "text-profit" : "text-loss")}>
                              {h.change >= 0 ? "+" : ""}{h.change}%
                            </span>
                          </div>
                          <div className="h-0.5 bg-secondary rounded-full overflow-hidden mt-1">
                            <div className={cn("h-full rounded-full", h.change >= 0 ? "bg-profit" : "bg-loss")} style={{ width: `${Math.min(Math.abs(h.change) * 5, 100)}%` }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">Recent Moves</div>
                  <div className="space-y-2">
                    {fund.recentMoves.map((m, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className={cn("text-[9px] px-1.5 py-0.5 rounded font-semibold shrink-0",
                          m.action === "BUY" ? "bg-profit/10 text-profit" : "bg-loss/10 text-loss"
                        )}>{m.action}</span>
                        <span className="text-xs font-medium">{m.ticker}</span>
                        <span className="text-[10px] text-muted-foreground">{m.company}</span>
                        <span className="ml-auto text-[10px] tabular-nums">{formatCurrency(m.value, true)}</span>
                        <span className={cn("text-[10px] tabular-nums w-12 text-right", m.change >= 0 ? "text-profit" : "text-loss")}>
                          {m.change >= 0 ? "+" : ""}{m.change}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "war" && (
        <div className="space-y-4">
          <div className="p-3 bg-loss/5 border border-loss/20 rounded-lg text-xs text-muted-foreground">
            ⚠️ War zone data uses proxy indicators (defense contractors, commodity prices, safe-haven assets) since direct trading data is unavailable for sanctioned regimes. Changes measured from conflict onset.
          </div>
          {warZoneData.map(zone => (
            <div key={zone.zone} className="border border-border rounded-lg bg-card overflow-hidden">
              <div className={cn("px-5 py-3 border-b border-border flex items-center justify-between",
                zone.riskLevel === "CRITICAL" ? "bg-loss/5" : "bg-warn/5"
              )}>
                <div className="flex items-center gap-3">
                  <span className="text-xl">{zone.countries.join('')}</span>
                  <div>
                    <div className="text-sm font-semibold">{zone.zone}</div>
                    <div className="text-[10px] text-muted-foreground">Proxy indicators · {zone.proxies.length} tracked securities</div>
                  </div>
                </div>
                <span className={cn("text-[10px] font-semibold px-2.5 py-1 rounded-full",
                  zone.riskLevel === "CRITICAL" ? "bg-loss/15 text-loss" : "bg-warn/15 text-warn"
                )}>{zone.riskLevel}</span>
              </div>

              <div className="p-4">
                <div className="h-40 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={zone.proxies} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91_0_0_/_10%)" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 9, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} tickFormatter={v => `${v > 0 ? "+" : ""}${v}%`} />
                      <YAxis dataKey="ticker" type="category" tick={{ fontSize: 9, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} width={50} />
                      <Tooltip contentStyle={{ fontSize: 10 }} formatter={(v: any) => [`${v > 0 ? "+" : ""}${v}%`]} />
                      <Bar dataKey="change" radius={[0, 2, 2, 0]}>
                        {zone.proxies.map((entry, i) => (
                          <Cell key={i} fill={entry.change >= 0 ? "oklch(0.62_0.19_145)" : "oklch(0.65_0.22_27)"} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {zone.proxies.map(p => (
                    <div key={p.ticker} className="border border-border rounded p-2.5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold">{p.ticker}</span>
                        <span className={cn("text-xs font-semibold tabular-nums", p.change >= 0 ? "text-profit" : "text-loss")}>
                          {p.change >= 0 ? "+" : ""}{p.change}%
                        </span>
                      </div>
                      <div className="text-[9px] text-muted-foreground">{p.company}</div>
                      <div className="text-[9px] text-muted-foreground/70 mt-1">{p.reasoning}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PortfoliosPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64 text-muted-foreground text-sm">Loading...</div>}>
      <PortfoliosContent />
    </Suspense>
  );
}
