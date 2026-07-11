"""Execute a discovered algorithm and return its trace."""

from __future__ import annotations

from typing import Any

from dsa_trace import Tracer

from .registry import AlgorithmEntry


class RunError(Exception):
    """Raised when an algorithm blows up during execution."""


def run_algorithm(entry: AlgorithmEntry, user_input: Any | None) -> dict:
    """Run ``entry`` with ``user_input`` (or its default) and collect the trace.

    Returns a dict with the trace, the (possibly defaulted) input that was used,
    and the algorithm's return value.
    """
    payload = user_input if user_input is not None else entry.meta.default_input
    tracer = Tracer()
    try:
        result = entry.func(payload, tracer)
    except Exception as exc:  # surface the error to the UI instead of 500-ing
        raise RunError(f"{type(exc).__name__}: {exc}") from exc
    return {
        "id": entry.id,
        "input": payload,
        "result": result,
        "trace": tracer.to_trace(),
    }
