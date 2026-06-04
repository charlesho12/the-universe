import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

const EMPTY: ResearcherOutput = {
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

export interface ResearcherOutput {
  timestamp: string;
  run_date: string;
  universe_size: number;
  candidates_evaluated: number;
  results: ResearchResult[];
  top_candidates: ResearchResult[];
  metadata: {
    bullish_count: number;
    neutral_count: number;
    watchlist_count: number;
    avoid_count: number;
    sectors_represented: string[];
  };
}

export interface ResearchResult {
  ticker: string;
  sector?: string;
  price?: number;
  classification?: string;
  final_rank?: number;
  bullish_score?: number;
  neutrality_score?: number;
  adx?: number;
  z_score?: number;
  regression_slope?: number;
  momentum_3m?: number;
  momentum_6m?: number;
  earnings_flag?: boolean;
  volume_flag?: boolean;
  reason?: string;
}

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "public", "data", "researcher_output.json");
    const raw = await readFile(filePath, "utf-8");
    const data: ResearcherOutput = JSON.parse(raw);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(EMPTY);
  }
}
