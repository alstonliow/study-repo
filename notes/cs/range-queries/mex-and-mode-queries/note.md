---
title: "Mex and Mode Queries"
sources: []
requires: [cs/range-queries/segment-trees]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

Two sliding or range statistics have no inverse operation, so prefix sums fail: the *mex* (smallest non-negative integer missing) and the *mode* (most frequent value).

::: {#prp-mex-queries .proposition name="Mex by a segment tree"}

Keep $\mathrm{cnt}[v]$, the number of occurrences of value $v$ in the current window. A segment tree over the values $0..n$ stores, per node, the number of values in its range with $\mathrm{cnt}>0$. The mex is the leftmost leaf with $\mathrm{cnt}=0$: at each node go left if the left child's stored count is smaller than its range length, otherwise go right. Adding or removing one element is a point update, so a window slide and its mex cost $O(\log n)$.

:::

::: {#prp-mode-queries .proposition name="Mode by counting frequencies of frequencies"}

Keep $\mathrm{cnt}[v]$ and $\mathrm{freq}[k]$, the number of values occurring exactly $k$ times. Adding $x$ moves one unit from $\mathrm{freq}[\mathrm{cnt}[x]]$ to $\mathrm{freq}[\mathrm{cnt}[x]+1]$; the maximum count rises by one when the new count exceeds it. Removing $x$ lowers the maximum count by one exactly when $\mathrm{freq}[\text{max}]$ becomes $0$. So the maximum frequency is maintained in $O(1)$ per step.

:::

If the mode value itself is wanted, keep the values with each count in an ordered set (one set per count), or pair the counts $(\mathrm{cnt}[v],v)$ in a balanced tree; each step then costs $O(\log n)$. For arbitrary ranges rather than sliding windows, offline square-root ordering of the queries (Mo's algorithm) reuses the same add and remove steps.
