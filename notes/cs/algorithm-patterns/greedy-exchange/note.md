---
title: "Greedy Exchange Arguments"
sources: []
requires: [cs/algorithm-patterns/greedy-algorithms]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

To justify a greedy order, take any optimal solution and show that swapping two neighbours that disagree with the greedy order does not make it worse.

::: {#prp-exchange-argument .proposition name="Exchange argument"}

Suppose a solution is an ordering of items and a cost $C(\pi)$ is a sum of terms each depending only on the set before the item and the item itself. If for every optimal $\pi$ having adjacent items $x,y$ out of the greedy order, swapping them gives $C(\pi')\le C(\pi)$, then repeating swaps (at most $\binom n2$, since each removes one inversion) turns $\pi$ into the greedy order without increasing the cost. So the greedy order is optimal.

:::

::: {#exm-exchange-coins .example name="Moving surplus along a line"}

Given a line of $n$ cells with $a_i$ coins and target $b_i$ with equal totals, the number of single-step coin moves is $\sum_i|P_i|$ where $P_i=\sum_{j\le i}(a_j-b_j)$. Any solution must move at least $|P_i|$ coins across the border between cells $i$ and $i+1$, and moving the surplus in one direction without back-and-forth meets this bound. The same prefix-sum form solves food-division style problems; on a cycle the best cut point is the median of the prefix sums (`cs/sorting/selection`).

:::

::: {#exm-exchange-pairs .example name="Assigning two kinds of workers"}

To send $n$ people to one of two groups of fixed sizes at costs $a_i$, $b_i$, sort by $a_i-b_i$ and send the first group to the side with larger saving. If an optimal solution sent $x$ to group A and $y$ to group B with $a_x-b_x>a_y-b_y$, swapping them changes the cost by $(a_y-b_y)-(a_x-b_x)<0$, a contradiction; the claim follows.

:::

Finish with a check against brute force on small inputs, because a wrong exchange argument usually fails there.
