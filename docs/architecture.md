# The Universe — Architecture Reference

> v0.1.0-alpha · Systems marked [PLANNED] are documented but not yet implemented.

---

## Core Concepts

### The Universe

The root shell. Owns global navigation, system status, the Space registry, and the outer chrome (TopBar, StatusBar). It does not contain domain logic — that belongs to Spaces.

### Spaces

A Space is a domain container — a namespace for agents, data, and UI. Each Space has:
- A unique `id` and `route`
- A `status` (ONLINE / STANDBY / OFFLINE / INITIALIZING)
- An agent roster (initially empty)
- Its own set of panels and data streams

Spaces are registered in `lib/spaces.ts`. Future work will make this a dynamic registry loaded from a backend.

### Agents

An agent is an autonomous process with capabilities. It belongs to exactly one Space. Agents have:
- A `status` lifecycle: DEPLOYING → ACTIVE / IDLE → STOPPED
- A `capabilities` list (e.g., `market_data`, `order_routing`)
- A heartbeat interval
- Access to the task queue for their Space

Agent types are defined in `lib/mockAgents.ts`. The registry is currently empty.

---

## Planned Systems

### Agent Registry [PLANNED]

A persistent store of deployed agents across all Spaces.

- **API**: `GET /api/agents`, `POST /api/agents/deploy`, `DELETE /api/agents/:id`
- **Storage**: Postgres or Redis depending on throughput needs
- **Frontend**: `lib/mockAgents.ts` → replaced by SWR/fetch hooks against the API
- **Heartbeat**: Agents POST `/api/agents/:id/heartbeat` every N seconds; registry marks stale agents IDLE

### WebSocket Data Streams [PLANNED]

Real-time data feeds, one per Space. The Finance Space will consume:
- Market tick feed (price updates)
- Order book snapshots
- Agent event stream (task started, completed, failed)
- Risk signal feed

**Architecture**:
```
External Data Source
    → Ingestion Worker (Node.js)
        → Redis Pub/Sub channel per stream
            → WebSocket Server (ws or socket.io)
                → Browser (replaces static mock data in panels)
```

`lib/systemStatus.ts` → replaced by a WebSocket hook that pushes live metrics.

### Task Queue [PLANNED]

Agents pick up tasks from a queue. Tasks are created by:
- User actions in the UI (manually triggered)
- Other agents (orchestration)
- Scheduled triggers (cron-style)

**Stack candidate**: BullMQ (Redis-backed) or a simple Postgres queue.

**Schema**:
```ts
interface Task {
  id: string;
  agentId: string;
  spaceId: string;
  type: string;
  payload: Record<string, unknown>;
  status: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";
  priority: number;
  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;
  error: string | null;
}
```

UI surface: `StrategyPanel` and `ActivityPanel` will render live task state.

### Memory Systems [PLANNED]

Per-agent context and episodic memory.

- **Short-term**: In-memory within agent process (conversation window, working state)
- **Long-term**: Vector store (pgvector or Pinecone) for semantic retrieval
- **Episodic**: Append-only event log per agent, queryable by time range or tag

The `ActivityPanel` will eventually show a stream of memory writes and retrievals.

### API Integrations [PLANNED]

Data sources the Finance Space agents will consume:

| Source | Purpose | Candidate |
|---|---|---|
| Market Data | Real-time prices, OHLCV | Polygon.io, Alpaca |
| Brokerage | Order execution | Alpaca, Interactive Brokers |
| News / Sentiment | NLP input for agents | NewsAPI, Bloomberg |
| Macro Data | Economic indicators | FRED API |
| Options Chain | Derivatives pricing | Tradier, Polygon |

Each integration gets an adapter in `/lib/integrations/[name].ts` (not created yet).

### Space Plugin System [PLANNED]

Currently Spaces are statically registered in `lib/spaces.ts`. The planned plugin system will allow:
- Spaces to be registered dynamically at runtime
- Each Space to declare its own panel layout and data stream subscriptions
- Admin UI to enable/disable Spaces

The route `/spaces/[slug]/page.tsx` will replace the static `/spaces/finance/page.tsx` once the plugin system is ready.

---

## Data Flow (Future State)

```
External APIs / Agents
    ↓
Ingestion Layer (workers, cron, webhooks)
    ↓
Redis Pub/Sub + Task Queue
    ↓
WebSocket Server
    ↓
Browser (The Universe UI)
    ↓
Panels update in real time
```

---

## Deployment

- **Frontend**: Vercel (Next.js native)
- **Backend workers**: Railway or Fly.io (when needed)
- **Database**: Supabase (Postgres + pgvector) or PlanetScale
- **Queue**: Upstash Redis (serverless-compatible)

---

## File Ownership Reference

| File | Owns |
|---|---|
| `lib/spaces.ts` | Space registry — single source of truth for Space metadata |
| `lib/mockAgents.ts` | Agent type definitions and empty registry |
| `lib/systemStatus.ts` | Static system health data (→ WebSocket later) |
| `components/ui/Panel.tsx` | All panel chrome — never duplicated in finance panels |
| `app/spaces/finance/page.tsx` | Finance layout, grid, Space header |
| `components/finance/*.tsx` | Individual panel content — thin wrappers only |
