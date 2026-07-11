"use client";

import type { Step, StructureKind } from "@/lib/types";
import ArrayViz from "./ArrayViz";
import StringViz from "./StringViz";
import LinkedListViz from "./LinkedListViz";
import StackViz from "./StackViz";
import QueueViz from "./QueueViz";
import TreeViz from "./TreeViz";
import GraphViz from "./GraphViz";

// Registry mapping a step's `structure` to its visualizer component.
// Add a new data structure here as you build its visualizer.
const VISUALIZERS: Partial<Record<StructureKind, React.FC<{ step: Step }>>> = {
  array: ArrayViz,
  string: StringViz,
  linkedlist: LinkedListViz,
  stack: StackViz,
  queue: QueueViz,
  tree: TreeViz,
  graph: GraphViz,
};

export default function Visualizer({ step }: { step: Step | null }) {
  if (!step) {
    return (
      <div className="grid h-72 place-items-center rounded-lg bg-canvas text-foreground/50">
        Run an algorithm to see it visualized.
      </div>
    );
  }
  const Component = VISUALIZERS[step.structure];
  if (!Component) {
    return (
      <div className="grid h-72 place-items-center rounded-lg bg-canvas text-foreground/50">
        No visualizer yet for “{step.structure}”.
      </div>
    );
  }
  return <Component step={step} />;
}
