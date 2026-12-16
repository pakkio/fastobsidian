---
tags: [cs, algorithms, graphs]
---
# Graph Traversal

Visiting every reachable vertex of a graph $G = (V, E)$ takes $O(|V| + |E|)$ time (see [[Big-O Notation]]).

```mermaid
flowchart LR
  A((A)) --> B((B))
  A --> C((C))
  B --> D((D))
  C --> D
  C --> E((E))
```

## BFS vs DFS

- **Breadth-First Search (BFS)** uses a queue and finds unweighted [[Shortest Paths]].
- **Depth-First Search (DFS)** uses a stack or recursion and powers topological sorting and cycle detection.
