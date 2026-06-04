"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Panel from "@/components/ui/Panel";
import { Microscope } from "lucide-react";
import type { ResearcherOutput, ResearchResult } from "@/app/api/researcher/route";
import { RESEARCHER_ROUTE } from "@/lib/spaces";

export default function QuantResearchPanel() {
  const [data, setData] = useState<ResearcherOutput | null>(null);

  useEffect(() => {
    fetch("/api/researcher")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  const hasData = !!data && data.results.length > 0;

  const bullish: ResearchResult[] = hasData
    ? data.results
        .filter((r) => r.classification?.toLowerCase() === "bullish")
        .sort((a, b) => (a.final_rank ?? 999) - (b.final_rank ?? 999))
        .slice(0, 5)
    : [];

  const neutral: ResearchResult[] = hasData
    ? data.results
        .filter((r) => r.classification?.toLowerCase() === "neutral")
        .sort((a, b) => (a.final_rank ?? 999) - (b.final_rank ?? 999))
        .slice(0, 5)
    : [];

  return (
    <Panel
      title="QUANTITATIVE RESEARCH"
      icon={Microscope}
      badge={
        hasData
          ? { variant: "ready", label: "ACTIVE" }
          : { variant: "inactive", label: "AWAITING DATA" }
      }
      stagger={3}
    >
      {!hasData ? (
        <div className="flex h-24 flex-col items-center justify-center gap-2">
          <Microscope size={20} className="text-universe-border" />
          <p className="text-[10px] tracking-widest text-universe-muted/60">
            No research data loaded.
          </p>
          <p className="text-[9px] text-universe-muted/40">
            Awaiting agent output.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {/* Bullish candidates */}
          {bullish.length > 0 && (
            <div className="space-y-0.5">
              {bullish.map((r) => (
                <div key={r.ticker} className="flex items-center justify-between py-0.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded border border-universe-green/30 bg-universe-green/10 px-1.5 py-0.5 text-[9px] tracking-widest text-universe-green">
                      BULL
                    </span>
                    <span className="text-[10px] tracking-wider text-universe-text">
                      {r.ticker}
                    </span>
                  </div>
                  <span className="text-[9px] tabular-nums text-universe-muted/60">
                    {r.final_rank != null ? `#${r.final_rank}` : "—"}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Neutral candidates */}
          {neutral.length > 0 && (
            <div className="space-y-0.5">
              {neutral.map((r) => (
                <div key={r.ticker} className="flex items-center justify-between py-0.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded border border-universe-amber/30 bg-universe-amber/10 px-1.5 py-0.5 text-[9px] tracking-widest text-universe-amber">
                      NEUT
                    </span>
                    <span className="text-[10px] tracking-wider text-universe-text">
                      {r.ticker}
                    </span>
                  </div>
                  <span className="text-[9px] tabular-nums text-universe-muted/60">
                    {r.final_rank != null ? `#${r.final_rank}` : "—"}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Metadata row */}
          <div className="border-t border-universe-border/30 pt-1.5">
            <p className="text-[9px] tracking-widest text-universe-muted/50">
              {data.metadata.bullish_count} BULLISH · {data.metadata.neutral_count} NEUTRAL · {data.metadata.avoid_count} AVOID
            </p>
          </div>

          {/* Last run */}
          {data.run_date && (
            <p className="text-[9px] text-universe-muted/40">
              RUN {data.run_date}
            </p>
          )}

          {/* Expand link */}
          <div className="pt-0.5">
            <Link
              href={RESEARCHER_ROUTE}
              className="text-[9px] tracking-widest text-universe-amber/70 transition-colors hover:text-universe-amber"
            >
              EXPAND →
            </Link>
          </div>
        </div>
      )}
    </Panel>
  );
}
