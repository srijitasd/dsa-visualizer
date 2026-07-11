// Small helpers for reading the free-form `highlights` object on a Step.
// A step may or may not include any given key, so everything is defensive.

export function idxSet(
  h: Record<string, unknown>,
  key: string,
): Set<number> {
  const v = h[key];
  return new Set(Array.isArray(v) ? (v as number[]) : []);
}

export function flag(h: Record<string, unknown>, key: string): boolean {
  return h[key] === true;
}

// Inverts a { label: index } pointer map into index -> [labels].
export function pointerLabels(
  h: Record<string, unknown>,
): Map<number, string[]> {
  const pointer = (h.pointer ?? {}) as Record<string, number>;
  const out = new Map<number, string[]>();
  for (const [label, i] of Object.entries(pointer)) {
    if (typeof i !== "number" || i < 0) continue;
    if (!out.has(i)) out.set(i, []);
    out.get(i)!.push(label);
  }
  return out;
}
