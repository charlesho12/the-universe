import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import type { Space } from "@/lib/spaces";

const statusColors: Record<string, string> = {
  ONLINE:       "text-universe-green bg-universe-green/10 border-universe-green/30",
  STANDBY:      "text-universe-amber bg-universe-amber/10 border-universe-amber/30",
  INITIALIZING: "text-universe-cyan  bg-universe-cyan/10  border-universe-cyan/30",
  OFFLINE:      "text-universe-muted bg-universe-muted/10 border-universe-muted/30",
};

const statusDots: Record<string, string> = {
  ONLINE:       "bg-universe-green",
  STANDBY:      "bg-universe-amber",
  INITIALIZING: "bg-universe-cyan",
  OFFLINE:      "bg-universe-muted",
};

export default function SpaceCard({ space }: { space: Space }) {
  return (
    <Link href={space.route} className="group block">
      <div
        className="
          relative overflow-hidden
          border border-universe-border bg-universe-panel
          p-5 transition-all duration-200
          hover:border-universe-amber/50 hover:bg-universe-navy
          hover:shadow-[0_0_20px_rgba(245,158,11,0.08)]
        "
      >
        {/* Corner accent */}
        <div className="absolute top-0 right-0 h-6 w-6 border-t border-r border-universe-amber/20 group-hover:border-universe-amber/50 transition-colors duration-200" />
        <div className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-universe-border/50 group-hover:border-universe-amber/30 transition-colors duration-200" />

        {/* Header row */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-[9px] tracking-[0.2em] text-universe-muted mb-1">
              {space.codename} · {space.sector}
            </p>
            <h2 className="text-base font-bold tracking-[0.12em] text-universe-text group-hover:text-universe-amber transition-colors duration-200">
              {space.name.toUpperCase()}
            </h2>
          </div>
          <ArrowRight
            size={14}
            className="text-universe-muted group-hover:text-universe-amber group-hover:translate-x-0.5 transition-all duration-200 mt-1 shrink-0"
          />
        </div>

        {/* Description */}
        <p className="text-[11px] leading-relaxed text-universe-muted mb-4">
          {space.description}
        </p>

        {/* Footer row */}
        <div className="flex items-center justify-between">
          <div className={`flex items-center gap-1.5 rounded border px-2 py-0.5 text-[9px] tracking-widest ${statusColors[space.status]}`}>
            <span className={`inline-block h-1.5 w-1.5 rounded-full animate-pulse-dot ${statusDots[space.status]}`} />
            {space.status}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] text-universe-muted">
              {space.agentCount === 0 ? "NO AGENTS" : `${space.agentCount} AGENTS`}
            </span>
            <div className="flex items-center gap-1 text-[9px] text-universe-muted/60">
              <Lock size={9} />
              <span>{space.classification}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
