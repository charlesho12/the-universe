"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import UniverseShell from "@/components/layout/UniverseShell";
import ScanLine from "@/components/ui/ScanLine";
import { Microscope, ChevronLeft, ChevronDown, ChevronUp } from "lucide-react";
import type { ResearcherOutput, ResearchResult } from "@/app/api/researcher/route";

type FilterTab = "ALL" | "BULLISH" | "NEUTRAL" | "WATCHLIST" | "AVOID";
type SortDir = "asc" | "desc";
type SortCol = keyof ResearchResult;

const TABS: FilterTab[] = ["ALL", "BULLISH", "NEUTRAL", "WATCHLIST", "AVOID"];

const classStyles: Record<string, string> = {
  bullish:   "border-universe-green/30  bg-universe-green/10  text-universe-green",
  neutral:   "border-universe-amber/30  bg-universe-amber/10  text-universe-amber",
  watchlist: "border-universe-cyan/30   bg-universe-cyan/10   text-universe-cyan",
  avoid:     "border-universe-red/30    bg-universe-red/10    text-universe-red/70",
};

function ClassBadge({ value }: { value?: string }) {
  const key = value?.toLowerCase() ?? "avoid";
  const style = classStyles[key] ?? classStyles.avoid;
  return (
    <span className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[9px] tracking-widest ${style}`}>
      {value?.toUpperCase() ?? "—"}
    </span>
  );
}

function StatChip({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col items-center border border-universe-border/50 bg-universe-panel px-3 py-1.5">
      <span className="text-[9px] tracking-widest text-universe-muted/50">{label}</span>
      <span className="text-[11px] font-semibold tracking-wider text-universe-text">{value}</span>
    </div>
  );
}

const EMPTY_DATA: ResearcherOutput = {
  timestamp: "",
  run_date: "",
  universe_size: 0,
  candidates_evaluated: 0,
  results: [],
  top_candidates: [],
  metadata: {
    bullish_count: 0,
    neutral_count: 0,
    watchlist_count: 0,
    avoid_count: 0,
    sectors_represented: [],
  },
};

export default function ResearcherPage() {
  const [data, setData] = useState<ResearcherOutput>(EMPTY_DATA);
  const [tab, setTab] = useState<FilterTab>("ALL");
  const [sort, setSort] = useState<{ col: SortCol; dir: SortDir }>({ col: "final_rank", dir: "asc" });
  const [expanded, setExpanded] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch("/api/researcher")
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  const filtered = data.results.filter((r) => {
    const matchesTab = tab === "ALL" || r.classification?.toLowerCase() === tab.toLowerCase();
    const matchesSearch = search === "" || r.ticker.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const sorted = [...filtered].sort((a, b) => {
    const av = a[sort.col];
    const bv = b[sort.col];
    if (av == null && bv == null) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    const cmp = av < bv ? -1 : av > bv ? 1 : 0;
    return sort.dir === "asc" ? cmp : -cmp;
  });

  function toggleSort(col: SortCol) {
    setSort((prev) =>
      prev.col === col
        ? { col, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { col, dir: "asc" }
    );
  }

  function SortIcon({ col }: { col: SortCol }) {
    if (sort.col !== col) return <span className="text-universe-muted/20">↕</span>;
    return sort.dir === "asc"
      ? <ChevronUp size={9} className="text-universe-amber" />
      : <ChevronDown size={9} className="text-universe-amber" />;
  }

  const hasData = data.results.length > 0;

  const cols: { key: SortCol; label: string }[] = [
    { key: "ticker",           label: "TICKER" },
    { key: "sector",           label: "SECTOR" },
    { key: "price",            label: "PRICE" },
    { key: "classification",   label: "CLASS" },
    { key: "final_rank",       label: "RANK" },
    { key: "bullish_score",    label: "BULL SCORE" },
    { key: "neutrality_score", label: "NEUT SCORE" },
    { key: "adx",              label: "ADX" },
    { key: "z_score",          label: "Z-SCORE" },
    { key: "regression_slope", label: "REG SLOPE" },
    { key: "momentum_3m",      label: "MOM 3M" },
    { key: "momentum_6m",      label: "MOM 6M" },
    { key: "earnings_flag",    label: "EARNINGS" },
    { key: "volume_flag",      label: "VOL" },
    { key: "reason",           label: "REASON" },
  ];

  return (
    <UniverseShell>
      <ScanLine />
      <div className="px-4 py-5 max-w-[1800px] mx-auto">

        {/* Back + header */}
        <div className="mb-5 terminal-boot border-b border-universe-border/50 pb-4">
          <Link
            href="/spaces/finance"
            className="mb-3 inline-flex items-center gap-1 text-[9px] tracking-widest text-universe-muted/60 transition-colors hover:text-universe-amber"
          >
            <ChevronLeft size={10} />
            BACK TO FINANCE SPACE
          </Link>

          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Microscope size={12} className="text-universe-amber" />
                <span className="text-[9px] tracking-[0.3em] text-universe-muted">
                  SECTOR-F1 · QUANTITATIVE RESEARCH
                </span>
              </div>
              <h1 className="text-xl font-bold tracking-[0.15em] text-universe-text glow-amber mb-1">
                RESEARCHER OUTPUT
              </h1>
              <p className="text-[11px] text-universe-muted/70">
                Systematic multi-factor equity screening and classification.
              </p>
            </div>

            <div className="flex flex-col items-end gap-2 shrink-0 ml-4">
              {hasData && (
                <span className="inline-flex items-center gap-1.5 rounded border border-universe-green/30 bg-universe-green/10 px-2 py-0.5 text-[9px] tracking-widest text-universe-green">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-universe-green animate-pulse-dot" />
                  DATA LOADED
                </span>
              )}
              {!hasData && (
                <span className="inline-flex items-center gap-1.5 rounded border border-universe-muted/20 bg-universe-muted/10 px-2 py-0.5 text-[9px] tracking-widest text-universe-muted">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-universe-muted" />
                  NO DATA
                </span>
              )}
              <button
                onClick={() => setShowModal(true)}
                className="border border-universe-amber/30 bg-transparent px-4 py-1.5 text-[11px] tracking-widest text-universe-amber/70 hover:text-universe-amber hover:border-universe-amber/60 transition-colors"
              >
                SCORE CALCULATION
              </button>
            </div>
          </div>

          {/* Stat chips */}
          {hasData && (
            <div className="mt-4 flex flex-wrap gap-2">
              <StatChip label="RUN DATE" value={data.run_date || "—"} />
              <StatChip label="UNIVERSE SIZE" value={data.universe_size.toLocaleString()} />
              <StatChip label="CANDIDATES" value={data.candidates_evaluated.toLocaleString()} />
              <StatChip label="BULLISH" value={data.metadata.bullish_count} />
              <StatChip label="NEUTRAL" value={data.metadata.neutral_count} />
              <StatChip label="WATCHLIST" value={data.metadata.watchlist_count} />
              <StatChip label="AVOID" value={data.metadata.avoid_count} />
            </div>
          )}
        </div>

        {!hasData ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center gap-3 py-20 border border-universe-border/30 bg-universe-panel">
            <Microscope size={28} className="text-universe-border" />
            <p className="text-[10px] tracking-widest text-universe-muted/60">
              No research data available.
            </p>
            <p className="text-[9px] text-universe-muted/40">
              Place researcher_output.json in public/data/ to populate this view.
            </p>
          </div>
        ) : (
          <>
            {/* Search */}
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="SEARCH TICKER..."
              className="mb-2 w-full border border-universe-border/50 bg-transparent px-3 py-1.5 text-[10px] tracking-widest text-universe-text placeholder:text-universe-muted/30 focus:outline-none focus:border-universe-amber/50 transition-colors"
            />

            {/* Filter tabs */}
            <div className="mb-3 flex gap-0 border border-universe-border/50">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => { setTab(t); setSearch(""); }}
                  className={`px-3 py-1.5 text-[9px] tracking-widest transition-colors ${
                    tab === t
                      ? "bg-universe-amber/10 text-universe-amber border-r border-universe-border/50"
                      : "text-universe-muted/50 hover:text-universe-muted border-r border-universe-border/30 last:border-r-0"
                  }`}
                >
                  {t}
                  {t !== "ALL" && (
                    <span className="ml-1.5 text-universe-muted/30">
                      {t === "BULLISH"   && data.metadata.bullish_count}
                      {t === "NEUTRAL"   && data.metadata.neutral_count}
                      {t === "WATCHLIST" && data.metadata.watchlist_count}
                      {t === "AVOID"     && data.metadata.avoid_count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Table */}
            <div className="overflow-x-auto border border-universe-border/50">
              <table className="w-full min-w-[1200px] border-collapse">
                <thead>
                  <tr className="border-b border-universe-border bg-universe-panel/80">
                    {cols.map((c) => (
                      <th
                        key={c.key}
                        onClick={() => toggleSort(c.key)}
                        className="cursor-pointer px-3 py-2 text-left"
                      >
                        <span className="flex items-center gap-1 text-[9px] tracking-widest text-universe-muted/60 hover:text-universe-muted transition-colors select-none">
                          {c.label}
                          <SortIcon col={c.key} />
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                {sorted.map((row) => (
                    <tbody key={row.ticker}>
                      <tr
                        onClick={() => setExpanded(expanded === row.ticker ? null : row.ticker)}
                        className="cursor-pointer border-b border-universe-border/20 transition-colors hover:bg-universe-amber/5"
                      >
                        <td className="px-3 py-1.5 text-[10px] font-semibold tracking-wider text-universe-text">
                          {row.ticker}
                        </td>
                        <td className="px-3 py-1.5 text-[10px] tracking-wider text-universe-muted/60">
                          {row.sector ?? "—"}
                        </td>
                        <td className="px-3 py-1.5 text-[10px] tabular-nums text-universe-muted/60">
                          {row.price != null ? `$${row.price.toFixed(2)}` : "—"}
                        </td>
                        <td className="px-3 py-1.5">
                          <ClassBadge value={row.classification} />
                        </td>
                        <td className="px-3 py-1.5 text-[10px] tabular-nums text-universe-muted/60">
                          {row.final_rank ?? "—"}
                        </td>
                        <td className="px-3 py-1.5 text-[10px] tabular-nums text-universe-green/80">
                          {row.bullish_score != null ? row.bullish_score.toFixed(2) : "—"}
                        </td>
                        <td className="px-3 py-1.5 text-[10px] tabular-nums text-universe-amber/80">
                          {row.neutrality_score != null ? row.neutrality_score.toFixed(2) : "—"}
                        </td>
                        <td className="px-3 py-1.5 text-[10px] tabular-nums text-universe-muted/60">
                          {row.adx != null ? row.adx.toFixed(1) : "—"}
                        </td>
                        <td className="px-3 py-1.5 text-[10px] tabular-nums text-universe-muted/60">
                          {row.z_score != null ? row.z_score.toFixed(2) : "—"}
                        </td>
                        <td className={`px-3 py-1.5 text-[10px] tabular-nums ${(row.regression_slope ?? 0) >= 0 ? "text-universe-green/80" : "text-universe-red/80"}`}>
                          {row.regression_slope != null ? row.regression_slope.toFixed(4) : "—"}
                        </td>
                        <td className={`px-3 py-1.5 text-[10px] tabular-nums ${(row.momentum_3m ?? 0) >= 0 ? "text-universe-green/80" : "text-universe-red/80"}`}>
                          {row.momentum_3m != null ? `${(row.momentum_3m * 100) > 0 ? "+" : ""}${(row.momentum_3m * 100).toFixed(1)}%` : "—"}
                        </td>
                        <td className={`px-3 py-1.5 text-[10px] tabular-nums ${(row.momentum_6m ?? 0) >= 0 ? "text-universe-green/80" : "text-universe-red/80"}`}>
                          {row.momentum_6m != null ? `${(row.momentum_6m * 100) > 0 ? "+" : ""}${(row.momentum_6m * 100).toFixed(1)}%` : "—"}
                        </td>
                        <td className="px-3 py-1.5 text-[10px]">
                          {row.earnings_flag === true ? <span className="text-universe-amber">⚠</span> : <span className="text-universe-muted/30">—</span>}
                        </td>
                        <td className="px-3 py-1.5 text-[10px]">
                          {row.volume_flag === true ? <span className="text-universe-amber">⚠</span> : <span className="text-universe-muted/30">—</span>}
                        </td>
                        <td className="px-3 py-1.5 max-w-[200px] text-[9px] text-universe-muted/50 truncate">
                          {row.reason ?? "—"}
                        </td>
                      </tr>

                      {/* Expanded detail row */}
                      {expanded === row.ticker && (
                        <tr key={`${row.ticker}-detail`} className="border-b border-universe-amber/20">
                          <td colSpan={cols.length} className="bg-universe-amber/5 px-4 py-3">
                            <div className="mb-1.5">
                              <span className="text-[9px] tracking-[0.25em] text-universe-amber/70">
                                {row.ticker} · DETAIL
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-1 md:grid-cols-4">
                              {[
                                ["TICKER",       row.ticker],
                                ["SECTOR",       row.sector],
                                ["PRICE",        row.price != null ? `$${row.price.toFixed(2)}` : null],
                                ["CLASS",        row.classification],
                                ["FINAL RANK",   row.final_rank],
                                ["BULL SCORE",   row.bullish_score?.toFixed(4)],
                                ["NEUT SCORE",   row.neutrality_score?.toFixed(4)],
                                ["ADX",          row.adx?.toFixed(2)],
                                ["Z-SCORE",      row.z_score?.toFixed(4)],
                                ["REG SLOPE",    row.regression_slope != null ? row.regression_slope.toFixed(4) : null],
                                ["MOM 3M",       row.momentum_3m != null ? `${(row.momentum_3m * 100) > 0 ? "+" : ""}${(row.momentum_3m * 100).toFixed(2)}%` : null],
                                ["MOM 6M",       row.momentum_6m != null ? `${(row.momentum_6m * 100) > 0 ? "+" : ""}${(row.momentum_6m * 100).toFixed(2)}%` : null],
                                ["EARNINGS FLAG", row.earnings_flag === true ? "⚠ YES" : "—"],
                                ["VOLUME FLAG",   row.volume_flag === true ? "⚠ YES" : "—"],
                              ].map(([label, value]) => (
                                <div key={label as string} className="flex items-baseline gap-2">
                                  <span className="text-[9px] tracking-widest text-universe-muted/40 w-24 shrink-0">{label}</span>
                                  <span className="text-[10px] tracking-wider text-universe-text/80">{value ?? "—"}</span>
                                </div>
                              ))}
                              {row.reason && (
                                <div className="col-span-2 flex items-baseline gap-2 md:col-span-4">
                                  <span className="text-[9px] tracking-widest text-universe-muted/40 w-24 shrink-0">REASON</span>
                                  <span className="text-[10px] text-universe-muted/70">{row.reason}</span>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  ))}
              </table>

              {sorted.length === 0 && (
                <div className="py-8 text-center">
                  <p className="text-[10px] tracking-widest text-universe-muted/40">
                    No results match the selected filter.
                  </p>
                </div>
              )}
            </div>

            {/* Row count */}
            <p className="mt-2 text-[9px] tracking-widest text-universe-muted/30">
              SHOWING {sorted.length} OF {data.results.length} RESULTS
            </p>
          </>
        )}

        <div className="mt-4 border-t border-universe-border/30 pt-3">
          <p className="text-[9px] text-universe-muted/30 tracking-widest">
            QUANTITATIVE RESEARCH v0.1.0 · SECTOR-F1 · DATA FROM researcher_output.json
          </p>
        </div>

      </div>

      {/* Score Calculation Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative mx-auto mb-10 mt-20 w-full max-w-2xl border border-universe-border bg-universe-panel p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="mb-5 flex items-center justify-between border-b border-universe-border/50 pb-3">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-universe-amber">
                SCORE CALCULATION METHODOLOGY
              </span>
              <button
                onClick={() => setShowModal(false)}
                className="text-[11px] text-universe-muted/40 hover:text-universe-amber transition-colors leading-none"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">

              {/* Section 1 — Neutrality Model */}
              <div>
                <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] text-universe-amber">
                  01 · NEUTRALITY MODEL
                </p>
                <p className="mb-3 text-[9px] tracking-wider text-universe-muted/40">
                  Goal: identify range-bound, low-directional stocks suitable for mean-reversion strategies.
                </p>
                <div className="space-y-2.5">
                  <div className="border-l border-universe-border/50 pl-3">
                    <p className="text-[10px] tracking-widest text-universe-text/80">
                      LINEAR REGRESSION FLATNESS <span className="text-universe-amber/80">· 40%</span>
                    </p>
                    <p className="mt-0.5 text-[9px] text-universe-muted/50">
                      30-day slope normalized by price. Lower slope = higher score.
                    </p>
                  </div>
                  <div className="border-l border-universe-border/50 pl-3">
                    <p className="text-[10px] tracking-widest text-universe-text/80">
                      ADX NEUTRALITY <span className="text-universe-amber/80">· 35%</span>
                    </p>
                    <p className="mt-0.5 text-[9px] text-universe-muted/50">
                      14-day ADX — lower is better.
                      ADX &lt;15 = 100 · &lt;20 = 75 · &lt;25 = 50 · &lt;30 = 25
                    </p>
                  </div>
                  <div className="border-l border-universe-border/50 pl-3">
                    <p className="text-[10px] tracking-widest text-universe-text/80">
                      MEAN REVERSION <span className="text-universe-amber/80">· 25%</span>
                    </p>
                    <p className="mt-0.5 text-[9px] text-universe-muted/50">
                      Z-score (50%) · MA crossings (30%) · directional persistence (20%)
                    </p>
                  </div>
                  <div className="border-l border-universe-amber/20 pl-3">
                    <p className="text-[10px] tracking-widest text-universe-text/80">
                      VOLATILITY REGIME MODIFIER
                    </p>
                    <p className="mt-0.5 text-[9px] text-universe-muted/50">
                      HV20/HV60 ratio. Contracting range = bonus · Expanding range = penalty.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 2 — Bullish Model */}
              <div>
                <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] text-universe-amber">
                  02 · BULLISH MODEL
                </p>
                <p className="mb-3 text-[9px] tracking-wider text-universe-muted/40">
                  Goal: identify stable uptrending stocks with consistent directional momentum.
                </p>
                <div className="space-y-2.5">
                  <div className="border-l border-universe-border/50 pl-3">
                    <p className="text-[10px] tracking-widest text-universe-text/80">
                      REGRESSION SLOPE <span className="text-universe-amber/80">· 35%</span>
                    </p>
                    <p className="mt-0.5 text-[9px] text-universe-muted/50">
                      Positive slope rewarded. Normalized by price.
                    </p>
                  </div>
                  <div className="border-l border-universe-border/50 pl-3">
                    <p className="text-[10px] tracking-widest text-universe-text/80">
                      MOMENTUM <span className="text-universe-amber/80">· 40%</span>
                    </p>
                    <p className="mt-0.5 text-[9px] text-universe-muted/50">
                      3-month return (40%) · 6-month return (30%) · relative strength vs SPY (30%)
                    </p>
                    <p className="mt-0.5 text-[9px] text-universe-amber/50">
                      Earnings cap: momentum capped at 50 if earnings within 30 days.
                    </p>
                  </div>
                  <div className="border-l border-universe-border/50 pl-3">
                    <p className="text-[10px] tracking-widest text-universe-text/80">
                      TREND QUALITY <span className="text-universe-amber/80">· 25%</span>
                    </p>
                    <p className="mt-0.5 text-[9px] text-universe-muted/50">
                      SMA structure 50&gt;200 (40%) · ADX in 20–35 range (40%) · up-days consistency (20%)
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 3 — Sector Overlay */}
              <div>
                <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] text-universe-amber">
                  03 · SECTOR OVERLAY
                </p>
                <div className="border-l border-universe-border/50 pl-3">
                  <p className="text-[9px] text-universe-muted/50">
                    Each stock&apos;s score is multiplied by a sector multiplier ranging from{" "}
                    <span className="text-universe-text/70">0.90 to 1.10</span>, derived from
                    the 30-day slope of its sector ETF (XLK, XLV, XLF, etc.).
                  </p>
                </div>
              </div>

              {/* Section 4 — Classification Thresholds */}
              <div>
                <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] text-universe-amber">
                  04 · CLASSIFICATION THRESHOLDS
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                  {[
                    ["BULLISH",   "bullish_score ≥ 75",              "text-universe-green/80"],
                    ["NEUTRAL",   "neutrality_score ≥ 75",           "text-universe-amber/80"],
                    ["WATCHLIST", "both scores ≥ 60",                "text-universe-cyan/80"],
                    ["AVOID",     "everything else",                  "text-universe-red/70"],
                    ["NEUTRAL†",  "neutrality ≥ 65 AND bullish < 60", "text-universe-amber/60"],
                  ].map(([label, rule, color]) => (
                    <div key={label} className="flex items-baseline gap-2">
                      <span className={`text-[9px] tracking-widest w-20 shrink-0 ${color}`}>{label}</span>
                      <span className="text-[9px] text-universe-muted/50">{rule}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-1.5 text-[8px] text-universe-muted/30 tracking-wider">
                  † Neutral fallback: takes precedence over Watchlist when condition is met.
                </p>
              </div>

              {/* Section 5 — Final Ranking */}
              <div>
                <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] text-universe-amber">
                  05 · FINAL RANKING
                </p>
                <div className="space-y-1.5">
                  {[
                    ["BULLISH",   "0.6 × bullish_score + 0.4 × neutrality_score"],
                    ["NEUTRAL",   "0.6 × neutrality_score + 0.4 × bullish_score"],
                    ["WATCHLIST", "0.5 × bullish_score + 0.5 × neutrality_score"],
                  ].map(([label, formula]) => (
                    <div key={label} className="flex items-baseline gap-3 border-l border-universe-border/50 pl-3">
                      <span className="text-[9px] tracking-widest text-universe-muted/50 w-20 shrink-0">{label}</span>
                      <span className="font-mono text-[9px] text-universe-text/60">{formula}</span>
                    </div>
                  ))}
                  <p className="pl-3 text-[9px] text-universe-muted/40">
                    Each composite score is then multiplied by the sector multiplier before ranking.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </UniverseShell>
  );
}
