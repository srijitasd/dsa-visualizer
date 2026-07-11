"""Breadth-First Search — explore a graph level by level using a queue."""

from collections import deque

from dsa_trace import Tracer, algorithm

_DEFAULT = {
    "nodes": [0, 1, 2, 3, 4, 5],
    "edges": [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]],
    "start": 0,
}


@algorithm(
    name="Breadth-First Search",
    category="graph",
    complexity={"time": "O(V + E)", "space": "O(V)"},
    tags=["graph", "bfs", "traversal"],
    default_input=_DEFAULT,
)
def run(payload: dict, t: Tracer) -> list:
    nodes = payload["nodes"]
    edges = payload["edges"]
    start = payload.get("start", nodes[0])

    adj: dict = {n: [] for n in nodes}
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)  # undirected

    graph = {"nodes": nodes, "edges": edges}
    visited: list = []
    order: list = []
    q = deque([start])
    visited.append(start)

    t.snapshot(graph, structure="graph", current=start, visited=list(visited),
               frontier=list(q), note=f"start BFS at {start}")
    while q:
        node = q.popleft()
        order.append(node)
        t.snapshot(graph, structure="graph", current=node, visited=list(visited),
                   frontier=list(q), note=f"visit {node}")
        for nb in adj[node]:
            if nb not in visited:
                visited.append(nb)
                q.append(nb)
                t.snapshot(graph, structure="graph", current=node,
                           visited=list(visited), frontier=list(q),
                           note=f"discover {nb} -> enqueue")
    t.snapshot(graph, structure="graph", visited=list(visited),
               note=f"BFS order: {order}")
    return order
