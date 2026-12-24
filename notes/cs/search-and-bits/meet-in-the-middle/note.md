---
title: "Meet in the Middle"
sources: []
requires: [cs/sorting/binary-search, cs/dp-knapsack/subset-sum]
aliases: [cs/algorithm-patterns/meet-in-the-middle]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-01 for the CSES and Codeforces search problems, in our own wording. TODO: add a source. -->

Brute force over $2^n$ choices is too slow for $n=40$, but $2^{20}\approx10^6$ is cheap. *Meet in the middle* splits the input into two halves, enumerates each half separately, and combines the two lists in near-linear time.

::: {#def-mitm .definition name="Meet in the middle"}

Split the items into halves $L,R$ with $|L|,|R|\approx n/2$. Enumerate all $2^{|L|}$ partial solutions of $L$ and all $2^{|R|}$ of $R$, each with a summary value (a sum, a XOR, a state). A full solution is a pair (partial of $L$, partial of $R$) whose summaries *compatible*, and the pairs are found by sorting, hashing or two pointers instead of testing all $2^n$ pairs.

:::

::: {#thm-mitm-subset-sum .theorem name="Subset sums in $O(2^{n/2}n)$"}

Given integers $x_1,\dots,x_n$ and a target $t$, one can count the subsets with sum $t$ in $O(2^{n/2}\cdot n)$ time and $O(2^{n/2})$ space.

:::

::: {.proof}

1. Let $A$ be the multiset of the $2^{\lceil n/2\rceil}$ subset sums of the first half and $B$ that of the second half. A subset of all items has sum $t$ iff it consists of a subset of the first half with sum $a$ and one of the second half with sum $t-a$.

2. Sort $B$ (or build a hash map of counts). The answer is $\sum_{a\in A}\#\{b\in B: b=t-a\}$, each term found by binary search in $O(n)$ time.

3. Generating the lists takes $O(2^{n/2})$ time if they are built by merging (adding one item at a time and merging the sorted lists), and the sorting dominates otherwise. $\square$

:::

::: {#exm-mitm-1 .example name="Number of subsets with sum at most $t$"}

With items $1,2,3,4$ and $t=5$, the halves $\{1,2\},\{3,4\}$ give sums $A=\{0,1,2,3\}$ and $B=\{0,3,4,7\}$. For each $a$, count the $b\le 5-a$: $a=0$: $\{0,3,4\}$, $a=1$: $\{0,3,4\}$, $a=2$: $\{0,3\}$, $a=3$: $\{0\}$, so the answer is $3+3+2+1=9$. Sorted lists and two pointers replace the binary searches.

:::

```{=latex}
\begin{algorithm}
\caption{Subsets with sum at most $t$, by halves}
\begin{algorithmic}
\INPUT Integers $x_1,\dots,x_n\ge0$, bound $t$
\OUTPUT The number of subsets with sum at most $t$
\STATE $A\gets$ the sorted subset sums of $x_1,\dots,x_{\lfloor n/2\rfloor}$; $B\gets$ those of the other items
\STATE $q\gets|B|$; $count\gets0$
\FOR{$a$ in $A$, in increasing order}
    \WHILE{$q>0$ and $B[q]>t-a$}
        \STATE $q\gets q-1$
    \ENDWHILE
    \STATE $count\gets count+q$ \COMMENT{$B[1..q]$ are the partners of $a$}
\ENDFOR
\RETURN $count$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-meet-in-the-middle-1 .animation}
The two pointers on the lists of @exm-mitm-1: $q$ only moves down while $a$ moves up.
:::

The summary of a half must be small and combine independently (sums, XORs, a path of a grid reaching the diagonal). Typical uses: subset sums and knapsack with small $n$ but huge values, grid path counting with $n+m\le40$ where the middle antidiagonal is the meeting point, and searches whose state splits into two independent halves. The cost $2^{n/2}$ often needs the combination step to be $O(\log)$ per element.
