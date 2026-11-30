---
title: "Random Greedy Colouring of Hypergraphs"
sources: [mit18226-3]
requires: [math/combinatorics/probabilistic-method/property-b]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 3, Section 3.5, in our own wording; proofs written out in steps. -->

The first moment bound @thm-m-k-lower says every $k$-uniform hypergraph with fewer than $2^{k-1}$ edges is $2$-colourable. The following improves it by a factor $\sqrt{k/\log k}$, the best known today.

::: {#thm-radhakrishnan-srinivasan .theorem name="Radhakrishnan–Srinivasan 2000"}

There is $c>0$ such that every $k$-uniform hypergraph with at most $c\,2^k\sqrt{k/\ln k}$ edges is $2$-colourable. That is, $m(k)\ge c\,2^k\sqrt{k/\ln k}$.

:::

The proof below is due to Cherkashin and Kozik, following Pluhár. Take a random vertex order and colour greedily from left to right: a vertex is coloured blue unless this would complete an all-blue edge, in which case it is coloured red. No edge is ever blue, so the colouring fails only if some edge is entirely red.

::: {#lem-conflicting-pair .lemma name="A failure forces a conflicting pair"}

Call two edges $e,f$ *conflicting* if they have exactly one vertex in common and it is the last vertex of $e$ and the first vertex of $f$ in the order. If the greedy colouring produces a red edge, then some pair of edges is conflicting. Whether a pair conflicts depends only on the order, not on the colours.

:::

::: {.proof}

1. Let $f$ be an all-red edge and $u$ its first vertex in the order. Since $u$ is red, $u$ was coloured red because it is the last vertex of an edge $e$ whose other $k-1$ vertices precede $u$ and are blue.

2. All other vertices of $f$ come after $u$, and all other vertices of $e$ come before $u$, so $e\cap f=\{u\}$ and $e\ne f$. Hence $(e,f)$ is conflicting. $\blacksquare$

:::

::: {#prp-pluhar-bound .proposition name="Pluhár's bound"}

Every $k$-uniform hypergraph with at most $c\,k^{1/4}2^k$ edges is $2$-colourable.

:::

::: {.proof}

1. Two edges with exactly one common vertex $v$ occupy $2k-1$ vertices. They conflict when $v$ is at position $k$ of these, the other $k-1$ vertices of $e$ come before and those of $f$ after. The probability is $(k-1)!^2/(2k-1)!=\frac1{2k-1}\binom{2k-2}{k-1}^{-1}\asymp k^{-1/2}4^{-k}$.

2. There are at most $m^2$ such pairs, so the expected number of conflicting pairs is $\lesssim m^2k^{-1/2}4^{-k}$, which is below $1$ if $m\le ck^{1/4}2^k$.

3. Then some order has no conflicting pair, and by @lem-conflicting-pair the greedy colouring succeeds for that order. $\blacksquare$

:::

::: {.proof}

*Proof of @thm-radhakrishnan-srinivasan.*

1. Instead of a random order, assign every vertex an independent uniform label $x_v\in[0,1]$; the order is by label. Split $[0,1]$ into $L=[0,\frac{1-p}2)$, $M=[\frac{1-p}2,\frac{1+p}2]$, $R=(\frac{1+p}2,1]$ with $p$ chosen later.

2. An edge lies entirely in $L$ with probability $(\frac{1-p}2)^k$, and likewise for $R$. By the union bound some edge lies in $L$ or in $R$ with probability at most $2m\bigl(\frac{1-p}2\bigr)^k$.

3. Suppose no edge lies entirely in $L$ or $R$ and $(e,f)$ conflict with common vertex $v$. If $x_v\in L$, all other vertices of $e$ have smaller labels, so $e\subseteq L$, a contradiction; if $x_v\in R$ then $f\subseteq R$. So $x_v\in M$.

4. For a pair of edges sharing exactly one vertex, the probability that they conflict with $x_v\in M$ is
$$
\int_{(1-p)/2}^{(1+p)/2}x^{k-1}(1-x)^{k-1}\,dx\le p\,4^{-(k-1)},
$$
because $x(1-x)\le1/4$. Over at most $m^2$ pairs the probability is at most $m^2p4^{1-k}$.

5. Put $\mu=2^{1-k}m$. Using $(1-p)^k\le e^{-pk}$,
$$
\Pr(\text{some conflicting pair})\le\mu e^{-pk}+\mu^2p.
$$
Choose $p=\frac1k\ln(k/\mu)$ (which lies in $[0,1]$ for large $k$ and $\mu\le k$). Then the bound is $\frac{\mu^2}{k}\bigl(1+\ln(k/\mu)\bigr)$.

6. For $m=c\,2^k\sqrt{k/\ln k}$ we have $\mu=2c\sqrt{k/\ln k}$ and the bound is $2c^2\bigl(1+o(1)\bigr)$ (as $\ln(k/\mu)\sim\frac12\ln k$), which is below $1$ for $c$ small. Then some labelling has no conflicting pair, and @lem-conflicting-pair finishes. Small $k$ are covered by shrinking $c$. $\blacksquare$

:::

::: {#rmk-random-greedy-colouring-1 .remark name="Where the gain comes from"}

The expected number of conflicting pairs is the same in both arguments. The labels let us group the bad events: conflicts are charged to the rare event that an edge falls in $L$ or $R$, or else to the narrow middle band $M$. Improving the bound further is an open problem.

:::

::: {#fig-random-greedy-colouring-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (6,0.5);
\draw[hl box] (2,0) rectangle (4,0.5);
\node at (1,0.25) {$L$}; \node at (3,0.25) {$M$}; \node at (5,0.25) {$R$};
\node[lab] at (0,-0.4) {$0$}; \node[lab] at (6,-0.4) {$1$};
\end{tikzpicture}
\end{center}
```

The labels are split into $L$, $M$, $R$. A conflict between two edges needs their common vertex in the narrow middle band $M$, unless an edge lies wholly in $L$ or $R$.

:::
