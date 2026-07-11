"use client";

import type { Step } from "@/lib/types";
import { flag } from "@/lib/highlights";

export default function QueueViz({ step }: { step: Step }) {
  const items = (Array.isArray(step.data) ? step.data : []) as unknown[];
  const h = step.highlights ?? {};
  const atFront = flag(h, "front");
  const atBack = flag(h, "back");
  const last = items.length - 1;

  return (
    <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-lg bg-canvas p-6">
      <div className="flex w-full items-center justify-between px-2 text-xs text-foreground/50">
        <span>← front (dequeue)</span>
        <span>back (enqueue) ←</span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {items.length === 0 && <div className="text-foreground/40">empty queue</div>}
        {items.map((v, i) => {
          const isFront = i === 0;
          const isBack = i === last;
          let cls = "border-edge bg-surface";
          if (isFront && atFront) cls = "border-amber-400 bg-amber-400/15";
          else if (isBack && atBack) cls = "border-emerald-500 bg-emerald-500/20";
          return (
            <div key={i} className="flex flex-col items-center gap-1">
              <div
                className={`grid h-12 min-w-14 place-items-center rounded-md border px-3 font-mono transition-colors ${cls}`}
              >
                {String(v)}
              </div>
              <span className="h-4 text-[10px] text-accent">
                {isFront ? "front" : isBack ? "back" : ""}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
