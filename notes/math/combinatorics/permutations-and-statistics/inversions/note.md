---
title: "Inversions and Length"
sources: [mit18212-8, mit18212-9]
requires: [math/combinatorics/permutations-and-statistics/permutations]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 8-9, in our own wording; proofs written out in steps. -->

A *statistic* on $S_n$ is a function $A\colon S_n\to\{0,1,2,\dots\}$; its generating function is $F_A(q)=\sum_{w\in S_n}q^{A(w)}$. Two statistics are *equidistributed* if they have the same generating function.

::: {#def-inversion .definition name="Inversion"}

An *inversion* of $w\in S_n$ is a pair $(i,j)$ with $i<j$ and $w_i>w_j$; $\operatorname{inv}(w)$ is their number.

:::

::: {#exm-inversion .example name="Counting inversions"}

$\operatorname{inv}(3,1,2,6,7,5)=4$: the pairs of entries $(3,1)$, $(3,2)$, $(6,5)$, $(7,5)$.

:::

::: {#fig-inversions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[gridline] (0.45,0.23) -- (0.45,2.93);
\draw[gridline] (0.23,0.45) -- (2.93,0.45);
\draw[gridline] (0.90,0.23) -- (0.90,2.93);
\draw[gridline] (0.23,0.90) -- (2.93,0.90);
\draw[gridline] (1.35,0.23) -- (1.35,2.93);
\draw[gridline] (0.23,1.35) -- (2.93,1.35);
\draw[gridline] (1.80,0.23) -- (1.80,2.93);
\draw[gridline] (0.23,1.80) -- (2.93,1.80);
\draw[gridline] (2.25,0.23) -- (2.25,2.93);
\draw[gridline] (0.23,2.25) -- (2.93,2.25);
\draw[gridline] (2.70,0.23) -- (2.70,2.93);
\draw[gridline] (0.23,2.70) -- (2.93,2.70);
\draw[hl] (0.45,1.35) -- (0.90,0.45);
\draw[hl] (0.45,1.35) -- (1.35,0.90);
\draw[hl] (1.80,2.70) -- (2.70,2.25);
\draw[hl] (2.25,3.15) -- (2.70,2.25);
\node[hl dot] at (0.45,1.35) {};
\node[hl dot] at (0.90,0.45) {};
\node[hl dot] at (1.35,0.90) {};
\node[hl dot] at (1.80,2.70) {};
\node[hl dot] at (2.25,3.15) {};
\node[hl dot] at (2.70,2.25) {};
\end{tikzpicture}
\end{center}
```

The $4$ inversions of $(3,1,2,6,7,5)$ are the segments joining a point to a lower point on its right.

:::

::: {#thm-inversion-generating-function .theorem name="Generating function of inversions"}

$$
\sum_{w\in S_n}q^{\operatorname{inv}(w)}=\prod_{i=1}^{n}\bigl(1+q+\dots+q^{i-1}\bigr).
$$

:::

::: {.proof}

1. Induct on $n$; the case $n=1$ is trivial.

2. Every $w\in S_n$ arises uniquely from some $u\in S_{n-1}$ by inserting the largest entry $n$ into one of $n$ slots.

3. Inserting $n$ with $j$ entries to its right creates exactly $j$ new inversions (with those entries) and no other change, $j=0,\dots,n-1$.

4. Hence $\sum_{w\in S_n}q^{\operatorname{inv}w}=\sum_{u\in S_{n-1}}q^{\operatorname{inv}u}\,(1+q+\dots+q^{n-1})$. $\blacksquare$

:::

::: {#def-adjacent-transposition .definition name="Adjacent transposition and length"}

The *adjacent transposition* $s_i$ exchanges $i$ and $i+1$. Multiplying $w$ on the right by $s_i$ exchanges the entries in positions $i$ and $i+1$ of the one-line notation. The *length* $\ell(w)$ is the smallest number of adjacent transpositions whose product is $w$.

:::

::: {#thm-length-equals-inversions .theorem name="Length equals the number of inversions"}

$\ell(w)=\operatorname{inv}(w)$ for every $w\in S_n$.

:::

::: {.proof}

1. Swapping the entries in two adjacent positions changes the inversion count by exactly $\pm1$ (only that pair changes its relative order).

2. The identity has no inversions, and $w$ is obtained from it by $\ell(w)$ such swaps, so $\operatorname{inv}(w)\le\ell(w)$.

3. If $\operatorname{inv}(w)>0$ then $w$ has an adjacent pair $w_i>w_{i+1}$ (otherwise it is increasing). Swapping it lowers $\operatorname{inv}$ by $1$. Repeating, $w$ is sorted after $\operatorname{inv}(w)$ swaps, so $\ell(w)\le\operatorname{inv}(w)$. $\blacksquare$

:::

::: {#exm-length .example name="Length of 321"}

$321=s_1s_2s_1$ and $\operatorname{inv}(3,2,1)=3$. For $n=3$ the generating function is $(1+q)(1+q+q^2)=1+2q+2q^2+q^3$, matching the six permutations by inversions $0,1,1,2,2,3$.

:::
