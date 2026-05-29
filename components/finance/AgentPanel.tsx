import Panel from "@/components/ui/Panel";
import { Bot } from "lucide-react";

export default function AgentPanel() {
  return (
    <Panel
      title="ACTIVE AGENTS"
      icon={Bot}
      badge={{ variant: "inactive", label: "NO AGENTS" }}
      stagger={1}
    >
      <div className="flex h-24 flex-col items-center justify-center gap-2">
        <Bot size={20} className="text-universe-border" />
        <p className="text-[10px] tracking-widest text-universe-muted/60">
          No active agents.
        </p>
        <p className="text-[9px] text-universe-muted/40">
          Awaiting deployment.
        </p>
      </div>
    </Panel>
  );
}
