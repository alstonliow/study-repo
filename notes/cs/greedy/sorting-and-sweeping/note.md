---
title: "Sorting and Sweeping"
sources: []
requires: [cs/sorting/merge-sort]
aliases: [cs/algorithm-patterns/sorting-and-sweeping]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words in cs/sorting/comparison-sorting and moved here the same day (owner decision 2026-12-24: techniques get their own notes); block ids unchanged. No registered source states these blocks; TODO: add a source if one is integrated later. -->

When can one sort and one pass answer a question about pairs of items, instead of trying all $\binom n2$ pairs? The technique applies when, in sorted order, the pass only has to look at neighbours, or at one running value of the items seen so far: a maximum, a minimum or a sum.

For example, take the intervals $[6,8],[1,4],[2,3]$. Sorted by left end they are $[1,4],[2,3],[6,8]$. When the pass reaches $[2,3]$, an interval seen before reaches up to $4\ge2$, so the two overlap. When it reaches $[6,8]$, everything before has ended.

## Sweeping a sorted array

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

The items may be sorted by one field while $v$ is another. For example, sort pairs (day, price) by day, and pairs of the same day by price. If the price drops from one pair to the next, the two days differ, so a later day has a lower price.

A question about *some* earlier item needs one number only: some $i<j$ has $v_i\ge t$ exactly when $\max_{i<j}v_i\ge t$, and the maximum is updated in $O(1)$ time as $j$ grows; likewise for a minimum, or from right to left.

A running *sum* adds up something over all pairs. If $v_1\le\dots\le v_n$, then $v_j$ is the larger item in $j-1$ pairs and the smaller one in $n-j$ pairs, so
$$\sum_{i<j}(v_j-v_i)=\sum_{j=1}^{n}(2j-n-1)\,v_j.$$
For $1,4,6$ this is $-2\cdot1+0\cdot4+2\cdot6=10=3+5+2$. With many large items the sum needs `long long`.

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

The sweep also *merges* overlapping intervals. By part 2 of @prp-left-end-sweep, a merged interval is finished exactly when the next left end is greater than $M$. Then output it as $[a,M]$, where $a$ is the left end at which it began, and begin a new one at the current interval. After the last interval, output the one still open. For the intervals of @fig-comparison-sorting-4 the result is $[1,4],[6,9],[11,12]$.

Which end to sort by depends on what the pass must know. Sorting by left end turns "starts no later" into "comes earlier in the array"; the greedy rule of @def-earliest-finish sorts by right end. If equal left ends are sorted by right end decreasingly, every interval also comes before each different interval inside it.

## Sorting by an order of your own

A comparison sort reads its keys only through comparisons, so it can sort by any order given by a *comparator*: a test $x\prec y$ that says whether $x$ must come before $y$. The test must behave like $<$.

::: {#def-strict-weak-order .definition name="Strict weak order"}

Call $x$ and $y$ *tied*, written $x\sim y$, if neither $x\prec y$ nor $y\prec x$. The comparator $\prec$ is a *strict weak order* if for all $x,y,z$:

1. $x\prec x$ is false;
2. if $x\prec y$ and $y\prec z$, then $x\prec z$;
3. if $x\sim y$ and $y\sim z$, then $x\sim z$.

An output $B$ is then *sorted* if $B[j]\prec B[i]$ holds for no $i<j$.

:::

In C++ the comparator of `std::sort` must be a strict weak order. The classic mistake is `<=` for `<`: then $x\prec x$ is true, and the behaviour of the sort is undefined (a wrong order, or a read outside the array). To sort intervals by right end, and those with the same right end by left end from large to small:

```cpp
auto before = [](const auto& x, const auto& y) {
  if (x.r != y.r) return x.r < y.r;  // smaller r first
  return x.l > y.l;                  // larger l first
};
std::sort(a.begin(), a.end(), before);
```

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

So tied items are those with equal keys. The proof that comparing by a key gives a strict weak order uses only that the keys are totally ordered. So to sort by several keys, compare the tuples of keys lexicographically: the first entry that differs decides, each entry increasing or decreasing as wanted. Several stable sorts, least significant key first, give the same order (@lem-tuple-sort).
