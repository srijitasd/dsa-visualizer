"""Binary Search — halve the search window each step (sorted input)."""

from dsa_trace import Tracer, algorithm


@algorithm(
    name="Binary Search",
    category="array",
    complexity={"time": "O(log n)", "space": "O(1)"},
    tags=["searching", "divide-and-conquer"],
    # dict input lets the UI supply both the array and the target.
    default_input={"arr": [1, 3, 4, 7, 9, 12, 15, 20, 24], "target": 12},
)
def run(payload: dict, t: Tracer) -> int:
    arr = payload["arr"]
    target = payload["target"]
    lo, hi = 0, len(arr) - 1
    t.snapshot(arr, structure="array", pointer={"lo": lo, "hi": hi},
               note=f"searching for {target}")
    while lo <= hi:
        mid = (lo + hi) // 2
        t.snapshot(arr, structure="array",
                   pointer={"lo": lo, "hi": hi}, compare=[mid],
                   note=f"check mid={mid} (value {arr[mid]})")
        if arr[mid] == target:
            t.snapshot(arr, structure="array", found=[mid],
                       note=f"found {target} at index {mid}")
            return mid
        if arr[mid] < target:
            lo = mid + 1
            t.snapshot(arr, structure="array", pointer={"lo": lo, "hi": hi},
                       note="target is larger -> go right")
        else:
            hi = mid - 1
            t.snapshot(arr, structure="array", pointer={"lo": lo, "hi": hi},
                       note="target is smaller -> go left")
    t.snapshot(arr, structure="array", note=f"{target} not found")
    return -1
