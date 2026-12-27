---
title: "Range Minimum Queries"
sources: [mit6851-15]
requires: [cs/data-structures/interfaces]
aliases: [cs/advanced-data-structures/range-minimum-query]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 from MIT 6.851 (Spring 2012), Lecture 15, in our own wording; proofs written out in steps. -->

The range-minimum query (RMQ) problem is the static core of many contest tasks: the array never changes, and many ranges are asked for their minimum. A sparse table stores the minima of all blocks whose length is a power of two, and answers each query in $O(1)$ with $O(n\log n)$ space. A version with $O(n)$ space builds on it; it needs Cartesian trees and is proved there (@sec-cs-tree-algorithms-cartesian-trees).

::: {#def-rmq .definition name="Range minimum query"}

Given an array $A[0..n-1]$ of values from an ordered set, preprocess it so that a query $\operatorname{rmq}(i,j)$ with $i\le j$ returns a position $k\in[i,j]$ with $A[k]=\min A[i..j]$. Returning the position (not the value) is the harder form, since the value is then one lookup away.

:::

::: {#def-sparse-table .definition name="Sparse table"}

For $0\le k\le\lfloor\log_2 n\rfloor$ and $0\le i\le n-2^k$ let

$$
M[k][i]=\operatorname{rmq}\bigl(i,\,i+2^k-1\bigr),\qquad M[0][i]=i,
$$

$$
M[k][i]=\text{the better of } M[k-1][i] \text{ and } M[k-1][i+2^{k-1}] \text{ by } A.
$$

:::

::: {#thm-sparse-table .theorem name="Sparse table"}

The table has $O(n\log n)$ entries and is built in $O(n\log n)$ time, and for $i\le j$ with $k=\lfloor\log_2(j-i+1)\rfloor$

$$
\operatorname{rmq}(i,j)=\text{the better of } M[k][i] \text{ and } M[k][j-2^k+1].
$$

So each query takes $O(1)$ time (with a precomputed table of $\lfloor\log_2 \ell\rfloor$ or a leading-zero count).

:::

::: {.proof}

1. *Size and time.* There are $\lfloor\log_2 n\rfloor+1$ rows of at most $n$ entries, and each entry is one comparison of two entries of the row above.

2. *Query.* The two intervals $[i,i+2^k-1]$ and $[j-2^k+1,j]$ both have length $2^k\le j-i+1<2^{k+1}$, so together they cover $[i,j]$ (their lengths add to at least $j-i+1$ and they reach both ends).

3. Since the minimum of a union is the minimum of the minima, and covering an element twice does no harm for a minimum, the better of the two stored answers is a minimum of $A[i..j]$.

:::

::: {#exm-range-minimum-query-1 .example name="A sparse table"}

For $A=[8,7,2,8,6,9,4,5]$ the table stores (values shown instead of positions) the rows $[8,7,2,8,6,9,4,5]$, $[7,2,2,6,6,4,4]$, $[2,2,2,4,4]$, $[2]$. The query $\operatorname{rmq}(0,4)$ has length $5$, so $k=2$; it combines the entries at $i=0$ and $i=1$ of row $2$, both with value $2$, so the answer is position $2$.

:::

::: {#fig-range-minimum-query-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \v [count=\i from 0] in {8,7,2,8,6,9,4,5} {\draw[cell frame] (0.55*\i,0) rectangle +(0.55,0.55); \node[lab] at (0.55*\i+0.275,0.275) {$\v$};}
\foreach \v [count=\i from 0] in {7,2,2,6,6,4,4} {\draw[cell frame] (0.55*\i,0.8) rectangle +(0.55,0.55); \node[lab] at (0.55*\i+0.275,1.075) {$\v$};}
\foreach \v [count=\i from 0] in {2,2,2,4,4} {\draw[cell frame] (0.55*\i,1.6) rectangle +(0.55,0.55); \node[lab] at (0.55*\i+0.275,1.875) {$\v$};}
\draw[hl cell] (0,1.6) rectangle +(0.55,0.55);
\draw[hl cell] (0.55,1.6) rectangle +(0.55,0.55);
\node[lab, anchor=east] at (-0.1,0.275) {$k=0$};
\node[lab, anchor=east] at (-0.1,1.075) {$k=1$};
\node[lab, anchor=east] at (-0.1,1.875) {$k=2$};
\end{tikzpicture}
\end{center}
```

Rows $k=0,1,2$ of the sparse table of $A$ (the row $k=3$ is the single value $2$). The two highlighted entries of row $2$ answer $\operatorname{rmq}(0,4)$: they cover $A[0..3]$ and $A[1..4]$.

:::

The table is built row by row, each entry from two entries of the row above, and a query reads two entries.

```{=latex}
\begin{algorithm}
\caption{Sparse table}
\begin{algorithmic}
\INPUT Array $A[0..n-1]$
\PROCEDURE{Build}{}
    \FOR{$i=0$ \TO $n-1$}
        \STATE $M[0][i]\gets i$
    \ENDFOR
    \FOR{$k=1$ \TO $\lfloor\log_2 n\rfloor$}
        \FOR{$i=0$ \TO $n-2^k$}
            \STATE $M[k][i]\gets$ the better of $M[k-1][i]$ and $M[k-1][i+2^{k-1}]$ by $A$
        \ENDFOR
    \ENDFOR
\ENDPROCEDURE
\PROCEDURE{Query}{$i,j$}
    \STATE $k\gets\lfloor\log_2(j-i+1)\rfloor$
    \RETURN the better of $M[k][i]$ and $M[k][j-2^k+1]$ by $A$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-range-minimum-query-2 .animation}
The sparse table of @exm-range-minimum-query-1 (values shown) and the query $\operatorname{rmq}(0,4)$.
:::

For contests the plain sparse table of @thm-sparse-table is almost always enough: it is short to write, and $n\log n$ entries fit for $n$ up to a few million. Overlapping blocks work for every operation that is associative and idempotent ($x\circ x=x$), such as min, max or gcd, but not for sums. For gcd the gcd of a range is in general not one of its entries, so the table stores values instead of positions: $M[0][i]=A[i]$, each later entry is the gcd of two entries of the row above, and $0$ is the neutral element.
