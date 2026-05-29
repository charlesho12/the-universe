import Panel from "@/components/ui/Panel";
import { Activity } from "lucide-react";

export default function ActivityPanel() {
  return (
    <Panel
      title="AGENT ACTIVITY"
      icon={Activity}
      badge={{ variant: "inactive", label: "IDLE" }}
      stagger={2}
    >
      <div className="space-y-1.5">
        {["No events recorded.", "Stream inactive.", "Awaiting first agent heartbeat."].map(
          (line, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="mt-0.5 text-[9px] text-universe-muted/40 tabular-nums">
                ──
              </span>
              <span className="text-[10px] text-universe-muted/50">{line}</span>
            </div>
          )
        )}
      </div>
    </Panel>
  );
}
