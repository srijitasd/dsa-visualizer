"use client";

import type { Step } from "@/lib/types";
import { idxSet } from "@/lib/highlights";

interface GraphData {
  nodes: (string | number)[];
  edges: [number, number][] | number[][];
}

// Lays nodes out evenly around a circle; highlights BFS/DFS state.
export default function GraphViz({ step }: { step: Step }) {
  const g = (step.data ?? { nodes: [], edges: [] }) as GraphData;
  const nodes = Array.isArray(g.nodes) ? g.nodes : [];
  const edges = Array.isArray(g.edges) ? g.edges : [];
  const h = step.highlights ?? {};

  const visited = idxSet(h, "visited");
  const frontier = idxSet(h, "frontier");
  const current =
    typeof h.current === "number" ? (h.current as number) : -1;

  const W = 480;
  const H = 360;
  const cx = W / 2;
  const cy = H / 2;
  const R = Math.min(W, H) / 2 - 50;

  const index = new Map(nodes.map((n, i) => [n, i]));
  const pos = (i: number) => {
    const angle = (i / Math.max(1, nodes.length)) * 2 * Math.PI - Math.PI / 2;
    return { x: cx + R * Math.cos(angle), y: cy + R * Math.sin(angle) };
  };

  function fill(nodeId: string | number): string {
    if (nodeId === current) return "fill-amber-400";
    if (visited.has(nodeId as number)) return "fill-emerald-600";
    if (frontier.has(nodeId as number)) return "fill-indigo-500";
    return "fill-sky-700";
  }

  return (
    <div className="min-h-72 rounded-lg bg-canvas p-4">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" style={{ minHeight: 300 }}>
        {edges.map((e, k) => {
          const a = index.get(e[0]);
          const b = index.get(e[1]);
          if (a == null || b == null) return null;
          const pa = pos(a);
          const pb = pos(b);
          return (
            <line
              key={k}
              x1={pa.x}
              y1={pa.y}
              x2={pb.x}
              y2={pb.y}
              className="stroke-edge"
              strokeWidth={2}
            />
          );
        })}
        {nodes.map((n, i) => {
          const p = pos(i);
          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={20} className={fill(n)} />
              <text
                x={p.x}
                y={p.y}
                dy="0.35em"
                textAnchor="middle"
                className="fill-white font-mono text-sm"
              >
                {String(n)}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs text-foreground/60">
        <Legend cls="bg-amber-400" label="current" />
        <Legend cls="bg-emerald-600" label="visited" />
        <Legend cls="bg-indigo-500" label="in queue" />
        <Legend cls="bg-sky-700" label="unseen" />
      </div>
    </div>
  );
}

function Legend({ cls, label }: { cls: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`inline-block h-3 w-3 rounded-full ${cls}`} />
      {label}
    </span>
  );
}
