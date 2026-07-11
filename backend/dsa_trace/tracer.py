"""The Tracer: records step-by-step snapshots of an algorithm's state.

You call ``t.snapshot(...)`` at interesting moments in your algorithm. Each call
appends one *step* to the trace. The frontend replays these steps to animate the
data structure.

The ``structure`` of each snapshot ("array", "linkedlist", "tree", "graph")
tells the frontend which visualizer component to use. Everything else lives in
``highlights`` (indices/pointers to emphasise) and an optional human ``note``.
"""

from __future__ import annotations

import copy
from dataclasses import dataclass, field
from typing import Any


@dataclass
class Step:
    structure: str
    data: Any
    highlights: dict = field(default_factory=dict)
    note: str = ""

    def to_dict(self) -> dict:
        return {
            "structure": self.structure,
            "data": self.data,
            "highlights": self.highlights,
            "note": self.note,
        }


class Tracer:
    """Collects an ordered list of snapshots.

    A single Tracer is passed into your ``run`` function. It infers the data
    structure from what you pass to ``snapshot`` unless you set it explicitly.
    """

    def __init__(self, structure: str | None = None) -> None:
        self._default_structure = structure
        self.steps: list[Step] = []

    # -- generic ---------------------------------------------------------------
    def snapshot(
        self,
        data: Any,
        *,
        structure: str | None = None,
        note: str = "",
        **highlights: Any,
    ) -> None:
        """Record one step.

        ``data`` is deep-copied so later mutations don't corrupt earlier steps.
        Any keyword args (e.g. ``compare=[0, 1]``, ``swap=[2, 3]``,
        ``pointer={"lo": 0, "hi": 5}``) are stored as highlights for the UI.
        """
        struct = structure or self._default_structure or self._infer(data)
        self.steps.append(
            Step(
                structure=struct,
                data=copy.deepcopy(data),
                highlights={k: v for k, v in highlights.items() if v is not None},
                note=note,
            )
        )

    # -- convenience helpers ---------------------------------------------------
    def compare(self, arr, i: int, j: int, note: str = "") -> None:
        self.snapshot(arr, structure="array", compare=[i, j],
                      note=note or f"compare index {i} and {j}")

    def swap(self, arr, i: int, j: int, note: str = "") -> None:
        self.snapshot(arr, structure="array", swap=[i, j],
                      note=note or f"swap index {i} and {j}")

    def done(self, data, note: str = "done") -> None:
        self.snapshot(data, note=note, done=True)

    # -- internals -------------------------------------------------------------
    @staticmethod
    def _infer(data: Any) -> str:
        if isinstance(data, (list, tuple)):
            return "array"
        if isinstance(data, dict) and {"nodes", "edges"} <= set(data):
            return "graph"
        return "array"

    def to_trace(self) -> list[dict]:
        return [s.to_dict() for s in self.steps]
