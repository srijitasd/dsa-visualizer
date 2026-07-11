# DSA Visual Learning Platform

Practice data structures & algorithms in **Python**, and watch each script play
out **visually** in the browser. You write the Python; the frontend animates it.

```
dsa/
├── backend/      FastAPI + the `dsa_trace` tracer library + your practice scripts
└── frontend/     Next.js visualizer
```

## How it works

1. You write an algorithm in `backend/algorithms/<category>/<name>.py`.
2. You sprinkle `t.snapshot(...)` calls at interesting moments.
3. The backend auto-discovers the script and exposes it over HTTP.
4. The frontend lists it, runs it, and animates the recorded steps.

```
Next.js  ──HTTP──▶  FastAPI  ──runs──▶  your_script.py
   ◀── trace[] ──   (runner)  ◀── snapshots ── t.snapshot(arr, compare=[0,1])
```

## Running it

### Backend (terminal 1)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8003
```

- API docs: http://localhost:8003/docs
- Run tests: `pytest`

### Frontend (terminal 2)

```powershell
cd frontend
npm install      # already done during setup
npm run dev
```

- App: http://localhost:3000

## Adding a new algorithm

Create `backend/algorithms/<category>/<name>.py` with a decorated `run(input, t)`:

```python
from dsa_trace import Tracer, algorithm

@algorithm(
    name="Selection Sort",
    category="array",
    complexity={"time": "O(n^2)", "space": "O(1)"},
    tags=["sorting"],
    default_input=[5, 2, 8, 1],
)
def run(arr, t: Tracer):
    t.snapshot(arr, note="start")
    # ... your logic, calling t.snapshot / t.compare / t.swap along the way
    t.done(arr)
    return arr
```

The backend caches the registry at startup, so after adding a file either
restart `uvicorn` (it auto-reloads on file changes) or POST `/api/reload`.

### Highlight keys the array visualizer understands

| key       | value             | meaning              |
| --------- | ----------------- | -------------------- |
| `compare` | `[i, j]`          | cells being compared |
| `swap`    | `[i, j]`          | cells being swapped  |
| `sorted`  | `[i, ...]`        | cells settled        |
| `found`   | `[i]`             | search hit           |
| `pointer` | `{"lo":0,"hi":5}` | labelled pointers    |

## Categories (folders)

`array/` · `string/` · `linkedlist/` · `stack/` · `tree/` · `graph/` — add more
folders freely; the category comes from the `@algorithm` metadata.

## Roadmap

- [x] Array visualizer (sorting + searching)
- [ ] Linked-list visualizer
- [ ] Tree visualizer
- [ ] Graph visualizer

New structures are additive: emit a new `structure` from Python and register a
matching component in `frontend/components/visualizers/index.tsx`.

## Metadata enrichment

The `@algorithm(...)` decorator is where display metadata lives (name,
complexity, tags, description, default input). Ask Claude Code to fill these in
for any script — that's the "enrich with metadata" workflow.
