import Panel from "@/components/ui/Panel";
import { Bot } from "lucide-react";
import { newsAgentDefinitions } from "@/lib/mockNewsAgents";

export default function NewsAgentPanel() {
  return (
    <Panel
      title="ACTIVE AGENTS"
      icon={Bot}
      badge={{ variant: "inactive", label: "NO AGENTS" }}
      stagger={1}
    >
      <div className="space-y-3">
        {/* Status message */}
        <div className="flex flex-col items-center justify-center gap-1 py-2">
          <Bot size={16} className="text-universe-border" />
          <p className="text-[10px] tracking-widest text-universe-muted/60">No active agents.</p>
          <p className="text-[9px] text-universe-muted/40">Awaiting deployment.</p>
        </div>

        {/* Future agent roster — scaffolded, all offline */}
        <div className="border-t border-universe-border/30 pt-2 space-y-1">
          <p className="text-[9px] tracking-[0.2em] text-universe-muted/40 mb-1.5">AGENT NETWORK OFFLINE</p>
          {newsAgentDefinitions.map((agent) => (
            <div key={agent.id} className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-universe-muted/25" />
                <span className="text-[9px] text-universe-muted/40 tracking-wide">{agent.name}</span>
              </div>
              <span className="text-[8px] tracking-widest text-universe-muted/30">OFFLINE</span>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
