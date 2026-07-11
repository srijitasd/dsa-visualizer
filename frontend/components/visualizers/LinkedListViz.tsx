"use client";

import type { Step } from "@/lib/types";
import { idxSet, pointerLabels } from "@/lib/highlights";

export default function LinkedListViz({ step }: { step: Step }) {
  const values = (Array.isArray(step.data) ? step.data : []) as unknown[];
  const h = step.highlights ?? {};
  const reversed = idxSet(h, "reversed");
  const labels = pointerLabels(h);

  return (
    <div className="flex min-h-72 flex-wrap items-center justify-center gap-1 rounded-lg bg-canvas p-6">
      {values.map((v, i) => {
        const isRev = reversed.has(i);
        return (
          <div key={i} className="flex items-center gap-1">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`grid h-14 w-14 place-items-center rounded-lg border-2 font-mono transition-colors ${
                  isRev
                    ? "border-emerald-500 bg-emerald-500/15"
                    : "border-sky-500 bg-sky-500/10"
                }`}
              >
                {String(v)}
              </div>
              <span className="h-4 text-[10px] font-mono text-accent">
                {labels.get(i)?.join(",") ?? ""}
              </span>
            </div>
            {i < values.length - 1 && (
              // Arrow flips direction once a link has been reversed.
              <span className="px-1 text-xl text-foreground/40">
                {isRev && reversed.has(i + 1) ? "←" : "→"}
              </span>
            )}
          </div>
        );
      })}
      <div className="ml-1 grid h-14 place-items-center px-2 text-xs text-foreground/40">
        null
      </div>
    </div>
  );
}
