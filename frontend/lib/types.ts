// Mirrors the trace contract emitted by the Python backend (dsa_trace).

export type StructureKind =
  | "array"
  | "string"
  | "linkedlist"
  | "stack"
  | "queue"
  | "tree"
  | "graph";

export interface Step {
  structure: StructureKind;
  data: unknown;
  // Free-form emphasis hints, e.g. { compare: [0,1], swap: [], pointer: {...} }
  highlights: Record<string, unknown>;
  note: string;
}

export interface Complexity {
  time: string;
  space: string;
}

export interface AlgorithmMeta {
  id: string;
  slug: string;
  name: string;
  category: string;
  complexity: Complexity;
  tags: string[];
  description: string;
  default_input: unknown;
}

export interface CategoryGroup {
  category: string;
  algorithms: AlgorithmMeta[];
}

export interface AlgorithmList {
  categories: CategoryGroup[];
}

export interface RunResult {
  id: string;
  input: unknown;
  result: unknown;
  trace: Step[];
}
