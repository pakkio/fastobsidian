---
tags: [cs, data-structures]
---
# Trees & Heaps

Hierarchical structures that organize keys for fast ordered access.

```mermaid
flowchart TD
  R((10)) --> L((15))
  R --> Ri((20))
  L --> LL((30))
  L --> LR((40))
```

- **Binary Search Tree (BST)**: left subtree $<$ node $<$ right subtree; balanced variants give $O(\log n)$ operations.
- **Min-Heap**: parent $\le$ children; `extract-min` runs in $O(\log n)$ and powers Dijkstra's algorithm in [[Shortest Paths]].
