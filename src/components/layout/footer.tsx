import Link from "next/link";
import { TrendingUp, Shield, AlertTriangle } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-auto">
      <div className="max-w-screen-2xl mx-auto px-6 py-8">
        <div className="grid grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 bg-foreground rounded flex items-center justify-center">
                <TrendingUp className="w-3 h-3 text-background" />
              </div>
              <span className="font-semibold text-sm">GovTrade Terminal</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Institutional-grade political trade intelligence. Track congressional disclosures, sovereign fund movements, and geopolitical market signals.
            </p>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">Platform</div>
            <div className="space-y-1.5">
              {["Hot Radar", "Global Portfolios", "Intel Calendar", "News & Impact", "Paper Trading"].map(l => (
                <div key={l}><span className="text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors">{l}</span></div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">Data Sources</div>
            <div className="space-y-1.5 text-xs text-muted-foreground">
              <div>STOCK Act Disclosures (SEC EDGAR)</div>
              <div>House/Senate Financial Disclosures</div>
              <div>SWF Annual Reports</div>
              <div>OCCRP / Bellingcat (Proxy)</div>
              <div>Bloomberg Terminal API</div>
              <div>Refinitiv Eikon</div>
              <div>FactSet Ownership</div>
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-3">Legal</div>
            <div className="space-y-1.5 text-xs text-muted-foreground">
              <div className="cursor-pointer hover:text-foreground transition-colors">Terms of Service</div>
              <div className="cursor-pointer hover:text-foreground transition-colors">Privacy Policy</div>
              <div className="cursor-pointer hover:text-foreground transition-colors">Data Usage Agreement</div>
              <div className="cursor-pointer hover:text-foreground transition-colors">GDPR Compliance</div>
              <div className="cursor-pointer hover:text-foreground transition-colors">CCPA Disclosure</div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="border border-border rounded-lg p-4 bg-muted/30">
          <div className="flex items-start gap-3">
            <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
              <Shield className="w-4 h-4 text-muted-foreground" />
              <AlertTriangle className="w-3.5 h-3.5 text-warn" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Legal & Financial Disclaimer — Important Notice
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                <strong className="text-foreground/70">GovTrade Terminal is a data aggregation and informational platform only.</strong> All information presented,
                including but not limited to trade disclosures, portfolio compositions, political intelligence, and market analysis, is sourced from
                publicly available government filings, regulatory databases (SEC EDGAR, House/Senate Financial Disclosure databases), and third-party
                data providers. GovTrade Terminal, its operators, employees, and affiliated entities are <strong className="text-foreground/70">NOT registered investment advisors,
                broker-dealers, or financial planners.</strong>
              </p>
              <p className="text-[10px] text-muted-foreground leading-relaxed mt-1.5">
                <strong className="text-foreground/70">CRITICAL LIMITATIONS:</strong> (1) Congressional trade disclosures are subject to mandatory delays of up to
                45 days under the STOCK Act — by the time data appears on this platform, market conditions may have changed materially. (2) Data may
                contain errors, omissions, or inaccuracies inherent to source filings. GovTrade Terminal expressly disclaims all liability for errors,
                delays, or inaccuracies in underlying data. (3) Past returns of tracked individuals are not indicative of future results and may reflect
                coincidence, survivorship bias, or post-hoc selection. (4) Information about non-US political figures is sourced from public records,
                investigative journalism (OCCRP, Bellingcat), and proxy indicators — these may be estimates and are provided for educational purposes only.
              </p>
              <p className="text-[10px] text-muted-foreground leading-relaxed mt-1.5">
                <strong className="text-foreground/70">NOT INVESTMENT ADVICE:</strong> Nothing on this platform constitutes investment advice, a
                recommendation to buy or sell any security, or a solicitation of any investment. Investing involves risk, including the possible loss
                of principal. You should consult a qualified financial advisor before making any investment decision. Mimicking trades of political
                figures involves significant risks including legal liability under securities law.
              </p>
              <p className="text-[10px] text-muted-foreground leading-relaxed mt-1.5">
                All political analysis is protected speech under the First Amendment and equivalent international protections. Sovereign wealth fund
                data for jurisdictions with limited transparency (Russia, Iran, North Korea) is estimated from proxy indicators and published reports
                — actual holdings may differ substantially. Use of this platform constitutes acceptance of all terms.
                © {new Date().getFullYear()} GovTrade Terminal. All rights reserved.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <span className="text-[10px] text-muted-foreground">
            © {new Date().getFullYear()} GovTrade Terminal · All data for informational purposes only · Not investment advice
          </span>
          <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
            <span>v2.4.1</span>
            <span className="flex items-center gap-1">
              <span className="live-pulse w-1.5 h-1.5 rounded-full bg-profit" />
              All systems operational
            </span>
            <span>Last data sync: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
