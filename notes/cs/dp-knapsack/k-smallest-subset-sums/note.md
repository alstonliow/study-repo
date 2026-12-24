---
title: "K Smallest Subset Sums"
sources: []
requires: [cs/heaps/binary-heaps, cs/dp-knapsack/subset-sum]
aliases: [cs/algorithm-design/k-smallest-subset-sums]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

Among the $2^n$ subset sums of $a_1\le\dots\le a_n$ (all non-negative), the $k$ smallest are found without enumerating them all, in $O(n+k\log k)$ time.

::: {#prp-k-subset-sums .proposition name="Heap over subsets"}

Start with the empty set, of sum $0$. From a subset whose largest chosen index is $j$ derive at most two subsets: *extend* it by $a_{j+1}$ (sum $+a_{j+1}$) and *shift* it by replacing $a_j$ with $a_{j+1}$ (sum $+a_{j+1}-a_j$). Every subset is produced exactly once from its parent, and both children have sum at least that of the parent. So popping from a min-heap yields sums in nondecreasing order.

:::

::: {.proof}

1. *Uniqueness.* A non-empty subset with largest index $j$ comes from its parent by undoing the last operation: if $j-1$ is also chosen, it arose by extension from the subset without $j$; otherwise by shifting from the subset with $j-1$ in place of $j$. The first case: the parent has largest index $j-1$, the second: the same count of elements at lower indices. This parent is unique.

2. *Order.* Each child's sum is the parent's sum plus $a_{j+1}$ or plus $a_{j+1}-a_j\ge0$, so children do not precede parents in sum.

3. Since a popped subset is the minimum in the heap and all subsets with smaller sum are descendants of already popped ones, the $k$ pops are the $k$ smallest. $\square$

:::

```{=latex}
\begin{algorithm}
\caption{The $k$ smallest subset sums}
\begin{algorithmic}
\INPUT $0\le a_1\le\dots\le a_n$ and $k$
\OUTPUT The $k$ smallest subset sums
\STATE $H\gets\{(0,0)\}$, pairs (sum, last index)
\WHILE{$H\ne\emptyset$}
    \STATE pop the least $(s,j)$ from $H$; output $s$
    \IF{$k$ sums are output}
        \STATE stop
    \ENDIF
    \IF{$j<n$}
        \STATE push $(s+a_{j+1},\,j+1)$
        \IF{$j\ge1$}
            \STATE push $(s+a_{j+1}-a_j,\,j+1)$
        \ENDIF
    \ENDIF
\ENDWHILE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-k-smallest-subset-sums-1 .animation}
The heap of @exm-k-subset-sums-1: every pop outputs the next sum and pushes the extension and the shift of its subset, until eight sums are output.
:::

Each pop pushes at most two entries, so the heap holds $O(k)$ items. With negative numbers, add $-\sum_{a_i<0}a_i$ to everything first: replace each negative $a_i$ by $|a_i|$ and treat choosing it as *not* taking the original.
