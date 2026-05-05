"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { TopNav } from "@/components/layout/top-nav";
import { TickerBar } from "@/components/layout/ticker-bar";
import { Footer } from "@/components/layout/footer";
import { AiAdvisor } from "@/components/ai-advisor/ai-advisor";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [aiOpen, setAiOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/");
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen">
        <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
      </div>
    );
  }
  if (!user) return null;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <TickerBar />
      <TopNav />
      <main className="flex-1 relative">
        {children}
      </main>
      <Footer />

      <div className={cn(
        "fixed right-0 top-0 h-full w-80 bg-popover border-l border-border shadow-2xl z-50 flex flex-col transition-transform duration-300",
        aiOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <AiAdvisor onClose={() => setAiOpen(false)} />
      </div>

      <button
        onClick={() => setAiOpen(!aiOpen)}
        className={cn(
          "fixed top-1/2 -translate-y-1/2 z-40 flex items-center gap-2 py-3 px-2 rounded-l-lg border border-r-0 border-border bg-popover shadow-lg transition-all",
          aiOpen ? "right-80" : "right-0"
        )}
        style={{ writingMode: "vertical-rl" }}
      >
        <Sparkles className="w-3.5 h-3.5" style={{ writingMode: "horizontal-tb" }} />
        <span className="text-[10px] font-medium tracking-wider">AI Advisor</span>
      </button>
    </div>
  );
}
