---
title: "Quicksort"
sources: [mit6046-6, mit6046r-4, clrs3e-7]
requires: [cs/sorting/comparison-sorting, cs/algorithms/randomized-algorithms]
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 6 and Recitation 4, in our own wording; proofs written out in steps. Split from cs/algorithms/randomized-algorithms on 2026-11-25 (one algorithm per note, SPEC §8.6). -->

Merge sort needs a second array. Can we sort by moving items only within the array, and still be fast? Choose one item, bring the smaller ones to its left and the larger ones to its right, and it stands in its final place. Then sort both sides in the same way.

::: {#def-quicksort .definition name="Quicksort"}

*Quicksort* of an array of distinct items: if it has at most one item, stop. Otherwise choose a *pivot* $x$, partition the other items into $L=\{y<x\}$ and $G=\{y>x\}$ in $O(n)$ time, and sort $L$ and $G$ recursively. In *randomized quicksort* the pivot is chosen uniformly at random among the current items.

:::

```{=latex}
\begin{algorithm}
\caption{Randomized quicksort}
\begin{algorithmic}
\INPUT An array $S$ of distinct items
\OUTPUT $S$ sorted
\IF{$|S|\le1$}
    \RETURN $S$
\ENDIF
\STATE $x\gets$ an item of $S$ chosen uniformly at random
\STATE $L\gets\{y\in S:y<x\}$; $G\gets\{y\in S:y>x\}$
\RETURN quicksort$(L)$, then $x$, then quicksort$(G)$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-quicksort-1 .animation}
Randomized quicksort on the array of @fig-randomized-algorithms-1, partitioned in place, with its call stack.
:::

::: {#fig-randomized-algorithms-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (q0) at (5.50,0.00) {6 2 9 \textbf{4} 7 1 8 3 5};
\node[box] (q1) at (2.75,-0.95) {\textbf{2} 1 3};
\node[box] (q2) at (1.38,-1.90) {1};
\draw (q1) -- (q2);
\node[box] (q3) at (4.12,-1.90) {3};
\draw (q1) -- (q3);
\draw (q0) -- (q1);
\node[box] (q4) at (8.25,-0.95) {6 9 \textbf{7} 8 5};
\node[box] (q5) at (6.88,-1.90) {\textbf{6} 5};
\node[box] (q6) at (6.19,-2.85) {5};
\draw (q5) -- (q6);
\draw (q4) -- (q5);
\node[box] (q7) at (9.62,-1.90) {9 \textbf{8}};
\node[box] (q8) at (10.31,-2.85) {9};
\draw (q7) -- (q8);
\draw (q4) -- (q7);
\draw (q0) -- (q4);
\end{tikzpicture}
\end{center}
```

One run of randomized quicksort on $6,2,9,4,7,1,8,3,5$; the pivot of each call is in bold. Two items are compared only if one of them is a pivot while both are in the same call: $1$ and $9$ are never compared, because the pivot $4$ separates them first.

:::

With a fixed pivot rule (such as the first item), a sorted input gives $T(n)=T(n-1)+\Theta(n)=\Theta(n^2)$. Choosing the median as pivot (@thm-median-of-medians) gives $\Theta(n\log n)$ in the worst case but with large constants. A random pivot is simple and fast in expectation, for every input.

Partitioning by one scan and the expected number of comparisons for four items are worked in @exm-partition-by-scan and @exm-quicksort-expected-four.

::: {#thm-randomized-quicksort .theorem name="Randomized quicksort"}

Randomized quicksort makes at most $2n\ln n$ comparisons in expectation on any input of $n$ distinct items. So it runs in $O(n\log n)$ expected time.

:::

::: {.proof}

1. Let $z_1<\dots<z_n$ be the items in sorted order and $X_{ij}$ the indicator that $z_i$ and $z_j$ are ever compared ($i<j$). Two items are compared only when one of them is the pivot, and never again afterwards, so the number of comparisons is $X=\sum_{i<j}X_{ij}$.

2. Consider the items $Z_{ij}=\{z_i,\dots,z_j\}$. They stay together in one subarray until the first time a pivot is chosen from $Z_{ij}$. If that pivot is $z_i$ or $z_j$, they are compared; if it is strictly between, they are separated and never compared.

3. That pivot is chosen uniformly from a subarray that contains all of $Z_{ij}$. Given that it lies in $Z_{ij}$, each of the $j-i+1$ items of $Z_{ij}$ is equally likely, so $\Pr(X_{ij}=1)=\frac2{j-i+1}$.

4. By linearity (@thm-linearity-of-expectation),
   $$E[X]=\sum_{i<j}\frac2{j-i+1}\le\sum_{i=1}^n\sum_{k=2}^{n}\frac2k=2n(H_n-1)\le2n\ln n,$$
   where $k=j-i+1$ and $H_n\le1+\ln n$ by @cor-harmonic-bounds.

:::

## In place, and with equal items

In a program the parts $L$ and $G$ are not copied: the items are rearranged inside the array. Equal items need care. If every item equal to the pivot goes to the same side, an array of $n$ equal items costs $\Theta(n^2)$ comparisons, whatever the pivots are. So partition into *three* parts and leave the middle one alone.

```{=latex}
\begin{algorithm}
\caption{Randomized quicksort of $A[a..b-1]$ in place}
\begin{algorithmic}
\INPUT Array $A$, indices $a\le b$
\OUTPUT $A[a..b-1]$ sorted
\WHILE{$b-a\ge2$}
    \STATE $x\gets A[r]$ for $r$ uniformly random in $\{a,\dots,b-1\}$
    \STATE $\ell\gets a$; $i\gets a$; $g\gets b$
    \WHILE{$i<g$}
        \IF{$A[i]<x$}
            \STATE swap $A[i]$ and $A[\ell]$; $\ell\gets\ell+1$; $i\gets i+1$
        \ELSIF{$A[i]>x$}
            \STATE $g\gets g-1$; swap $A[i]$ and $A[g]$ \COMMENT{$i$ stays: the new $A[i]$ is not yet tested}
        \ELSE
            \STATE $i\gets i+1$
        \ENDIF
    \ENDWHILE
    \STATE quicksort the shorter of $A[a..\ell-1]$ and $A[g..b-1]$
    \STATE let $a,b$ be the bounds of the longer one \COMMENT{no recursive call}
\ENDWHILE
\end{algorithmic}
\end{algorithm}
```

*Invariant of the inner loop:* the items of $A[a..\ell-1]$ are smaller than $x$, those of $A[\ell..i-1]$ equal $x$, those of $A[g..b-1]$ are larger, and $A[i..g-1]$ is not yet tested. At the end $i=g$, so everything is tested and the middle part is in its final place.

*Depth.* The recursive call gets at most half of the items, so there are never more than $1+\log_2n$ calls open at once. Recursing on both parts can open $n$ calls, enough to overflow the call stack for large $n$.

The bound of @thm-randomized-quicksort also holds with equal items. Number them in some sorted order $z_1,\dots,z_n$. If the first pivot from $Z_{ij}$ lies strictly between $z_i$ and $z_j$, then afterwards these two are not in the same part, or at least one of them is in the finished middle part. So $\Pr(X_{ij}=1)\le\frac2{j-i+1}$, and the sum is the same.
