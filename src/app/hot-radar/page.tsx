"use client";
import { useState } from "react";
import Link from "next/link";
import { Flame, AlertTriangle, Clock, DollarSign, TrendingUp, Filter, Bell, BellOff, ChevronRight, Zap } from "lucide-react";
import { hotAlerts, politicians, formatCurrency } from "@/lib/mock-data";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

const EXTRA_ALERTS = [
  {
    id: "ha7",
    title: "🏦 JPMorgan — Senate Banking Committee Accumulation",
    summary: "5 members of Senate Banking Committee bought $4.1M JPMorgan calls collectively in the week before Fed stress test results were published. JPM passed with largest buffer in 10 years.",
    politician: "Banking Committee Members",
    politicianId: "warren-elizabeth",
    ticker: "JPM",
    company: "JPMorgan Chase",
    sector: "FINANCE" as const,
    tradeType: "OPTION_CALL" as const,
    amount: 4100000,
    date: "2024-06-22",
    severity: "HIGH" as const,
    priorInsiderKnowledge: "Fed stress test results transmitted to banks 48hrs prior under embargo",
    tags: ["BANKING", "FED", "JPM", "STRESS_TEST", "INSIDER"]
  },
  {
    id: "ha8",
    title: "🛢️ Energy Sector Surge Before Sanctions Vote",
    summary: "Multiple senators bought $3.2M in oil majors (XOM, CVX) 4 days before Senate voted to impose new sanctions on Iranian oil, triggering $8/barrel WTI spike.",
    politician: "Armed Services / Foreign Relations",
    politicianId: "tuberville-tommy",
    ticker: "XOM",
    company: "ExxonMobil Corp",
    sector: "ENERGY" as const,
    tradeType: "BUY" as const,
    amount: 3200000,
    date: "2024-04-18",
    severity: "HIGH" as const,
    priorInsiderKnowledge: "Iran sanctions vote scheduled in closed session",
    tags: ["ENERGY", "IRAN", "SANCTIONS", "OIL", "CONGRESS"]
  },
  {
    id: "ha9",
    title: "💊 Pharma Run-Up — COVID Booster Mandate",
    summary: "HHS Committee members accumulated $1.8M in Moderna and Pfizer in week before Biden admin announced mandatory federal employee booster program.",
    politician: "HHS Committee Members",
    politicianId: "collins-susan",
    ticker: "MRNA",
    company: "Moderna Inc",
    sector: "PHARMA" as const,
    tradeType: "BUY" as const,
    amount: 1800000,
    date: "2024-09-10",
    severity: "MEDIUM" as const,
    priorInsiderKnowledge: "HHS booster mandate policy finalized in committee briefing",
    tags: ["PHARMA", "COVID", "MRNA", "PFE", "HHS"]
  },
  {
    id: "ha10",
    title: "🚀 SpaceX Contract — NASA Budget Committee",
    summary: "3 members of NASA budget appropriations subcommittee held SpaceX-adjacent positions (ASTS, SPCE) before $6.5B Artemis contract renewal announcement.",
    politician: "NASA Appropriations Subcommittee",
    politicianId: "gates-bill-congress",
    ticker: "ASTS",
    company: "AST SpaceMobile",
    sector: "TECH" as const,
    tradeType: "BUY" as const,
    amount: 980000,
    date: "2024-07-15",
    severity: "MEDIUM" as const,
    tags: ["SPACE", "NASA", "ARTEMIS", "SPACEX", "CONTRACTS"]
  },
];

const allAlerts = [...hotAlerts, ...EXTRA_ALERTS];

const IMPACT_DATA = [
  { date: "D-7", price: 485 }, { date: "D-6", price: 487 }, { date: "D-5", price: 492 },
  { date: "D-4", price: 490 }, { date: "TRADE", price: 495, trade: true }, { date: "D+1", price: 502 },
  { date: "D+2", price: 518 }, { date: "D+3", price: 545 }, { date: "D+7", price: 589 },
  { date: "D+14", price: 640 }, { date: "D+30", price: 745 }, { date: "TODAY", price: 890 },
];

export default function HotRadarPage() {
  const [selected, setSelected] = useState(allAlerts[0]);
  const [filterSeverity, setFilterSeverity] = useState<string>("ALL");
  const [watchlist, setWatchlist] = useState<Set<string>>(new Set(["ha1", "ha2"]));

  const filtered = allAlerts.filter(a => filterSeverity === "ALL" || a.severity === filterSeverity);

  const politician = politicians.find(p => p.id === selected.politicianId);

  const toggleWatch = (id: string) => {
    setWatchlist(prev => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id); else n.add(id);
      return n;
    });
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-loss/10 border border-loss/30 flex items-center justify-center hot-glow">
              <Flame className="w-4 h-4 text-loss" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Hot Radar</h1>
              <div className="text-[10px] text-muted-foreground flex items-center gap-1.5">
                <span className="live-pulse w-1.5 h-1.5 rounded-full bg-loss" />
                {allAlerts.length} critical signals · Updated in real-time
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-loss/5 border border-loss/20 text-xs text-loss">
            <Zap className="w-3 h-3" />
            <span>{allAlerts.filter(a => a.severity === "CRITICAL").length} CRITICAL alerts active</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {["ALL", "CRITICAL", "HIGH", "MEDIUM"].map(s => (
            <button key={s} onClick={() => setFilterSeverity(s)}
              className={cn("px-3 py-1.5 rounded text-xs font-medium transition-colors",
                filterSeverity === s ? "bg-foreground text-background" : "text-muted-foreground hover:bg-accent border border-border"
              )}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {/* Alert list */}
        <div className="col-span-2 space-y-2">
          {filtered.map(alert => (
            <div
              key={alert.id}
              onClick={() => setSelected(alert)}
              className={cn(
                "border rounded-lg p-3.5 cursor-pointer transition-all",
                selected.id === alert.id
                  ? "border-foreground/30 bg-secondary/50"
                  : "border-border hover:border-border/80 hover:bg-accent/30",
                alert.severity === "CRITICAL" && "border-l-2 border-l-loss"
              )}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className={cn("text-[9px] font-semibold px-1.5 py-0.5 rounded-full tracking-wider",
                  alert.severity === "CRITICAL" ? "bg-loss/10 text-loss" :
                  alert.severity === "HIGH" ? "bg-warn/10 text-warn" : "bg-muted text-muted-foreground"
                )}>{alert.severity}</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-muted-foreground">{alert.date}</span>
                  <button
                    onClick={e => { e.stopPropagation(); toggleWatch(alert.id); }}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {watchlist.has(alert.id) ? <Bell className="w-3 h-3 text-profit" /> : <BellOff className="w-3 h-3" />}
                  </button>
                </div>
              </div>
              <div className="text-xs font-medium leading-tight mb-1.5">{alert.title}</div>
              <div className="text-[10px] text-muted-foreground leading-relaxed line-clamp-2">{alert.summary}</div>
              <div className="flex items-center gap-2 mt-2">
                <span className={cn("text-[9px] px-1.5 py-0.5 rounded font-semibold",
                  alert.tradeType === "BUY" || alert.tradeType === "OPTION_CALL" ? "bg-profit/10 text-profit" : "bg-loss/10 text-loss"
                )}>{alert.tradeType}</span>
                <span className="text-[10px] font-medium">{alert.ticker}</span>
                <span className="text-[10px] text-muted-foreground">{formatCurrency(alert.amount, true)}</span>
                <div className="flex gap-1 ml-auto">
                  {alert.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[8px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detail panel */}
        <div className="col-span-3 space-y-4">
          {/* Alert detail */}
          <div className="border border-border rounded-lg bg-card overflow-hidden">
            <div className={cn("px-5 py-4 border-b border-border",
              selected.severity === "CRITICAL" ? "bg-loss/5" : selected.severity === "HIGH" ? "bg-warn/5" : ""
            )}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn("text-[9px] font-semibold px-2 py-0.5 rounded-full",
                      selected.severity === "CRITICAL" ? "bg-loss/15 text-loss" : "bg-warn/15 text-warn"
                    )}>{selected.severity}</span>
                    <span className="text-[10px] text-muted-foreground">{selected.sector}</span>
                  </div>
                  <h2 className="text-sm font-semibold leading-tight">{selected.title}</h2>
                </div>
                <button
                  onClick={() => toggleWatch(selected.id)}
                  className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs transition-colors shrink-0",
                    watchlist.has(selected.id) ? "bg-profit/10 border-profit/30 text-profit" : "border-border text-muted-foreground hover:bg-accent"
                  )}
                >
                  {watchlist.has(selected.id) ? <Bell className="w-3 h-3" /> : <BellOff className="w-3 h-3" />}
                  {watchlist.has(selected.id) ? "Watching" : "Watch"}
                </button>
              </div>
            </div>

            <div className="p-5 grid grid-cols-2 gap-6">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">Signal Details</div>
                <div className="space-y-2.5">
                  {[
                    { label: "Politician", value: selected.politician },
                    { label: "Security", value: `${selected.ticker} — ${selected.company}` },
                    { label: "Trade Type", value: selected.tradeType, highlight: true },
                    { label: "Disclosed Amount", value: formatCurrency(selected.amount, true) },
                    { label: "Filing Date", value: selected.date },
                    { label: "Sector", value: selected.sector },
                  ].map(row => (
                    <div key={row.label} className="flex items-center justify-between">
                      <span className="text-[10px] text-muted-foreground">{row.label}</span>
                      <span className={cn("text-xs font-medium",
                        row.highlight && (selected.tradeType === "BUY" || selected.tradeType === "OPTION_CALL") && "text-profit",
                        row.highlight && (selected.tradeType === "SELL" || selected.tradeType === "OPTION_PUT") && "text-loss"
                      )}>{row.value}</span>
                    </div>
                  ))}
                </div>

                {selected.priorInsiderKnowledge && (
                  <div className="mt-4 p-3 rounded-lg border border-loss/20 bg-loss/5">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-3.5 h-3.5 text-loss shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[10px] font-semibold text-loss mb-0.5">Prior Knowledge Indicator</div>
                        <div className="text-[10px] text-muted-foreground">{selected.priorInsiderKnowledge}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">Price Impact</div>
                <div className="h-36">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={IMPACT_DATA}>
                      <defs>
                        <linearGradient id="impact" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="oklch(0.62_0.19_145)" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="oklch(0.62_0.19_145)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91_0_0_/_10%)" vertical={false} />
                      <XAxis dataKey="date" tick={{ fontSize: 8, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} />
                      <YAxis tick={{ fontSize: 8, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
                      <Tooltip contentStyle={{ fontSize: 10, background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 6 }} />
                      <Area type="monotone" dataKey="price" stroke="oklch(0.62_0.19_145)" fill="url(#impact)" strokeWidth={1.5} dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-[10px] text-muted-foreground">Entry (at trade): $485</div>
                  <div className="text-[10px] text-profit font-semibold">Today: $890 (+83.5%)</div>
                </div>
              </div>
            </div>

            <div className="px-5 pb-5">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">Full Summary</div>
              <p className="text-xs text-muted-foreground leading-relaxed">{selected.summary}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {selected.tags.map(tag => (
                  <span key={tag} className="text-[9px] px-2 py-0.5 rounded-full border border-border text-muted-foreground">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Politician info */}
          {politician && (
            <div className="border border-border rounded-lg bg-card p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Politician Profile</div>
                <Link href={`/portfolios/${politician.id}`} className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-0.5">
                  Full profile <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-secondary border border-border flex items-center justify-center text-sm font-bold">{politician.avatar.slice(0,2)}</div>
                <div>
                  <div className="text-sm font-semibold">{politician.name} {politician.flag}</div>
                  <div className="text-[10px] text-muted-foreground">{politician.role} · {politician.party}</div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-profit font-semibold text-sm">+{politician.portfolioROI}%</div>
                  <div className="text-[10px] text-muted-foreground">Portfolio ROI</div>
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">{politician.bio}</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Net Worth", value: formatCurrency(politician.netWorth, true) },
                  { label: "Total Traded", value: politician.totalTraded > 0 ? formatCurrency(politician.totalTraded, true) : "Undisclosed" },
                  { label: "Win Rate", value: politician.winRate > 0 ? `${politician.winRate}%` : "N/A" },
                ].map(s => (
                  <div key={s.label} className="bg-secondary/50 rounded p-2">
                    <div className="text-[9px] uppercase tracking-wider text-muted-foreground">{s.label}</div>
                    <div className="text-xs font-semibold mt-0.5">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Timeline */}
          <div className="border border-border rounded-lg bg-card p-4">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-4">Signal Timeline</div>
            <div className="relative">
              <div className="absolute left-2 top-0 bottom-0 w-px bg-border" />
              {[
                { date: "D-7", event: "Position accumulation begins (pre-signal)", type: "neutral" },
                { date: selected.date, event: "Trade executed — not yet disclosed", type: "loss" },
                { date: "D+3", event: "Political decision / vote / announcement", type: "warn" },
                { date: "D+8", event: "Market reaction — price impact begins", type: "profit" },
                { date: "D+45", event: "STOCK Act mandatory disclosure deadline", type: "neutral" },
                { date: "D+47", event: "Public filing — GovTrade Terminal surfaces signal", type: "neutral" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 pl-7 pb-4 relative">
                  <div className={cn("absolute left-0 w-4 h-4 rounded-full border-2 border-background flex items-center justify-center",
                    item.type === "loss" ? "bg-loss" : item.type === "profit" ? "bg-profit" : item.type === "warn" ? "bg-warn" : "bg-border"
                  )} />
                  <div>
                    <div className="text-[10px] font-medium text-muted-foreground">{item.date}</div>
                    <div className="text-xs">{item.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
