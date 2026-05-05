"use client";
import { useState } from "react";
import { LineChart, TrendingUp, TrendingDown, Plus, X, DollarSign, Target, BarChart2, AlertCircle } from "lucide-react";
import { paperPositions, plChartData, politicians, hotAlerts, formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

const STARTING_BALANCE = 100000;

export default function PaperTradingPage() {
  const [positions, setPositions] = useState(paperPositions);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTrade, setNewTrade] = useState({ ticker: "", company: "", shares: 0, entryPrice: 0, currentPrice: 0, note: "" });

  const totalValue = positions.reduce((sum, p) => sum + p.currentPrice * p.shares, 0);
  const totalCost = positions.reduce((sum, p) => sum + p.entryPrice * p.shares, 0);
  const totalPnL = totalValue - totalCost;
  const totalPnLPct = totalCost > 0 ? (totalPnL / totalCost) * 100 : 0;
  const cashBalance = STARTING_BALANCE - totalCost;

  const winners = positions.filter(p => p.pnlPct > 0);
  const losers = positions.filter(p => p.pnlPct < 0);

  const pieData = positions.map(p => ({
    name: p.ticker,
    value: p.currentPrice * p.shares,
  }));
  const PIE_COLORS = ["oklch(0.62_0.19_145)", "oklch(0.65_0.22_27)", "oklch(0.72_0.18_55)", "oklch(0.52_0_0)", "oklch(0.488_0.243_264)", "oklch(0.7_0.15_200)"];

  const removePosition = (id: string) => setPositions(prev => prev.filter(p => p.id !== id));

  const addPosition = () => {
    if (!newTrade.ticker || !newTrade.shares || !newTrade.entryPrice) return;
    const pnl = (newTrade.currentPrice - newTrade.entryPrice) * newTrade.shares;
    const pnlPct = newTrade.entryPrice > 0 ? ((newTrade.currentPrice - newTrade.entryPrice) / newTrade.entryPrice) * 100 : 0;
    setPositions(prev => [...prev, {
      id: `pp${Date.now()}`,
      ticker: newTrade.ticker,
      company: newTrade.company || newTrade.ticker,
      sector: "TECH",
      entryPrice: newTrade.entryPrice,
      currentPrice: newTrade.currentPrice || newTrade.entryPrice,
      shares: newTrade.shares,
      entryDate: new Date().toISOString().slice(0, 10),
      pnl,
      pnlPct,
      note: newTrade.note,
    }]);
    setNewTrade({ ticker: "", company: "", shares: 0, entryPrice: 0, currentPrice: 0, note: "" });
    setShowAddForm(false);
  };

  const suggestedTrades = politicians.flatMap(p => p.trades.slice(0, 1)).filter(t => t.profitPct > 20).slice(0, 4);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center">
            <LineChart className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">Paper Trading</h1>
            <p className="text-[10px] text-muted-foreground">Virtual portfolio · Mirror political signals · Track performance</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-1.5 px-3 py-2 bg-foreground text-background rounded-lg text-xs font-medium hover:opacity-80 transition-opacity"
        >
          <Plus className="w-3.5 h-3.5" />Add Position
        </button>
      </div>

      {/* Portfolio summary cards */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {[
          { label: "Portfolio Value", value: formatCurrency(totalValue, true), sub: "Current market value", color: "" },
          { label: "Cash Balance", value: formatCurrency(Math.max(cashBalance, 0), true), sub: `of ${formatCurrency(STARTING_BALANCE, true)} starting`, color: "" },
          { label: "Total P&L", value: `${totalPnL >= 0 ? "+" : ""}${formatCurrency(totalPnL, true)}`, sub: `${totalPnLPct >= 0 ? "+" : ""}${totalPnLPct.toFixed(2)}% return`, color: totalPnL >= 0 ? "text-profit" : "text-loss" },
          { label: "Open Positions", value: positions.length.toString(), sub: `${winners.length} winners · ${losers.length} losers`, color: "" },
          { label: "Win Rate", value: positions.length > 0 ? `${Math.round((winners.length / positions.length) * 100)}%` : "N/A", sub: `${winners.length}/${positions.length} profitable`, color: winners.length / positions.length > 0.6 ? "text-profit" : "text-warn" },
        ].map(s => (
          <div key={s.label} className="border border-border rounded-lg p-3.5 bg-card">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5">{s.label}</div>
            <div className={cn("text-xl font-semibold tabular-nums", s.color)}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Performance chart */}
        <div className="col-span-2 border border-border rounded-lg bg-card">
          <div className="px-4 py-3 border-b border-border">
            <div className="text-xs font-semibold">Portfolio Performance</div>
            <div className="text-[10px] text-muted-foreground">vs benchmark · Jan 2024 – Present</div>
          </div>
          <div className="p-4 h-44">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={plChartData}>
                <defs>
                  <linearGradient id="myport" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.488_0.243_264)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="oklch(0.488_0.243_264)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="bench" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.52_0_0)" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="oklch(0.52_0_0)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91_0_0_/_10%)" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 9, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 9, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ fontSize: 10, background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 6 }} />
                <Area type="monotone" dataKey="portfolio" name="My Portfolio" stroke="oklch(0.488_0.243_264)" fill="url(#myport)" strokeWidth={2} dot={false} />
                <Area type="monotone" dataKey="pelosi" name="Pelosi (mirror)" stroke="oklch(0.65_0.22_27)" fill="none" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Allocation */}
        <div className="border border-border rounded-lg bg-card">
          <div className="px-4 py-3 border-b border-border">
            <div className="text-xs font-semibold">Position Allocation</div>
          </div>
          <div className="p-4 h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value" nameKey="name">
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => [formatCurrency(v, true)]} contentStyle={{ fontSize: 10 }} />
                <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: '9px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Positions table */}
      <div className="border border-border rounded-lg bg-card mb-6">
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <div className="text-xs font-semibold">Open Positions</div>
          <div className="text-[10px] text-muted-foreground">{positions.length} positions · Paper money only</div>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {["Security", "Shares", "Entry", "Current", "Cost Basis", "Mkt Value", "P&L", "P&L %", "Date", "Note", ""].map(h => (
                <th key={h} className="text-left px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {positions.map(p => (
              <tr key={p.id} className="table-row-hover transition-colors">
                <td className="px-4 py-3">
                  <div className="text-xs font-semibold">{p.ticker}</div>
                  <div className="text-[10px] text-muted-foreground">{p.company}</div>
                </td>
                <td className="px-4 py-3 text-xs tabular-nums">{p.shares}</td>
                <td className="px-4 py-3 text-xs tabular-nums text-muted-foreground">${p.entryPrice.toLocaleString()}</td>
                <td className="px-4 py-3 text-xs tabular-nums">${p.currentPrice.toLocaleString()}</td>
                <td className="px-4 py-3 text-xs tabular-nums text-muted-foreground">{formatCurrency(p.entryPrice * p.shares, true)}</td>
                <td className="px-4 py-3 text-xs tabular-nums">{formatCurrency(p.currentPrice * p.shares, true)}</td>
                <td className="px-4 py-3">
                  <span className={cn("text-xs font-semibold tabular-nums", p.pnl >= 0 ? "text-profit" : "text-loss")}>
                    {p.pnl >= 0 ? "+" : ""}{formatCurrency(p.pnl, true)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    {p.pnlPct >= 0 ? <TrendingUp className="w-3 h-3 text-profit" /> : <TrendingDown className="w-3 h-3 text-loss" />}
                    <span className={cn("text-xs font-semibold tabular-nums", p.pnlPct >= 0 ? "text-profit" : "text-loss")}>
                      {p.pnlPct >= 0 ? "+" : ""}{p.pnlPct.toFixed(1)}%
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-[10px] text-muted-foreground">{p.entryDate}</td>
                <td className="px-4 py-3 text-[10px] text-muted-foreground italic">{p.note || "—"}</td>
                <td className="px-4 py-3">
                  <button onClick={() => removePosition(p.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Suggested trades from political signals */}
      <div className="border border-border rounded-lg bg-card">
        <div className="px-4 py-3 border-b border-border flex items-center gap-2">
          <Target className="w-3.5 h-3.5 text-profit" />
          <span className="text-xs font-semibold">Signal-Based Trade Ideas</span>
          <span className="text-[10px] text-muted-foreground ml-1">— Based on recent political disclosures · NOT investment advice</span>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-4 gap-3">
            {suggestedTrades.map(trade => {
              const pol = politicians.find(p => p.trades.some(t => t.id === trade.id));
              return (
                <div key={trade.id} className="border border-border rounded-lg p-3 hover:border-foreground/20 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold">{trade.ticker}</span>
                    <span className={cn("text-[9px] px-1.5 py-0.5 rounded font-semibold",
                      trade.type === "BUY" || trade.type === "OPTION_CALL" ? "bg-profit/10 text-profit" : "bg-loss/10 text-loss"
                    )}>{trade.type}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground mb-1">{trade.company}</div>
                  <div className="text-[10px] text-muted-foreground mb-2">
                    {pol?.flag} {pol?.name} · {trade.date}
                  </div>
                  <div className={cn("text-sm font-semibold tabular-nums", trade.profitPct >= 0 ? "text-profit" : "text-loss")}>
                    {trade.profitPct >= 0 ? "+" : ""}{trade.profitPct.toFixed(1)}%
                  </div>
                  <div className="text-[9px] text-muted-foreground mt-0.5">since disclosure</div>
                  <button
                    onClick={() => setNewTrade({ ticker: trade.ticker, company: trade.company, shares: 10, entryPrice: trade.currentPrice, currentPrice: trade.currentPrice, note: `Signal: ${pol?.name}` })}
                    className="mt-2 w-full text-[9px] py-1 rounded border border-border text-muted-foreground hover:bg-accent transition-colors"
                  >
                    + Mirror trade
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex items-start gap-2 p-2.5 bg-warn/5 border border-warn/20 rounded-lg">
            <AlertCircle className="w-3.5 h-3.5 text-warn shrink-0 mt-0.5" />
            <p className="text-[10px] text-muted-foreground">
              <strong className="text-foreground">This is paper trading only.</strong> These are educational signals from public disclosures, subject to 45-day STOCK Act delays. By the time disclosures are public, price moves have largely already occurred. Mirroring political trades involves risk and may not be legal in all jurisdictions. Not investment advice.
            </p>
          </div>
        </div>
      </div>

      {/* Add position modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-popover border border-border rounded-xl p-6 w-96 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-semibold">Add Position</div>
              <button onClick={() => setShowAddForm(false)}><X className="w-4 h-4 text-muted-foreground" /></button>
            </div>
            <div className="space-y-3">
              {[
                { label: "Ticker Symbol", key: "ticker", type: "text", placeholder: "NVDA" },
                { label: "Company Name", key: "company", type: "text", placeholder: "NVIDIA Corp" },
                { label: "Shares", key: "shares", type: "number", placeholder: "100" },
                { label: "Entry Price ($)", key: "entryPrice", type: "number", placeholder: "485.00" },
                { label: "Current Price ($)", key: "currentPrice", type: "number", placeholder: "890.00" },
                { label: "Note", key: "note", type: "text", placeholder: "Following Pelosi signal..." },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">{f.label}</label>
                  <input
                    type={f.type}
                    value={(newTrade as any)[f.key] || ""}
                    onChange={e => setNewTrade(prev => ({ ...prev, [f.key]: f.type === "number" ? Number(e.target.value) : e.target.value }))}
                    placeholder={f.placeholder}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs outline-none focus:border-foreground/30"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowAddForm(false)} className="flex-1 py-2 border border-border rounded-lg text-xs text-muted-foreground hover:bg-accent transition-colors">Cancel</button>
              <button onClick={addPosition} className="flex-1 py-2 bg-foreground text-background rounded-lg text-xs font-medium hover:opacity-90 transition-opacity">Add Position</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
