import Panel from "@/components/ui/Panel";
import { BarChart2 } from "lucide-react";

const rows = [
  { label: "EQUITIES",    value: "—",      note: "UNLINKED" },
  { label: "DERIVATIVES", value: "—",      note: "UNLINKED" },
  { label: "CASH",        value: "—",      note: "UNLINKED" },
  { label: "NET EXPOSURE", value: "—",     note: "UNLINKED" },
];

export default function PortfolioPanel() {
  return (
    <Panel
      title="PORTFOLIO SYSTEMS"
      icon={BarChart2}
      badge={{ variant: "awaiting", label: "AWAITING DEPLOYMENT" }}
      stagger={3}
    >
      <div className="space-y-1.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between border-b border-universe-border/30 pb-1.5">
            <span className="text-[10px] tracking-widest text-universe-muted/60">{row.label}</span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-universe-muted/40 tabular-nums">{row.value}</span>
              <span className="text-[8px] tracking-wider text-universe-muted/30">{row.note}</span>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
