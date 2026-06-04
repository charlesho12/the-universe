import UniverseShell from "@/components/layout/UniverseShell";
import ScanLine from "@/components/ui/ScanLine";
import AgentPanel from "@/components/finance/AgentPanel";
import ActivityPanel from "@/components/finance/ActivityPanel";
import PortfolioPanel from "@/components/finance/PortfolioPanel";
import QuantResearchPanel from "@/components/finance/QuantResearchPanel";
import StrategyPanel from "@/components/finance/StrategyPanel";
import LogsPanel from "@/components/finance/LogsPanel";
import DataStreamPanel from "@/components/finance/DataStreamPanel";
import SystemStatusPanel from "@/components/finance/SystemStatusPanel";
import { getSpace } from "@/lib/spaces";
import { DollarSign, ShieldAlert } from "lucide-react";
import { notFound } from "next/navigation";

export default function FinanceSpace() {
  const space = getSpace("finance");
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
                <DollarSign size={12} className="text-universe-amber" />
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

        {/* Panels grid — Bloomberg-style dense layout */}
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-4">

          {/* Row 1 — 4 columns */}
          <AgentPanel />
          <ActivityPanel />
          <QuantResearchPanel />
          <SystemStatusPanel />

          {/* Row 2 — spans */}
          <div className="xl:col-span-2">
            <PortfolioPanel />
          </div>
          <div className="xl:col-span-2">
            <StrategyPanel />
          </div>

          {/* Row 3 — wide panels */}
          <div className="md:col-span-2 xl:col-span-3">
            <LogsPanel />
          </div>
          <div className="md:col-span-2 xl:col-span-1">
            <DataStreamPanel />
          </div>

        </div>

        {/* Footer note */}
        <div className="mt-4 border-t border-universe-border/30 pt-3">
          <p className="text-[9px] text-universe-muted/30 tracking-widest">
            FINANCE SPACE v0.1.0 · NO AGENTS DEPLOYED · ALL SYSTEMS NOMINAL
          </p>
        </div>

      </div>
    </UniverseShell>
  );
}
