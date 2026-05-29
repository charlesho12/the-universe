// Stub types for the future agent registry.
// No agents are deployed yet — these shapes define what the registry will look like.

export type AgentStatus = "ACTIVE" | "IDLE" | "STOPPED" | "DEPLOYING" | "ERROR";
export type AgentCapability =
  | "market_data"
  | "portfolio_management"
  | "strategy_execution"
  | "risk_analysis"
  | "news_sentiment"
  | "order_routing";

export interface Agent {
  id: string;
  name: string;
  spaceId: string;
  status: AgentStatus;
  capabilities: AgentCapability[];
  deployedAt: string | null;
  lastHeartbeat: string | null;
  taskCount: number;
  memoryUsageMb: number;
}

export interface AgentTask {
  id: string;
  agentId: string;
  description: string;
  status: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";
  createdAt: string;
  completedAt: string | null;
}

// Empty registry — populated when agents are deployed
export const agentRegistry: Agent[] = [];

export function getAgentsForSpace(spaceId: string): Agent[] {
  return agentRegistry.filter((a) => a.spaceId === spaceId);
}
