import Panel from "@/components/ui/Panel";
import { Server } from "lucide-react";
import { systemInfo } from "@/lib/systemStatus";

export default function SystemStatusPanel() {
  return (
    <Panel
      title="SYSTEM STATUS"
      icon={Server}
      badge={{ variant: "nominal", label: "NOMINAL" }}
      stagger={8}
    >
      <div className="space-y-1.5">
        {systemInfo.metrics.map((m) => (
          <div key={m.label} className="flex items-center justify-between">
            <span className="text-[10px] tracking-widest text-universe-muted/60">{m.label}</span>
            <div className="flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-universe-green/60" />
              <span className="text-[10px] tabular-nums text-universe-muted/70">{m.value}</span>
            </div>
          </div>
        ))}
        <div className="mt-2 border-t border-universe-border/30 pt-2 flex items-center justify-between">
          <span className="text-[9px] tracking-widest text-universe-muted/40">VERSION</span>
          <span className="text-[9px] tabular-nums text-universe-muted/50">{systemInfo.version}</span>
        </div>
      </div>
    </Panel>
  );
}
