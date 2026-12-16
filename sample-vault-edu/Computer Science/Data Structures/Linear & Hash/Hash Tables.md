---
tags: [cs, data-structures]
---
# Hash Tables

A hash table maps keys to array buckets using a hash function $h(k) \bmod m$.

- **Average lookup / insert / delete**: $O(1)$ (see [[Big-O Notation]])
- **Worst case** (all keys collide): $O(n)$

## Collision Resolution

1. **Separate chaining**: each bucket holds a linked list or small dynamic array.
2. **Open addressing**: probe the table linearly, quadratically, or with double hashing.

> [!note] Load factor
> Keep $\alpha = \frac{n}{m} \le 0.75$ by resizing and rehashing when the table fills up.
