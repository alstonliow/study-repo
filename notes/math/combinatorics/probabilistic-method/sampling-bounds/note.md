---
title: "Bounding by Sampling: Tetrahedron-Free 3-Graphs"
sources: [mit18226-2]
requires: [math/combinatorics/probabilistic-method/first-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 2, Section 2.4, in our own wording; proofs written out in steps. -->

A *tetrahedron* $K_4^{(3)}$ is the $3$-uniform hypergraph with all four triples on four vertices. The Turán problem asks for the maximum number of edges of an $n$-vertex $3$-uniform hypergraph without a tetrahedron. Turán conjectured that the answer is $(5/9+o(1))\binom n3$, attained by splitting the vertices into three near-equal parts $V_1,V_2,V_3$ and taking all triples with one vertex in each part, together with all triples with two vertices in $V_i$ and one in $V_{i+1}$ (indices mod $3$). The conjecture is open; sampling gives easy upper bounds.

::: {#lem-sampling-count .lemma name="Edges in a random sample"}

Let $H$ be a $3$-graph on $n$ vertices with $q\binom n3$ edges, and let $S$ be a uniformly random $s$-subset of the vertices, $s\ge3$. Then $E[e(S)]=q\binom s3$, where $e(S)$ is the number of edges inside $S$.

:::

::: {.proof}

1. A fixed triple lies inside $S$ with probability $\binom{n-3}{s-3}/\binom ns$.

2. By linearity of expectation, $E[e(S)]=q\binom n3\binom{n-3}{s-3}/\binom ns$.

3. Choosing a triple and then its $s$-set extension counts each pair (triple $\subseteq$ $s$-set) once, so $\binom n3\binom{n-3}{s-3}=\binom ns\binom s3$. Hence $E[e(S)]=q\binom s3$. $\blacksquare$

:::

::: {#prp-sampling-bound-4 .proposition name="Cheap bound"}

A tetrahedron-free $3$-graph on $n\ge4$ vertices has at most $\tfrac34\binom n3$ edges.

:::

::: {.proof}

1. Let $H$ have $q\binom n3$ edges and take a random $4$-set $S$. By @lem-sampling-count, $E[e(S)]=4q$.

2. A $4$-set spans at most $3$ edges of a tetrahedron-free graph, so $4q\le3$ and $q\le3/4$. $\blacksquare$

:::

::: {#lem-five-vertex-tetrahedron-free .lemma name="Five vertices"}

A tetrahedron-free $3$-graph on $5$ vertices has at most $7$ edges.

:::

::: {.proof}

1. Replace each triple by its complementary pair to obtain a graph $G$ on $5$ vertices.

2. $H$ contains a tetrahedron on four vertices exactly when all four of the complementary pairs contain the fifth vertex, i.e. when that fifth vertex has degree $4$ in $G$. So $H$ is tetrahedron-free iff $\Delta(G)\le3$.

3. A graph on $5$ vertices with maximum degree at most $3$ has at most $\lfloor3\cdot5/2\rfloor=7$ edges, and $7$ is attained. $\blacksquare$

:::

::: {#prp-sampling-bound-5 .proposition name="Sampling five vertices"}

A tetrahedron-free $3$-graph on $n\ge5$ vertices has at most $\tfrac7{10}\binom n3$ edges.

:::

::: {.proof}

1. Let $H$ have $q\binom n3$ edges and take a random $5$-set $S$. By @lem-sampling-count, $E[e(S)]=10q$.

2. By @lem-five-vertex-tetrahedron-free, $e(S)\le7$ always, so $10q\le7$. $\blacksquare$

:::

::: {#rmk-sampling-bounds-1 .remark name="Sampling and its limits"}

Sampling $s$ vertices and solving the $s$-vertex problem by brute force gives bounds that approach the true value as $s\to\infty$, but at exploding cost. The best known upper bound, $0.561\ldots\binom n3$, uses Razborov's flag algebra method. The same idea of passing a cheap bound to a random sample reappears in the crossing number inequality.

:::
