"use client";

import type { Step } from "@/lib/types";
import { idxSet, pointerLabels } from "@/lib/highlights";

// Accepts either a string or an array of single-char strings.
function toChars(data: unknown): string[] {
  if (typeof data === "string") return data.split("");
  if (Array.isArray(data)) return data.map((c) => String(c));
  return [];
}

export default function StringViz({ step }: { step: Step }) {
  const chars = toChars(step.data);
  const h = step.highlights ?? {};
  const compare = idxSet(h, "compare");
  const match = idxSet(h, "match");
  const mismatch = idxSet(h, "mismatch");
  const labels = pointerLabels(h);

  function color(i: number): string {
    if (mismatch.has(i)) return "border-rose-500 bg-rose-500/20 text-rose-200";
    if (match.has(i)) return "border-emerald-500 bg-emerald-500/20 text-emerald-200";
    if (compare.has(i)) return "border-amber-400 bg-amber-400/20 text-amber-100";
    return "border-edge bg-surface";
  }

  return (
    <div className="flex min-h-72 flex-wrap items-center justify-center gap-2 rounded-lg bg-canvas p-6">
      {chars.map((c, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <div
            className={`grid h-12 w-12 place-items-center rounded-md border font-mono text-lg transition-colors ${color(i)}`}
          >
            {c === " " ? "␣" : c}
          </div>
          <span className="text-[10px] tabular-nums text-foreground/40">{i}</span>
          <span className="h-4 text-[10px] font-mono text-accent">
            {labels.get(i)?.join(",") ?? ""}
          </span>
        </div>
      ))}
    </div>
  );
}
