"""FastAPI app exposing the algorithm registry and runner.

Endpoints
---------
GET  /api/health                      -> liveness check
GET  /api/algorithms                  -> list all algorithms grouped by category
GET  /api/algorithms/{category}/{slug}-> single algorithm's metadata
POST /api/run/{category}/{slug}       -> run it, return the trace
"""

from __future__ import annotations

from collections import defaultdict
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from .registry import discover
from .runner import RunError, run_algorithm

app = FastAPI(title="DSA Visualizer API", version="0.1.0")

# The Next.js dev server usually takes 3000, but falls back to another port
# (3001, 3002, 3003, ...) if it's busy. Allow any localhost port in dev.
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"http://(localhost|127\.0\.0\.1):\d+",
    allow_methods=["*"],
    allow_headers=["*"],
)

# Registry is discovered once at import. Restart the server after adding a
# script, or hit /api/reload during development.
_REGISTRY = discover()


class RunRequest(BaseModel):
    input: Any | None = None


@app.get("/api/health")
def health() -> dict:
    return {"status": "ok", "algorithms": len(_REGISTRY)}


@app.post("/api/reload")
def reload() -> dict:
    global _REGISTRY
    _REGISTRY = discover()
    return {"status": "reloaded", "algorithms": len(_REGISTRY)}


@app.get("/api/algorithms")
def list_algorithms() -> dict:
    by_category: dict[str, list] = defaultdict(list)
    for entry in _REGISTRY.values():
        by_category[entry.meta.category].append(entry.to_dict())
    categories = [
        {"category": cat, "algorithms": sorted(items, key=lambda a: a["name"])}
        for cat, items in sorted(by_category.items())
    ]
    return {"categories": categories}


@app.get("/api/algorithms/{category}/{slug}")
def get_algorithm(category: str, slug: str) -> dict:
    entry = _REGISTRY.get(f"{category}/{slug}")
    if entry is None:
        raise HTTPException(status_code=404, detail="algorithm not found")
    return entry.to_dict()


@app.post("/api/run/{category}/{slug}")
def run(category: str, slug: str, req: RunRequest) -> dict:
    entry = _REGISTRY.get(f"{category}/{slug}")
    if entry is None:
        raise HTTPException(status_code=404, detail="algorithm not found")
    try:
        return run_algorithm(entry, req.input)
    except RunError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
