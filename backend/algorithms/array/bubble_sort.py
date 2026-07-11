"""Bubble Sort — repeatedly swap adjacent out-of-order elements."""

from dsa_trace import Tracer, algorithm


@algorithm(
    name="Bubble Sort",
    category="array",
    complexity={"time": "O(n^2)", "space": "O(1)"},
    tags=["sorting", "comparison", "stable"],
    default_input=[5, 2, 8, 1, 9, 3, 7],
)
def run(arr: list[int], t: Tracer) -> list[int]:
    n = len(arr)
    t.snapshot(arr, note="start")
    for i in range(n):
        swapped = False
        for j in range(n - i - 1):
            t.compare(arr, j, j + 1)
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                t.swap(arr, j, j + 1)
                swapped = True
        # Everything past n-i-1 is now sorted.
        t.snapshot(arr, structure="array", sorted=list(range(n - i - 1, n)),
                   note=f"index {n - i - 1}..{n - 1} settled")
        if not swapped:
            break
    t.done(arr, note="sorted")
    return arr
