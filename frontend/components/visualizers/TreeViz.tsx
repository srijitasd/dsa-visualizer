"use client";

import type { Step } from "@/lib/types";
import { idxSet } from "@/lib/highlights";

// Level-order array: node i has children at 2i+1 and 2i+2; null = missing.
export default function TreeViz({ step }: { step: Step }) {
  const tree = (Array.isArray(step.data) ? step.data : []) as unknown[];
  const h = step.highlights ?? {};
  const visited = idxSet(h, "visited");
  const current = typeof h.current === "number" ? (h.current as number) : -1;

  const exists = (i: number) => i >= 0 && i < tree.length && tree[i] != null;
  const depthOf = (i: number) => Math.floor(Math.log2(i + 1));

  // Max depth among existing nodes drives vertical spacing.
  let maxDepth = 0;
  for (let i = 0; i < tree.length; i++) {
    if (exists(i)) maxDepth = Math.max(maxDepth, depthOf(i));
  }

  const W = 640;
  const H = Math.max(200, (maxDepth + 1) * 90);

  const pos = (i: number) => {
    const d = depthOf(i);
    const slots = 2 ** d;
    const indexInLevel = i - (2 ** d - 1);
    const x = ((indexInLevel + 0.5) / slots) * W;
    const y = ((d + 0.5) / (maxDepth + 1)) * H;
    return { x, y };
  };

  const edges: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < tree.length; i++) {
    if (!exists(i)) continue;
    for (const c of [2 * i + 1, 2 * i + 2]) {
      if (exists(c)) {
        const a = pos(i);
        const b = pos(c);
        edges.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
      }
    }
  }

  function fill(i: number): string {
    if (i === current) return "fill-amber-400";
    if (visited.has(i)) return "fill-emerald-600";
    return "fill-sky-600";
  }

  return (
    <div className="min-h-72 rounded-lg bg-canvas p-4">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" style={{ minHeight: 260 }}>
        {edges.map((e, k) => (
          <line
            key={k}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            className="stroke-edge"
            strokeWidth={2}
          />
        ))}
        {tree.map((v, i) =>
          exists(i) ? (
            <g key={i}>
              <circle cx={pos(i).x} cy={pos(i).y} r={20} className={fill(i)} />
              <text
                x={pos(i).x}
                y={pos(i).y}
                dy="0.35em"
                textAnchor="middle"
                className="fill-white font-mono text-sm"
              >
                {String(v)}
              </text>
            </g>
          ) : null,
        )}
      </svg>
    </div>
  );
}
