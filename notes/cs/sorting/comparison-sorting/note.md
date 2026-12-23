---
title: "Sorting by Comparisons"
sources: [mit6006-3, mit6006r-3]
requires: [cs/data-structures/interfaces]
aliases: [cs/data-structures/comparison-sorting]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 3 and Recitation 3, in our own wording; proofs written out in steps. Algorithms are described in words, not copied code. On 2026-11-25 the algorithms moved to their own notes (one algorithm per note, SPEC §8.6); this note is their overview. -->

## The sorting problem

::: {#def-sorting-problem .definition name="Sorting"}

*Sorting*: given an array $A$ of $n$ items with keys, output a permutation $B$ of $A$ with $B[i-1].\mathrm{key}\le B[i].\mathrm{key}$ for $1\le i<n$. A sorting algorithm is

1. *destructive* if it overwrites $A$ instead of producing a new array,
2. *in place* if it uses only $O(1)$ extra space (so it is destructive), and
3. *stable* if items with equal keys appear in $B$ in the same relative order as in $A$.

:::

Trying all $n!$ permutations and checking each in $\Theta(n)$ time ("permutation sort") is correct by exhaustion but takes $\Omega(n!\cdot n)$ time. The following algorithms do much better.

## The algorithms

Each comparison sort has its own note: selection and insertion sort (@sec-cs-sorting-elementary-sorts), merge sort (@sec-cs-sorting-merge-sort), heap sort (@sec-cs-sorting-heap-sort) and quicksort (@sec-cs-sorting-quicksort). A sorted array can then be searched by binary search (@sec-cs-sorting-binary-search). No comparison sort beats $\Omega(n\log n)$ comparisons in the worst case (@thm-comparison-sort-lower-bound).

| algorithm | worst-case time | in place | stable |
|---|---|---|---|
| selection sort (@def-selection-sort) | $\Theta(n^2)$ | yes | no |
| insertion sort (@def-insertion-sort) | $\Theta(n^2)$ | yes | yes |
| merge sort (@def-merge-sort) | $\Theta(n\log n)$ | no | yes |
| heap sort (@def-heap-sort) | $O(n\log n)$ | yes | no |
| randomized quicksort (@thm-randomized-quicksort) | $\Theta(n^2)$, $O(n\log n)$ expected | with in-place partitioning | no |

## Sorting by an order of your own

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: the algorithms path needs comparators and sweeps). No registered source states the blocks from here on; TODO: add a source if one is integrated later. -->

The algorithms above look at the keys only through comparisons, so they can sort by any order that we describe by a *comparator*: a test $x\prec y$ that says whether $x$ must come before $y$. The test must behave like $<$.

::: {#def-strict-weak-order .definition name="Strict weak order"}

Call $x$ and $y$ *tied*, written $x\sim y$, if neither $x\prec y$ nor $y\prec x$. The comparator $\prec$ is a *strict weak order* if for all $x,y,z$:

1. $x\prec x$ is false;
2. if $x\prec y$ and $y\prec z$, then $x\prec z$;
3. if $x\sim y$ and $y\sim z$, then $x\sim z$.

An output $B$ is then *sorted* if $B[j]\prec B[i]$ holds for no $i<j$.

:::

In C++ the comparator given to `std::sort` must be a strict weak order. The classic mistake is to write `<=` where `<` is meant: then $x\prec x$ is true, two items with equal keys each claim to come first, and the behaviour of the sort is undefined (it may return a wrong order or read outside the array).

::: {#prp-strict-weak-order-key .proposition name="Strict weak order means comparison by a key"}

On a finite set $X$, a comparator $\prec$ is a strict weak order if and only if there is a function $k:X\to\mathbb R$ with
$$x\prec y\iff k(x)<k(y)\qquad(x,y\in X).$$

:::

::: {.proof}

1. *If.* $k(x)<k(x)$ is false and $<$ is transitive, which gives conditions 1 and 2. Here $x\sim y$ means $k(x)=k(y)$, and equality is transitive.

2. *Only if.* Let $k(x)$ be the number of $z\in X$ with $z\prec x$. Suppose $x\prec y$. Every $z\prec x$ has $z\prec y$ by condition 2, and $x$ itself has $x\prec y$ but not $x\prec x$. So $k(x)<k(y)$.

3. Suppose $x\sim y$ and $z\prec x$. If $z\prec y$ were false, then either $y\prec z$, giving $y\prec x$ by condition 2, or $y\sim z$, giving $x\sim z$ by condition 3; both are impossible. So $z\prec y$. By symmetry the same items precede $x$ and $y$, and $k(x)=k(y)$.

4. If $x\prec y$ is false, then $y\prec x$ or $x\sim y$, so $k(y)<k(x)$ by step 2 or $k(y)=k(x)$ by step 3. Either way $k(x)<k(y)$ is false. With step 2 this gives the equivalence.

:::

So sorting by a strict weak order is sorting by keys, and tied items are those with equal keys. Step 1 uses only that the keys are totally ordered, so to sort by several keys, take the tuple of keys and compare lexicographically: the first entry that differs decides, each entry increasing or decreasing as wanted. Several stable sorts, least significant key first, give the same order (@lem-tuple-sort).

## Sweeping a sorted array

A question about pairs of items need not try all $\binom n2$ of them: after sorting, one pass over the array is often enough.

::: {#prp-sorted-neighbours .proposition name="What neighbouring items decide"}

Let $v_1,\dots,v_n$ be numbers, $n\ge2$.

1. If $v_i>v_j$ for some $i<j$, then $v_k>v_{k+1}$ for some $k$.
2. If $v_1\le\dots\le v_n$, then
$$\min_{i<j}\,(v_j-v_i)=\min_{1\le k<n}\,(v_{k+1}-v_k).$$

:::

::: {.proof}

1. If $v_k\le v_{k+1}$ for all $k$, then $v_i\le v_{i+1}\le\dots\le v_j$ for every $i<j$.

2. Neighbours are pairs, so the left side is at most the right. For $i<j$,
$$v_j-v_i=\sum_{k=i}^{j-1}(v_{k+1}-v_k)\ge v_{i+1}-v_i,$$
since every term is at least $0$; so the left side is at least the right.

:::

The items may be sorted by one field while $v$ is another. If items tied in the first field are sorted by $v$ increasingly, a decrease $v_k>v_{k+1}$ can only occur between items whose first fields differ.

A question about *some* earlier item needs one number only: some $i<j$ has $v_i\ge t$ exactly when $\max_{i<j}v_i\ge t$, and the maximum is updated in $O(1)$ time as $j$ grows. The same holds for a minimum, and from right to left.

::: {#prp-left-end-sweep .proposition name="Overlaps after sorting by left end"}

Let the intervals $[l_j,r_j]$, $j=1,\dots,n$, satisfy $l_1\le\dots\le l_n$, and let $M_j=\max_{i<j}r_i$, with $M_1=-\infty$.

1. $[l_j,r_j]$ meets an earlier interval if and only if $l_j\le M_j$.
2. If $l_j>M_j$, no interval among $j,\dots,n$ meets one among $1,\dots,j-1$.

:::

::: {.proof}

1. If $[l_j,r_j]$ and $[l_i,r_i]$ with $i<j$ share a point $x$, then $l_j\le x\le r_i\le M_j$. Conversely, if $l_j\le M_j$, take $i<j$ with $r_i=M_j$: then $l_i\le l_j\le r_i$, so $l_j$ lies in both intervals.

2. For $k\ge j$ and $i<j$ we have $l_k\ge l_j>M_j\ge r_i$, so $[l_k,r_k]$ starts after $[l_i,r_i]$ ends.

:::

```{=latex}
\begin{algorithm}
\caption{Sweep by left end with a running maximum}
\begin{algorithmic}
\INPUT Intervals $[l_j,r_j]$, $j=1,\dots,n$
\OUTPUT For each interval, whether it meets an earlier one in left-end order
\STATE sort the intervals so that $l_1\le\dots\le l_n$
\STATE $M\gets-\infty$
\FOR{$j=1$ to $n$}
    \STATE $meets[j]\gets[l_j\le M]$
    \STATE $M\gets\max(M,r_j)$
\ENDFOR
\RETURN $meets$
\end{algorithmic}
\end{algorithm}
```

Sorting takes $O(n\log n)$ time (@thm-merge-sort) and the pass $O(n)$.

::: {#fig-comparison-sorting-4}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.65cm,y=0.5cm]
\foreach \l/\r/\m [count=\i] in {1/4/-\infty, 2/3/4, 6/8/4, 7/9/8, 11/12/9} {
  \node[lab] at (-0.6,-\i) {$M_\i=\m$};
  \draw[bold] (\l,-\i) -- (\r,-\i);
}
\draw[->] (0.5,-5.8) -- (12.7,-5.8);
\foreach \x in {1,...,12} { \draw (\x,-5.8) -- (\x,-6); \node[lab,tick] at (\x,-6.5) {$\x$}; }
\end{tikzpicture}
\end{center}
```

The intervals $[1,4],[2,3],[6,8],[7,9],[11,12]$ in left-end order, with $M_j$ on the left. $[2,3]$ and $[7,9]$ meet an earlier interval, since $2\le4$ and $7\le8$; $[6,8]$ and $[11,12]$ start after $M_j$, so no interval before them reaches them.

:::

Which end to sort by depends on what the pass must know. Sorting by left end turns "starts no later" into "comes earlier in the array"; sorting by right end is what earliest-finish-time-first does (@def-earliest-finish). If equal left ends are sorted by right end decreasingly, every interval also comes before each different interval inside it.
