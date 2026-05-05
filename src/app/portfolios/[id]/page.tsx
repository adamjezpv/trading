"use client";
import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, TrendingUp, TrendingDown, ExternalLink, Calendar, DollarSign, BarChart2, Shield, AlertTriangle } from "lucide-react";
import { politicians, hotAlerts, formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from "recharts";

export default function PoliticianPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const politician = politicians.find(p => p.id === id);
  if (!politician) notFound();

  const relatedAlerts = hotAlerts.filter(a => a.politicianId === id);

  const tradeChartData = politician.trades.map(t => ({
    date: t.date,
    ticker: t.ticker,
    entry: t.priceAtTrade,
    current: t.currentPrice,
    profit: t.profitPct,
    amount: t.amount,
  }));

  const cumulativePnL = politician.trades.reduce((acc, t) => acc + t.profitAbs, 0);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6">
      {/* Back */}
      <Link href="/portfolios" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-5">
        <ArrowLeft className="w-3.5 h-3.5" />Back to Portfolios
      </Link>

      {/* Hero */}
      <div className="border border-border rounded-xl bg-card p-6 mb-6">
        <div className="flex items-start gap-5">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-secondary border-2 border-border flex items-center justify-center text-xl font-bold">
              {politician.avatar.slice(0,2)}
            </div>
            {politician.trending && (
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-loss border-2 border-background" />
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl font-semibold">{politician.name}</h1>
                  <span className="text-xl">{politician.flag}</span>
                  {politician.trending && (
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-loss/10 text-loss font-semibold">🔥 TRENDING</span>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">{politician.role}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{politician.party} · {politician.country}</div>
              </div>

              <div className="text-right">
                <div className={cn("text-3xl font-semibold tabular-nums", politician.portfolioROI > 0 ? "text-profit" : politician.portfolioROI < 0 ? "text-loss" : "text-muted-foreground")}>
                  {politician.portfolioROI > 0 ? "+" : ""}{politician.portfolioROI > 0 ? `${politician.portfolioROI}%` : "N/A"}
                </div>
                <div className="text-xs text-muted-foreground">Portfolio ROI</div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mt-3 max-w-2xl leading-relaxed">{politician.bio}</p>

            <div className="flex flex-wrap gap-2 mt-3">
              {politician.committees.map(c => (
                <span key={c} className="text-[10px] px-2 py-0.5 rounded-full border border-border text-muted-foreground flex items-center gap-1">
                  <Shield className="w-2.5 h-2.5" />{c}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-5 gap-3 mt-5 pt-5 border-t border-border">
          {[
            { label: "Net Worth", value: formatCurrency(politician.netWorth, true), color: "" },
            { label: "Total Disclosed", value: politician.totalTraded > 0 ? formatCurrency(politician.totalTraded, true) : "Undisclosed", color: "" },
            { label: "Win Rate", value: politician.winRate > 0 ? `${politician.winRate}%` : "N/A", color: politician.winRate > 65 ? "text-profit" : politician.winRate > 0 ? "text-warn" : "" },
            { label: "Cumulative P&L", value: cumulativePnL >= 0 ? formatCurrency(cumulativePnL, true) : `-${formatCurrency(Math.abs(cumulativePnL), true)}`, color: cumulativePnL >= 0 ? "text-profit" : "text-loss" },
            { label: "Last Activity", value: politician.lastActivity, color: "" },
          ].map(s => (
            <div key={s.label} className="bg-secondary/50 rounded-lg p-3">
              <div className="text-[9px] uppercase tracking-wider text-muted-foreground mb-1">{s.label}</div>
              <div className={cn("text-sm font-semibold tabular-nums", s.color)}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      {politician.hotAlert && (
        <div className="border border-loss/30 rounded-lg bg-loss/5 p-4 mb-6">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-loss shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold text-loss mb-1">Active Hot Alert</div>
              <p className="text-xs text-muted-foreground">{politician.hotAlert}</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        {/* Trade history */}
        <div className="col-span-2 border border-border rounded-lg bg-card">
          <div className="px-4 py-3 border-b border-border">
            <div className="text-xs font-semibold">Disclosed Trade History</div>
            <div className="text-[10px] text-muted-foreground">All figures from STOCK Act / local disclosure filings</div>
          </div>

          {politician.trades.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Shield className="w-8 h-8 mb-3 opacity-30" />
              <div className="text-sm">No public disclosures available</div>
              <div className="text-xs mt-1">Assets may be held via blind trust or foreign jurisdiction</div>
            </div>
          ) : (
            <>
              {/* Mini chart */}
              <div className="p-4 pb-2">
                <div className="h-28">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={tradeChartData}>
                      <defs>
                        <linearGradient id="profit" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="oklch(0.62_0.19_145)" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="oklch(0.62_0.19_145)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91_0_0_/_10%)" vertical={false} />
                      <XAxis dataKey="ticker" tick={{ fontSize: 8, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} />
                      <YAxis tick={{ fontSize: 8, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} tickFormatter={v => `${v > 0 ? "+" : ""}${v}%`} />
                      <ReferenceLine y={0} stroke="oklch(0.52_0_0)" strokeDasharray="3 3" />
                      <Tooltip contentStyle={{ fontSize: 10, background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 6 }} formatter={(v: any) => [`${v > 0 ? "+" : ""}${v}%`, "P&L"]} />
                      <Area type="monotone" dataKey="profit" stroke="oklch(0.62_0.19_145)" fill="url(#profit)" strokeWidth={1.5} dot={{ r: 3, fill: "oklch(0.62_0.19_145)" }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <table className="w-full">
                <thead>
                  <tr className="border-y border-border">
                    <th className="text-left px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Security</th>
                    <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Type</th>
                    <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                    <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Entry</th>
                    <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Current</th>
                    <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">P&L</th>
                    <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                    <th className="px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Filed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {politician.trades.map(trade => (
                    <tr key={trade.id} className="table-row-hover transition-colors">
                      <td className="px-4 py-3">
                        <div className="text-xs font-semibold">{trade.ticker}</div>
                        <div className="text-[10px] text-muted-foreground">{trade.company}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn("text-[9px] font-semibold px-1.5 py-0.5 rounded",
                          trade.type === "BUY" || trade.type === "OPTION_CALL" ? "bg-profit/10 text-profit" : "bg-loss/10 text-loss"
                        )}>{trade.type}</span>
                      </td>
                      <td className="px-4 py-3 text-xs tabular-nums text-muted-foreground">{formatCurrency(trade.amount, true)}</td>
                      <td className="px-4 py-3 text-xs tabular-nums text-muted-foreground">${trade.priceAtTrade.toLocaleString()}</td>
                      <td className="px-4 py-3 text-xs tabular-nums">${trade.currentPrice.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <div className={cn("text-xs font-semibold tabular-nums", trade.profitPct >= 0 ? "text-profit" : "text-loss")}>
                          {trade.profitPct >= 0 ? "+" : ""}{trade.profitPct.toFixed(1)}%
                        </div>
                        <div className={cn("text-[10px] tabular-nums", trade.profitAbs >= 0 ? "text-profit" : "text-loss")}>
                          {trade.profitAbs >= 0 ? "+" : ""}{formatCurrency(trade.profitAbs, true)}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[10px] text-muted-foreground tabular-nums">{trade.date}</td>
                      <td className="px-4 py-3 text-[10px] text-muted-foreground tabular-nums">{trade.disclosureDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {relatedAlerts.length > 0 && (
            <div className="border border-loss/30 rounded-lg bg-card overflow-hidden">
              <div className="px-4 py-3 border-b border-border flex items-center gap-2 bg-loss/5">
                <AlertTriangle className="w-3.5 h-3.5 text-loss" />
                <span className="text-xs font-semibold">Hot Alerts</span>
              </div>
              <div className="divide-y divide-border">
                {relatedAlerts.map(a => (
                  <Link key={a.id} href="/hot-radar" className="block px-4 py-3 hover:bg-accent/30 transition-colors">
                    <div className="text-[11px] font-medium leading-tight mb-1">{a.title}</div>
                    <div className="text-[10px] text-muted-foreground">{a.date} · {formatCurrency(a.amount, true)}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Sector exposure */}
          <div className="border border-border rounded-lg bg-card p-4">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">Sector Exposure</div>
            {politician.trades.length === 0 ? (
              <p className="text-xs text-muted-foreground">No data available</p>
            ) : (
              <div className="space-y-2">
                {Object.entries(politician.trades.reduce((acc, t) => {
                  acc[t.sector] = (acc[t.sector] || 0) + t.amount;
                  return acc;
                }, {} as Record<string, number>)).sort((a, b) => b[1] - a[1]).map(([sector, amount]) => {
                  const total = politician.trades.reduce((s, t) => s + t.amount, 0);
                  const pct = total > 0 ? Math.round((amount / total) * 100) : 0;
                  return (
                    <div key={sector}>
                      <div className="flex items-center justify-between text-[10px] mb-0.5">
                        <span className="text-muted-foreground">{sector}</span>
                        <span className="font-medium">{pct}%</span>
                      </div>
                      <div className="h-1 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-foreground rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Data notice */}
          <div className="border border-border rounded-lg p-3 bg-muted/20">
            <div className="text-[9px] text-muted-foreground leading-relaxed">
              <strong className="text-foreground/60">Data Notice:</strong> Trade data sourced from STOCK Act / local financial disclosure laws. Disclosures can be delayed up to 45 days. For non-US entities, data represents estimates from public filings, press reports, and investigative journalism. Not investment advice.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
