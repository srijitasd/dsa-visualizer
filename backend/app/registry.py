"""Auto-discovery of algorithm scripts under ``algorithms/``.

Any ``.py`` file that defines a ``run`` function decorated with ``@algorithm``
is registered. The category is taken from the metadata (falling back to the
containing folder name). Each algorithm gets a stable id: ``<category>/<slug>``.
"""

from __future__ import annotations

import importlib.util
from dataclasses import dataclass
from pathlib import Path
from typing import Callable

from dsa_trace.metadata import AlgorithmMeta

ALGORITHMS_DIR = Path(__file__).resolve().parent.parent / "algorithms"


@dataclass
class AlgorithmEntry:
    id: str
    slug: str
    meta: AlgorithmMeta
    func: Callable
    path: Path

    def to_dict(self) -> dict:
        return {"id": self.id, "slug": self.slug, **self.meta.to_dict()}


def _load_module(path: Path):
    # Unique module name per path so files with the same stem don't clash.
    mod_name = f"dsa_algo_{path.parent.name}_{path.stem}"
    spec = importlib.util.spec_from_file_location(mod_name, path)
    if spec is None or spec.loader is None:
        return None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def discover() -> dict[str, AlgorithmEntry]:
    registry: dict[str, AlgorithmEntry] = {}
    if not ALGORITHMS_DIR.exists():
        return registry
    for path in sorted(ALGORITHMS_DIR.rglob("*.py")):
        if path.name.startswith("_"):
            continue
        module = _load_module(path)
        func = getattr(module, "run", None) if module else None
        meta: AlgorithmMeta | None = getattr(func, "__dsa_meta__", None)
        if func is None or meta is None:
            continue
        slug = path.stem
        category = meta.category or path.parent.name
        algo_id = f"{category}/{slug}"
        registry[algo_id] = AlgorithmEntry(
            id=algo_id, slug=slug, meta=meta, func=func, path=path
        )
    return registry
