"use client";

import type { Step } from "@/lib/types";
import { flag } from "@/lib/highlights";

export default function StackViz({ step }: { step: Step }) {
  const items = (Array.isArray(step.data) ? step.data : []) as unknown[];
  const h = step.highlights ?? {};
  const pushed = flag(h, "push");
  const popped = flag(h, "pop");
  const bad = flag(h, "bad");
  const topIndex = items.length - 1;

  // Render top-of-stack at the top of the column.
  const reversed = items.map((v, i) => ({ v, i })).reverse();

  return (
    <div className="flex min-h-72 flex-col items-center justify-end gap-2 rounded-lg bg-canvas p-6">
      {popped && (
        <div className="mb-2 text-xs text-rose-300">↑ popped</div>
      )}
      {reversed.length === 0 && (
        <div className="text-foreground/40">empty stack</div>
      )}
      {reversed.map(({ v, i }) => {
        const isTop = i === topIndex;
        let cls = "border-edge bg-surface";
        if (isTop && bad) cls = "border-rose-500 bg-rose-500/20";
        else if (isTop && pushed) cls = "border-emerald-500 bg-emerald-500/20";
        else if (isTop) cls = "border-amber-400 bg-amber-400/15";
        return (
          <div
            key={i}
            className={`flex w-40 items-center justify-between rounded-md border px-4 py-2 font-mono transition-colors ${cls}`}
          >
            <span>{String(v)}</span>
            {isTop && <span className="text-[10px] text-accent">top</span>}
          </div>
        );
      })}
      <div className="mt-1 w-44 border-t-2 border-edge-strong pt-1 text-center text-[10px] text-foreground/40">
        stack base
      </div>
    </div>
  );
}
