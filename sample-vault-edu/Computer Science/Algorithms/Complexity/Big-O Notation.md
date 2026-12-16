---
tags: [cs, algorithms, complexity]
---
# Big-O Notation

Big-O describes the upper bound of an algorithm's growth rate as input size $n \to \infty$.

| Complexity | Name | Example |
|---|---|---|
| $O(1)$ | Constant | Lookup in [[Hash Tables]] |
| $O(\log n)$ | Logarithmic | Binary search / balanced [[Trees & Heaps]] |
| $O(n)$ | Linear | Scanning an array |
| $O(n \log n)$ | Linearithmic | Merge sort (see [[Master Theorem]]) |
| $O(V + E)$ | Linear in graph | BFS / DFS in [[Graph Traversal]] |

> [!tip] Rule of thumb
> Drop constant factors and lower-order terms: $3n^2 + 5n + 2 \in O(n^2)$.
