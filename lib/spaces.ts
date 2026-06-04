export type SpaceStatus = "ONLINE" | "OFFLINE" | "INITIALIZING" | "STANDBY";

export interface Space {
  id: string;
  name: string;
  codename: string;
  description: string;
  route: string;
  status: SpaceStatus;
  agentCount: number;
  classification: string;
  sector: string;
}

export const spaces: Space[] = [
  {
    id: "finance",
    name: "Finance",
    codename: "SECTOR-F1",
    description: "Capital markets intelligence, portfolio systems, and algorithmic strategy execution.",
    route: "/spaces/finance",
    status: "STANDBY",
    agentCount: 0,
    classification: "UNRESTRICTED",
    sector: "FINANCIAL OPERATIONS",
  },
  {
    id: "news",
    name: "News",
    codename: "SECTOR-N1",
    description: "Global intelligence aggregation. Finance, technology, geopolitics, and market-moving events.",
    route: "/spaces/news",
    status: "STANDBY",
    agentCount: 0,
    classification: "UNRESTRICTED",
    sector: "INTELLIGENCE OPERATIONS",
  },
];

export function getSpace(id: string): Space | undefined {
  return spaces.find((s) => s.id === id);
}

export const RESEARCHER_ROUTE = "/spaces/finance/researcher";
