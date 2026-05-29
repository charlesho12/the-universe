import Panel from "@/components/ui/Panel";
import type { LucideIcon } from "lucide-react";

interface CategoryPanelProps {
  category: string;
  icon: LucideIcon;
  agentName: string;
  stagger?: number;
}

const placeholderRows = [
  "Data stream inactive.",
  "No articles ingested.",
  "Awaiting deployment.",
];

export default function CategoryPanel({ category, icon, agentName, stagger }: CategoryPanelProps) {
  return (
    <Panel
      title={category}
      icon={icon}
      badge={{ variant: "inactive", label: "INACTIVE" }}
      stagger={stagger}
    >
      <div className="space-y-1.5">
        {placeholderRows.map((line, i) => (
          <div key={i} className="flex items-start gap-2 py-0.5">
            <span className="mt-0.5 text-[9px] text-universe-muted/30 shrink-0">──</span>
            <span className="text-[10px] text-universe-muted/50">{line}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-2 border-t border-universe-border/20 flex items-center justify-between">
        <span className="text-[9px] text-universe-muted/30 tracking-widest truncate">{agentName}</span>
        <span className="text-[9px] text-universe-muted/30 tracking-widest shrink-0 ml-2">NOT DEPLOYED</span>
      </div>
    </Panel>
  );
}
