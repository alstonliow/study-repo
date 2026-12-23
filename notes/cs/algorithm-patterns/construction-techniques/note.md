---
title: "Construction Techniques"
sources: []
requires: [math/discrete/proof/induction]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

A *construction* problem asks for any object satisfying conditions. The usual work is to find a pattern for small cases and prove it extends.

::: {#prp-construction-induction .proposition name="Build from $n$ to $n+1$ or $n+2$"}

Solve the base cases by hand or brute force, then give a rule that extends a valid object of size $n$ to size $n+1$ (or $n+2$). If the rule needs a different case for each residue of $n$ modulo $c$, the base cases are the first $c$ sizes. Impossibility is shown by an invariant, a parity or colouring argument, so check it before searching for a construction.

:::

Techniques that recur:

- *Local pattern repeated.* A block of $2\times2$ or $3\times3$ cells tiled across the grid, with the corner cases handled separately. Tromino fillings and checkerboard colourings are of this kind.
- *Sort and pair.* Pair the $i$-th smallest with the $i$-th largest to balance sums, or place elements alternately from both ends.
- *Greedy with a feasibility check.* Fill positions left to right with the smallest value that still leaves the rest completable, as in lexicographically smallest permutations such as the $k$-th permutation with a property.
- *Sieve for number conditions.* For a permutation whose adjacent sums are prime, sort values by parity (sums of an even and an odd number can be prime, two evens or two odds cannot except through $2$), then search the resulting alternating arrangement with a prime sieve.
- *Brute force to find the pattern.* Print all valid objects for $n\le 8$, look at the lexicographically first one, and conjecture its shape.

Working inwards from both ends is worked in @exm-distinct-differences, and an invariant followed by one pattern for all sizes in @exm-dominoes-two-cells-removed.

Every construction should be checked by a small validator on random sizes before submission.
