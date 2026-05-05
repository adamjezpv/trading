"use client";
import { tickerItems } from "@/lib/mock-data";

const colorMap = {
  profit: "text-profit",
  loss: "text-loss",
  alert: "text-warn",
  neutral: "text-muted-foreground",
};

export function TickerBar() {
  const items = [...tickerItems, ...tickerItems];

  return (
    <div className="relative h-8 bg-background border-b border-border flex items-center overflow-hidden">
      <div className="flex-shrink-0 flex items-center gap-2 px-3 border-r border-border h-full bg-background z-10">
        <span className="live-pulse w-1.5 h-1.5 rounded-full bg-[oklch(0.65_0.22_27)]" />
        <span className="text-[10px] font-semibold tracking-widest uppercase text-muted-foreground">Live</span>
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="ticker-track flex gap-0 whitespace-nowrap">
          {items.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 px-5 text-xs">
              <span className={`font-semibold text-[10px] tracking-wider ${colorMap[item.type]}`}>
                {item.label}
              </span>
              <span className="text-muted-foreground/80">{item.text}</span>
              <span className="text-border mx-2">|</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
