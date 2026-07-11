"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { getAlgorithm, runAlgorithm } from "@/lib/api";
import type { AlgorithmMeta, RunResult } from "@/lib/types";
import { categoryStyle } from "@/lib/ui";
import Visualizer from "@/components/visualizers";
import { PlayerControls, usePlayer } from "@/components/controls/Player";

export default function AlgorithmPage({
  params,
}: {
  params: Promise<{ category: string; algo: string }>;
}) {
  // Next 16: route params arrive as a promise; unwrap with React's `use`.
  const { category, algo } = use(params);

  const [meta, setMeta] = useState<AlgorithmMeta | null>(null);
  const [inputText, setInputText] = useState("");
  const [run, setRun] = useState<RunResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const player = usePlayer(run?.trace ?? []);
  const style = categoryStyle(category);

  useEffect(() => {
    getAlgorithm(category, algo)
      .then((m) => {
        setMeta(m);
        setInputText(JSON.stringify(m.default_input));
      })
      .catch((e) => setError(String(e)));
  }, [category, algo]);

  async function handleRun() {
    setError(null);
    setBusy(true);
    try {
      const input = inputText.trim() ? JSON.parse(inputText) : null;
      setRun(await runAlgorithm(category, algo, input));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-6 pb-24 pt-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-foreground/45">
        <Link href="/" className="transition-colors hover:text-foreground">
          Algorithms
        </Link>
        <span>/</span>
        <span className="capitalize">{style.label}</span>
      </nav>

      {/* Header */}
      <header className="mt-4 flex items-start gap-4">
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-lg text-white shadow-lg"
          style={{ backgroundImage: style.gradient }}
        >
          {style.icon}
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {meta?.name ?? algo}
          </h1>
          {meta && (
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
              <Badge>
                <span className="text-accent">{meta.complexity.time}</span> time
              </Badge>
              <Badge>
                <span className="text-accent">{meta.complexity.space}</span> space
              </Badge>
              {meta.tags.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          )}
        </div>
      </header>

      {meta?.description && (
        <p className="mt-4 max-w-3xl text-foreground/65">{meta.description}</p>
      )}

      {/* Desktop: controls sidebar on the left, wide visualization on the
          right. Mobile: everything stacks (input first, then the stage). */}
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
        <aside className="flex flex-col gap-4 lg:sticky lg:top-20">
          {/* Input card */}
          <div className="rounded-2xl border border-edge bg-surface p-4">
            <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-foreground/45">
              Input (JSON)
            </label>
            <input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleRun()}
              className="w-full rounded-lg border border-edge bg-canvas px-3.5 py-2.5 font-mono text-sm outline-none transition-colors focus:border-brand"
              spellCheck={false}
              placeholder="e.g. [5, 2, 9, 1]"
            />
            <button
              onClick={handleRun}
              disabled={busy}
              className="btn btn-primary mt-2 w-full py-2.5 text-sm"
            >
              {busy ? "Running…" : "▶ Run"}
            </button>
          </div>

          {error && (
            <p className="rounded-xl border border-danger/30 bg-danger/10 p-3 text-sm text-danger">
              {error}
            </p>
          )}

          {run !== null && (
            <div className="rounded-2xl border border-edge bg-surface p-4">
              <div className="text-xs font-medium uppercase tracking-wide text-foreground/45">
                Result
              </div>
              <pre className="mt-1.5 overflow-x-auto font-mono text-sm text-foreground/85">
                {JSON.stringify(run.result)}
              </pre>
            </div>
          )}
        </aside>

        {/* Visualization stage */}
        <section className="rounded-2xl border border-edge bg-surface p-4 sm:p-6">
          <Visualizer step={player.step} />

          {run && (
            <div className="mt-5 border-t border-edge pt-5">
              <PlayerControls p={player} />
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-edge bg-surface-strong px-2 py-0.5 font-mono text-foreground/70">
      {children}
    </span>
  );
}
