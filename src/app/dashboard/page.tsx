"use client";
import { useState } from "react";
import Link from "next/link";
import {
  TrendingUp, TrendingDown, ArrowUpDown, Filter, Download, ChevronRight,
  Flame, AlertTriangle, Globe2, BarChart2, Eye
} from "lucide-react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { politicians, hotAlerts, plChartData, sectorAllocationData, volumeByRegionData, formatCurrency, formatPct } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type SortField = "portfolioROI" | "netWorth" | "totalTraded" | "winRate" | "lastActivity";
type SortDir = "asc" | "desc";

const METRIC_CARDS = [
  { label: "Total Tracked Capital", value: "$6.4T", sub: "+$420B this month", type: "neutral" as const },
  { label: "Active Politicians", value: "2,847", sub: "52 countries", type: "neutral" as const },
  { label: "Avg Congressional ROI", value: "+34.8%", sub: "vs S&P +26.2% YTD", type: "profit" as const },
  { label: "Hot Alerts Today", value: "6", sub: "3 critical", type: "loss" as const },
  { label: "Pending Disclosures", value: "142", sub: "Within 45-day window", type: "warn" as const },
  { label: "SWF Moves (7d)", value: "28", sub: "$14.8B total volume", type: "neutral" as const },
];

function StatCard({ label, value, sub, type }: typeof METRIC_CARDS[0]) {
  return (
    <div className="border border-border rounded-lg p-4 bg-card">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">{label}</div>
      <div className={cn("text-2xl font-semibold tabular-nums", type === "profit" && "text-profit", type === "loss" && "text-loss", type === "warn" && "text-warn")}>{value}</div>
      <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-popover border border-border rounded-lg p-3 shadow-xl text-xs">
      <div className="font-medium text-muted-foreground mb-2">{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-muted-foreground">{p.name}:</span>
          <span className="font-medium">{p.value > 100 ? `+${(p.value - 100).toFixed(1)}%` : p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function DashboardPage() {
  const [sortField, setSortField] = useState<SortField>("portfolioROI");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [filterRegion, setFilterRegion] = useState("ALL");
  const [chartView, setChartView] = useState<"performance" | "sector" | "volume">("performance");

  const sorted = [...politicians]
    .filter(p => filterRegion === "ALL" || p.region === filterRegion)
    .sort((a, b) => {
      const val = (x: typeof a) => {
        if (sortField === "portfolioROI") return x.portfolioROI;
        if (sortField === "netWorth") return x.netWorth;
        if (sortField === "totalTraded") return x.totalTraded;
        if (sortField === "winRate") return x.winRate;
        return new Date(x.lastActivity).getTime();
      };
      return sortDir === "desc" ? val(b) - val(a) : val(a) - val(b);
    });

  const toggleSort = (field: SortField) => {
    if (sortField === field) setSortDir(d => d === "desc" ? "asc" : "desc");
    else { setSortField(field); setSortDir("desc"); }
  };

  const REGIONS = ["ALL", "USA", "ISRAEL", "UK", "EU", "RUSSIA", "CHINA", "SAUDI", "INDIA"];

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6 space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-6 gap-3">
        {METRIC_CARDS.map(c => <StatCard key={c.label} {...c} />)}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 border border-border rounded-lg bg-card">
          <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-border">
            <div>
              <div className="text-xs font-semibold">Portfolio Performance Index</div>
              <div className="text-[10px] text-muted-foreground">Indexed to 100 · Jan 2024 – Present</div>
            </div>
            <div className="flex gap-1">
              {(["performance", "sector", "volume"] as const).map(v => (
                <button key={v} onClick={() => setChartView(v)}
                  className={cn("px-2 py-1 rounded text-[10px] capitalize transition-colors", chartView === v ? "bg-foreground text-background" : "text-muted-foreground hover:bg-accent")}>
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 h-52">
            {chartView === "performance" && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={plChartData}>
                  <defs>
                    <linearGradient id="pelosi" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.65_0.22_27)" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="oklch(0.65_0.22_27)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="netanyahu" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.62_0.19_145)" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="oklch(0.62_0.19_145)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91_0_0_/_20%)" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 9, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 9, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} tickFormatter={v => `${v}`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="pelosi" name="Pelosi" stroke="oklch(0.65_0.22_27)" fill="url(#pelosi)" strokeWidth={1.5} dot={false} />
                  <Area type="monotone" dataKey="netanyahu" name="Netanyahu" stroke="oklch(0.62_0.19_145)" fill="url(#netanyahu)" strokeWidth={1.5} dot={false} />
                  <Line type="monotone" dataKey="tuberville" name="Tuberville" stroke="oklch(0.72_0.18_55)" strokeWidth={1.5} dot={false} />
                  <Line type="monotone" dataKey="mbs" name="MBS" stroke="oklch(0.556_0_0)" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
                  <Line type="monotone" dataKey="portfolio" name="My Portfolio" stroke="oklch(0.488_0.243_264)" strokeWidth={1.5} dot={false} strokeDasharray="2 2" />
                </AreaChart>
              </ResponsiveContainer>
            )}
            {chartView === "sector" && (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={sectorAllocationData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" nameKey="name">
                    {sectorAllocationData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip content={({ active, payload }) => active && payload?.length ? (
                    <div className="bg-popover border border-border rounded px-3 py-2 text-xs">
                      <div className="font-medium">{payload[0].name}</div>
                      <div className="text-muted-foreground">{payload[0].value}% allocation</div>
                    </div>
                  ) : null} />
                  <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
            {chartView === "volume" && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={volumeByRegionData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91_0_0_/_20%)" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 9, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1e6).toFixed(0)}M`} />
                  <YAxis dataKey="region" type="category" tick={{ fontSize: 9, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} width={50} />
                  <Tooltip content={({ active, payload }) => active && payload?.length ? (
                    <div className="bg-popover border border-border rounded px-3 py-2 text-xs">
                      <div className="font-medium">{payload[0]?.payload?.region}</div>
                      <div className="text-muted-foreground">${(Number(payload[0].value)/1e6).toFixed(1)}M volume · {payload[0]?.payload?.politicians} politicians</div>
                    </div>
                  ) : null} />
                  <Bar dataKey="volume" fill="oklch(0.62_0.19_145)" radius={[0, 2, 2, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Hot alerts */}
        <div className="border border-border rounded-lg bg-card">
          <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-border">
            <div className="flex items-center gap-2">
              <Flame className="w-3.5 h-3.5 text-loss" />
              <span className="text-xs font-semibold">Hot Radar</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-loss/10 text-loss font-medium">{hotAlerts.length}</span>
            </div>
            <Link href="/hot-radar" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-0.5">
              View all <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {hotAlerts.slice(0, 4).map(alert => (
              <Link key={alert.id} href="/hot-radar" className="block px-4 py-2.5 hover:bg-accent/30 transition-colors">
                <div className="flex items-start gap-2">
                  <span className={cn("shrink-0 text-[9px] font-semibold px-1.5 py-0.5 rounded-full mt-0.5",
                    alert.severity === "CRITICAL" ? "bg-loss/10 text-loss" :
                    alert.severity === "HIGH" ? "bg-warn/10 text-warn" : "bg-muted text-muted-foreground"
                  )}>{alert.severity}</span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium leading-tight line-clamp-2">{alert.title}</div>
                    <div className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1.5">
                      <span>{alert.ticker}</span>
                      <span>·</span>
                      <span>{alert.date}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="border border-border rounded-lg bg-card">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="flex items-center gap-3">
            <div>
              <div className="text-xs font-semibold">Global Political Intelligence</div>
              <div className="text-[10px] text-muted-foreground">{sorted.length} entities · Sorted by {sortField}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Region filter */}
            <div className="flex gap-0.5">
              {REGIONS.slice(0,5).map(r => (
                <button key={r} onClick={() => setFilterRegion(r)}
                  className={cn("px-2 py-1 rounded text-[10px] transition-colors", filterRegion === r ? "bg-foreground text-background" : "text-muted-foreground hover:bg-accent")}>
                  {r}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-border text-[10px] text-muted-foreground hover:bg-accent transition-colors">
              <Filter className="w-3 h-3" />Filters
            </button>
            <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-border text-[10px] text-muted-foreground hover:bg-accent transition-colors">
              <Download className="w-3 h-3" />Export
            </button>
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider w-8">#</th>
              <th className="text-left px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Person</th>
              <th className="text-left px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Country / Role</th>
              <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                <button onClick={() => toggleSort("portfolioROI")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                  ROI <ArrowUpDown className="w-2.5 h-2.5" />
                </button>
              </th>
              <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                <button onClick={() => toggleSort("netWorth")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                  Net Worth <ArrowUpDown className="w-2.5 h-2.5" />
                </button>
              </th>
              <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                <button onClick={() => toggleSort("totalTraded")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                  Total Traded <ArrowUpDown className="w-2.5 h-2.5" />
                </button>
              </th>
              <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                <button onClick={() => toggleSort("winRate")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                  Win Rate <ArrowUpDown className="w-2.5 h-2.5" />
                </button>
              </th>
              <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Last Activity</th>
              <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Top Holding</th>
              <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sorted.map((p, i) => {
              const topTrade = p.trades[0];
              return (
                <tr key={p.id} className="table-row-hover transition-colors">
                  <td className="px-4 py-3 text-[10px] text-muted-foreground">{i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="relative">
                        <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center text-[11px] font-bold">{p.avatar.slice(0,2)}</div>
                        {p.trending && (
                          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-loss border-2 border-background" />
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-medium flex items-center gap-1.5">
                          {p.name}
                          {p.trending && <Flame className="w-3 h-3 text-loss" />}
                        </div>
                        <div className="text-[10px] text-muted-foreground">{p.party}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm">{p.flag}</span>
                      <div>
                        <div className="text-xs text-muted-foreground">{p.country}</div>
                        <div className="text-[10px] text-muted-foreground/70 max-w-[140px] truncate">{p.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("text-xs font-semibold tabular-nums", p.portfolioROI >= 0 ? "text-profit" : "text-loss")}>
                      {p.portfolioROI > 0 ? "+" : ""}{p.portfolioROI > 0 ? p.portfolioROI.toFixed(1) : "N/A"}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs tabular-nums text-muted-foreground">
                    {formatCurrency(p.netWorth, true)}
                  </td>
                  <td className="px-4 py-3 text-xs tabular-nums text-muted-foreground">
                    {p.totalTraded > 0 ? formatCurrency(p.totalTraded, true) : <span className="text-muted-foreground/50">Hidden</span>}
                  </td>
                  <td className="px-4 py-3">
                    {p.winRate > 0 ? (
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-1 bg-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-profit rounded-full" style={{ width: `${p.winRate}%` }} />
                        </div>
                        <span className="text-[10px] tabular-nums text-muted-foreground">{p.winRate}%</span>
                      </div>
                    ) : <span className="text-[10px] text-muted-foreground/50">N/A</span>}
                  </td>
                  <td className="px-4 py-3 text-[10px] text-muted-foreground tabular-nums">{p.lastActivity}</td>
                  <td className="px-4 py-3">
                    {topTrade ? (
                      <div className="flex items-center gap-1.5">
                        <span className={cn("text-[9px] font-semibold px-1 py-0.5 rounded",
                          topTrade.type === "BUY" || topTrade.type === "OPTION_CALL" ? "bg-profit/10 text-profit" : "bg-loss/10 text-loss"
                        )}>{topTrade.type}</span>
                        <span className="text-[10px] font-medium">{topTrade.ticker}</span>
                        <span className={cn("text-[10px] tabular-nums", topTrade.profitPct >= 0 ? "text-profit" : "text-loss")}>
                          {topTrade.profitPct >= 0 ? "+" : ""}{topTrade.profitPct.toFixed(1)}%
                        </span>
                      </div>
                    ) : <span className="text-[10px] text-muted-foreground/50">No data</span>}
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/portfolios/${p.id}`} className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors">
                      <Eye className="w-3 h-3" />View
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Bottom row: Recent top trades */}
      <div className="grid grid-cols-2 gap-4">
        <div className="border border-border rounded-lg bg-card">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-profit" />
              <span className="text-xs font-semibold">Best Performing Trades</span>
            </div>
          </div>
          <div className="divide-y divide-border">
            {politicians.flatMap(p => p.trades.map(t => ({ ...t, politician: p.name, flag: p.flag }))).filter(t => t.profitPct > 0).sort((a, b) => b.profitPct - a.profitPct).slice(0, 6).map(t => (
              <div key={t.id} className="flex items-center gap-3 px-4 py-2.5">
                <span className="text-sm">{t.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium">{t.politician} <span className="text-muted-foreground font-normal">— {t.ticker}</span></div>
                  <div className="text-[10px] text-muted-foreground">{formatCurrency(t.amount, true)} · {t.type} · {t.date}</div>
                </div>
                <span className="text-xs font-semibold text-profit tabular-nums">+{t.profitPct.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-border rounded-lg bg-card">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-3.5 h-3.5 text-loss" />
              <span className="text-xs font-semibold">Worst Performing Trades</span>
            </div>
          </div>
          <div className="divide-y divide-border">
            {politicians.flatMap(p => p.trades.map(t => ({ ...t, politician: p.name, flag: p.flag }))).sort((a, b) => a.profitPct - b.profitPct).slice(0, 6).map(t => (
              <div key={t.id} className="flex items-center gap-3 px-4 py-2.5">
                <span className="text-sm">{t.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium">{t.politician} <span className="text-muted-foreground font-normal">— {t.ticker}</span></div>
                  <div className="text-[10px] text-muted-foreground">{formatCurrency(t.amount, true)} · {t.type} · {t.date}</div>
                </div>
                <span className="text-xs font-semibold text-loss tabular-nums">{t.profitPct.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
