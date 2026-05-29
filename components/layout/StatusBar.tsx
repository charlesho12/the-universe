import { systemInfo } from "@/lib/systemStatus";

export default function StatusBar() {
  return (
    <footer className="sticky bottom-0 z-50 border-t border-universe-border bg-universe-navy/95 backdrop-blur-sm">
      <div className="flex h-7 items-center gap-6 px-4 overflow-x-auto">
        {/* Build info */}
        <span className="text-[9px] tracking-widest text-universe-muted whitespace-nowrap">
          {systemInfo.buildId} · v{systemInfo.version}
        </span>

        <div className="h-3 w-px bg-universe-border shrink-0" />

        {/* Metrics */}
        <div className="flex items-center gap-4">
          {systemInfo.metrics.map((m) => (
            <div key={m.label} className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-[9px] tracking-widest text-universe-muted">{m.label}</span>
              <span className="text-[9px] tracking-widest text-universe-text">{m.value}</span>
            </div>
          ))}
        </div>

        <div className="ml-auto h-3 w-px bg-universe-border shrink-0" />

        {/* Health */}
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-universe-green animate-pulse-dot" />
          <span className="text-[9px] tracking-widest text-universe-green">
            {systemInfo.overallHealth}
          </span>
        </div>
      </div>
    </footer>
  );
}
