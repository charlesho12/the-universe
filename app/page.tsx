import UniverseShell from "@/components/layout/UniverseShell";
import SpaceCard from "@/components/spaces/SpaceCard";
import { spaces } from "@/lib/spaces";
import { Globe, Layers } from "lucide-react";

export default function UniverseHome() {
  return (
    <UniverseShell>
      <div className="min-h-full px-6 py-8 max-w-5xl mx-auto">

        {/* Hero header */}
        <div className="mb-10 terminal-boot">
          <div className="flex items-center gap-2 mb-4">
            <Globe size={13} className="text-universe-amber" />
            <span className="text-[9px] tracking-[0.3em] text-universe-muted">
              OPERATIONAL COMMAND INFRASTRUCTURE
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-[0.15em] text-universe-text mb-2 glow-amber">
            THE UNIVERSE
          </h1>
          <p className="text-[11px] text-universe-muted leading-relaxed max-w-xl">
            A unified operating system for AI agents. Select a Space to enter its command center.
            Each Space is a domain of autonomous operations.
          </p>

          {/* Horizontal rule */}
          <div className="mt-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-universe-amber/40 to-transparent" />
            <span className="text-[9px] tracking-[0.25em] text-universe-amber/60">SPACES</span>
            <div className="h-px w-8 bg-universe-border" />
          </div>
        </div>

        {/* Space count */}
        <div className="flex items-center gap-2 mb-5">
          <Layers size={11} className="text-universe-muted" />
          <span className="text-[10px] tracking-widest text-universe-muted">
            {spaces.length} SPACE{spaces.length !== 1 ? "S" : ""} REGISTERED
          </span>
        </div>

        {/* Space grid */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {spaces.map((space, i) => (
            <div key={space.id} className={`panel-${Math.min(i + 1, 8)}`}>
              <SpaceCard space={space} />
            </div>
          ))}
        </div>

        {/* Future Spaces placeholder row */}
        <div className="mt-6 border border-dashed border-universe-border/40 p-5">
          <p className="text-[10px] tracking-widest text-universe-muted/40 text-center">
            ── ADDITIONAL SPACES PENDING DEPLOYMENT ──
          </p>
        </div>

        {/* System note */}
        <div className="mt-8 border-t border-universe-border/30 pt-4">
          <p className="text-[9px] text-universe-muted/40 tracking-widest">
            UNIVERSE v0.1.0-ALPHA · NO AGENTS ACTIVE · INFRASTRUCTURE READY
          </p>
        </div>

      </div>
    </UniverseShell>
  );
}
