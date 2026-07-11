// Thin client for the FastAPI backend. All calls run in the browser.

import type { AlgorithmList, AlgorithmMeta, RunResult } from "./types";

const BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8003";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json() as Promise<T>;
}

export async function listAlgorithms(): Promise<AlgorithmList> {
  return get<AlgorithmList>("/api/algorithms");
}

export async function getAlgorithm(
  category: string,
  slug: string,
): Promise<AlgorithmMeta> {
  return get<AlgorithmMeta>(`/api/algorithms/${category}/${slug}`);
}

export async function runAlgorithm(
  category: string,
  slug: string,
  input: unknown,
): Promise<RunResult> {
  const res = await fetch(`${BASE}/api/run/${category}/${slug}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input }),
  });
  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    throw new Error(detail?.detail ?? `run failed: ${res.status}`);
  }
  return res.json() as Promise<RunResult>;
}
