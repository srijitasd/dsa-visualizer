// Visual identity for each algorithm category: an icon and a gradient used for
// badges/avatars in the gallery and detail header. Gradients are real CSS
// strings (not Tailwind utilities) so they can't be dropped by class scanning
// and work regardless of Tailwind's gradient-utility naming.

export interface CategoryStyle {
  icon: string;
  /** Ready to drop into `style={{ backgroundImage }}`. */
  gradient: string;
  label: string;
}

function g(from: string, to: string): string {
  return `linear-gradient(135deg, ${from}, ${to})`;
}

const STYLES: Record<string, Omit<CategoryStyle, "label"> & { label: string }> = {
  array: { icon: "▦", gradient: g("#0ea5e9", "#22d3ee"), label: "Array" },
  string: { icon: "Aa", gradient: g("#8b5cf6", "#e879f9"), label: "String" },
  linkedlist: { icon: "⛓", gradient: g("#10b981", "#2dd4bf"), label: "Linked List" },
  stack: { icon: "≡", gradient: g("#f59e0b", "#fb923c"), label: "Stack" },
  queue: { icon: "⇥", gradient: g("#f43f5e", "#f472b6"), label: "Queue" },
  tree: { icon: "🌲", gradient: g("#22c55e", "#a3e635"), label: "Tree" },
  graph: { icon: "⬡", gradient: g("#6366f1", "#60a5fa"), label: "Graph" },
};

export function categoryStyle(category: string): CategoryStyle {
  const s = STYLES[category.toLowerCase()];
  if (s) return s;
  return {
    icon: "◆",
    gradient: g("#64748b", "#94a3b8"),
    label: category.charAt(0).toUpperCase() + category.slice(1),
  };
}
