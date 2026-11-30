---
title: "Hamilton Paths in Tournaments"
sources: [mit18226-2]
requires: [math/combinatorics/probabilistic-method/first-moment-method, math/discrete/graph/directed-graphs]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 2, Section 2.1, in our own wording; proofs written out in steps. -->

A *tournament* is a complete graph with every edge oriented. A *Hamilton path* is a directed path through every vertex exactly once.

::: {#prp-tournament-min-paths .proposition name="Every tournament has a Hamilton path"}

Every tournament has at least one Hamilton path, and the transitive tournament has exactly one.

:::

::: {.proof}

1. Take a longest directed path $v_1\to\dots\to v_t$ and suppose some vertex $w$ is not on it.

2. If $w\to v_1$, prepend $w$. Otherwise $v_1\to w$. Let $i$ be the largest index with $v_i\to w$. If $i=t$ append $w$; otherwise $w\to v_{i+1}$ and $w$ can be inserted between $v_i$ and $v_{i+1}$.

3. Either way the path becomes longer, a contradiction. In the transitive tournament $v_i\to v_j$ iff $i<j$, so only the increasing order is a path. $\blacksquare$

:::

::: {#thm-szele-hamilton-paths .theorem name="Many Hamilton paths (Szele 1943)"}

For every $n$ there is a tournament on $n$ vertices with at least $n!\,2^{-(n-1)}$ Hamilton paths.

:::

::: {.proof}

1. Orient each edge of $K_n$ uniformly and independently at random.

2. A fixed ordering of the vertices is a directed path exactly when its $n-1$ consecutive edges are oriented forward, with probability $2^{-(n-1)}$.

3. Summing over the $n!$ orderings, the expected number of Hamilton paths is $n!\,2^{-(n-1)}$. By @prp-averaging-principle some tournament has at least that many. $\blacksquare$

:::

::: {#rmk-hamilton-paths-in-tournaments-1 .remark name="Historical note"}

This is often cited as the first use of the probabilistic method. Alon (1990) proved that the maximum is $n!/(2-o(1))^n$, using the Minc–Brégman bound on permanents (see the entropy chapter).

:::

::: {#fig-hamilton-paths-in-tournaments-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {\tiny 1};
\node[small vertex] (b) at (2,0) {\tiny 2};
\node[small vertex] (c) at (1,1.6) {\tiny 3};
\draw[hl,->] (a)--(b);
\draw[hl,->] (b)--(c);
\draw[faint,->] (c)--(a);
\end{tikzpicture}
\end{center}
```

The cyclic tournament on $3$ vertices has $3$ Hamilton paths, more than the random-orientation guarantee $3!\,2^{-2}=1.5$. The path $1\to2\to3$ is highlighted.

:::
