import Panel from "@/components/ui/Panel";
import { DollarSign } from "lucide-react";

const placeholderHeadlines = [
  { source: "MARKETS", headline: "Awaiting financial intelligence stream —", sentiment: "—", time: "──:──" },
  { source: "EQUITIES", headline: "No data ingested. Agent offline —", sentiment: "—", time: "──:──" },
  { source: "MACRO", headline: "Data stream inactive —", sentiment: "—", time: "──:──" },
  { source: "CREDIT", headline: "System ready. Awaiting deployment —", sentiment: "—", time: "──:──" },
  { source: "COMMODITIES", headline: "RSS ingestion pipeline not yet connected —", sentiment: "—", time: "──:──" },
  { source: "FX", headline: "Agent network offline —", sentiment: "—", time: "──:──" },
];

export default function FinanceCategoryPanel() {
  return (
    <Panel
      title="FINANCE"
      icon={DollarSign}
      badge={{ variant: "awaiting", label: "AWAITING DATA" }}
      stagger={2}
    >
      {/* Column headers */}
      <div className="mb-2 flex items-center gap-3 border-b border-universe-border/30 pb-1.5">
        <span className="text-[9px] tracking-widest text-universe-muted/40 w-20 shrink-0">SOURCE</span>
        <span className="text-[9px] tracking-widest text-universe-muted/40 flex-1">HEADLINE</span>
        <span className="text-[9px] tracking-widest text-universe-muted/40 w-16 text-right shrink-0">SENTIMENT</span>
        <span className="text-[9px] tracking-widest text-universe-muted/40 w-10 text-right shrink-0">TIME</span>
      </div>

      {/* Placeholder rows */}
      <div className="space-y-0.5">
        {placeholderHeadlines.map((row, i) => (
          <div key={i} className="flex items-center gap-3 py-1 border-b border-universe-border/20 last:border-0">
            <span className="text-[9px] tracking-widest text-universe-amber/40 w-20 shrink-0">{row.source}</span>
            <span className="text-[10px] text-universe-muted/40 flex-1 truncate">{row.headline}</span>
            <span className="text-[9px] text-universe-muted/30 tabular-nums w-16 text-right shrink-0">{row.sentiment}</span>
            <span className="text-[9px] text-universe-muted/30 tabular-nums w-10 text-right shrink-0">{row.time}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-2 pt-2 border-t border-universe-border/20 flex items-center justify-between">
        <span className="text-[9px] text-universe-muted/30 tracking-widest">FINANCE NEWS AGENT</span>
        <span className="text-[9px] text-universe-muted/30 tracking-widest">NOT DEPLOYED</span>
      </div>
    </Panel>
  );
}
