# THE UNIVERSE

> An AI agent operating system. Command and control infrastructure for autonomous agents.

## Overview

The Universe is a web-based dashboard OS for AI agents. It is organized into **Spaces** — each Space is a domain, a command center, a workspace for a category of agents.

This is v0.1.0-alpha. No agents are deployed. The infrastructure is ready.

## Design Philosophy

Inspired by Bloomberg Terminal, Palantir Gotham, and Anduril's operational interfaces. The UI should feel institutional, dense, and alive — not decorative. Every element earns its place.

- Monospace typography throughout
- Amber on black as the primary accent
- Dense information grids, not marketing cards
- Status indicators that mean something
- Designed for wide screens first

## Spaces

| Space | Route | Status | Agents |
|---|---|---|---|
| Finance | `/spaces/finance` | STANDBY | 0 |

More Spaces are planned. See `docs/architecture.md`.

## Tech Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS** with custom `universe.*` color palette
- **Pure CSS animations** — keyframes, no animation libraries
- **Lucide React** for icons
- **JetBrains Mono** via Google Fonts

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy

```bash
npm run build    # production build
npm run start    # serve production build
```

Deploy to Vercel — zero configuration required. Push to GitHub and connect the repo in the Vercel dashboard.

## Project Structure

```
app/
  layout.tsx              Root layout, fonts, metadata
  page.tsx                Universe home — Space selection
  globals.css             Global styles, keyframes, palette vars
  spaces/
    finance/page.tsx      Finance Space dashboard

components/
  layout/
    UniverseShell.tsx     Full-page chrome (TopBar + StatusBar wrapper)
    TopBar.tsx            Navigation — logo, breadcrumb, live clock
    StatusBar.tsx         Bottom bar — system metrics, health
  spaces/
    SpaceCard.tsx         Clickable Space tile on home dashboard
  finance/
    AgentPanel.tsx        Active Agents placeholder
    ActivityPanel.tsx     Agent Activity log placeholder
    PortfolioPanel.tsx    Portfolio Systems placeholder
    MarketPanel.tsx       Market Monitoring placeholder
    StrategyPanel.tsx     Strategy Execution placeholder
    LogsPanel.tsx         System log output
    DataStreamPanel.tsx   WebSocket data streams placeholder
    SystemStatusPanel.tsx System health overview
  ui/
    Panel.tsx             Base panel — border, title bar, badge, content slot
    StatusBadge.tsx       Status chips (READY / INACTIVE / AWAITING DEPLOYMENT)
    ScanLine.tsx          Subtle CRT scanline overlay

lib/
  spaces.ts               Space registry — authoritative source of all Space metadata
  mockAgents.ts           Agent type stubs — shapes the registry will use
  systemStatus.ts         System health mock data

docs/
  architecture.md         Full future-system architecture reference
```

## Roadmap

- [ ] Finance Space — deploy first agent (market data monitor)
- [ ] Agent Registry — real-time agent status via WebSocket
- [ ] Data Streams — live tick feeds per Space
- [ ] Task Queue — agent job scheduling UI
- [ ] Memory System — per-agent context viewer
- [ ] New Spaces — Research, Operations, Intelligence
- [ ] Auth — access control per Space
