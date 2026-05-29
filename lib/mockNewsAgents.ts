// Stub types for the future News agent registry.
// No agents are deployed yet — these shapes define what the registry will look like.

export type NewsAgentCapability =
  | "rss_ingestion"
  | "api_ingestion"
  | "article_summarization"
  | "sentiment_analysis"
  | "trend_detection"
  | "market_impact_scoring"
  | "report_generation";

export type NewsAgentStatus = "ACTIVE" | "IDLE" | "STOPPED" | "DEPLOYING" | "ERROR" | "OFFLINE";

export type NewsCategory =
  | "finance"
  | "tech"
  | "industries"
  | "politics"
  | "opinion"
  | "health"
  | "entertainment";

export interface NewsAgent {
  id: string;
  name: string;
  spaceId: "news";
  status: NewsAgentStatus;
  capabilities: NewsAgentCapability[];
  assignedCategories: NewsCategory[];
  deployedAt: string | null;
  lastHeartbeat: string | null;
  articlesProcessed: number;
  confidenceScore: number | null;
  memoryUsageMb: number;
}

// Future agent definitions — typed stubs, none deployed
export const newsAgentDefinitions: Pick<NewsAgent, "id" | "name" | "assignedCategories" | "capabilities">[] = [
  {
    id: "agent-news-finance",
    name: "Finance News Agent",
    assignedCategories: ["finance"],
    capabilities: ["rss_ingestion", "api_ingestion", "article_summarization", "sentiment_analysis", "market_impact_scoring", "report_generation"],
  },
  {
    id: "agent-news-tech",
    name: "Tech News Agent",
    assignedCategories: ["tech"],
    capabilities: ["rss_ingestion", "api_ingestion", "article_summarization", "trend_detection"],
  },
  {
    id: "agent-news-industries",
    name: "Industry News Agent",
    assignedCategories: ["industries"],
    capabilities: ["rss_ingestion", "article_summarization", "sentiment_analysis", "trend_detection"],
  },
  {
    id: "agent-news-politics",
    name: "Political News Agent",
    assignedCategories: ["politics"],
    capabilities: ["rss_ingestion", "api_ingestion", "article_summarization", "sentiment_analysis"],
  },
  {
    id: "agent-news-opinion",
    name: "Opinion Aggregation Agent",
    assignedCategories: ["opinion"],
    capabilities: ["rss_ingestion", "article_summarization", "sentiment_analysis", "trend_detection"],
  },
  {
    id: "agent-news-health",
    name: "Health News Agent",
    assignedCategories: ["health"],
    capabilities: ["rss_ingestion", "article_summarization", "trend_detection"],
  },
  {
    id: "agent-news-entertainment",
    name: "Entertainment News Agent",
    assignedCategories: ["entertainment"],
    capabilities: ["rss_ingestion", "article_summarization", "trend_detection"],
  },
];

// Empty registry — populated when agents are deployed
export const newsAgentRegistry: NewsAgent[] = [];
