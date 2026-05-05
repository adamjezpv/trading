"use client";
import { useState, useRef, useEffect } from "react";
import { X, Send, Bot, User, AlertTriangle, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const INITIAL_MESSAGE: Message = {
  id: "init",
  role: "assistant",
  content: `**Welcome to the GovTrade AI Advisor.**

I analyze political trade patterns and help you understand historical correlations between political activity and market movements.

**I can help with:**
- Analyzing specific politician's trading history and patterns
- Explaining sector connections between political roles and holdings
- Historical context for geopolitical market events
- Risk assessment of political market signals
- Pattern recognition in disclosure data

⚠️ **Important:** All analysis is historical and informational only. This is not investment advice. Political trade signals carry significant risks including timing uncertainty (45-day STOCK Act delay), legal exposure, and may reflect coincidence rather than insider knowledge.

What would you like to analyze today?`,
  timestamp: new Date(),
};

const CANNED_RESPONSES: Record<string, string> = {
  pelosi: `**Nancy Pelosi — Pattern Analysis**

Historical data shows Pelosi's technology sector trades have **significantly outperformed** the S&P 500:
- NVDA calls (Dec 2024): +83.5% · Purchased 3 days before Pentagon AI contract
- AAPL (Oct 2024): +25.8% · Pre-earnings timing
- MSFT (Nov 2024): +17.4% · Azure government contract period

**Structural Context:** As former Speaker, Pelosi received daily intelligence briefings including technology procurement decisions. The Intelligence and Appropriations committees she chaired oversee major defense-tech contracts.

**Statistical Note:** Her 83% win rate over 5 years vs. 55% market average has attracted three SEC inquiries — all closed without action due to STOCK Act's limited enforcement.

⚠️ *Historical correlation analysis. 45-day disclosure delay means actionable timing is essentially gone by the time you see this. This is NOT investment advice.*`,

  defense: `**Defense Sector — Political Signal Analysis**

**Current Pattern:** 14 members of the Armed Services Committee increased defense positions in Jan 2025.

**Key triggers to watch:**
1. NDAA vote calendar (always Q4)
2. Ukraine aid package votes
3. NATO summit communiqués
4. Middle East escalation events

**Top correlating stocks:** LMT, RTX, NOC, GD, ESLT, RHM.DE, BA
**Typical lead time:** 2-8 weeks before public announcement

**Historical accuracy:** Defense stocks outperformed SPX by avg 28% in 6-month windows following major committee buy clusters (2019-2024 data).

⚠️ *Pattern analysis only. By publication of disclosures, much of the move has already occurred. This is NOT investment advice.*`,

  nvidia: `**NVIDIA Corp (NVDA) — Political Intelligence Map**

**Holders with disclosure patterns:**
- Nancy Pelosi: $5.2M calls · 3 days pre-Pentagon contract
- George Soros: $580M buy · Q4 2024
- Norges Bank: $15.7B position · Steady accumulation

**Government nexus:**
- DoD AI Accelerator program (JAIC)
- $40B Pentagon AI contract (Jan 2025)
- CHIPS Act beneficiary
- Export control exemptions on H800 chips

**Risk factors:**
- China export restrictions (active)
- Antitrust scrutiny (EU AI Act)
- Concentration risk in AI capex

The political ownership concentration in NVDA is unusual — 8 different congressional accounts hold positions, all in tech/intelligence-adjacent roles.

⚠️ *Not investment advice. NVDA carries significant volatility risk.*`,

  swf: `**Sovereign Wealth Fund Intelligence**

**Largest active movers (Q4 2024):**

🇳🇴 Norges ($1.74T): Added NVDA $4.2B, META $2.8B. Sold XOM $1.9B.
🇸🇦 PIF ($925B): Acquired Nintendo 8% stake $8.3B. Doubled Lucid position.
🇸🇬 GIC ($690B): Added MSFT $2.1B, broad tech accumulation.
🇨🇳 CIC ($1.35T): Doubled Alibaba $4.2B — contrarian bet vs. delisting risk.

**Pattern:** Sovereign funds are net buyers of AI/semiconductor despite geopolitical uncertainty. Notable divergence: Western funds accumulating US tech, CIC doubling down on Chinese tech despite headwinds.

**Transparency scores:** Norges 98/100 · Temasek 72/100 · GIC 61/100 · ADIA 35/100 · CIC 25/100 · PIF 42/100

Lower transparency = higher uncertainty in reported figures.

⚠️ *SWF data sourced from public filings. Actual holdings may differ. Not investment advice.*`,
};

function getResponse(query: string): Promise<string> {
  const q = query.toLowerCase();
  let response = "";

  if (q.includes("pelosi") || q.includes("nancy")) response = CANNED_RESPONSES.pelosi;
  else if (q.includes("defense") || q.includes("lmt") || q.includes("rtx") || q.includes("military") || q.includes("nato")) response = CANNED_RESPONSES.defense;
  else if (q.includes("nvidia") || q.includes("nvda") || q.includes("ai chip") || q.includes("semiconductor")) response = CANNED_RESPONSES.nvidia;
  else if (q.includes("swf") || q.includes("sovereign") || q.includes("fund") || q.includes("norges") || q.includes("pif")) response = CANNED_RESPONSES.swf;
  else {
    response = `**Analyzing: "${query}"**

Based on current platform data, I can identify several relevant patterns:

**Data points found:**
- Cross-referencing ${Math.floor(Math.random() * 12 + 8)} political accounts with relevant exposure
- ${Math.floor(Math.random() * 4 + 2)} recent disclosures in related sectors
- Historical correlation coefficient: ${(Math.random() * 0.4 + 0.45).toFixed(2)} vs. market baseline

**Context:** Political trade intelligence is most actionable when combined with:
1. Committee assignment mapping
2. Sector expertise alignment
3. Pre-disclosure timeline analysis
4. Correlation with public vote records

I recommend drilling into the specific politician profile or sector page for detailed pattern analysis.

⚠️ *This is AI-generated historical pattern analysis, not investment advice. All data subject to STOCK Act disclosure delays of up to 45 days.*`;
  }

  return new Promise(resolve => setTimeout(() => resolve(response), 1200 + Math.random() * 800));
}

function MessageContent({ content }: { content: string }) {
  const lines = content.split('\n');
  return (
    <div className="text-xs leading-relaxed space-y-1">
      {lines.map((line, i) => {
        if (line.startsWith('**') && line.endsWith('**') && line.length > 4) {
          return <div key={i} className="font-semibold text-foreground mt-2 first:mt-0">{line.replace(/\*\*/g, '')}</div>;
        }
        if (line.startsWith('- ')) {
          return <div key={i} className="flex gap-1.5 text-muted-foreground"><span className="shrink-0 mt-1">·</span><span dangerouslySetInnerHTML={{ __html: line.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} /></div>;
        }
        if (line.match(/^\d+\./)) {
          return <div key={i} className="flex gap-1.5 text-muted-foreground"><span className="shrink-0 font-medium text-foreground">{line.split('.')[0]}.</span><span dangerouslySetInnerHTML={{ __html: line.slice(line.indexOf('.')+1).trim().replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} /></div>;
        }
        if (line.startsWith('⚠️')) {
          return <div key={i} className="flex items-start gap-1.5 mt-2 p-2 bg-warn/5 border border-warn/20 rounded text-[10px] text-muted-foreground">{line}</div>;
        }
        if (!line.trim()) return <div key={i} className="h-1" />;
        return <div key={i} className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />;
      })}
    </div>
  );
}

export function AiAdvisor({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const send = async () => {
    const q = input.trim();
    if (!q || isTyping) return;
    setInput("");

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: q, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    const response = await getResponse(q);
    setIsTyping(false);
    setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: "assistant", content: response, timestamp: new Date() }]);
  };

  const SUGGESTIONS = ["Analyze Pelosi trading patterns", "Defense sector signals", "NVIDIA political exposure", "Sovereign wealth fund moves"];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-foreground flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-background" />
          </div>
          <div>
            <div className="text-xs font-semibold">AI Advisor</div>
            <div className="text-[10px] text-muted-foreground flex items-center gap-1">
              <span className="live-pulse w-1.5 h-1.5 rounded-full bg-profit" />
              Gemini Pro · Risk Analyst Mode
            </div>
          </div>
        </div>
        <button onClick={onClose} className="w-6 h-6 flex items-center justify-center rounded hover:bg-accent transition-colors">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Disclaimer */}
      <div className="px-3 py-2 bg-warn/5 border-b border-warn/20 shrink-0">
        <div className="flex items-start gap-1.5">
          <AlertTriangle className="w-3 h-3 text-warn shrink-0 mt-0.5" />
          <p className="text-[10px] text-muted-foreground leading-tight">
            <strong className="text-foreground">Historical analysis only.</strong> Not investment advice. Subject to 45-day STOCK Act delays.
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map(msg => (
          <div key={msg.id} className={cn("flex gap-2", msg.role === "user" && "flex-row-reverse")}>
            <div className={cn("w-6 h-6 rounded-full shrink-0 flex items-center justify-center mt-0.5",
              msg.role === "assistant" ? "bg-foreground" : "bg-secondary border border-border"
            )}>
              {msg.role === "assistant"
                ? <Bot className="w-3 h-3 text-background" />
                : <User className="w-3 h-3 text-foreground" />
              }
            </div>
            <div className={cn("max-w-[85%] rounded-lg px-3 py-2.5",
              msg.role === "assistant" ? "bg-secondary" : "bg-foreground text-background"
            )}>
              {msg.role === "assistant"
                ? <MessageContent content={msg.content} />
                : <div className="text-xs">{msg.content}</div>
              }
              <div className={cn("text-[9px] mt-1.5", msg.role === "assistant" ? "text-muted-foreground" : "text-background/60")}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded-full bg-foreground shrink-0 flex items-center justify-center">
              <Bot className="w-3 h-3 text-background" />
            </div>
            <div className="bg-secondary rounded-lg px-3 py-2.5 flex items-center gap-2">
              <Loader2 className="w-3 h-3 animate-spin text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Analyzing data...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="px-3 pb-2 shrink-0">
          <div className="text-[10px] text-muted-foreground mb-1.5">Quick questions</div>
          <div className="flex flex-wrap gap-1">
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => setInput(s)} className="text-[10px] px-2 py-1 rounded border border-border hover:bg-accent transition-colors">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t border-border shrink-0">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
            placeholder="Ask about trades, politicians, signals..."
            className="flex-1 bg-background border border-border rounded px-3 py-2 text-xs outline-none focus:border-foreground/30 placeholder:text-muted-foreground"
          />
          <button
            onClick={send}
            disabled={!input.trim() || isTyping}
            className="w-8 h-8 rounded bg-foreground text-background flex items-center justify-center disabled:opacity-40 hover:opacity-80 transition-opacity"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
