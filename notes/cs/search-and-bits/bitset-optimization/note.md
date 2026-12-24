---
title: "Bitset Optimization"
sources: []
requires: [cs/data-representation/bits-and-bit-operations]
aliases: [cs/algorithm-patterns/bitset-optimization]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-01 for the CSES bitwise problems, in our own wording. TODO: add a source. -->

A machine word handles $w=64$ bits in one instruction. If an inner loop only combines boolean or $0/1$ entries, packing $w$ of them into one word divides the running time by $w$.

::: {#def-bitset .definition name="Bitset"}

A *bitset* of length $N$ stores $N$ bits in $\lceil N/w\rceil$ words. The operations AND, OR, XOR, shifts by $k$ and "count the ones" (popcount) take $O(N/w)$ time. In C++ this is `std::bitset<N>`.

:::

::: {#thm-bitset-speedup .theorem name="Speed-up by a factor $w$"}

If a step updates $N$ bits, each result bit being a bitwise function (AND, OR, XOR, NOT) of bits with the same index, or of bits at a fixed shift distance, then $M$ such steps take $O(MN/w)$ time instead of $O(MN)$.

:::

::: {.proof}

1. Bit $j$ of the result of a bitwise operation on two bitsets depends only on bit $j$ of the operands.

2. Each machine instruction therefore performs $w$ of the $N$ per-bit operations at once, and $\lceil N/w\rceil$ instructions cover all of them. A shift by $k$ costs the same, as every output word depends on two neighbouring input words. $\square$

:::

::: {#exm-bitset-hamming .example name="Smallest Hamming distance"}

For $n$ binary strings of length $k$, the distance of two strings is $\mathrm{popcount}(x\oplus y)$. With each string packed into $\lceil k/w\rceil$ words, all $\binom n2$ pairs cost $O(n^2k/w)$ instead of $O(n^2k)$; for $k\le 30$ a string fits in one word and the cost is $O(n^2)$ popcount operations.

:::

::: {#exm-bitset-corners .example name="Rectangles with four black corners"}

In an $n\times n$ grid, a pair of rows $(r,s)$ with common black columns $m=\mathrm{popcount}(\mathrm{row}_r\ \&\ \mathrm{row}_s)$ contains $\binom m2$ rectangles with four black corners, and $m\ge2$ detects whether one exists. Counting over all $\binom n2$ pairs of rows costs $O(n^3/w)$.

:::

::: {#exm-bitset-reach .example name="Reachability"}

The transitive closure of a graph with $n$ vertices by the Floyd–Warshall-style loop "if $i$ reaches $k$ then row $i$ |= row $k$" takes $O(n^3/w)$, as each row update is a word-wise OR.

:::

The gain is a constant factor $w$ and so applies when $n^2$ or $n^3$ is just too large, for example $n=5000$ in $O(n^3/w)$ or knapsack feasibility by shifting: $S\leftarrow S\,|\,(S\ll x)$ in $O(N/w)$ per item. Constraints that are cubic and under 2–3 seconds are often a sign of this technique.
