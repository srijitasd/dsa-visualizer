"""Sanity tests for the tracer, registry, and runner."""

from app.registry import discover
from app.runner import run_algorithm
from dsa_trace import Tracer


def test_snapshot_deep_copies():
    t = Tracer()
    arr = [1, 2, 3]
    t.snapshot(arr, note="before")
    arr[0] = 99
    # The recorded step must not reflect the later mutation.
    assert t.steps[0].data == [1, 2, 3]


def test_infers_array_structure():
    t = Tracer()
    t.snapshot([1, 2])
    assert t.steps[0].structure == "array"


def test_discovery_finds_samples():
    reg = discover()
    assert "array/bubble_sort" in reg
    assert "array/binary_search" in reg


def test_bubble_sort_produces_sorted_result_and_trace():
    reg = discover()
    out = run_algorithm(reg["array/bubble_sort"], [3, 1, 2])
    assert out["result"] == [1, 2, 3]
    assert len(out["trace"]) > 0
    assert out["trace"][-1]["highlights"].get("done") is True


def test_binary_search_finds_target():
    reg = discover()
    out = run_algorithm(reg["array/binary_search"], {"arr": [1, 2, 3, 4, 5], "target": 4})
    assert out["result"] == 3
