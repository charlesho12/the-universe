import UniverseShell from "@/components/layout/UniverseShell";
import ScanLine from "@/components/ui/ScanLine";
import NewsAgentPanel from "@/components/news/NewsAgentPanel";
import FinanceCategoryPanel from "@/components/news/FinanceCategoryPanel";
import CategoryPanel from "@/components/news/CategoryPanel";
import { getSpace } from "@/lib/spaces";
import { notFound } from "next/navigation";
import { ShieldAlert, Newspaper, Cpu, Building2, Landmark, MessageSquare, HeartPulse, Clapperboard } from "lucide-react";

export default function NewsSpace() {
  const space = getSpace("news");
  if (!space) notFound();

  return (
    <UniverseShell>
      <ScanLine />

      <div className="px-4 py-5 max-w-[1600px] mx-auto">

        {/* Space header */}
        <div className="mb-5 terminal-boot border-b border-universe-border/50 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Newspaper size={12} className="text-universe-amber" />
                <span className="text-[9px] tracking-[0.3em] text-universe-muted">
                  {space.codename} · {space.sector}
                </span>
              </div>
              <h1 className="text-xl font-bold tracking-[0.15em] text-universe-text glow-amber mb-1">
                {space.name.toUpperCase()} SPACE
              </h1>
              <p className="text-[11px] text-universe-muted/70 max-w-lg">
                {space.description}
              </p>
            </div>

            {/* Right cluster */}
            <div className="flex flex-col items-end gap-1.5 text-right shrink-0 ml-4">
              <div className="flex items-center gap-1.5">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-universe-amber animate-pulse-dot" />
                <span className="text-[9px] tracking-widest text-universe-amber">{space.status}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldAlert size={10} className="text-universe-muted/50" />
                <span className="text-[9px] tracking-widest text-universe-muted/50">
                  {space.classification}
                </span>
              </div>
              <span className="text-[9px] text-universe-muted/40">0 AGENTS ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Panels grid */}
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-4">

          {/* Row 1 — Active Agents (1-col) + Finance (3-col dominant) */}
          <div className="xl:col-span-1">
            <NewsAgentPanel />
          </div>
          <div className="xl:col-span-3">
            <FinanceCategoryPanel />
          </div>

          {/* Row 2 — Tech (2-col) + Politics (2-col) */}
          <div className="xl:col-span-2">
            <CategoryPanel
              category="TECH"
              icon={Cpu}
              agentName="Tech News Agent"
              stagger={3}
            />
          </div>
          <div className="xl:col-span-2">
            <CategoryPanel
              category="POLITICS"
              icon={Landmark}
              agentName="Political News Agent"
              stagger={4}
            />
          </div>

          {/* Row 3 — Industries, Opinion, Health, Entertainment (1-col each) */}
          <CategoryPanel
            category="INDUSTRIES"
            icon={Building2}
            agentName="Industry News Agent"
            stagger={5}
          />
          <CategoryPanel
            category="OPINION"
            icon={MessageSquare}
            agentName="Opinion Aggregation Agent"
            stagger={6}
          />
          <CategoryPanel
            category="HEALTH"
            icon={HeartPulse}
            agentName="Health News Agent"
            stagger={7}
          />
          <CategoryPanel
            category="ENTERTAINMENT"
            icon={Clapperboard}
            agentName="Entertainment News Agent"
            stagger={8}
          />

        </div>

        {/* Footer note */}
        <div className="mt-4 border-t border-universe-border/30 pt-3">
          <p className="text-[9px] text-universe-muted/30 tracking-widest">
            NEWS SPACE v0.1.0 · NO AGENTS DEPLOYED · 7 AGENTS PENDING · ALL SYSTEMS NOMINAL
          </p>
        </div>

      </div>
    </UniverseShell>
  );
}
