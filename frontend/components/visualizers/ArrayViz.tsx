"use client";

import type { Step } from "@/lib/types";

// Reads highlight arrays defensively — a step may or may not include each key.
function idxSet(h: Record<string, unknown>, key: string): Set<number> {
  const v = h[key];
  return new Set(Array.isArray(v) ? (v as number[]) : []);
}

export default function ArrayViz({ step }: { step: Step }) {
  const data = (Array.isArray(step.data) ? step.data : []) as number[];
  const h = step.highlights ?? {};

  const compare = idxSet(h, "compare");
  const swap = idxSet(h, "swap");
  const found = idxSet(h, "found");
  const sorted = idxSet(h, "sorted");
  const pointer = (h.pointer ?? {}) as Record<string, number>;

  // Invert pointer map: index -> [label, ...]
  const pointerLabels = new Map<number, string[]>();
  for (const [label, i] of Object.entries(pointer)) {
    if (!pointerLabels.has(i)) pointerLabels.set(i, []);
    pointerLabels.get(i)!.push(label);
  }

  const max = Math.max(1, ...data.map((v) => Math.abs(v)));

  function barColor(i: number): string {
    if (found.has(i)) return "bg-emerald-500";
    if (swap.has(i)) return "bg-rose-500";
    if (compare.has(i)) return "bg-amber-400";
    if (sorted.has(i)) return "bg-emerald-800";
    return "bg-sky-500";
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex h-72 items-stretch justify-center gap-2 rounded-lg bg-canvas p-4">
        {data.map((v, i) => (
          <div key={i} className="flex h-full w-9 flex-col items-center gap-1">
            {/* flex-1 track gives the percentage-height bar something definite
                to size against; items-end grows bars up from the baseline. */}
            <div className="flex min-h-0 w-full flex-1 items-end">
              <div
                className={`w-full rounded-t transition-[height] duration-300 ease-out ${barColor(i)}`}
                style={{ height: `${(Math.abs(v) / max) * 100}%` }}
              />
            </div>
            <span className="text-xs tabular-nums text-foreground/70">{v}</span>
            <span className="h-4 text-[10px] font-mono text-accent">
              {pointerLabels.get(i)?.join(",") ?? ""}
            </span>
          </div>
        ))}
      </div>
      <Legend />
    </div>
  );
}

function Legend() {
  const items = [
    ["bg-sky-500", "unsorted"],
    ["bg-amber-400", "comparing"],
    ["bg-rose-500", "swapping"],
    ["bg-emerald-800", "settled"],
    ["bg-emerald-500", "found"],
  ] as const;
  return (
    <div className="flex flex-wrap justify-center gap-4 text-xs text-foreground/60">
      {items.map(([c, label]) => (
        <span key={label} className="flex items-center gap-1.5">
          <span className={`inline-block h-3 w-3 rounded ${c}`} />
          {label}
        </span>
      ))}
    </div>
  );
}
