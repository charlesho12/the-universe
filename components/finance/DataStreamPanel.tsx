import Panel from "@/components/ui/Panel";
import { Waves } from "lucide-react";

const streams = [
  { id: "WS-001", name: "MARKET TICK",    bandwidth: "—",   latency: "—" },
  { id: "WS-002", name: "ORDER BOOK",     bandwidth: "—",   latency: "—" },
  { id: "WS-003", name: "AGENT EVENTS",   bandwidth: "—",   latency: "—" },
  { id: "WS-004", name: "RISK SIGNALS",   bandwidth: "—",   latency: "—" },
];

export default function DataStreamPanel() {
  return (
    <Panel
      title="DATA STREAMS"
      icon={Waves}
      badge={{ variant: "inactive", label: "STREAM INACTIVE" }}
      stagger={7}
    >
      <div>
        <div className="mb-2 flex items-center gap-6 border-b border-universe-border/30 pb-1">
          <span className="text-[9px] tracking-widest text-universe-muted/40 w-16">STREAM</span>
          <span className="text-[9px] tracking-widest text-universe-muted/40 flex-1">NAME</span>
          <span className="text-[9px] tracking-widest text-universe-muted/40 w-10 text-right">BW</span>
          <span className="text-[9px] tracking-widest text-universe-muted/40 w-10 text-right">LAT</span>
        </div>
        {streams.map((s) => (
          <div key={s.id} className="flex items-center gap-6 py-1">
            <span className="text-[9px] text-universe-muted/40 w-16 tabular-nums">{s.id}</span>
            <span className="text-[10px] text-universe-muted/60 flex-1">{s.name}</span>
            <span className="text-[10px] text-universe-muted/40 tabular-nums w-10 text-right">{s.bandwidth}</span>
            <span className="text-[10px] text-universe-muted/40 tabular-nums w-10 text-right">{s.latency}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}
