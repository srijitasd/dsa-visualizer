"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { listAlgorithms } from "@/lib/api";
import type { AlgorithmList } from "@/lib/types";
import { categoryStyle } from "@/lib/ui";

export default function Home() {
  const [data, setData] = useState<AlgorithmList | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    listAlgorithms()
      .then(setData)
      .catch((e) => setError(String(e)));
  }, []);

  // Filter algorithms by name/tag/category, dropping now-empty groups.
  const groups = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    if (!q) return data.categories;
    return data.categories
      .map((g) => ({
        ...g,
        algorithms: g.algorithms.filter((a) =>
          [a.name, a.category, ...a.tags].join(" ").toLowerCase().includes(q),
        ),
      }))
      .filter((g) => g.algorithms.length > 0);
  }, [data, query]);

  const total = useMemo(
    () => data?.categories.reduce((n, g) => n + g.algorithms.length, 0) ?? 0,
    [data],
  );

  return (
    <main className="mx-auto max-w-6xl px-6 pb-24 pt-14">
      {/* Hero */}
      <section className="flex flex-col items-start gap-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-edge bg-surface px-3 py-1 text-xs font-medium text-foreground/70">
          <span className="h-1.5 w-1.5 rounded-full brand-gradient" />
          {total > 0 ? `${total} algorithms` : "Python-powered"} · live traces
        </span>
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
          See your algorithms <span className="brand-text">actually run.</span>
        </h1>
        <p className="max-w-2xl text-lg text-foreground/60">
          Write Python in{" "}
          <code className="rounded-md bg-surface-strong px-1.5 py-0.5 font-mono text-[0.85em] text-foreground/80">
            backend/algorithms/
          </code>
          , then watch each step animate — pointers, comparisons, swaps and all.
        </p>

        {/* Search */}
        <div className="relative mt-2 w-full max-w-md">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/40">
            ⌕
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search algorithms, tags, categories…"
            className="w-full rounded-xl border border-edge bg-surface py-2.5 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-foreground/40 focus:border-brand focus:bg-surface-hover"
          />
        </div>
      </section>

      {error && (
        <div className="mt-10 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm text-danger">
          <strong className="font-semibold">Can&apos;t reach the backend.</strong>{" "}
          Make sure it&apos;s running on <code className="font-mono">:8003</code>.
          <div className="mt-1 font-mono text-xs opacity-70">{error}</div>
        </div>
      )}

      {/* Loading skeletons */}
      {!data && !error && (
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl border border-edge bg-surface"
            />
          ))}
        </div>
      )}

      {/* Categories */}
      <div className="mt-12 flex flex-col gap-12">
        {groups.map((group) => {
          const style = categoryStyle(group.category);
          return (
            <section key={group.category}>
              <div className="mb-4 flex items-center gap-3">
                <span
                  className="grid h-8 w-8 place-items-center rounded-lg text-sm text-white shadow-md"
                  style={{ backgroundImage: style.gradient }}
                >
                  {style.icon}
                </span>
                <h2 className="text-lg font-semibold tracking-tight">
                  {style.label}
                </h2>
                <span className="rounded-full bg-surface-strong px-2 py-0.5 text-xs text-foreground/50">
                  {group.algorithms.length}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.algorithms.map((algo) => (
                  <Link
                    key={algo.id}
                    href={`/${algo.category}/${algo.slug}`}
                    className="card group flex flex-col p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white shadow-sm"
                        style={{ backgroundImage: style.gradient }}
                      >
                        {style.icon}
                      </span>
                      <span className="text-foreground/25 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground/60">
                        →
                      </span>
                    </div>

                    <div className="mt-3 font-semibold tracking-tight">
                      {algo.name}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-foreground/50">
                      <span>
                        <span className="text-accent">{algo.complexity.time}</span> time
                      </span>
                      <span>
                        <span className="text-accent">{algo.complexity.space}</span> space
                      </span>
                    </div>

                    {algo.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {algo.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-surface-strong px-2 py-0.5 text-[11px] text-foreground/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {data && groups.length === 0 && (
          <p className="rounded-xl border border-edge bg-surface p-6 text-center text-foreground/50">
            {query
              ? `No algorithms match “${query}”.`
              : "No algorithms found yet. Add one under backend/algorithms/."}
          </p>
        )}
      </div>
    </main>
  );
}
