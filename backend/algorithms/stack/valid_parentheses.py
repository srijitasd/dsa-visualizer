"""Valid Parentheses — push openers, pop and match on closers."""

from dsa_trace import Tracer, algorithm

PAIRS = {")": "(", "]": "[", "}": "{"}


@algorithm(
    name="Valid Parentheses",
    category="stack",
    complexity={"time": "O(n)", "space": "O(n)"},
    tags=["stack", "string"],
    default_input="([]{()})",
)
def run(s: str, t: Tracer) -> bool:
    stack: list[str] = []
    t.snapshot(stack, structure="stack", note="empty stack")
    for i, ch in enumerate(s):
        if ch in PAIRS:  # a closer
            if not stack or stack[-1] != PAIRS[ch]:
                t.snapshot(stack, structure="stack", bad=True,
                           note=f"'{ch}' has no matching opener -> invalid")
                return False
            stack.pop()
            t.snapshot(stack, structure="stack", pop=True,
                       note=f"'{ch}' matches -> pop")
        else:  # an opener
            stack.append(ch)
            t.snapshot(stack, structure="stack", push=True,
                       note=f"push '{ch}'")
    ok = len(stack) == 0
    t.snapshot(stack, structure="stack", bad=not ok,
               note="balanced!" if ok else "leftover openers -> invalid")
    return ok
