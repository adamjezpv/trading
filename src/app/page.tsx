"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { TrendingUp, Eye, EyeOff, Loader2, Globe2, Shield, LineChart, Zap, ChevronRight, Lock } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

const FEATURES = [
  { icon: TrendingUp, title: "Real-Time Disclosures", desc: "Congressional trades surface within hours of STOCK Act filing." },
  { icon: Globe2, title: "Global Coverage", desc: "Track 50+ countries including SWFs, heads of state, and influencers." },
  { icon: Shield, title: "ICC-Grade Intelligence", desc: "Proxy data for sanctioned regimes via OCCRP & Bellingcat sources." },
  { icon: LineChart, title: "P&L Analytics", desc: "Exact return tracking from disclosure date to present." },
  { icon: Zap, title: "Hot Radar Alerts", desc: "Critical signals: mass buys before legislative events." },
  { icon: Lock, title: "AI Risk Advisor", desc: "Gemini-powered analysis with historical context and legal disclaimers." },
];

const STATS = [
  { label: "Politicians tracked", value: "2,847" },
  { label: "Countries covered", value: "52" },
  { label: "SWF assets monitored", value: "$6.4T" },
  { label: "Disclosures / month", value: "1,200+" },
];

export default function LandingPage() {
  const { user, isLoading, login, register } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoading && user) router.replace("/dashboard");
  }, [user, isLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const ok = mode === "login"
        ? await login(email, password)
        : await register(name, email, password);
      if (ok) router.replace("/dashboard");
      else setError("Invalid credentials.");
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-background">
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-foreground rounded flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-background" />
          </div>
          <span className="font-semibold tracking-tight">GovTrade<span className="text-muted-foreground font-normal"> Terminal</span></span>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="live-pulse w-1.5 h-1.5 rounded-full bg-profit" />
            Live data
          </span>
          <span>|</span>
          <span>v2.4.1</span>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Left: Hero */}
        <div className="flex-1 flex flex-col justify-center px-16 py-16 max-w-2xl">
          <div className="mb-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-semibold text-profit border border-profit/30 bg-profit/5 px-2.5 py-1 rounded-full">
              <span className="live-pulse w-1.5 h-1.5 rounded-full bg-profit" />
              Institutional Grade Intelligence
            </span>
          </div>

          <h1 className="text-5xl font-semibold tracking-tight leading-[1.1] text-foreground mb-4">
            Follow the<br />
            <span className="text-muted-foreground">smart money.</span><br />
            The political kind.
          </h1>

          <p className="text-muted-foreground text-base leading-relaxed mb-8 max-w-lg">
            Track every congressional trade disclosure, sovereign wealth fund move, and geopolitical market signal in one terminal. Know what the lawmakers buy before the news breaks.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {STATS.map(s => (
              <div key={s.label} className="border border-border rounded-lg p-3">
                <div className="text-xl font-semibold tabular-nums">{s.value}</div>
                <div className="text-[10px] text-muted-foreground mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-2 gap-3">
            {FEATURES.map(f => (
              <div key={f.title} className="flex items-start gap-2.5 p-3 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                <div className="w-7 h-7 rounded bg-secondary flex items-center justify-center shrink-0">
                  <f.icon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-xs font-medium">{f.title}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent signals teaser */}
          <div className="mt-8 p-3 bg-muted/30 border border-border rounded-lg">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">Recent Signals</div>
            <div className="space-y-1.5">
              {[
                { flag: "🇺🇸", name: "Nancy Pelosi", trade: "NVDA +$5.2M calls", result: "+83.5%", type: "profit" },
                { flag: "🇮🇱", name: "Netanyahu (proxy)", trade: "ESLT +$2.8M", result: "+34.2%", type: "profit" },
                { flag: "🇩🇪", name: "Friedrich Merz", trade: "RHM +€2.1M", result: "+28.0%", type: "profit" },
                { flag: "🇰🇷", name: "Yoon Suk-yeol", trade: "Samsung -$1.2M SELL", result: "KOSPI -8%", type: "loss" },
              ].map(item => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <span>{item.flag}</span>
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="text-muted-foreground mx-1">·</span>
                  <span className="text-muted-foreground">{item.trade}</span>
                  <span className="ml-auto font-medium tabular-nums" style={{ color: item.type === "profit" ? "var(--profit)" : "var(--loss)" }}>
                    {item.result}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Auth form */}
        <div className="w-[440px] shrink-0 border-l border-border flex items-center justify-center p-12">
          <div className="w-full">
            {/* Mode toggle */}
            <div className="flex rounded-lg border border-border p-0.5 mb-6">
              {(["login", "register"] as const).map(m => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setError(""); }}
                  className={cn(
                    "flex-1 py-2 text-xs font-medium rounded transition-colors",
                    mode === m ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {m === "login" ? "Sign In" : "Create Account"}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold">{mode === "login" ? "Welcome back" : "Start tracking"}</h2>
              <p className="text-xs text-muted-foreground mt-1">
                {mode === "login"
                  ? "Sign in to access your GovTrade Terminal."
                  : "Create your account to get full access."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === "register" && (
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                    placeholder="Alex Morgan"
                    className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-foreground/40 transition-colors placeholder:text-muted-foreground/50"
                  />
                </div>
              )}
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder="you@company.com"
                  className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-foreground/40 transition-colors placeholder:text-muted-foreground/50"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-background border border-border rounded-lg px-3 py-2.5 pr-10 text-sm outline-none focus:border-foreground/40 transition-colors placeholder:text-muted-foreground/50"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                    {showPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="text-xs text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2">{error}</div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-foreground text-background rounded-lg py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2 mt-2"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {mode === "login" ? "Sign In" : "Create Account"}
                {!submitting && <ChevronRight className="w-4 h-4" />}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-border">
              <div className="text-[10px] text-muted-foreground text-center mb-3">Quick demo access</div>
              <button
                onClick={() => { setEmail("demo@govtrade.io"); setPassword("demo1234"); }}
                className="w-full border border-border rounded-lg py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                Fill demo credentials
              </button>
            </div>

            <p className="text-[9px] text-muted-foreground text-center mt-4 leading-relaxed">
              By continuing, you agree to our Terms of Service and acknowledge that GovTrade Terminal provides informational data only — not investment advice. All data subject to STOCK Act disclosure delays.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
