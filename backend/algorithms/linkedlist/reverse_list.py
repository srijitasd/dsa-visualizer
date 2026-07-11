"""Reverse a Linked List — the classic prev / curr / next pointer dance.

The list is represented as an ordered array of node values. Node positions stay
fixed on screen; the ``reversed`` highlight marks the prefix whose links have
already been flipped, and the pointers show where prev/curr sit.
"""

from dsa_trace import Tracer, algorithm


@algorithm(
    name="Reverse Linked List",
    category="linkedlist",
    complexity={"time": "O(n)", "space": "O(1)"},
    tags=["linked-list", "pointers"],
    default_input=[1, 2, 3, 4, 5],
)
def run(values: list[int], t: Tracer) -> list[int]:
    n = len(values)
    prev = -1  # -1 == None (no node)
    curr = 0
    t.snapshot(values, structure="linkedlist",
               pointer={"prev": prev, "curr": curr},
               note="prev = null, curr = head")
    while curr < n:
        # Conceptually: next = curr.next; curr.next = prev; prev = curr; curr = next
        t.snapshot(values, structure="linkedlist",
                   pointer={"prev": prev, "curr": curr},
                   reversed=list(range(0, prev + 1)),
                   note=f"flip node {curr}'s link to point back at {prev}")
        prev = curr
        curr += 1
    t.snapshot(values, structure="linkedlist",
               pointer={"head": prev},
               reversed=list(range(0, n)),
               note="done — new head is the old tail")
    return values[::-1]
