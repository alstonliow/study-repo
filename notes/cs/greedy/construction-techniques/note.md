---
title: "Construction Techniques"
sources: []
requires: [math/discrete/proof/induction]
aliases: [cs/algorithm-patterns/construction-techniques]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

A *construction* problem asks for any object satisfying conditions. The usual work is to find a pattern for small cases and prove it extends.

::: {#prp-construction-induction .proposition name="Build from $n$ to $n+1$ or $n+2$"}

Solve the base cases by hand or brute force, then give a rule that builds a valid object of size $n$ from a valid object of a smaller size, often $n-1$ or $n-2$. If the rule goes from size $n-c$ to size $n$, the base cases are the first $c$ sizes. Impossibility is shown by an invariant, a parity or colouring argument, so check it before searching for a construction.

:::

Techniques that recur:

- *Local pattern repeated.* A small block is tiled across the grid: $2\times2$ blocks for a checkerboard colouring, $2\times3$ blocks of two L-shaped trominoes for a tromino filling. Sizes that the block does not divide need a second block, found by brute force.
- *Sort and pair.* Pair the $i$-th smallest with the $i$-th largest to balance sums, or place elements alternately from both ends.
- *Greedy with a feasibility check.* Fill positions left to right with the smallest value that still leaves the rest completable, as in finding the lexicographically smallest permutation with a given property.
- *Use up the largest items.* Find a rule that places a whole block of the largest items at once, so that the same problem with fewer items remains. A number fact can supply the block: for every $n\ge1$ there is a prime $p$ with $n<p\le2n$ (Bertrand's postulate, not proved here).
- *Brute force to find the pattern.* Print all valid objects for $n\le 8$, look at the lexicographically first one, and conjecture its shape.

Working inwards from both ends is worked in @exm-distinct-differences, and an invariant followed by one pattern for all sizes in @exm-dominoes-two-cells-removed.

Every construction should be checked by a small validator on random sizes before submission.
