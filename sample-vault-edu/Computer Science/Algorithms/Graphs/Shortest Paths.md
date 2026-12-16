---
tags: [cs, algorithms, graphs]
---
# Shortest Paths

Finding minimum-cost paths in a weighted graph extends [[Graph Traversal]]:

- **Dijkstra's algorithm**: non-negative weights; runs in $O((V + E)\log V)$ using a min-heap from [[Trees & Heaps]].
- **Bellman–Ford**: handles negative edge weights in $O(VE)$ and detects negative cycles.
- **Floyd–Warshall**: all-pairs shortest paths in $O(V^3)$.
