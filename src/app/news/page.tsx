"use client";
import { useState } from "react";
import Link from "next/link";
import { Newspaper, TrendingUp, TrendingDown, Filter, Clock, ExternalLink, Search } from "lucide-react";
import { newsItems, politicians, formatCurrency } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const ALL_TAGS = Array.from(new Set(newsItems.flatMap(n => n.tags))).slice(0, 16);

export default function NewsPage() {
  const [selectedId, setSelectedId] = useState(newsItems[0].id);
  const [filterTag, setFilterTag] = useState("ALL");
  const [search, setSearch] = useState("");
  const [filterImpact, setFilterImpact] = useState<string>("ALL");

  const filtered = newsItems.filter(n => {
    const matchTag = filterTag === "ALL" || n.tags.includes(filterTag);
    const matchImpact = filterImpact === "ALL" || n.impact === filterImpact;
    const matchSearch = !search || n.title.toLowerCase().includes(search.toLowerCase()) || n.summary.toLowerCase().includes(search.toLowerCase());
    return matchTag && matchImpact && matchSearch;
  });

  const selected = newsItems.find(n => n.id === selectedId) || newsItems[0];
  const selectedPoliticians = selected.relatedPoliticians.map(id => politicians.find(p => p.id === id)).filter(Boolean);

  const marketData = selected.marketReaction ? [
    { index: "S&P 500", change: selected.marketReaction.sp500 },
    { index: "NASDAQ", change: selected.marketReaction.nasdaq },
    { index: "DOW", change: selected.marketReaction.dow },
  ] : [];

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center">
            <Newspaper className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">News & Market Impact</h1>
            <p className="text-[10px] text-muted-foreground">Political intelligence · Verified sources · Market reaction data</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search news..."
              className="w-48 bg-background border border-border rounded-lg pl-8 pr-3 py-1.5 text-xs outline-none focus:border-foreground/30"
            />
          </div>
          {(["ALL", "HIGH", "MEDIUM", "LOW"] as const).map(i => (
            <button key={i} onClick={() => setFilterImpact(i)}
              className={cn("px-2.5 py-1.5 rounded text-[10px] font-medium transition-colors",
                filterImpact === i ? "bg-foreground text-background" : "border border-border text-muted-foreground hover:bg-accent"
              )}>
              {i}
            </button>
          ))}
        </div>
      </div>

      {/* Tag filters */}
      <div className="flex items-center gap-1.5 flex-wrap mb-5">
        <button onClick={() => setFilterTag("ALL")}
          className={cn("px-2.5 py-1 rounded text-[10px] font-medium transition-colors",
            filterTag === "ALL" ? "bg-foreground text-background" : "border border-border text-muted-foreground hover:bg-accent"
          )}>All</button>
        {ALL_TAGS.map(tag => (
          <button key={tag} onClick={() => setFilterTag(tag)}
            className={cn("px-2.5 py-1 rounded text-[10px] transition-colors",
              filterTag === tag ? "bg-foreground text-background" : "border border-border text-muted-foreground hover:bg-accent"
            )}>
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-4">
        {/* News list */}
        <div className="col-span-2 space-y-2">
          {filtered.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "border rounded-lg p-3.5 cursor-pointer transition-all",
                selectedId === item.id ? "border-foreground/30 bg-secondary/50" : "border-border hover:bg-accent/30",
                item.impact === "HIGH" && "border-l-2 border-l-loss"
              )}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className={cn("text-[9px] font-semibold px-1.5 py-0.5 rounded",
                    item.impact === "HIGH" ? "bg-loss/10 text-loss" :
                    item.impact === "MEDIUM" ? "bg-warn/10 text-warn" : "bg-secondary text-muted-foreground"
                  )}>{item.impact}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">{item.category}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0 text-[10px] text-muted-foreground">
                  <Clock className="w-2.5 h-2.5" />{item.time}
                </div>
              </div>
              <div className="text-xs font-medium leading-tight mb-1">{item.title}</div>
              <div className="text-[10px] text-muted-foreground leading-relaxed line-clamp-2">{item.summary}</div>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] text-muted-foreground">{item.source}</span>
                  <span className="text-[9px] text-muted-foreground">·</span>
                  <span className="text-[9px] text-muted-foreground">{item.date}</span>
                </div>
                {item.marketReaction && (
                  <span className={cn("text-[9px] font-semibold tabular-nums", item.marketReaction.sp500 >= 0 ? "text-profit" : "text-loss")}>
                    S&P {item.marketReaction.sp500 >= 0 ? "+" : ""}{item.marketReaction.sp500}%
                  </span>
                )}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground text-xs">No news matching your filters</div>
          )}
        </div>

        {/* Detail */}
        <div className="col-span-3 space-y-4">
          <div className="border border-border rounded-lg bg-card p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={cn("text-[9px] font-semibold px-1.5 py-0.5 rounded",
                    selected.impact === "HIGH" ? "bg-loss/10 text-loss" : selected.impact === "MEDIUM" ? "bg-warn/10 text-warn" : "bg-secondary text-muted-foreground"
                  )}>{selected.impact} IMPACT</span>
                  <span className="text-[9px] text-muted-foreground">{selected.category}</span>
                  <span className="text-[9px] text-muted-foreground">·</span>
                  <span className="text-[9px] text-muted-foreground">{selected.source}</span>
                </div>
                <h2 className="text-sm font-semibold leading-tight">{selected.title}</h2>
                <div className="text-[10px] text-muted-foreground mt-1">{selected.date} at {selected.time}</div>
              </div>
              <button className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors shrink-0">
                <ExternalLink className="w-3 h-3" />Source
              </button>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{selected.summary}</p>

            <div className="flex flex-wrap gap-1.5 mt-3">
              {selected.relatedTickers.map(t => (
                <span key={t} className="text-[9px] px-2 py-0.5 rounded bg-secondary font-mono font-semibold text-foreground">{t}</span>
              ))}
              {selected.tags.map(tag => (
                <span key={tag} className="text-[9px] px-2 py-0.5 rounded-full border border-border text-muted-foreground">{tag}</span>
              ))}
            </div>
          </div>

          {/* Market reaction chart */}
          {selected.marketReaction && (
            <div className="border border-border rounded-lg bg-card p-4">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">Market Reaction</div>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={marketData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91_0_0_/_10%)" vertical={false} />
                    <XAxis dataKey="index" tick={{ fontSize: 9, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fontSize: 9, fill: "oklch(0.52_0_0)" }} tickLine={false} axisLine={false} tickFormatter={v => `${v > 0 ? "+" : ""}${v}%`} />
                    <Tooltip contentStyle={{ fontSize: 10, background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 6 }} formatter={(v: any) => [`${v > 0 ? "+" : ""}${v}%`]} />
                    <Bar dataKey="change" radius={[2, 2, 0, 0]}>
                      {marketData.map((entry, i) => (
                        <Cell key={i} fill={entry.change >= 0 ? "oklch(0.62_0.19_145)" : "oklch(0.65_0.22_27)"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {marketData.map(m => (
                  <div key={m.index} className="text-center">
                    <div className="text-[9px] text-muted-foreground">{m.index}</div>
                    <div className={cn("text-sm font-semibold tabular-nums", m.change >= 0 ? "text-profit" : "text-loss")}>
                      {m.change >= 0 ? "+" : ""}{m.change}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related politicians */}
          {selectedPoliticians.length > 0 && (
            <div className="border border-border rounded-lg bg-card p-4">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">Related Politicians</div>
              <div className="space-y-2">
                {selectedPoliticians.map(p => p && (
                  <Link key={p.id} href={`/portfolios/${p.id}`} className="flex items-center gap-2.5 p-2 rounded hover:bg-accent transition-colors">
                    <div className="w-7 h-7 rounded-full bg-secondary border border-border flex items-center justify-center text-[10px] font-bold">{p.avatar.slice(0,2)}</div>
                    <div className="flex-1">
                      <div className="text-xs font-medium">{p.name} {p.flag}</div>
                      <div className="text-[10px] text-muted-foreground">{p.role}</div>
                    </div>
                    <div className={cn("text-xs font-semibold tabular-nums", p.portfolioROI > 0 ? "text-profit" : "text-muted-foreground")}>
                      {p.portfolioROI > 0 ? `+${p.portfolioROI}%` : "N/A"}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
