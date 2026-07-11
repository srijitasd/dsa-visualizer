"""Generate Binary Numbers 1..N using a queue.

A classic queue exercise: start with "1", and each dequeue produces two new
enqueues by appending "0" and "1". The order they leave the queue is exactly
the binary numbers in increasing order.
"""

from collections import deque

from dsa_trace import Tracer, algorithm


@algorithm(
    name="Binary Numbers 1..N",
    category="queue",
    complexity={"time": "O(n)", "space": "O(n)"},
    tags=["queue", "bfs-like"],
    default_input=6,
)
def run(n: int, t: Tracer) -> list[str]:
    result: list[str] = []
    q = deque(["1"])
    t.snapshot(list(q), structure="queue", back=True, note="seed queue with '1'")
    while len(result) < n:
        front = q.popleft()
        t.snapshot(list(q), structure="queue", front=True,
                   note=f"dequeue '{front}' -> output #{len(result) + 1}")
        result.append(front)
        q.append(front + "0")
        q.append(front + "1")
        t.snapshot(list(q), structure="queue", back=True,
                   note=f"enqueue '{front}0' and '{front}1'")
    t.snapshot(list(q), structure="queue", note=f"generated: {', '.join(result)}")
    return result
