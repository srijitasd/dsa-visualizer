"""Inorder Traversal of a binary tree (left, node, right).

The tree is given in level-order array form, where ``None`` marks a missing
child. For a node at index ``i``, its children are at ``2i+1`` and ``2i+2`` —
so the visualizer can lay the tree out purely from indices.

On a binary *search* tree, inorder visits values in sorted order.
"""

from dsa_trace import Tracer, algorithm

# Level-order BST:
#             8
#           /   \
#          3     10
#         / \      \
#        1   6      14
#           / \    /
#          4   7  13
_DEFAULT = [8, 3, 10, 1, 6, None, 14, None, None, 4, 7, None, None, 13, None]


@algorithm(
    name="Inorder Traversal",
    category="tree",
    complexity={"time": "O(n)", "space": "O(h)"},
    tags=["tree", "dfs", "recursion"],
    default_input=_DEFAULT,
)
def run(tree: list, t: Tracer) -> list:
    visited: list[int] = []

    def exists(i: int) -> bool:
        return 0 <= i < len(tree) and tree[i] is not None

    def inorder(i: int) -> None:
        if not exists(i):
            return
        t.snapshot(tree, structure="tree", current=i, visited=list(visited),
                   note=f"enter node {tree[i]}, go left")
        inorder(2 * i + 1)
        visited.append(i)
        t.snapshot(tree, structure="tree", current=i, visited=list(visited),
                   note=f"visit {tree[i]}")
        inorder(2 * i + 2)

    t.snapshot(tree, structure="tree", note="start inorder (left, node, right)")
    inorder(0)
    order = [tree[i] for i in visited]
    t.snapshot(tree, structure="tree", visited=list(visited),
               note=f"inorder: {order}")
    return order
