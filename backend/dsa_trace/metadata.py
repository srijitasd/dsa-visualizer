"""Algorithm metadata: the ``@algorithm`` decorator.

Attaching this decorator to a ``run`` function records everything the frontend
needs to display an algorithm (title, category, complexity, tags) without the
runner having to guess. The registry reads these attributes when it discovers
scripts under ``algorithms/``.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Callable


@dataclass
class Complexity:
    time: str = "?"
    space: str = "?"

    def to_dict(self) -> dict:
        return {"time": self.time, "space": self.space}


@dataclass
class AlgorithmMeta:
    name: str
    category: str
    complexity: Complexity = field(default_factory=Complexity)
    tags: list[str] = field(default_factory=list)
    description: str = ""
    # A sensible default input so the UI can run immediately with no typing.
    default_input: list | dict | None = None

    def to_dict(self) -> dict:
        return {
            "name": self.name,
            "category": self.category,
            "complexity": self.complexity.to_dict(),
            "tags": self.tags,
            "description": self.description,
            "default_input": self.default_input,
        }


def algorithm(
    *,
    name: str,
    category: str,
    complexity: dict | None = None,
    tags: list[str] | None = None,
    description: str = "",
    default_input: list | dict | None = None,
) -> Callable:
    """Decorate an algorithm's ``run`` function with display metadata.

    Example::

        @algorithm(name="Bubble Sort", category="array",
                   complexity={"time": "O(n^2)", "space": "O(1)"})
        def run(arr, t):
            ...
    """

    def decorator(func: Callable) -> Callable:
        func.__dsa_meta__ = AlgorithmMeta(
            name=name,
            category=category,
            complexity=Complexity(**(complexity or {})),
            tags=tags or [],
            description=description or (func.__doc__ or "").strip(),
            default_input=default_input,
        )
        return func

    return decorator
