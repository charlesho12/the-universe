// System-wide health and status data.
// Currently static — will be replaced by WebSocket feed.

export type SystemHealthStatus = "NOMINAL" | "DEGRADED" | "CRITICAL" | "OFFLINE";

export interface SystemMetric {
  label: string;
  value: string;
  status: SystemHealthStatus;
}

export interface SystemInfo {
  version: string;
  buildId: string;
  environment: string;
  uptime: string;
  overallHealth: SystemHealthStatus;
  metrics: SystemMetric[];
}

export const systemInfo: SystemInfo = {
  version: "0.1.0-alpha",
  buildId: "UNIVERSE-001",
  environment: "DEVELOPMENT",
  uptime: "00:00:00",
  overallHealth: "NOMINAL",
  metrics: [
    { label: "CORE",       value: "ONLINE",   status: "NOMINAL" },
    { label: "MEMORY",     value: "0 AGENTS", status: "NOMINAL" },
    { label: "DATA BUS",   value: "INACTIVE", status: "NOMINAL" },
    { label: "API GATEWAY", value: "STANDBY", status: "NOMINAL" },
    { label: "TASK QUEUE", value: "EMPTY",    status: "NOMINAL" },
  ],
};
