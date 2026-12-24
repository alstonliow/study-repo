---
title: "Binary Search on the Answer"
sources: [cs97si-9]
requires: [cs/sorting/binary-search]
status: draft
---

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: techniques get their own notes). @prp-binary-search-predicate and its proof moved here from cs/sorting/ternary-search (Stanford CS 97SI, Lecture 9); the rest and the examples are our own. -->

Many problems ask for the smallest time, length or cost with which something can be done. Finding the best value directly may be hard, while testing *one* value $x$ is easy. If everything that can be done with $x$ can also be done with more, the possible values begin at one point, and binary search finds that point with few tests.

## The search

::: {#prp-binary-search-predicate .proposition name="Binary search on a monotone predicate"}

Let $P$ be a predicate on the integers $l,\dots,h$ with $P(l)$ false, $P(h)$ true and $P$ monotone ($P(x)$ implies $P(x+1)$). Repeating "$m\gets\lfloor(l+h)/2\rfloor$; if $P(m)$ then $h\gets m$ else $l\gets m$" until $h=l+1$ ends with $h$ the smallest $x$ such that $P(x)$ holds, after at most $\lceil\log_2(h-l)\rceil$ evaluations of $P$.

:::

::: {.proof}

1. *Invariant:* $P(l)$ is false and $P(h)$ is true. It holds at the start, and each step replaces $h$ by an $m$ with $P(m)$ true or $l$ by an $m$ with $P(m)$ false.

2. While $h\ge l+2$, the midpoint satisfies $l<m<h$, so $h-l$ drops to at most $\lceil(h-l)/2\rceil$ and the loop stops after $\lceil\log_2(h-l)\rceil$ steps.

3. At the end $h=l+1$ with $P(l)$ false and $P(h)$ true; by monotonicity every $x\le l$ is false, so $h$ is the smallest true point.

:::

```{=latex}
\begin{algorithm}
\caption{Smallest $x$ with $P(x)$}
\begin{algorithmic}
\INPUT Integers $l<h$ with $P(l)$ false and $P(h)$ true, $P$ monotone
\OUTPUT The smallest $x$ in $\{l+1,\dots,h\}$ with $P(x)$ true
\WHILE{$h-l>1$}
    \STATE $m\gets l+\lfloor(h-l)/2\rfloor$
    \IF{$P(m)$}
        \STATE $h\gets m$
    \ELSE
        \STATE $l\gets m$
    \ENDIF
\ENDWHILE
\RETURN $h$
\end{algorithmic}
\end{algorithm}
```

The values $P(l)$ and $P(h)$ are never computed. It is enough to know them: take for $l$ a value that is certainly too small and for $h$ one that certainly works.

If instead small values work and large ones do not, search for the smallest $x$ that fails; the largest that works is $x-1$. If the answer is a real number, run a fixed number of rounds, for example $100$, instead of testing $h-l>1$.

## Writing the test

::: {#exm-binary-search-on-the-answer-machines .example name="Machines that work in parallel"}

Machine $i$ needs $k_i$ seconds per product. What is the least time in which all machines together make $t$ products?

By time $T$, machine $i$ has made $\lfloor T/k_i\rfloor$ products, so the test is
$$P(T):\quad\sum_i\lfloor T/k_i\rfloor\ge t.$$
The sum never decreases when $T$ grows, so $P$ is monotone. $P(0)$ is false for $t\ge1$, and $P(h)$ is true for $h=t\cdot\min_ik_i$, since the fastest machine alone is done by then.

For $k=(3,2,5)$ and $t=7$ we start with $l=0$ and $h=14$:

| $l$ | $h$ | $m$ | products by time $m$ | $P(m)$ |
|---|---|---|---|---|
| $0$ | $14$ | $7$ | $2+3+1=6$ | false |
| $7$ | $14$ | $10$ | $3+5+2=10$ | true |
| $7$ | $10$ | $8$ | $2+4+1=7$ | true |

Now $l=7$ and $h=8$, so the answer is $8$.

:::

::: {#fig-binary-search-on-the-answer-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.6cm,y=0.6cm]
\foreach \v [count=\i from 0] in {0,0,1,2,3,4,6,6,7,8,10,10,12,12,13} { \node[lab] at (\i+0.5,1.4) {$\i$}; \draw[cell frame] (\i,0) rectangle (\i+1,1); \node[lab] at (\i+0.5,0.5) {$\v$}; }
\foreach \v [count=\i from 8] in {7,8,10,10,12,12,13} { \draw[hl cell] (\i,0) rectangle (\i+1,1); \node[lab] at (\i+0.5,0.5) {$\v$}; }
\node[lab] at (4,-0.6) {too early}; \node[lab] at (11.5,-0.6) {possible};
\end{tikzpicture}
\end{center}
```

Three machines need $3$, $2$ and $5$ seconds per product. Below each time $T=0,\dots,14$ stands the number of products made by then. For $7$ products the possible times begin at $T=8$.

:::

With $n$ machines each test takes $O(n)$ time, and the whole search $O(n\log h)$.

Watch the size of the numbers. If $t$ and the $k_i$ go up to $10^9$, then $h$ reaches $10^{18}$, which needs `long long`. The sum can be far larger still, so stop adding as soon as it reaches $t$.

## A test by a greedy rule

Sometimes the test is itself a small problem. To cut an array into at most $k$ consecutive parts so that the largest part sum is as small as possible, test a bound $S$: can every part have sum at most $S$?

::: {#prp-binary-search-on-the-answer-parts .proposition name="Fewest parts with bounded sum"}

Let $a_1,\dots,a_n\ge0$ and $S\ge\max_ia_i$. Go from left to right and start a new part only when the next item would push the sum of the current part above $S$. No division into consecutive parts with sums at most $S$ has fewer parts.

:::

::: {.proof}

Take any division with sums at most $S$. We show by induction on $j$ that its $j$-th part ends no later than the $j$-th part of the rule.

1. For $j=1$ both parts start at $a_1$, and the rule goes as far as the bound allows.

2. For $j>1$, the $j$-th part of the rule starts at the same item as the other one or later, by induction. The items are nonnegative, so from a later start one can go at least as far without exceeding $S$. The rule goes as far as it can.

So when the other division has reached $a_n$, the rule has too, with no more parts.

:::

The test "the rule needs at most $k$ parts" is monotone in $S$, since a division allowed for $S$ is allowed for every larger bound. Start with $l=\max_ia_i-1$, which cannot hold the largest item, and $h=\sum_ia_i$, which needs one part.

For $a=(2,4,7,3,5)$ and $k=3$ the tests at $S=13,9,7,8$ give $2,3,4,3$ parts, so the answer is $8$, with the parts $2+4$, $7$ and $3+5$.

## Counting instead of listing

The $k$-th smallest number of a long, structured list can be found without writing the list down. Let $c(x)$ be the number of entries that are at most $x$. The $k$-th smallest entry is the smallest $x$ with $c(x)\ge k$: fewer than $k$ entries are below it, and at least $k$ are not above it.

For the positive integers that are not divisible by $4$, $c(x)=x-\lfloor x/4\rfloor$. Since $c(9)=7$ and $c(10)=8$, the eighth of them is $10$.

The predicate may also be about positions. If a sorted array of distinct items has been rotated, as in $[5,7,9,1,3]$, then "$A[i]<A[0]$" is false up to some position and true from there on. The search finds where the smallest item stands, and an ordinary binary search in one of the two sorted pieces finds any key.
