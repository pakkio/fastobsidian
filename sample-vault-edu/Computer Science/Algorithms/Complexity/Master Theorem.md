---
tags: [cs, algorithms, complexity]
---
# Master Theorem

Solves divide-and-conquer recurrences of the form:

$$T(n) = a\,T\!\left(\frac{n}{b}\right) + f(n)$$

with $a \ge 1$, $b > 1$, and critical exponent $c_{\text{crit}} = \log_b a$.

- **Case 1**: $f(n) = O(n^{c_{\text{crit}} - \varepsilon}) \implies T(n) = \Theta(n^{c_{\text{crit}}})$
- **Case 2**: $f(n) = \Theta(n^{c_{\text{crit}}}) \implies T(n) = \Theta(n^{c_{\text{crit}}} \log n)$
- **Case 3**: $f(n) = \Omega(n^{c_{\text{crit}} + \varepsilon}) \implies T(n) = \Theta(f(n))$

See [[Big-O Notation]] for asymptotic notation fundamentals.
