import Panel from "@/components/ui/Panel";
import { Zap } from "lucide-react";

export default function StrategyPanel() {
  return (
    <Panel
      title="STRATEGY EXECUTION"
      icon={Zap}
      badge={{ variant: "awaiting", label: "AWAITING DEPLOYMENT" }}
      stagger={5}
    >
      <div className="flex h-24 flex-col items-center justify-center gap-2">
        <div className="border border-dashed border-universe-border/50 px-4 py-2 text-center">
          <p className="text-[10px] tracking-widest text-universe-muted/50">
            No strategies loaded.
          </p>
          <p className="mt-1 text-[9px] text-universe-muted/30">
            System ready.
          </p>
        </div>
      </div>
    </Panel>
  );
}
