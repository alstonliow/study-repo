---
title: "Divide and Conquer"
sources: [mit6046-2, mit6046r-1, clrs3e-4]
requires: [cs/sorting/merge-sort]
aliases: [cs/algorithm-design/divide-and-conquer]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 2 and Recitation 1, in our own wording; proofs written out in steps. On 2026-11-25 the algorithms moved to their own notes (one algorithm per note, SPEC §8.6); this note is their overview. -->

How can we solve a large problem if we can already solve smaller ones of the same kind?

*Divide and conquer*: split a problem of size $n$ into $a$ subproblems of size $n/b$, solve them recursively, and combine the answers. The running time satisfies $T(n)=aT(n/b)+(\text{divide and combine time})$, solved by the master theorem (@thm-master-theorem).

The three cases of the master theorem are worked level by level for $a=4$ and $b=2$ in @exm-dc-three-driving-functions.

## Designing the combine step

The recursive calls handle everything that lies inside one half. What is left is what *crosses* the cut, and the design of the algorithm is mostly the design of this step. If it takes $O(n)$ time with two halves, the total is $O(n\log n)$.

::: {#prp-counting-inversions .proposition name="Counting inversions"}

An *inversion* of $A[0..n-1]$ is a pair $i<j$ with $A[i]>A[j]$. All inversions are counted in $O(n\log n)$ time by merge sort (@def-merge-sort): whenever the merge takes an item from the right half $R$, add the number of items still left in $L$.

:::

::: {.proof}

1. An inversion lies in the left half, or in the right half, or has $i$ in the left half and $j$ in the right half. The recursive calls count the first two kinds.

2. For the third kind, sorting each half first changes no pair, since only the halves of $i$ and $j$ matter. When the merge takes $y$ from $R$, the items already taken from $L$ are at most $y$, and those still in $L$ are larger than $y$, because on ties the merge takes from $L$. So exactly the remaining items of $L$ form crossing inversions with $y$.

3. The extra work is one addition per item, so the time is that of merge sort (@thm-merge-sort).

:::

For $L=[2,4,5]$ and $R=[1,3]$, taking $1$ adds $3$ and taking $3$ adds $2$: five crossing inversions.

A second tool: if a combine step needs the items in some sorted order, do not sort in every call, which costs $O(n\log n)$ per level. Sort once before the first call. When the items are split into two halves, go through the sorted list and append each item to the list of its half. Both lists are then sorted, after $O(n)$ steps.

## The algorithms

Each algorithm has its own note: the convex hull (@sec-cs-computational-geometry-convex-hull), selection in linear time by the median of medians (@sec-cs-selection-median-of-medians) and Strassen's matrix multiplication (@sec-cs-algorithm-topics-strassen). Merge sort (@sec-cs-sorting-merge-sort) is another example.

| algorithm | recurrence | time |
|---|---|---|
| convex hull (@def-hull-divide-conquer) | $T(n)=2T(n/2)+O(n)$ | $O(n\log n)$ |
| median of medians (@thm-median-of-medians) | $T(n)\le T(\lceil n/5\rceil)+T(\frac{7n}{10}+6)+O(n)$ | $O(n)$ |
| Strassen (@thm-strassen) | $T(n)=7T(n/2)+O(n^2)$ | $O(n^{\log_27})$ |
