import Panel from "@/components/ui/Panel";
import { TrendingUp } from "lucide-react";

const feeds = [
  { name: "EQUITIES FEED",  status: "INACTIVE" },
  { name: "FX FEED",        status: "INACTIVE" },
  { name: "MACRO DATA",     status: "INACTIVE" },
  { name: "VOLATILITY",     status: "INACTIVE" },
  { name: "SENTIMENT",      status: "INACTIVE" },
];

export default function MarketPanel() {
  return (
    <Panel
      title="MARKET MONITORING"
      icon={TrendingUp}
      badge={{ variant: "inactive", label: "DATA STREAM INACTIVE" }}
      stagger={4}
    >
      <div className="space-y-1">
        {feeds.map((feed) => (
          <div key={feed.name} className="flex items-center justify-between py-0.5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-universe-muted/30" />
              <span className="text-[10px] tracking-wider text-universe-muted/60">{feed.name}</span>
            </div>
            <span className="text-[9px] tracking-widest text-universe-muted/40">{feed.status}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}
