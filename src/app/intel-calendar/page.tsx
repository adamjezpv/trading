"use client";
import { useState } from "react";
import { CalendarDays, TrendingUp, TrendingDown, ChevronDown, ChevronUp, Globe2, Building2, Zap } from "lucide-react";
import { calendarEvents } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type CategoryFilter = "ALL" | "POLITICAL" | "ECONOMIC";
type StatusFilter = "ALL" | "UPCOMING" | "COMPLETED";

export default function IntelCalendarPage() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [expandedId, setExpandedId] = useState<string | null>("ce1");

  const filtered = calendarEvents.filter(e =>
    (categoryFilter === "ALL" || e.category === categoryFilter) &&
    (statusFilter === "ALL" || e.status === statusFilter)
  ).sort((a, b) => {
    if (a.status === "UPCOMING" && b.status !== "UPCOMING") return -1;
    if (b.status === "UPCOMING" && a.status !== "UPCOMING") return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const upcoming = filtered.filter(e => e.status === "UPCOMING");
  const completed = filtered.filter(e => e.status === "COMPLETED" || e.status === "ONGOING");

  const importanceColor = {
    CRITICAL: "text-loss bg-loss/10 border-loss/30",
    HIGH: "text-warn bg-warn/10 border-warn/30",
    MEDIUM: "text-muted-foreground bg-secondary",
    LOW: "text-muted-foreground/60 bg-muted/30",
  };

  const typeIcon: Record<string, React.ReactNode> = {
    SUMMIT: <Globe2 className="w-3.5 h-3.5" />,
    CENTRAL_BANK: <Building2 className="w-3.5 h-3.5" />,
    ELECTION: <Zap className="w-3.5 h-3.5" />,
    ECONOMIC: <TrendingUp className="w-3.5 h-3.5" />,
    GEOPOLITICAL: <Zap className="w-3.5 h-3.5" />,
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center">
            <CalendarDays className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">Intel Calendar</h1>
            <p className="text-[10px] text-muted-foreground">Political summits · Economic data · Market feedback</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-border p-0.5">
            {(["ALL", "POLITICAL", "ECONOMIC"] as const).map(f => (
              <button key={f} onClick={() => setCategoryFilter(f)}
                className={cn("px-3 py-1 rounded text-[10px] font-medium transition-colors capitalize",
                  categoryFilter === f ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                )}>
                {f}
              </button>
            ))}
          </div>
          <div className="flex rounded-lg border border-border p-0.5">
            {(["ALL", "UPCOMING", "COMPLETED"] as const).map(f => (
              <button key={f} onClick={() => setStatusFilter(f)}
                className={cn("px-3 py-1 rounded text-[10px] font-medium transition-colors capitalize",
                  statusFilter === f ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                )}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { label: "Upcoming Events", value: calendarEvents.filter(e => e.status === "UPCOMING").length.toString(), type: "neutral" as const },
          { label: "Critical Events", value: calendarEvents.filter(e => e.importance === "CRITICAL").length.toString(), type: "loss" as const },
          { label: "Avg S&P Impact", value: "+0.6%", type: "profit" as const },
          { label: "Next Event", value: "NATO · Feb 12", type: "neutral" as const },
        ].map(s => (
          <div key={s.label} className="border border-border rounded-lg p-3 bg-card">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">{s.label}</div>
            <div className={cn("text-xl font-semibold", s.type === "profit" && "text-profit", s.type === "loss" && "text-loss")}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Upcoming events */}
      {(statusFilter === "ALL" || statusFilter === "UPCOMING") && upcoming.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="live-pulse w-2 h-2 rounded-full bg-profit" />
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Upcoming Events</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {upcoming.map(event => (
              <div key={event.id} className="border border-border rounded-lg bg-card p-4 hover:border-foreground/20 transition-colors">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className={cn("text-[9px] font-semibold px-1.5 py-0.5 rounded border", importanceColor[event.importance])}>
                    {event.importance}
                  </span>
                  <span className="text-[10px] text-muted-foreground">{event.date}</span>
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-muted-foreground">{typeIcon[event.type] || <CalendarDays className="w-3.5 h-3.5" />}</span>
                  <div className="text-xs font-semibold">{event.title}</div>
                </div>
                {event.location && (
                  <div className="text-[10px] text-muted-foreground mb-2">📍 {event.location}</div>
                )}
                <p className="text-[10px] text-muted-foreground leading-relaxed">{event.description}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {event.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[8px] px-1.5 py-0.5 rounded-full border border-border text-muted-foreground">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed events with market feedback */}
      {(statusFilter === "ALL" || statusFilter === "COMPLETED") && completed.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Completed Events — Market Feedback</h2>
          </div>

          <div className="border border-border rounded-lg bg-card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th className="text-left px-4 py-2.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Event</th>
                  <th className="text-left px-4 py-2.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                  <th className="text-left px-4 py-2.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Type</th>
                  <th className="px-4 py-2.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">S&P 500</th>
                  <th className="px-4 py-2.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">NASDAQ</th>
                  <th className="px-4 py-2.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">DOW</th>
                  <th className="px-4 py-2.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">VIX</th>
                  <th className="text-left px-4 py-2.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Market Feedback</th>
                  <th className="px-4 py-2.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider w-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {completed.map(event => (
                  <>
                    <tr key={event.id} className="table-row-hover cursor-pointer" onClick={() => setExpandedId(expandedId === event.id ? null : event.id)}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className={cn("text-[9px] font-semibold px-1.5 py-0.5 rounded border shrink-0", importanceColor[event.importance])}>
                            {event.importance.slice(0, 4)}
                          </span>
                          <span className="text-xs font-medium">{event.title}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[10px] text-muted-foreground tabular-nums">{event.date}</td>
                      <td className="px-4 py-3">
                        <span className="text-[10px] text-muted-foreground">{event.type}</span>
                      </td>
                      {event.marketFeedback ? (
                        <>
                          <td className="px-4 py-3">
                            <span className={cn("text-xs font-semibold tabular-nums", event.marketFeedback.sp500 >= 0 ? "text-profit" : "text-loss")}>
                              {event.marketFeedback.sp500 >= 0 ? "+" : ""}{event.marketFeedback.sp500}%
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={cn("text-xs font-semibold tabular-nums", event.marketFeedback.nasdaq >= 0 ? "text-profit" : "text-loss")}>
                              {event.marketFeedback.nasdaq >= 0 ? "+" : ""}{event.marketFeedback.nasdaq}%
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={cn("text-xs font-semibold tabular-nums", event.marketFeedback.dow >= 0 ? "text-profit" : "text-loss")}>
                              {event.marketFeedback.dow >= 0 ? "+" : ""}{event.marketFeedback.dow}%
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={cn("text-xs font-semibold tabular-nums", event.marketFeedback.vix <= 0 ? "text-profit" : "text-loss")}>
                              {event.marketFeedback.vix >= 0 ? "+" : ""}{event.marketFeedback.vix}%
                            </span>
                          </td>
                          <td className="px-4 py-3 max-w-xs">
                            <div className="text-[10px] text-muted-foreground leading-tight line-clamp-2">{event.marketFeedback.summary}</div>
                          </td>
                        </>
                      ) : (
                        <td colSpan={5} className="px-4 py-3 text-[10px] text-muted-foreground">Market data unavailable</td>
                      )}
                      <td className="px-4 py-3 text-muted-foreground">
                        {expandedId === event.id ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </td>
                    </tr>

                    {expandedId === event.id && (
                      <tr key={`${event.id}-detail`}>
                        <td colSpan={9} className="px-4 py-4 bg-muted/20 border-b border-border">
                          <div className="grid grid-cols-3 gap-6">
                            <div>
                              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">Event Details</div>
                              <p className="text-xs text-muted-foreground leading-relaxed">{event.description}</p>
                              {event.participants && event.participants.length > 0 && (
                                <div className="mt-2">
                                  <div className="text-[9px] uppercase text-muted-foreground mb-1">Participants</div>
                                  <div className="flex flex-wrap gap-1">
                                    {event.participants.map(p => (
                                      <span key={p} className="text-[9px] px-1.5 py-0.5 rounded border border-border text-muted-foreground">{p}</span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                            {event.marketFeedback && (
                              <>
                                <div>
                                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">Winners</div>
                                  <p className="text-xs text-profit leading-relaxed">{event.marketFeedback.winner}</p>
                                </div>
                                <div>
                                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">Losers</div>
                                  <p className="text-xs text-loss leading-relaxed">{event.marketFeedback.loser}</p>
                                </div>
                              </>
                            )}
                          </div>
                          {event.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-3">
                              {event.tags.map(t => (
                                <span key={t} className="text-[9px] px-2 py-0.5 rounded-full border border-border text-muted-foreground">{t}</span>
                              ))}
                            </div>
                          )}
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
