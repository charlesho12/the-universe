import Panel from "@/components/ui/Panel";
import { Terminal } from "lucide-react";

const bootLines = [
  { ts: "00:00:00.000", level: "INFO",  msg: "Universe system initialized." },
  { ts: "00:00:00.001", level: "INFO",  msg: "Finance space registered." },
  { ts: "00:00:00.002", level: "INFO",  msg: "Agent registry: 0 entries." },
  { ts: "00:00:00.003", level: "WARN",  msg: "No agents deployed." },
  { ts: "00:00:00.004", level: "INFO",  msg: "Awaiting first deployment event." },
];

const levelColors: Record<string, string> = {
  INFO: "text-universe-cyan/70",
  WARN: "text-universe-amber/80",
  ERROR: "text-universe-red",
};

export default function LogsPanel() {
  return (
    <Panel
      title="LOGS"
      icon={Terminal}
      badge={{ variant: "ready", label: "SYSTEM READY" }}
      stagger={6}
      className="col-span-full md:col-span-2"
    >
      <div className="font-mono space-y-0.5">
        {bootLines.map((line, i) => (
          <div key={i} className="flex items-start gap-3 text-[10px]">
            <span className="tabular-nums text-universe-muted/40 shrink-0">{line.ts}</span>
            <span className={`shrink-0 w-10 ${levelColors[line.level] ?? "text-universe-muted"}`}>
              [{line.level}]
            </span>
            <span className="text-universe-muted/70">{line.msg}</span>
          </div>
        ))}
        {/* Blinking cursor */}
        <div className="flex items-center gap-3 text-[10px] pt-1">
          <span className="tabular-nums text-universe-muted/40">──:──:──.───</span>
          <span className="text-universe-amber/60 animate-pulse-dot">█</span>
        </div>
      </div>
    </Panel>
  );
}
